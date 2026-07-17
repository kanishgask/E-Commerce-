import { APIGatewayProxyHandler } from "aws-lambda";
import { 
  OrdersRepository, 
  CartRepository, 
  ProductsRepository, 
  CouponsRepository 
} from "../../shared/database/repositories.js";
import { apiResponse, parseBody, getUserId } from "../../shared/middleware/api-helpers.js";
import { EventsPublisher } from "../../shared/events/eventbridge.js";
import { v4 as uuidv4 } from "uuid";
import { Order, OrderItem } from "../../shared/types/models.js";

export const handler: APIGatewayProxyHandler = async (event) => {
  console.log("Checkout Event:", JSON.stringify(event, null, 2));
  
  const userId = getUserId(event);
  if (!userId) {
    return apiResponse(401, { message: "Unauthorized: User session not found" });
  }
  
  try {
    const body = parseBody(event);
    const { shippingAddress, paymentMethod, couponCode } = body;
    
    if (!shippingAddress || !paymentMethod) {
      return apiResponse(400, { message: "Missing shippingAddress or paymentMethod" });
    }
    
    // 1. Fetch user's cart items
    const cartItems = await CartRepository.getCart(userId);
    if (cartItems.length === 0) {
      return apiResponse(400, { message: "Cannot checkout: Shopping cart is empty" });
    }
    
    // 2. Fetch products and validate stock availability
    let subtotal = 0;
    const orderItemsToCreate: Omit<OrderItem, "orderItemId">[] = [];
    
    for (const cartItem of cartItems) {
      const product = await ProductsRepository.get(cartItem.productId);
      if (!product) {
        return apiResponse(400, { message: `Product ${cartItem.productId} not found` });
      }
      
      if (product.stock < cartItem.quantity) {
        return apiResponse(400, { 
          message: `Insufficient stock for product ${product.name}. Available: ${product.stock}, Requested: ${cartItem.quantity}` 
        });
      }
      
      subtotal += product.price * cartItem.quantity;
      orderItemsToCreate.push({
        orderId: "", // Will populate once orderId is generated
        productId: product.productId,
        quantity: cartItem.quantity,
        price: product.price,
        name: product.name
      });
    }
    
    // 3. Apply coupon discount if applicable
    let discountAmount = 0;
    if (couponCode) {
      const coupon = await CouponsRepository.get(couponCode);
      const now = new Date().toISOString();
      
      if (coupon && coupon.isActive && coupon.expirationDate > now && coupon.usedCount < coupon.maxUses) {
        if (coupon.discountType === "PERCENTAGE") {
          discountAmount = subtotal * (coupon.discountValue / 100);
        } else {
          discountAmount = Math.min(subtotal, coupon.discountValue);
        }
        await CouponsRepository.incrementUsedCount(couponCode);
      }
    }
    
    const totalAmount = Math.max(0, subtotal - discountAmount);
    const orderId = uuidv4();
    
    // 4. Create Order document
    const order: Order = {
      orderId,
      userId,
      status: "PENDING",
      totalAmount,
      shippingAddress,
      paymentMethod,
      couponCode,
      discountAmount,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    await OrdersRepository.upsert(order);
    
    // 5. Create OrderItems documents
    for (const item of orderItemsToCreate) {
      const orderItemId = uuidv4();
      const finalItem: OrderItem = {
        ...item,
        orderItemId,
        orderId
      };
      await OrdersRepository.createOrderItem(finalItem);
    }
    
    // 6. Clear user's cart
    await CartRepository.clearCart(userId);
    
    // 7. Publish OrderCreated event to EventBridge
    await EventsPublisher.publish({
      source: "com.shopsphere.orders",
      detailType: "OrderCreated",
      detail: {
        orderId,
        userId,
        totalAmount,
        items: orderItemsToCreate,
        couponCode
      }
    });
    
    return apiResponse(201, {
      message: "Order placed successfully",
      order,
      items: orderItemsToCreate
    });
    
  } catch (error: any) {
    console.error("Checkout handler error:", error);
    return apiResponse(500, { message: "Internal Server Error", error: error.message });
  }
};

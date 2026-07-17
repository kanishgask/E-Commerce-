import { ddbDocClient } from "./dynamodb.js";
import { 
  GetCommand, 
  PutCommand, 
  UpdateCommand, 
  DeleteCommand, 
  QueryCommand, 
  ScanCommand 
} from "@aws-sdk/lib-dynamodb";
import { 
  User, 
  Product, 
  Category, 
  Order, 
  OrderItem, 
  WishlistItem, 
  CartItem, 
  Review, 
  Coupon, 
  Inventory, 
  Notification 
} from "../types/models.js";

// Tables names resolved from environment variables
const USERS_TABLE = process.env.USERS_TABLE || "Users";
const PRODUCTS_TABLE = process.env.PRODUCTS_TABLE || "Products";
const CATEGORIES_TABLE = process.env.CATEGORIES_TABLE || "Categories";
const ORDERS_TABLE = process.env.ORDERS_TABLE || "Orders";
const ORDER_ITEMS_TABLE = process.env.ORDER_ITEMS_TABLE || "OrderItems";
const WISHLIST_TABLE = process.env.WISHLIST_TABLE || "Wishlist";
const CART_TABLE = process.env.CART_TABLE || "Cart";
const REVIEWS_TABLE = process.env.REVIEWS_TABLE || "Reviews";
const COUPONS_TABLE = process.env.COUPONS_TABLE || "Coupons";
const INVENTORY_TABLE = process.env.INVENTORY_TABLE || "Inventory";
const NOTIFICATIONS_TABLE = process.env.NOTIFICATIONS_TABLE || "Notifications";

export const UsersRepository = {
  async get(userId: string): Promise<User | null> {
    const res = await ddbDocClient.send(new GetCommand({ TableName: USERS_TABLE, Key: { userId } }));
    return (res.Item as User) || null;
  },
  async upsert(user: User): Promise<void> {
    await ddbDocClient.send(new PutCommand({ TableName: USERS_TABLE, Item: user }));
  }
};

export const ProductsRepository = {
  async get(productId: string): Promise<Product | null> {
    const res = await ddbDocClient.send(new GetCommand({ TableName: PRODUCTS_TABLE, Key: { productId } }));
    return (res.Item as Product) || null;
  },
  async list(): Promise<Product[]> {
    const res = await ddbDocClient.send(new ScanCommand({ TableName: PRODUCTS_TABLE }));
    return (res.Items as Product[]) || [];
  },
  async listByCategory(categoryId: string): Promise<Product[]> {
    const res = await ddbDocClient.send(new QueryCommand({
      TableName: PRODUCTS_TABLE,
      IndexName: "CategoryIndex",
      KeyConditionExpression: "categoryId = :categoryId",
      ExpressionAttributeValues: { ":categoryId": categoryId }
    }));
    return (res.Items as Product[]) || [];
  },
  async upsert(product: Product): Promise<void> {
    await ddbDocClient.send(new PutCommand({ TableName: PRODUCTS_TABLE, Item: product }));
  },
  async delete(productId: string): Promise<void> {
    await ddbDocClient.send(new DeleteCommand({ TableName: PRODUCTS_TABLE, Key: { productId } }));
  }
};

export const CategoriesRepository = {
  async get(categoryId: string): Promise<Category | null> {
    const res = await ddbDocClient.send(new GetCommand({ TableName: CATEGORIES_TABLE, Key: { categoryId } }));
    return (res.Item as Category) || null;
  },
  async list(): Promise<Category[]> {
    const res = await ddbDocClient.send(new ScanCommand({ TableName: CATEGORIES_TABLE }));
    return (res.Items as Category[]) || [];
  },
  async upsert(category: Category): Promise<void> {
    await ddbDocClient.send(new PutCommand({ TableName: CATEGORIES_TABLE, Item: category }));
  },
  async delete(categoryId: string): Promise<void> {
    await ddbDocClient.send(new DeleteCommand({ TableName: CATEGORIES_TABLE, Key: { categoryId } }));
  }
};

export const OrdersRepository = {
  async get(orderId: string): Promise<Order | null> {
    const res = await ddbDocClient.send(new GetCommand({ TableName: ORDERS_TABLE, Key: { orderId } }));
    return (res.Item as Order) || null;
  },
  async listByCustomer(userId: string): Promise<Order[]> {
    const res = await ddbDocClient.send(new QueryCommand({
      TableName: ORDERS_TABLE,
      IndexName: "UserIndex",
      KeyConditionExpression: "userId = :userId",
      ExpressionAttributeValues: { ":userId": userId }
    }));
    return (res.Items as Order[]) || [];
  },
  async listAll(): Promise<Order[]> {
    const res = await ddbDocClient.send(new ScanCommand({ TableName: ORDERS_TABLE }));
    return (res.Items as Order[]) || [];
  },
  async upsert(order: Order): Promise<void> {
    await ddbDocClient.send(new PutCommand({ TableName: ORDERS_TABLE, Item: order }));
  },
  async updateStatus(orderId: string, status: string): Promise<void> {
    await ddbDocClient.send(new UpdateCommand({
      TableName: ORDERS_TABLE,
      Key: { orderId },
      UpdateExpression: "SET #status = :status, updatedAt = :updatedAt",
      ExpressionAttributeNames: { "#status": "status" },
      ExpressionAttributeValues: {
        ":status": status,
        ":updatedAt": new Date().toISOString()
      }
    }));
  },
  // Order Items
  async getOrderItems(orderId: string): Promise<OrderItem[]> {
    const res = await ddbDocClient.send(new QueryCommand({
      TableName: ORDER_ITEMS_TABLE,
      IndexName: "OrderIndex",
      KeyConditionExpression: "orderId = :orderId",
      ExpressionAttributeValues: { ":orderId": orderId }
    }));
    return (res.Items as OrderItem[]) || [];
  },
  async createOrderItem(item: OrderItem): Promise<void> {
    await ddbDocClient.send(new PutCommand({ TableName: ORDER_ITEMS_TABLE, Item: item }));
  }
};

export const CartRepository = {
  async getCart(userId: string): Promise<CartItem[]> {
    const res = await ddbDocClient.send(new QueryCommand({
      TableName: CART_TABLE,
      KeyConditionExpression: "userId = :userId",
      ExpressionAttributeValues: { ":userId": userId }
    }));
    return (res.Items as CartItem[]) || [];
  },
  async addItem(userId: string, productId: string, quantity: number): Promise<void> {
    const addedAt = new Date().toISOString();
    await ddbDocClient.send(new PutCommand({
      TableName: CART_TABLE,
      Item: { userId, productId, quantity, addedAt }
    }));
  },
  async removeItem(userId: string, productId: string): Promise<void> {
    await ddbDocClient.send(new DeleteCommand({
      TableName: CART_TABLE,
      Key: { userId, productId }
    }));
  },
  async clearCart(userId: string): Promise<void> {
    const items = await this.getCart(userId);
    for (const item of items) {
      await this.removeItem(userId, item.productId);
    }
  }
};

export const WishlistRepository = {
  async getWishlist(userId: string): Promise<WishlistItem[]> {
    const res = await ddbDocClient.send(new QueryCommand({
      TableName: WISHLIST_TABLE,
      KeyConditionExpression: "userId = :userId",
      ExpressionAttributeValues: { ":userId": userId }
    }));
    return (res.Items as WishlistItem[]) || [];
  },
  async addItem(userId: string, productId: string): Promise<void> {
    const addedAt = new Date().toISOString();
    await ddbDocClient.send(new PutCommand({
      TableName: WISHLIST_TABLE,
      Item: { userId, productId, addedAt }
    }));
  },
  async removeItem(userId: string, productId: string): Promise<void> {
    await ddbDocClient.send(new DeleteCommand({
      TableName: WISHLIST_TABLE,
      Key: { userId, productId }
    }));
  }
};

export const ReviewsRepository = {
  async listByProduct(productId: string): Promise<Review[]> {
    const res = await ddbDocClient.send(new QueryCommand({
      TableName: REVIEWS_TABLE,
      IndexName: "ProductIndex",
      KeyConditionExpression: "productId = :productId",
      ExpressionAttributeValues: { ":productId": productId }
    }));
    return (res.Items as Review[]) || [];
  },
  async createReview(review: Review): Promise<void> {
    await ddbDocClient.send(new PutCommand({ TableName: REVIEWS_TABLE, Item: review }));
  }
};

export const CouponsRepository = {
  async get(code: string): Promise<Coupon | null> {
    const res = await ddbDocClient.send(new GetCommand({ TableName: COUPONS_TABLE, Key: { code: code.toUpperCase() } }));
    return (res.Item as Coupon) || null;
  },
  async list(): Promise<Coupon[]> {
    const res = await ddbDocClient.send(new ScanCommand({ TableName: COUPONS_TABLE }));
    return (res.Items as Coupon[]) || [];
  },
  async upsert(coupon: Coupon): Promise<void> {
    coupon.code = coupon.code.toUpperCase();
    await ddbDocClient.send(new PutCommand({ TableName: COUPONS_TABLE, Item: coupon }));
  },
  async incrementUsedCount(code: string): Promise<void> {
    await ddbDocClient.send(new UpdateCommand({
      TableName: COUPONS_TABLE,
      Key: { code: code.toUpperCase() },
      UpdateExpression: "ADD usedCount :inc",
      ExpressionAttributeValues: { ":inc": 1 }
    }));
  }
};

export const InventoryRepository = {
  async get(productId: string): Promise<Inventory | null> {
    const res = await ddbDocClient.send(new GetCommand({ TableName: INVENTORY_TABLE, Key: { productId } }));
    return (res.Item as Inventory) || null;
  },
  async list(): Promise<Inventory[]> {
    const res = await ddbDocClient.send(new ScanCommand({ TableName: INVENTORY_TABLE }));
    return (res.Items as Inventory[]) || [];
  },
  async upsert(inventory: Inventory): Promise<void> {
    await ddbDocClient.send(new PutCommand({ TableName: INVENTORY_TABLE, Item: inventory }));
  },
  async adjustStock(productId: string, qty: number): Promise<void> {
    await ddbDocClient.send(new UpdateCommand({
      TableName: INVENTORY_TABLE,
      Key: { productId },
      UpdateExpression: "SET availableStock = availableStock + :qty, lastUpdated = :now",
      ExpressionAttributeValues: {
        ":qty": qty,
        ":now": new Date().toISOString()
      }
    }));
  }
};

export const NotificationsRepository = {
  async listByUser(userId: string): Promise<Notification[]> {
    const res = await ddbDocClient.send(new QueryCommand({
      TableName: NOTIFICATIONS_TABLE,
      IndexName: "UserIndex",
      KeyConditionExpression: "userId = :userId",
      ExpressionAttributeValues: { ":userId": userId }
    }));
    return (res.Items as Notification[]) || [];
  },
  async createNotification(notification: Notification): Promise<void> {
    await ddbDocClient.send(new PutCommand({ TableName: NOTIFICATIONS_TABLE, Item: notification }));
  },
  async markAsRead(notificationId: string): Promise<void> {
    await ddbDocClient.send(new UpdateCommand({
      TableName: NOTIFICATIONS_TABLE,
      Key: { notificationId },
      UpdateExpression: "SET isRead = :isRead",
      ExpressionAttributeValues: { ":isRead": true }
    }));
  }
};

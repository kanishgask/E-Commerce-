import { APIGatewayProxyHandler } from "aws-lambda";
import { OrdersRepository } from "../../shared/database/repositories.js";
import { apiResponse, parseBody } from "../../shared/middleware/api-helpers.js";
import { EventsPublisher } from "../../shared/events/eventbridge.js";

export const handler: APIGatewayProxyHandler = async (event) => {
  console.log("Payments Event:", JSON.stringify(event, null, 2));
  
  const httpMethod = event.httpMethod;
  
  try {
    if (httpMethod !== "POST") {
      return apiResponse(400, { message: "Unsupported method" });
    }
    
    const body = parseBody(event);
    const { orderId, paymentStatus } = body;
    
    if (!orderId || !paymentStatus) {
      return apiResponse(400, { message: "Missing orderId or paymentStatus" });
    }
    
    const order = await OrdersRepository.get(orderId);
    if (!order) {
      return apiResponse(404, { message: "Order not found" });
    }
    
    if (paymentStatus === "SUCCESS") {
      // 1. Update order status in DynamoDB to PAID
      await OrdersRepository.updateStatus(orderId, "PAID");
      
      // 2. Publish OrderPaid event to EventBridge
      await EventsPublisher.publish({
        source: "com.shopsphere.payments",
        detailType: "OrderPaid",
        detail: {
          orderId,
          userId: order.userId,
          totalAmount: order.totalAmount,
          paymentMethod: order.paymentMethod,
          timestamp: new Date().toISOString()
        }
      });
      
      return apiResponse(200, { message: "Payment processed successfully", orderId, status: "PAID" });
    } else {
      // Mark as cancelled or failed
      await OrdersRepository.updateStatus(orderId, "CANCELLED");
      
      await EventsPublisher.publish({
        source: "com.shopsphere.payments",
        detailType: "OrderCancelled",
        detail: {
          orderId,
          userId: order.userId,
          reason: "Payment failed",
          timestamp: new Date().toISOString()
        }
      });
      
      return apiResponse(200, { message: "Payment failed, order cancelled", orderId, status: "CANCELLED" });
    }
  } catch (error: any) {
    console.error("Payments handler error:", error);
    return apiResponse(500, { message: "Internal Server Error", error: error.message });
  }
};

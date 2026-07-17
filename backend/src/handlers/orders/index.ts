import { APIGatewayProxyHandler } from "aws-lambda";
import { OrdersRepository } from "../../shared/database/repositories.js";
import { apiResponse, getUserId, getUserRole } from "../../shared/middleware/api-helpers.js";

export const handler: APIGatewayProxyHandler = async (event) => {
  console.log("Orders Event:", JSON.stringify(event, null, 2));
  
  const httpMethod = event.httpMethod;
  const pathParameters = event.pathParameters || {};
  const userId = getUserId(event);
  const role = getUserRole(event);
  
  if (!userId) {
    return apiResponse(401, { message: "Unauthorized: User session not found" });
  }
  
  try {
    // GET /orders (list orders)
    if (httpMethod === "GET" && !pathParameters.id) {
      let orders;
      if (role === "Admin") {
        orders = await OrdersRepository.listAll();
      } else {
        orders = await OrdersRepository.listByCustomer(userId);
      }
      return apiResponse(200, orders);
    }
    
    // GET /orders/{id} (single order details with items)
    if (httpMethod === "GET" && pathParameters.id) {
      const order = await OrdersRepository.get(pathParameters.id);
      if (!order) {
        return apiResponse(404, { message: "Order not found" });
      }
      
      // Enforce security boundaries: users can only fetch their own orders (unless admin)
      if (order.userId !== userId && role !== "Admin") {
        return apiResponse(403, { message: "Access Denied: Cannot access other users' orders" });
      }
      
      const items = await OrdersRepository.getOrderItems(pathParameters.id);
      return apiResponse(200, {
        ...order,
        items
      });
    }
    
    return apiResponse(400, { message: "Unsupported route or method" });
  } catch (error: any) {
    console.error("Orders handler error:", error);
    return apiResponse(500, { message: "Internal Server Error", error: error.message });
  }
};

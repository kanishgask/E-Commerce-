import { APIGatewayProxyHandler } from "aws-lambda";
import { NotificationsRepository } from "../../shared/database/repositories.js";
import { apiResponse, parseBody, getUserId } from "../../shared/middleware/api-helpers.js";

export const handler: APIGatewayProxyHandler = async (event) => {
  console.log("Notifications Event:", JSON.stringify(event, null, 2));
  
  const httpMethod = event.httpMethod;
  const pathParameters = event.pathParameters || {};
  const userId = getUserId(event);
  
  if (!userId) {
    return apiResponse(401, { message: "Unauthorized: User session not found" });
  }
  
  try {
    // GET /notifications
    if (httpMethod === "GET") {
      const list = await NotificationsRepository.listByUser(userId);
      return apiResponse(200, list);
    }
    
    // PUT /notifications/{id} (mark as read)
    if (httpMethod === "PUT" && pathParameters.id) {
      await NotificationsRepository.markAsRead(pathParameters.id);
      return apiResponse(200, { message: "Notification marked as read" });
    }
    
    return apiResponse(400, { message: "Unsupported method" });
  } catch (error: any) {
    console.error("Notifications handler error:", error);
    return apiResponse(500, { message: "Internal Server Error", error: error.message });
  }
};

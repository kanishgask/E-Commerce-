import { APIGatewayProxyHandler } from "aws-lambda";
import { WishlistRepository } from "../../shared/database/repositories.js";
import { apiResponse, parseBody, getUserId } from "../../shared/middleware/api-helpers.js";

export const handler: APIGatewayProxyHandler = async (event) => {
  console.log("Wishlist Event:", JSON.stringify(event, null, 2));
  
  const httpMethod = event.httpMethod;
  const queryParameters = event.queryStringParameters || {};
  const userId = getUserId(event);
  
  if (!userId) {
    return apiResponse(401, { message: "Unauthorized: User session not found" });
  }
  
  try {
    // GET /wishlist
    if (httpMethod === "GET") {
      const items = await WishlistRepository.getWishlist(userId);
      return apiResponse(200, items);
    }
    
    // POST /wishlist
    if (httpMethod === "POST") {
      const body = parseBody(event);
      if (!body.productId) {
        return apiResponse(400, { message: "Missing required field: productId" });
      }
      
      await WishlistRepository.addItem(userId, body.productId);
      return apiResponse(200, { message: "Item added to wishlist" });
    }
    
    // DELETE /wishlist
    if (httpMethod === "DELETE") {
      const productId = queryParameters.productId;
      if (!productId) {
        return apiResponse(400, { message: "Missing query parameter: productId" });
      }
      
      await WishlistRepository.removeItem(userId, productId);
      return apiResponse(200, { message: "Item removed from wishlist" });
    }
    
    return apiResponse(400, { message: "Unsupported method" });
  } catch (error: any) {
    console.error("Wishlist handler error:", error);
    return apiResponse(500, { message: "Internal Server Error", error: error.message });
  }
};

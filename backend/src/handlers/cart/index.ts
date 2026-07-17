import { APIGatewayProxyHandler } from "aws-lambda";
import { CartRepository } from "../../shared/database/repositories.js";
import { apiResponse, parseBody, getUserId } from "../../shared/middleware/api-helpers.js";

export const handler: APIGatewayProxyHandler = async (event) => {
  console.log("Cart Event:", JSON.stringify(event, null, 2));
  
  const httpMethod = event.httpMethod;
  const queryParameters = event.queryStringParameters || {};
  const userId = getUserId(event);
  
  if (!userId) {
    return apiResponse(401, { message: "Unauthorized: User session not found" });
  }
  
  try {
    // GET /cart
    if (httpMethod === "GET") {
      const items = await CartRepository.getCart(userId);
      return apiResponse(200, items);
    }
    
    // POST /cart
    if (httpMethod === "POST") {
      const body = parseBody(event);
      if (!body.productId || body.quantity === undefined) {
        return apiResponse(400, { message: "Missing required fields: productId and quantity" });
      }
      
      await CartRepository.addItem(userId, body.productId, Number(body.quantity));
      return apiResponse(200, { message: "Cart item updated successfully" });
    }
    
    // DELETE /cart (deletes one item or clears cart)
    if (httpMethod === "DELETE") {
      const productId = queryParameters.productId;
      
      if (productId) {
        // Delete single item
        await CartRepository.removeItem(userId, productId);
        return apiResponse(200, { message: "Item removed from cart" });
      } else {
        // Clear entire cart
        await CartRepository.clearCart(userId);
        return apiResponse(200, { message: "Cart cleared successfully" });
      }
    }
    
    return apiResponse(400, { message: "Unsupported method" });
  } catch (error: any) {
    console.error("Cart handler error:", error);
    return apiResponse(500, { message: "Internal Server Error", error: error.message });
  }
};

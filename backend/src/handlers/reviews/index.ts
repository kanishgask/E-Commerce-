import { APIGatewayProxyHandler } from "aws-lambda";
import { ReviewsRepository, ProductsRepository } from "../../shared/database/repositories.js";
import { apiResponse, parseBody, getUserId, getUserRole } from "../../shared/middleware/api-helpers.js";
import { EventsPublisher } from "../../shared/events/eventbridge.js";
import { v4 as uuidv4 } from "uuid";

export const handler: APIGatewayProxyHandler = async (event) => {
  console.log("Reviews Event:", JSON.stringify(event, null, 2));
  
  const httpMethod = event.httpMethod;
  const queryParameters = event.queryStringParameters || {};
  
  try {
    // GET /reviews?productId=xxx
    if (httpMethod === "GET") {
      const productId = queryParameters.productId;
      if (!productId) {
        return apiResponse(400, { message: "Missing query parameter: productId" });
      }
      const reviews = await ReviewsRepository.listByProduct(productId);
      return apiResponse(200, reviews);
    }
    
    // POST /reviews
    if (httpMethod === "POST") {
      const userId = getUserId(event);
      if (!userId) {
        return apiResponse(401, { message: "Unauthorized: User session not found" });
      }
      
      const body = parseBody(event);
      const { productId, rating, comment, userName } = body;
      
      if (!productId || !rating || !comment) {
        return apiResponse(400, { message: "Missing required attributes: productId, rating, comment" });
      }
      
      const product = await ProductsRepository.get(productId);
      if (!product) {
        return apiResponse(404, { message: "Product not found" });
      }
      
      const reviewId = uuidv4();
      const review = {
        reviewId,
        productId,
        userId,
        userName: userName || "Anonymous Customer",
        rating: Number(rating),
        comment,
        createdAt: new Date().toISOString()
      };
      
      await ReviewsRepository.createReview(review);
      
      // Update average ratings on the product
      const reviewsList = await ReviewsRepository.listByProduct(productId);
      const totalRatings = reviewsList.reduce((acc, r) => acc + r.rating, 0);
      product.ratings = Number((totalRatings / reviewsList.length).toFixed(1));
      product.reviewCount = reviewsList.length;
      await ProductsRepository.upsert(product);
      
      // Publish event
      await EventsPublisher.publish({
        source: "com.shopsphere.reviews",
        detailType: "ReviewSubmitted",
        detail: {
          reviewId,
          productId,
          rating,
          userId,
          comment
        }
      });
      
      return apiResponse(201, review);
    }
    
    return apiResponse(400, { message: "Unsupported method" });
  } catch (error: any) {
    console.error("Reviews handler error:", error);
    return apiResponse(500, { message: "Internal Server Error", error: error.message });
  }
};

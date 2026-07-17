import { APIGatewayProxyHandler } from "aws-lambda";
import { ProductsRepository } from "../../shared/database/repositories.js";
import { apiResponse, parseBody, getUserRole } from "../../shared/middleware/api-helpers.js";
import { v4 as uuidv4 } from "uuid";

export const handler: APIGatewayProxyHandler = async (event) => {
  console.log("Products Event:", JSON.stringify(event, null, 2));
  
  const httpMethod = event.httpMethod;
  const pathParameters = event.pathParameters || {};
  const queryParameters = event.queryStringParameters || {};
  
  try {
    // GET /products
    if (httpMethod === "GET" && !pathParameters.id) {
      const categoryId = queryParameters.categoryId;
      let products;
      
      if (categoryId) {
        products = await ProductsRepository.listByCategory(categoryId);
      } else {
        products = await ProductsRepository.list();
      }
      return apiResponse(200, products);
    }
    
    // GET /products/{id}
    if (httpMethod === "GET" && pathParameters.id) {
      const product = await ProductsRepository.get(pathParameters.id);
      if (!product) {
        return apiResponse(404, { message: "Product not found" });
      }
      return apiResponse(200, product);
    }
    
    // POST /products (Admin Only)
    if (httpMethod === "POST") {
      const role = getUserRole(event);
      if (role !== "Admin") {
        return apiResponse(403, { message: "Access Denied: Administrators only" });
      }
      
      const body = parseBody(event);
      if (!body.name || !body.price) {
        return apiResponse(400, { message: "Missing required attributes: name and price" });
      }
      
      const product = {
        productId: body.productId || uuidv4(),
        categoryId: body.categoryId || "general",
        name: body.name,
        description: body.description || "",
        price: Number(body.price),
        images: body.images || [],
        ratings: body.ratings || 0,
        reviewCount: body.reviewCount || 0,
        stock: body.stock || 0,
        isActive: body.isActive !== undefined ? body.isActive : true,
        createdAt: body.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      await ProductsRepository.upsert(product);
      return apiResponse(201, product);
    }
    
    // DELETE /products/{id} (Admin Only)
    if (httpMethod === "DELETE" && pathParameters.id) {
      const role = getUserRole(event);
      if (role !== "Admin") {
        return apiResponse(403, { message: "Access Denied: Administrators only" });
      }
      
      await ProductsRepository.delete(pathParameters.id);
      return apiResponse(200, { message: "Product deleted successfully" });
    }
    
    return apiResponse(400, { message: "Unsupported route or method" });
  } catch (error: any) {
    console.error("Products handler error:", error);
    return apiResponse(500, { message: "Internal Server Error", error: error.message });
  }
};

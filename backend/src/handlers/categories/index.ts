import { APIGatewayProxyHandler } from "aws-lambda";
import { CategoriesRepository } from "../../shared/database/repositories.js";
import { apiResponse, parseBody, getUserRole } from "../../shared/middleware/api-helpers.js";
import { v4 as uuidv4 } from "uuid";

export const handler: APIGatewayProxyHandler = async (event) => {
  console.log("Categories Event:", JSON.stringify(event, null, 2));
  
  const httpMethod = event.httpMethod;
  const pathParameters = event.pathParameters || {};
  
  try {
    // GET /categories
    if (httpMethod === "GET") {
      const categories = await CategoriesRepository.list();
      return apiResponse(200, categories);
    }
    
    // POST /categories (Admin Only)
    if (httpMethod === "POST") {
      const role = getUserRole(event);
      if (role !== "Admin") {
        return apiResponse(403, { message: "Access Denied: Administrators only" });
      }
      
      const body = parseBody(event);
      if (!body.name) {
        return apiResponse(400, { message: "Missing required attributes: name" });
      }
      
      const category = {
        categoryId: body.categoryId || uuidv4(),
        name: body.name,
        description: body.description || "",
        slug: body.slug || body.name.toLowerCase().replace(/[^a-z0-9]/g, "-"),
        image: body.image || "",
        createdAt: new Date().toISOString(),
      };
      
      await CategoriesRepository.upsert(category);
      return apiResponse(201, category);
    }
    
    // DELETE /categories/{id} (Admin Only)
    if (httpMethod === "DELETE" && pathParameters.id) {
      const role = getUserRole(event);
      if (role !== "Admin") {
        return apiResponse(403, { message: "Access Denied: Administrators only" });
      }
      
      await CategoriesRepository.delete(pathParameters.id);
      return apiResponse(200, { message: "Category deleted successfully" });
    }
    
    return apiResponse(400, { message: "Unsupported route or method" });
  } catch (error: any) {
    console.error("Categories handler error:", error);
    return apiResponse(500, { message: "Internal Server Error", error: error.message });
  }
};

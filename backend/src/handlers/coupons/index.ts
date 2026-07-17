import { APIGatewayProxyHandler } from "aws-lambda";
import { CouponsRepository } from "../../shared/database/repositories.js";
import { apiResponse, parseBody, getUserRole } from "../../shared/middleware/api-helpers.js";

export const handler: APIGatewayProxyHandler = async (event) => {
  console.log("Coupons Event:", JSON.stringify(event, null, 2));
  
  const httpMethod = event.httpMethod;
  const pathParameters = event.pathParameters || {};
  const queryParameters = event.queryStringParameters || {};
  const role = getUserRole(event);
  
  try {
    // GET /coupons (or get by code)
    if (httpMethod === "GET") {
      const code = queryParameters.code;
      if (code) {
        const coupon = await CouponsRepository.get(code);
        if (!coupon) {
          return apiResponse(404, { message: "Coupon not found" });
        }
        return apiResponse(200, coupon);
      }
      
      // Admin only: list all coupons
      if (role !== "Admin") {
        return apiResponse(403, { message: "Access Denied: Administrators only" });
      }
      
      const coupons = await CouponsRepository.list();
      return apiResponse(200, coupons);
    }
    
    // POST /coupons (Admin Only)
    if (httpMethod === "POST") {
      if (role !== "Admin") {
        return apiResponse(403, { message: "Access Denied: Administrators only" });
      }
      
      const body = parseBody(event);
      if (!body.code || !body.discountType || body.discountValue === undefined) {
        return apiResponse(400, { message: "Missing required attributes: code, discountType, discountValue" });
      }
      
      const coupon = {
        code: body.code.toUpperCase(),
        discountType: body.discountType,
        discountValue: Number(body.discountValue),
        expirationDate: body.expirationDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        isActive: body.isActive !== undefined ? body.isActive : true,
        maxUses: body.maxUses !== undefined ? Number(body.maxUses) : 100,
        usedCount: body.usedCount !== undefined ? Number(body.usedCount) : 0,
      };
      
      await CouponsRepository.upsert(coupon);
      return apiResponse(201, coupon);
    }
    
    return apiResponse(400, { message: "Unsupported method" });
  } catch (error: any) {
    console.error("Coupons handler error:", error);
    return apiResponse(500, { message: "Internal Server Error", error: error.message });
  }
};

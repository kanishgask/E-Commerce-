import { APIGatewayProxyHandler } from "aws-lambda";
import { OrdersRepository, ProductsRepository } from "../../shared/database/repositories.js";
import { apiResponse, getUserRole } from "../../shared/middleware/api-helpers.js";

export const handler: APIGatewayProxyHandler = async (event) => {
  console.log("Analytics Event:", JSON.stringify(event, null, 2));
  
  const httpMethod = event.httpMethod;
  const role = getUserRole(event);
  
  if (role !== "Admin") {
    return apiResponse(403, { message: "Access Denied: Administrators only" });
  }
  
  try {
    if (httpMethod !== "GET") {
      return apiResponse(400, { message: "Unsupported method" });
    }
    
    // Aggregate order data for dashboard reports
    const orders = await OrdersRepository.listAll();
    const products = await ProductsRepository.list();
    
    const paidOrders = orders.filter(o => o.status === "PAID" || o.status === "SHIPPED" || o.status === "DELIVERED");
    
    const totalRevenue = paidOrders.reduce((acc, o) => acc + o.totalAmount, 0);
    const totalOrdersCount = orders.length;
    const averageOrderValue = paidOrders.length > 0 ? Number((totalRevenue / paidOrders.length).toFixed(2)) : 0;
    
    // Group orders by month/date for sales graphs
    const salesOverTime: Record<string, number> = {};
    paidOrders.forEach(o => {
      const date = o.createdAt.substring(0, 10); // YYYY-MM-DD
      salesOverTime[date] = (salesOverTime[date] || 0) + o.totalAmount;
    });
    
    const formattedSalesOverTime = Object.keys(salesOverTime)
      .sort()
      .map(date => ({
        date,
        sales: salesOverTime[date]
      }));
      
    // Count inventory health
    let lowStockCount = 0;
    products.forEach(p => {
      if (p.stock <= 5) lowStockCount++;
    });
    
    return apiResponse(200, {
      summary: {
        totalRevenue,
        totalOrdersCount,
        averageOrderValue,
        lowStockCount,
      },
      salesOverTime: formattedSalesOverTime.slice(-30), // Last 30 active days
    });
    
  } catch (error: any) {
    console.error("Analytics handler error:", error);
    return apiResponse(500, { message: "Internal Server Error", error: error.message });
  }
};

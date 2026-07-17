import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";

export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type,Authorization,X-Api-Key",
  "Access-Control-Allow-Methods": "OPTIONS,GET,POST,PUT,DELETE",
  "Access-Control-Allow-Credentials": "true",
};

export function apiResponse(statusCode: number, body: any): APIGatewayProxyResult {
  return {
    statusCode,
    headers: corsHeaders,
    body: JSON.stringify(body),
  };
}

export function parseBody(event: APIGatewayProxyEvent): any {
  if (!event.body) return {};
  try {
    return JSON.parse(event.body);
  } catch (error) {
    console.error("Failed to parse request body:", error);
    return {};
  }
}

export function getUserId(event: APIGatewayProxyEvent): string | null {
  // Extract userId from Cognito authorizer claims
  const authorizer = event.requestContext.authorizer;
  if (!authorizer || !authorizer.claims) {
    return null;
  }
  return authorizer.claims.sub || authorizer.claims.username || null;
}

export function getUserRole(event: APIGatewayProxyEvent): "Customer" | "Admin" {
  const authorizer = event.requestContext.authorizer;
  if (!authorizer || !authorizer.claims) {
    return "Customer";
  }
  return (authorizer.claims["custom:role"] as "Customer" | "Admin") || "Customer";
}

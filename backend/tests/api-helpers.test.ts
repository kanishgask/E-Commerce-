import { apiResponse, parseBody, getUserId, getUserRole } from "../src/shared/middleware/api-helpers.js";
import { APIGatewayProxyEvent } from "aws-lambda";

describe("API Middleware Helpers Unit Tests", () => {
  
  test("apiResponse formats status code, CORS headers, and serializes body", () => {
    const bodyPayload = { message: "Success", items: [1, 2, 3] };
    const response = apiResponse(200, bodyPayload);
    
    expect(response.statusCode).toBe(200);
    expect(response.headers).toBeDefined();
    expect(response.headers?.["Access-Control-Allow-Origin"]).toBe("*");
    expect(response.body).toBe(JSON.stringify(bodyPayload));
  });

  test("parseBody extracts JSON safely or returns empty object on error", () => {
    const validEvent = { body: '{"productId": "prod-1", "quantity": 2}' } as APIGatewayProxyEvent;
    const invalidEvent = { body: "invalid-json" } as APIGatewayProxyEvent;
    const emptyEvent = { body: null } as APIGatewayProxyEvent;

    expect(parseBody(validEvent)).toEqual({ productId: "prod-1", quantity: 2 });
    expect(parseBody(invalidEvent)).toEqual({});
    expect(parseBody(emptyEvent)).toEqual({});
  });

  test("getUserId returns Cognito sub claims when present", () => {
    const eventWithClaims = {
      requestContext: {
        authorizer: {
          claims: {
            sub: "user-uuid-1234",
            email: "user@domain.com",
          },
        },
      },
    } as unknown as APIGatewayProxyEvent;

    const eventWithoutClaims = {
      requestContext: {},
    } as unknown as APIGatewayProxyEvent;

    expect(getUserId(eventWithClaims)).toBe("user-uuid-1234");
    expect(getUserId(eventWithoutClaims)).toBeNull();
  });

  test("getUserRole returns Admin or Customer role from Cognito custom claims", () => {
    const adminEvent = {
      requestContext: {
        authorizer: {
          claims: {
            "custom:role": "Admin",
          },
        },
      },
    } as unknown as APIGatewayProxyEvent;

    const customerEvent = {
      requestContext: {
        authorizer: {
          claims: {
            "custom:role": "Customer",
          },
        },
      },
    } as unknown as APIGatewayProxyEvent;

    const defaultEvent = {
      requestContext: {},
    } as unknown as APIGatewayProxyEvent;

    expect(getUserRole(adminEvent)).toBe("Admin");
    expect(getUserRole(customerEvent)).toBe("Customer");
    expect(getUserRole(defaultEvent)).toBe("Customer");
  });
});

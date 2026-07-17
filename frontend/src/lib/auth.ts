import {
  CognitoUserPool,
  CognitoUserAttribute,
  CognitoUser,
  AuthenticationDetails,
  CognitoUserSession,
} from "amazon-cognito-identity-js";

const poolData = {
  UserPoolId: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID || "",
  ClientId: process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID || "",
};

// Create the User Pool object safely (handling SSR)
const userPool = typeof window !== "undefined" ? new CognitoUserPool(poolData) : null;

export interface CognitoUserInfo {
  userId: string;
  email: string;
  name: string;
  role: "Customer" | "Admin";
  token?: string;
}

export const authService = {
  getUserPool(): CognitoUserPool | null {
    return userPool;
  },

  signUp(email: string, name: string, password: string): Promise<unknown> {
    return new Promise((resolve, reject) => {
      if (!userPool) return reject(new Error("User Pool not initialized"));

      const attributeList: CognitoUserAttribute[] = [
        new CognitoUserAttribute({ Name: "email", Value: email }),
        new CognitoUserAttribute({ Name: "name", Value: name }),
        new CognitoUserAttribute({ Name: "custom:role", Value: "Customer" }), // default role
      ];

      userPool.signUp(email, password, attributeList, [], (err, result) => {
        if (err) {
          reject(err);
        } else {
          resolve(result);
        }
      });
    });
  },

  confirmSignUp(email: string, code: string): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!userPool) return reject(new Error("User Pool not initialized"));

      const userData = { Username: email, Pool: userPool };
      const cognitoUser = new CognitoUser(userData);

      cognitoUser.confirmRegistration(code, true, (err, result) => {
        if (err) {
          reject(err);
        } else {
          resolve(result as string);
        }
      });
    });
  },

  resendConfirmationCode(email: string): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!userPool) return reject(new Error("User Pool not initialized"));

      const userData = { Username: email, Pool: userPool };
      const cognitoUser = new CognitoUser(userData);

      cognitoUser.resendConfirmationCode((err, result) => {
        if (err) {
          reject(err);
        } else {
          resolve(result as string);
        }
      });
    });
  },

  signIn(email: string, password: string): Promise<CognitoUserInfo> {
    return new Promise((resolve, reject) => {
      if (!userPool) return reject(new Error("User Pool not initialized"));

      const authDetails = new AuthenticationDetails({
        Username: email,
        Password: password,
      });

      const userData = { Username: email, Pool: userPool };
      const cognitoUser = new CognitoUser(userData);

      cognitoUser.authenticateUser(authDetails, {
        onSuccess: (session: CognitoUserSession) => {
          const idToken = session.getIdToken();
          const payload = idToken.decodePayload();

          resolve({
            userId: payload.sub,
            email: payload.email,
            name: payload.name || payload.email.split("@")[0],
            role: (payload["custom:role"] as "Customer" | "Admin") || "Customer",
            token: session.getAccessToken().getJwtToken(),
          });
        },
        onFailure: (err) => {
          reject(err);
        },
      });
    });
  },

  signOut(): void {
    if (!userPool) return;
    const cognitoUser = userPool.getCurrentUser();
    if (cognitoUser) {
      cognitoUser.signOut();
    }
  },

  getCurrentUser(): Promise<CognitoUserInfo | null> {
    return new Promise((resolve) => {
      if (!userPool) return resolve(null);

      const cognitoUser = userPool.getCurrentUser();
      if (!cognitoUser) return resolve(null);

      cognitoUser.getSession((err: Error | null, session: CognitoUserSession | null) => {
        if (err || !session || !session.isValid()) {
          resolve(null);
        } else {
          const idToken = session.getIdToken();
          const payload = idToken.decodePayload();

          resolve({
            userId: payload.sub,
            email: payload.email,
            name: payload.name || payload.email.split("@")[0],
            role: (payload["custom:role"] as "Customer" | "Admin") || "Customer",
            token: session.getAccessToken().getJwtToken(),
          });
        }
      });
    });
  },

  forgotPassword(email: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!userPool) return reject(new Error("User Pool not initialized"));

      const userData = { Username: email, Pool: userPool };
      const cognitoUser = new CognitoUser(userData);

      cognitoUser.forgotPassword({
        onSuccess: () => {
          resolve();
        },
        onFailure: (err) => {
          reject(err);
        },
      });
    });
  },

  confirmPassword(email: string, code: string, newPassword: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!userPool) return reject(new Error("User Pool not initialized"));

      const userData = { Username: email, Pool: userPool };
      const cognitoUser = new CognitoUser(userData);

      cognitoUser.confirmPassword(code, newPassword, {
        onSuccess: () => {
          resolve();
        },
        onFailure: (err) => {
          reject(err);
        },
      });
    });
  },
};

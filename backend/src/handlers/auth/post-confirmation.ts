import { PostConfirmationTriggerHandler } from "aws-lambda";
import { UsersRepository } from "../../shared/database/repositories.js";
import { EventsPublisher } from "../../shared/events/eventbridge.js";

export const handler: PostConfirmationTriggerHandler = async (event) => {
  console.log("PostConfirmation Event:", JSON.stringify(event, null, 2));

  const { sub, email, name } = event.request.userAttributes;

  if (event.triggerSource === "PostConfirmation_ConfirmSignUp") {
    try {
      const userRole = "Customer";
      const userName = name || email?.split("@")[0] || "User";
      // Write user to Users DynamoDB table
      await UsersRepository.upsert({
        userId: sub,
        email: email || "",
        name: userName,
        role: userRole,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      console.log(`Successfully provisioned user ${sub} in database.`);

      // Publish UserRegistered event to EventBridge
      await EventsPublisher.publish({
        source: "com.shopsphere.auth",
        detailType: "UserRegistered",
        detail: {
          userId: sub,
          email: email || "",
          name: userName,
          role: userRole,
        },
      });
      console.log(`Successfully published UserRegistered event for ${sub}.`);
    } catch (error) {
      console.error(`Error provisioning user ${sub} in database:`, error);
      throw error;
    }
  }

  return event;
};

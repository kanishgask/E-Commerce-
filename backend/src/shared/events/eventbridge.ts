import { EventBridgeClient, PutEventsCommand } from "@aws-sdk/client-eventbridge";

const region = process.env.AWS_REGION || "us-east-1";
const eventBridge = new EventBridgeClient({ region });
const EVENT_BUS_NAME = process.env.EVENT_BUS_NAME || "shopsphere-event-bus";

export interface CustomEvent {
  detailType: string;
  source: string;
  detail: Record<string, any>;
}

export const EventsPublisher = {
  async publish(event: CustomEvent): Promise<void> {
    try {
      const command = new PutEventsCommand({
        Entries: [
          {
            Source: event.source,
            DetailType: event.detailType,
            Detail: JSON.stringify(event.detail),
            EventBusName: EVENT_BUS_NAME,
            Time: new Date(),
          },
        ],
      });
      const response = await eventBridge.send(command);
      console.log("EventBridge publish response:", JSON.stringify(response, null, 2));
      if (response.FailedEntryCount && response.FailedEntryCount > 0) {
        console.error("Some EventBridge entries failed to publish:", response.Entries);
      }
    } catch (error) {
      console.error("Error publishing to EventBridge:", error);
      throw error;
    }
  },
};

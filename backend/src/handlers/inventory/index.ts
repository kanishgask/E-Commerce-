import { SQSHandler } from "aws-lambda";
import { InventoryRepository, ProductsRepository } from "../../shared/database/repositories.js";
import { EventsPublisher } from "../../shared/events/eventbridge.js";

export const handler: SQSHandler = async (event) => {
  console.log("Inventory SQS Event:", JSON.stringify(event, null, 2));

  for (const record of event.Records) {
    try {
      // SQS message body contains EventBridge event structure
      const body = JSON.parse(record.body);
      const detail = body.detail;

      if (!detail || !detail.items) {
        console.warn("Skipping SQS record: missing order items detail", record.messageId);
        continue;
      }

      console.log(`Processing stock allocation for Order: ${detail.orderId}`);

      for (const item of detail.items) {
        // Adjust product stock in Inventory Table (subtract quantity)
        await InventoryRepository.adjustStock(item.productId, -item.quantity);
        
        // Also update product stock count in Products table for catalog synchronization
        const product = await ProductsRepository.get(item.productId);
        if (product) {
          product.stock = Math.max(0, product.stock - item.quantity);
          await ProductsRepository.upsert(product);
        }

        console.log(`Allocated ${item.quantity} units for product ${item.productId}`);
      }

      // Publish InventoryUpdated event to EventBridge
      await EventsPublisher.publish({
        source: "com.shopsphere.inventory",
        detailType: "InventoryUpdated",
        detail: {
          orderId: detail.orderId,
          items: detail.items,
          timestamp: new Date().toISOString()
        }
      });

    } catch (error) {
      console.error(`Error processing inventory update for SQS record ${record.messageId}:`, error);
      // Throwing error allows SQS to retry the message based on visibility timeout / DLQ configurations
      throw error;
    }
  }
};

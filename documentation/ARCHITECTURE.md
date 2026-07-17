# ShopSphere Cloud - System Architecture

ShopSphere Cloud is designed using 100% serverless, event-driven architecture components following AWS Well-Architected Framework best practices.

---

## System Workflow Diagram

```mermaid
graph TD
    Client[Next.js Frontend] -->|REST Calls| APIGW[API Gateway]
    Client -->|Social/SRP Auth| Cognito[Amazon Cognito]
    
    APIGW -->|Cognito User Pool Auth| APIGW
    APIGW -->|Trigger Lambda| Lambda[Node.js API Lambdas]
    
    Lambda -->|Read/Write| DynamoDB[(DynamoDB Multi-Table)]
    Lambda -->|Publish Event| EventBridge[EventBridge Custom Bus]
    
    EventBridge -->|Rule 1| SNS[SNS Topics]
    EventBridge -->|Rule 2| SQS[SQS Queues]
    
    SQS -->|Consume SQS Message| AsyncLambdas[Async Lambdas: Inventory, Invoice, Emails]
```

---

## AWS Services Design Rationale

### 1. Amazon Cognito User Pool
- **Purpose**: Authenticates clients and issues JSON Web Tokens (JWTs).
- **Custom Attributes**: Contains a `custom:role` attribute determining permissions ("Customer" vs "Admin").
- **Post Confirmation Trigger**: Captures verified email signups, triggers a Lambda to provision a matching document in the `Users` DynamoDB table, and emits a `UserRegistered` event.

### 2. API Gateway REST API
- **Purpose**: Exposes regional HTTP boundaries to the Next.js client.
- **Authorizers**: Uses a custom Cognito User Pool authorizer ensuring only authenticated requests access cart, wishlist, profile, and order resources.

### 3. DynamoDB Tables
- Multi-table design utilizing `PAY_PER_REQUEST` billing for automatic scale-to-zero.
- **Global Secondary Indexes (GSIs)**:
  - `CategoryIndex` on Products (query products by category).
  - `UserIndex` on Orders (retrieve order history).
  - `OrderIndex` on OrderItems (list items for a transaction).
  - `ProductIndex` on Reviews (query reviews for a catalog item).

### 4. Amazon EventBridge
- **Purpose**: Acts as the central event bus (`shopsphere-event-bus`) enabling decoupled communications.
- **Event Mappings**:
  - `UserRegistered` (from auth confirmation) -> triggers SNS Welcome Email.
  - `OrderCreated` (from checkout Lambda) -> places messages onto SQS `inventory-queue` and SQS `email-queue`.
  - `OrderPaid` (from payment hook) -> routes messages to SQS `invoice-queue` and SQS `analytics-queue`.

### 5. Amazon SQS & Dead Letter Queues (DLQs)
- Decouples downstream tasks (like generating invoices or updating analytics) from HTTP checkout times.
- DLQs capture message processing failures after 3 attempts, facilitating system audit logs and debugging.

# ShopSphere Cloud
> "The Future of Cloud Native Shopping"

ShopSphere Cloud is a production-ready, highly interactive, and visually stunning serverless eCommerce platform built using Next.js 15 (App Router), TypeScript, and AWS Serverless services (Cognito, DynamoDB, API Gateway, S3, EventBridge, SQS, and SNS), provisioned using Serverless Framework.

---

## Folder Structure

```
ShopSphere-Cloud/
├── backend/
│   ├── src/
│   │   ├── handlers/               # Lambda Function Handlers
│   │   └── shared/                 # Shared Library & Core Middlewares
│   ├── tests/                      # Jest API & Middleware Unit Tests
│   ├── serverless.yml              # Serverless Framework Config (IaC)
│   ├── package.json
│   └── tsconfig.json
├── frontend/                       # Next.js 15 App Router Frontend
│   ├── src/
│   │   ├── app/                    # Navigation pages & providers
│   │   ├── components/             # Reusable UI layouts & interactive panels
│   │   ├── context/                # Global Auth context wrappers
│   │   └── lib/                    # Client Cognito services
│   └── package.json
├── documentation/                  # Architecture specifications
│   └── ARCHITECTURE.md
└── README.md
```

---

## Getting Started

### 1. Backend Compilations & local checks
To configure backend types and compile check handlers:
```bash
cd backend
npm install
npm run build
```

### 2. Frontend Configuration & Execution
The Next.js 15 App Router client connects directly to your deployed AWS Cognito User Pool and API Gateway endpoints.
Create `frontend/.env.local` with the following variables matching your stack output:
```env
NEXT_PUBLIC_COGNITO_USER_POOL_ID=us-east-1_xxxxxx
NEXT_PUBLIC_COGNITO_CLIENT_ID=xxxxxxxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_API_GATEWAY_URL=https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com/dev
```

Run Next.js locally:
```bash
cd frontend
npm install
npm run dev
```

---

## Serverless Framework Infrastructure Deployment

Ensure you have your AWS CLI credentials configured (`aws configure`) and the Serverless CLI installed globally:
```bash
npm install -g serverless
```

### Steps:
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Deploy the stack to AWS:
   ```bash
   serverless deploy --stage dev
   ```

3. Note the generated endpoints, user pools, and client IDs from the terminal output to configure your frontend `.env.local` variables.

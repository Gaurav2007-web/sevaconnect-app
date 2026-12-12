# SevaConnect — AI-Powered Hyperlocal Home Services Platform

- **Hackathon Category:** `#commercial-potential` (AWS Amplify your Ideas Competition)
- **Live Web App (AWS Amplify):** https://main.d2xijtshkelpfh.amplifyapp.com
- **Demo Video Walkthrough:** https://youtu.be/T-aYQIJNup0
- **GitHub Repository:** https://github.com/Gaurav2007-web/sevaconnect-app

## Overview
**SevaConnect** connects households in Tier-2 and Tier-3 Indian cities with KYC-verified local electricians, plumbers, AC mechanics, and appliance technicians using a transparent **₹50 flat platform convenience fee**—eliminating 25%–35% aggregator commissions, unverified service quality, and emergency booking delays.

## Key Commercial & AI Features
- **Smart AI Problem Diagnosis & Pro Matching (AWS Lambda):** Describe household issues in plain English or Hinglish (e.g., *"AC pani tapak raha hai"*) to get instant serverless root-cause diagnosis, repair cost estimates, and 1-click booking with top-rated local specialists.
- **Amazon S3 Photo Diagnostics & Technician KYC:** Customers upload appliance issue photos during booking and technicians onboard via *Join as Pro* by uploading trade certificates directly to **Amazon S3**.
- **60-Min Emergency Express & Dynamic Surge Pricing:** Priority dispatch mode for urgent household repairs with real-time slot urgency calculation.
- **Promo Code Engine (`FIRST50`) & Instant GST Invoice:** Server-side promo validation via AWS Lambda alongside downloadable customer GST receipts.
- **4-Digit Service OTP & Real-Time DynamoDB Persistence:** End-to-end job verification before completion, updating booking status and live marketplace KPIs in **Amazon DynamoDB**.
- **Live Revenue Analytics:** Real-time GMV, category demand breakdown, platform fee tracking, and Pro SaaS subscription metrics.

## AWS Serverless Architecture
- **Frontend & CI/CD:** React 19, Vite, TypeScript, and **AWS Amplify Hosting & Gen 2** (`us-west-1`).
- **Authentication:** **Amazon Cognito User Pools** (email registration and 6-digit OTP verification).
- **Database & API:** **AWS AppSync GraphQL API** backed by **Amazon DynamoDB** (`ServiceProvider` and `Booking` models).
- **Media & KYC Storage:** **Amazon S3** (`issue-photos/` and `kyc-docs/`).
- **Serverless Compute:** **AWS Lambda** (`Node.js/TypeScript`) for AI diagnosis, promo validation, and 4-digit OTP generation.

## License
This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

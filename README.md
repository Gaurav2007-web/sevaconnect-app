# 🛠️ SevaConnect — Hyperlocal Home Services Marketplace

[![AWS Amplify](https://img.shields.io/badge/Hosted_on-AWS_Amplify-FF9900?style=for-the-badge&logo=amazon-aws&logoColor=white)](https://aws.amazon.com/amplify/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Fast_Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Hackathon](https://img.shields.io/badge/AWS_Builder_Center-Commercial_Potential-232F3E?style=for-the-badge)](https://community.aws/)

**SevaConnect** is a hyperlocal on-demand home services marketplace built for the **AWS Builder Center: Amplify Your Ideas Hackathon** under the **Commercial Potential (`#commercial-potential`)** category. It bridges the trust, discovery, and pricing-transparency gap between households in Tier-2/Tier-3 Indian cities and verified local service technicians.

---

## 🚀 Live Links & Demo
- **Live Application (AWS Amplify):** [https://main.d2xijtshkelpfh.amplifyapp.com](https://main.d2xijtshkelpfh.amplifyapp.com)
- **Demo Video (YouTube):** [Watch SevaConnect Demo](https://youtu.be/mo3oP2XKcic)
- **GitHub Repository:** [Gaurav2007-web/sevaconnect-app](https://github.com/Gaurav2007-web/sevaconnect-app)

---

## 💡 Problem & Commercial Solution

### The Problem
In Tier-2 and Tier-3 cities (such as Bhopal, Indore, and Jabalpur), finding verified electricians, plumbers, AC technicians, and carpenters relies heavily on unorganized word-of-mouth referrals—leading to unpredictable pricing, delayed arrivals, and zero accountability.

### The SevaConnect Business Model (Unit Economics)
SevaConnect is designed with a clear, self-sustaining B2C + B2B revenue engine:
1. **Zero-Upfront B2B Partner Onboarding:** Local artisans join the platform free of cost via the **Join as Pro** portal, eliminating onboarding friction.
2. **Transparent Per-Booking Commission:** Every completed service booking applies a flat **₹50 platform convenience/commission fee** alongside the technician's upfront base visiting charge.
3. **Live Commercial Metrics Dashboard:** The platform dynamically tracks verified professionals, active service bookings, and real-time platform revenue generated.

---

## ✨ Core Features
- **City & Category Discovery:** Instant search by city and category filtering across *Electrician, Plumber, AC Repair, Carpenter,* and *Home Cleaning*.
- **Instant Slot Booking:** Interactive booking modal with transparent fee breakdown (Base Visiting Charge + ₹50 Platform Fee), address input, and date/time slot selection.
- **Real-Time Bookings Dashboard (`My Bookings`):** Live status tracking of confirmed service appointments with automatic revenue updates.
- **Partner Onboarding Portal (`Join as Pro`):** Self-service registration form that immediately publishes new verified technicians into the live marketplace.

---

## 🏗️ Tech Stack & AWS Architecture
- **Frontend:** React, Vite, Lucide Icons, Responsive Custom CSS
- **Cloud Hosting & CI/CD:** AWS Amplify Hosting connected directly to GitHub (`main` branch) for automated builds and global CDN delivery
- **Monthly Operating Cost:** **$0.00/month** (AWS Amplify Free Tier: 1,000 build minutes & 15 GB bandwidth/month)

---

## 💻 Run Locally

```bash
git clone [https://github.com/Gaurav2007-web/sevaconnect-app.git](https://github.com/Gaurav2007-web/sevaconnect-app.git)
cd sevaconnect-app
npm install
npm run dev
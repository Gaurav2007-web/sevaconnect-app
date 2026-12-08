@'
# SevaConnect — AI-Powered Hyperlocal Home Services Platform

**Hackathon Category:** `#commercial-potential` (AWS Builder Center)  
**Live App (AWS Amplify):** https://main.d2xijtshkelpfh.amplifyapp.com  
**Demo Video:** https://youtu.be/nf82NjPCeA4  
**GitHub Repository:** https://github.com/Gaurav2007-web/sevaconnect-app  

## Overview
SevaConnect connects households in Tier-2 and Tier-3 Indian cities with verified local technicians using a transparent **₹50 flat platform convenience fee**—eliminating high middleman commissions, unverified service quality, and emergency booking delays.

## Commercial & AI Features
- **Smart AI Problem Diagnosis & Pro Matching:** Describe any household issue in natural language to get instant fault estimates and matched local professionals.
- **60-Min Emergency Express & Dynamic Surge Pricing:** Priority dispatch for urgent repairs with real-time slot pricing.
- **Promo Code Engine (`FIRST50`) & GST Invoice Generator:** Instant discount validation and downloadable/printable customer receipts.
- **4-Digit Service OTP & One-Click WhatsApp Confirmation:** End-to-end job verification and instant customer booking alerts.
- **Live Revenue Analytics & Partner Onboarding:** Real-time GMV/commission tracking and instant technician registration ("Join as Pro").

## Tech Stack
- **Frontend:** React, Vite, TypeScript, Tailwind CSS
- **Cloud & Hosting:** AWS Amplify Hosting & AWS Amplify Gen 2 Data Schema
'@ | Set-Content -Path "README.md" -Encoding UTF8

$lines = Get-Content "README.md" | Where-Object { $_.Trim() -ne "@'" -and $_.Trim() -ne "'@" -and -not $_.Trim().StartsWith("'@ |") }
[System.IO.File]::WriteAllLines((Resolve-Path "README.md"), $lines)

git add README.md
git commit -m "Update README with new demo video and commercial features"
git push origin main
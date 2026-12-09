# Loan EMI Calculator (React + Spring Boot)

A full-stack Loan EMI Calculator web application featuring a Spring Boot REST API backend and a React component frontend. It calculates Monthly EMI, Total Interest Payable, and Total Payment with both client-side and server-side input validation.

## Features
- **Inputs:** Loan Amount (₹), Annual Interest Rate (%), and Tenure (Years/Months).
- **Validation:** Real-time frontend validation and Jakarta Bean Validation on the backend.
- **Outputs:** Formatted Monthly EMI, Total Interest, and Total Amount Payable.
- **Currency:** Formatted in Indian Rupees (₹).

## Prerequisites
- Java 17+
- Maven 3.8+
- Node.js 18+

## Running the Backend (Spring Boot)
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Run the application:
   ```bash
   mvn spring-boot:run
   ```
   The API will start on `http://localhost:8080`.

## Running the Frontend (React)
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

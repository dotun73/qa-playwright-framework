# Playwright TypeScript Automation Framework

This project is a UI automation testing framework built using **Playwright** and **TypeScript**.  
It demonstrates end-to-end testing of an e-commerce web application with a focus on clean architecture, maintainability, and real-world QA practices.

---

## Tech Stack

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)

---

## 📁 Project Structure
pages/ # Page Object Models (POM classes)
tests/ # Test specifications
data/ # Test data (users, credentials)
playwright.config.ts

## Test Coverage

This framework covers the following scenarios:

### Functional Tests
- User login with valid credentials
- Add item to cart
- Remove item from cart
- Add multiple items to cart
- Logout functionality

### Negative Tests
- Login with invalid credentials
- Login with locked-out user

---

## Design Patterns Used

### Page Object Model (POM)
All page interactions are separated into reusable classes to improve:
- Maintainability
- Reusability
- Scalability

---

## How to Run This Project

### 1. Install dependencies
npm install
### 2. Install Playwright browsers
npx playwright install
### 3. Run all tests
npx playwright test
### 4. Run tests in headed mode
npx playwright test --headed
### 5. View HTML report
npx playwright show-report

---

## Example Test Scenarios
- User logs in successfully and adds items to cart
- User removes items from cart and verifies empty state
- Locked-out user is prevented from logging in
- Invalid login shows error message
- User completes logout successfully

---

## Reporting
### Playwright HTML reports are generated after test execution and can be viewed using:
npx playwright show-report

---

## Author
Built by Dotun Akinlabi
QA Engineer | Automation Tester

---

## Notes
- This project is built for learning and portfolio purposes
- Demonstrates real-world QA automation structure using Playwright

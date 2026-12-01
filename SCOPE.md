##WRISTTAKER - PROJECT SCOPE

##Required Features

## 1. Customer Account Management
- Customer registration.
- Customer login and authentication.

## 2. Administrator Dashboard
- Administrator login.
- Access to the admin dashboard.

## 3. Product Management
- Add watch products.
- Update watch information.
- Manage prices, images, specifications, and stock.

## 4. Product Browsing
- Display available watches.
- Organize watches by category.
- Display watch product details.
- Show product availability.

## 5. Product Search
- Search by product name.
- Search by brand.
- Search by model.

## 6. Shopping Cart
- Add watches to the cart.
- Modify product quantities.
- Remove products.
- Calculate product subtotals and order totals.

## 7. Checkout and Order Placement
- Collect customer contact information.
- Collect delivery information for home delivery.
- Allow customers to choose home delivery
  or store pickup.
- Support Cash on Delivery (COD) for
  home delivery orders.
- Support cash payment upon store pickup.
- Record the selected payment method.
- Generate a unique order reference number.
- Save customer orders in the system.

## 8. Inventory Management
- Check product stock before accepting orders.
- Update stock after successful order placement.
- Prevent orders exceeding available stock.

## 9. Customer Order Management
- Display customer order history.
- Display current order statuses.

## 10. Administrator Order Management
- View customer orders.
- Update order statuses.
- Manage order records.

##Exclusions (Not Included in the Initial Version)

1. Delivery tracking and live courier location.
2. AI-powered watch recommendations.
3. Virtual watch try-on.
4. Loyalty and rewards programs.
5. Multi-vendor marketplace.
6. Advanced sales analytics.
7. Automatic online payment processing.
8. Integrated online payment gateways.

## Payment Policy
- Home delivery orders support Cash on Delivery (COD).
- Store pickup orders are paid in cash upon collection.
- The system records the selected payment method
  with each customer order.
- Automatic online payment processing is not
  included in the initial version.

## Fulfillment Note
- Home delivery and store pickup were previously
  selected as team-approved options.
- Confirm store pickup with the client before
  finalizing this feature.


## Requirements Traceability Table

| Feature | Story ID | Acceptance Condition |
|---|---|---|
| Administrator Login and Dashboard | US-01 | Given I am on the admin login page, When I enter valid administrator credentials, Then I can access the admin dashboard. |
| Manage Watch Products | US-02 | Given I am logged in to the admin dashboard, When I add a new watch with its required product information, Then the watch is added to the product catalog with its correct details and stock quantity. |
| Customer Registration and Login | US-03 | Given I have a registered customer account, When I enter my correct login credentials, Then I can access my customer account. |
| Browse Watches by Category | US-04 | Given the product catalog contains watches from different categories, When I select a specific watch category, Then the website displays the watches belonging to that category. |
| View Watch Product Details | US-05 | Given I am viewing the watch catalog, When I select a particular watch, Then the website displays its product image, brand, model, price, specifications, and availability. |
| Search Watches | US-06 | Given the product catalog contains a watch with the brand name Seiko, When I enter Seiko in the search bar, Then the website displays matching watches from the product catalog. |
| Shopping Cart | US-07 | Given I am viewing an available watch, When I click the Add to Cart button, Then the selected watch appears in my shopping cart with its correct price, quantity, and subtotal. |
| Checkout and COD Order Recording | US-08 | Given I am logged in and my shopping cart contains available watches, When I provide the required contact and delivery information, select COD, and submit my order, Then the system saves my order with COD as the payment method and displays a unique order reference number. |
| Product Inventory Management | US-09 | Given a watch has an available stock of 5 units, When a customer successfully places an order for 1 unit, Then the available stock is updated to 4 units. |
| Customer Order History and Status | US-10 | Given I am logged in to my customer account and have an existing order, When I open my order history, Then the website displays my order details and current order status. |
| Administrator Order Management | US-11 | Given I am logged in to the admin dashboard and a customer has an existing order, When I update the order status, Then the system saves the new status and displays it in the order records. |


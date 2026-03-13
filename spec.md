# TECH NOVA

## Current State
- Full-stack e-commerce for tech gadgets (Motoko backend + React frontend)
- Products: 8 seeded items across Smartphone, Laptop, Smartwatch, Accessory categories
- Features: Cart (localStorage), Favourites (localStorage), Comparison tool, AI Chatbot, AI Search, Brand navigation, Filter sidebar
- No checkout flow, no product reviews, no order storage
- ProductDetailPage shows product info but no reviews section
- ProductsPage shows products with filter sidebar

## Requested Changes (Diff)

### Add
- **Checkout flow**: Cart drawer → Checkout page with address/payment form → Order confirmation page
- **Order storage**: Backend stores placed orders (customer name, address, items, total, timestamp)
- **Product reviews**: Backend stores reviews per product (reviewer name, rating 1-5, comment, date). Frontend shows reviews on ProductDetailPage with average rating and a form to submit a new review.
- **Expanded product catalog**: Seed 20+ products (5–6 per category) with rich specs, features, and real brand names (Apple, Samsung, Sony, Dell, Lenovo, Xiaomi, OnePlus)
- **Products page**: Show all products prominently in a grid; highlight categories with section headers

### Modify
- **ProductDetailPage**: Add reviews section below specs — show average rating, review count, list of reviews, and a submit-review form
- **CartDrawer**: Add "Proceed to Checkout" button that navigates to /checkout
- **ProductsPage**: Improve product grid layout, add category tabs/filters at top for quick filtering
- **HomePage**: Show product grid section ("Our Products" or "Featured Products") so products are visible on landing

### Remove
- Nothing removed

## Implementation Plan
1. Update Motoko backend: add Review type, Order type, addReview, getReviewsByProduct, placeOrder, getOrders functions. Expand seedProducts to 20+ diverse products.
2. Update frontend backend.d.ts bindings to match new backend.
3. Create CheckoutPage (/checkout): form for name, email, address, payment method (COD/card mock). On submit calls placeOrder, navigates to /order-confirmation.
4. Create OrderConfirmationPage (/order-confirmation): thank you message, order summary.
5. Update CartDrawer: add "Checkout" button linking to /checkout.
6. Update ProductDetailPage: add ReviewsSection component — shows star average, review list, and a form (name, rating, comment) that calls addReview.
7. Update ProductsPage: add category filter tabs, improve grid display.
8. Update HomePage: add "Shop Our Products" section showing 8 featured products grid.
9. Register new routes in App.tsx.

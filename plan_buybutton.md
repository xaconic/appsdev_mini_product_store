> **Important:** Integrate the following feature into the existing Mini PC Components Store **without removing, replacing, redesigning, or breaking any existing functionality, layout, styling, animations, JavaScript logic, or user interactions.** The Buy Now feature should be implemented as an addition only and must match the current design, coding style, and modular architecture of the project.

# Buy Now and Checkout Flow Plan

## 1. Goal

Add a simulated **Buy Now** purchasing experience to the existing Mini PC Components Store. This feature should allow users to purchase a single product directly from its product card by opening a checkout modal, filling out customer information, confirming the purchase, and viewing an order summary.

This feature is a **front-end simulation only** and must not require any backend, database, payment gateway, or real payment integration.

---

# 2. Scope

Add the following features without affecting any existing functionality:

- Buy Now button on every product card
- Checkout modal
- Customer information form
- Quantity selector
- Purchase confirmation flow
- Purchase summary modal
- Success toast notification

The following existing features must continue working exactly as they do now:

- Shopping cart
- Product search
- Category filters
- Product rendering
- Animations
- Navigation
- Responsive layout
- Existing JavaScript functionality

---

# 3. Product Card Update

Each dynamically generated product card should contain:

- Add to Cart button
- Buy Now button

The Buy Now button should:

- Match the existing dark theme
- Use the same visual style as the current buttons
- Include a shopping bag or lightning icon
- Support smooth hover and click animations
- Appear beside the Add to Cart button on desktop
- Stack vertically on smaller screens

---

# 4. Checkout Modal

Clicking the **Buy Now** button should open a modern checkout modal.

Display the selected product information:

- Product Image
- Product Name
- Brand
- Category
- Price
- Quantity Selector
- Order Total

## Customer Information

Include the following required fields:

- Full Name
- Email Address
- Phone Number
- Shipping Address
- Payment Method

## Payment Methods

Provide the following payment options:

- Cash on Delivery (COD)
- GCash
- Maya
- Credit/Debit Card

---

# 5. JavaScript Behavior

## Product Selection

Use the existing products array and retrieve the selected product using its unique product ID.

## Dynamic Rendering

Create reusable functions that dynamically populate the checkout modal using the selected product object.

## Quantity Selector

Allow users to:

- Increase quantity
- Decrease quantity

Rules:

- Minimum quantity is **1**
- If stock information exists, prevent the quantity from exceeding available stock.

Whenever the quantity changes, automatically update:

- Quantity
- Order Total

Calculation:

```js
price * quantity
```

---

# 6. Form Validation

When the user clicks **Confirm Purchase**:

- Validate every required field.
- Prevent submission if any required field is empty.
- Highlight invalid or empty fields.
- Display helpful validation messages beside invalid inputs.
- Keep the checkout modal open until all required fields are completed successfully.

---

# 7. Purchase Confirmation

Once the form passes validation:

- Generate a random order number.
- Display a success toast notification.

Example:

> Thank you for your purchase!

The toast notification should:

- Display a success icon.
- Automatically disappear after approximately 3–5 seconds.
- Not interrupt the user's interaction.

---

# 8. Purchase Summary Modal

After a successful purchase, display a purchase summary modal containing:

- Order Number
- Customer Name
- Purchased Product
- Quantity
- Total Amount
- Payment Method
- Shipping Address
- Date and Time

After confirmation:

- Close the checkout modal.
- Reset the checkout form.
- Return the user to the product section.
- Preserve the existing shopping cart and website state unless intentionally modified.

---

# 9. Reusable Functions

Implement the feature using modular, reusable JavaScript functions that follow the existing project architecture.

Suggested functions:

```js
openBuyNowModal(productId)
renderCheckoutModal(product)
updateOrderTotal()
validateCheckoutForm()
generateOrderNumber()
confirmPurchase()
showPurchaseSummary(orderData)
resetCheckoutForm()
showToast(message)
```

Whenever possible, reuse existing helper functions instead of duplicating logic.

---

# 10. Styling Requirements

The new components must match the existing website.

Use the same:

- Dark navy, black, and bright blue color palette
- Glassmorphism design
- Rounded corners
- Soft shadows
- Responsive spacing
- Typography
- Smooth hover animations
- Existing transition effects

The Buy Now feature should look like it has always been part of the original website.

---

# 11. Responsive Design

## Desktop

- Add to Cart and Buy Now buttons appear side by side.
- Checkout modal is centered with an optimized layout.

## Tablet

- Buttons remain usable with responsive spacing.
- Modal scales proportionally.

## Mobile

- Buttons stack vertically.
- Modal fills most of the screen while remaining scrollable.
- Form inputs remain readable and easy to interact with.

---

# 12. Accessibility

The checkout modal should follow basic accessibility best practices.

Include support for:

- Closing the modal with the **Esc** key.
- Closing the modal by clicking outside the modal (optional).
- Keyboard navigation through all form fields.
- Returning keyboard focus to the Buy Now button after the modal closes.
- Proper button labels and form input labels.

---

# 13. Implementation Order

1. Add the Buy Now button to every dynamically generated product card.
2. Create the checkout modal structure.
3. Style the Buy Now button and checkout modal.
4. Implement modal open and close behavior.
5. Dynamically render the selected product information.
6. Add the quantity selector.
7. Update the total price automatically.
8. Implement checkout form validation.
9. Generate a random order number.
10. Display the success toast notification.
11. Show the purchase summary modal.
12. Reset the checkout form after purchase.
13. Test desktop, tablet, and mobile responsiveness.

---

# 14. Expected Outcome

The website should now include a polished, realistic Buy Now purchasing experience while preserving every existing feature.

The completed feature should:

- Integrate seamlessly into the existing project.
- Match the current UI, animations, and visual style.
- Follow the existing modular JavaScript architecture.
- Demonstrate:
  - Arrays and objects
  - DOM manipulation
  - Event listeners
  - Template literals
  - Conditional statements
  - Form validation
  - Dynamic rendering
  - Reusable JavaScript functions
- Maintain a clean, organized, and beginner-friendly code structure.
- Preserve all existing functionality without removing, replacing, or breaking any part of the current Mini PC Components Store.
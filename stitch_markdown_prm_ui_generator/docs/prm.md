# PRD: Handmade Earphone E-commerce Web App

> **Status:** Draft --- pending confirmation of the five product
> decisions listed in `Open Questions`.
>
> **Note:** The requested filename is `prm.md`. This document uses
> PRD-style structure. It is based on the supplied `product.md` and
> `customer.md`; unresolved decisions are marked as assumptions rather
> than treated as confirmed requirements.

## 1. Product Overview

Build a responsive e-commerce website for handmade, customizable,
wax-cord braided earphones. Customers can browse products, configure an
earphone, add it to a shopping cart, and review the price before placing
an order.

The product includes a microphone and multiple connector options.
Customers can choose the connector, cord color, braiding style, and
decorative charms.

### 1.1 Target Customers

-   Primary segment: students and young adults, approximately 15--25
    years old.
-   Typical budget: approximately THB 100--150 per earphone.
-   Purchase motivation: appearance, fashion, self-expression, and a
    product that feels personal.
-   Main discovery channels: TikTok, Instagram, and recommendations from
    other customers.

### 1.2 Product Value

Customers can create an earphone design that reflects their personal
style while retaining everyday listening and microphone functionality.

### 1.3 Product Constraints and Disclosures

The website should clearly communicate that:

-   The earphones are not waterproof.
-   Each connector type only works with compatible devices; customers
    must select the correct connector.
-   A large number of charms may make the earphones heavier and less
    comfortable.
-   The product is not intended for exercise or activities involving
    frequent vigorous movement.
-   The product is handmade to order.
-   Production takes approximately 4--5 days before shipping.
-   Payment is required before production begins.
-   Cash on delivery is not available.

## 2. Goals and Success Criteria

### 2.1 Goals

1.  Present products and customization choices clearly.
2.  Let customers configure an earphone before adding it to the cart.
3.  Calculate and display the price based on the selected options.
4.  Preserve each configured product's choices in the cart and order.
5.  Make the ordering and price-review process easy to understand.
6.  Provide a data foundation that can later support order and
    production tracking.

### 2.2 Proposed Success Measures

-   Customers can complete the product configuration without assistance.
-   The displayed price matches the configured product's pricing rules.
-   Cart items retain their individual customization details.
-   An order stores a snapshot of the selected options and final price.
-   Customers can identify connector compatibility, production time, and
    payment requirements before ordering.

Numeric targets should be set after the first release and initial usage
data.

## 3. Scope

The requested pages are:

1.  Homepage
2.  Productlist
3.  Productcart
4.  Shoppingcart
5.  Checkprice

**Working interpretation:** `Productcart` means the product
detail/customization page, while `Shoppingcart` means the cart
containing selected items. `Checkprice` means a price review page before
order confirmation. Confirm these definitions before implementation.

### 3.1 MVP In Scope

-   Responsive storefront
-   Product listing and product details
-   Product customization options
-   Dynamic price calculation
-   Add, update, and remove cart items
-   Price summary and order review
-   Supabase persistence for products, options, carts, and orders as
    applicable
-   Deployment on Vercel

### 3.2 Not Yet Confirmed

The following should not be treated as committed MVP scope until
confirmed:

-   Customer registration and login
-   Guest checkout
-   Online payment gateway
-   Uploading payment slips
-   Shipping provider integration and live tracking
-   Reviews and ratings
-   Discount codes
-   Inventory management
-   Admin dashboard and role permissions
-   Notifications by email, SMS, or chat

## 4. Users and Roles

### 4.1 Customer

A customer can browse products, configure an earphone, manage a cart,
and review the price.

### 4.2 Store Administrator --- Proposed

An administrator may need to manage products, option values, prices,
orders, and production status. This role is recommended for a practical
store workflow, but requires confirmation.

## 5. User Journey

1.  Customer opens the Homepage.
2.  Customer browses featured items or opens Productlist.
3.  Customer selects a product.
4.  Customer chooses connector, cord color, braiding style, and charms.
5.  Website validates required choices and recalculates the price.
6.  Customer adds the configured product to Shoppingcart.
7.  Customer reviews quantities, customization details, and subtotal.
8.  Customer opens Checkprice to review the final price and order
    details.
9.  Customer proceeds to order confirmation or payment, depending on the
    checkout approach selected by the store.

## 6. Functional Requirements

### 6.1 Homepage

**Purpose:** Introduce the store and guide customers to products.

Requirements:

-   Display store name, brand message, and primary navigation.
-   Display featured products or product categories.
-   Provide a clear link or call to action to browse products.
-   Explain that products are handmade and customizable.
-   Show key purchase information, including estimated production time
    and advance-payment requirement.
-   Show product-care and compatibility notices in an accessible
    location.
-   Provide access to the shopping cart.

### 6.2 Productlist

**Purpose:** Let customers browse available products.

Requirements:

-   Display products with image, name, base price, and short
    description.
-   Allow customers to open a product detail/customization page.
-   Provide category or filter controls if the catalog grows.
-   Show product availability or made-to-order status where applicable.
-   Avoid displaying unconfirmed stock claims.

### 6.3 Productcart --- Product Detail and Customization

**Purpose:** Let customers configure a product before adding it to the
cart.

Requirements:

-   Display product images, description, base price, and important
    limitations.
-   Provide connector choices, such as Type-C, Lightning, and AUX, only
    where supported by the actual catalog.
-   Provide available cord colors.
-   Provide available braiding styles.
-   Provide decorative charm choices and quantities, subject to
    store-defined limits.
-   Mark required and optional choices.
-   Validate that required choices are selected.
-   Update the displayed price when a price-affecting option changes.
-   Show a summary of the selected configuration.
-   Add the configured item to the cart.
-   Store the selected options with the cart item, not merely against
    the base product.

**Important:** The exact option values, compatibility rules, charm
limits, and price increments must be supplied by the store
administrator.

### 6.4 Shoppingcart

**Purpose:** Let customers review and manage selected configured items.

Requirements:

-   List each cart item with product image/name, selected options,
    quantity, unit price, and line total.
-   Allow quantity changes where appropriate.
-   Allow removal of an item.
-   Recalculate subtotal when cart contents change.
-   Preserve separate configurations as separate cart lines when their
    options differ.
-   Provide a clear action to continue shopping.
-   Provide a clear action to proceed to Checkprice.
-   Persist cart data according to the selected guest/member cart
    strategy.

### 6.5 Checkprice

**Purpose:** Present a clear price and order summary before the customer
confirms.

Requirements:

-   Show all products and their selected customization details.
-   Show item quantities and line totals.
-   Show subtotal.
-   Show shipping fee only when a shipping rule has been configured.
-   Show discounts only if discount functionality is implemented.
-   Show the final total.
-   Clearly state that payment is required before production begins and
    cash on delivery is unavailable.
-   Clearly state the estimated production time of approximately 4--5
    days before shipping.
-   Require customer confirmation of the order details before
    submission.
-   Prevent order submission if required customer or delivery
    information is missing.

**Pricing rule:** The final total must be calculated and validated on
the server. Do not trust a total sent only by the browser.

## 7. Business Rules

1.  Base product prices and option surcharges are managed as data, not
    hard-coded in the UI.
2.  The final item price is derived from the base price plus applicable
    option surcharges.
3.  The order stores a snapshot of the selected options and prices at
    the time of purchase.
4.  Connector compatibility information must be visible before purchase.
5.  Production begins only after payment is received, subject to the
    store's confirmed payment workflow.
6.  Production estimate is approximately 4--5 days before shipping; it
    is not a guaranteed delivery date.
7.  The store does not offer cash on delivery.
8.  Product limitations must be disclosed before the customer confirms
    the order.

## 8. Data Model --- Proposed Supabase Schema

The following is a proposed starting schema. Final columns and
relationships depend on the answers to the open questions.

### 8.1 `products`

  Column        Type                Description
  ------------- ------------------- ----------------------------------
  id            uuid, primary key   Product identifier
  name          text                Product name
  description   text                Product description
  base_price    numeric(10,2)       Base price in THB
  image_url     text, nullable      Main product image
  is_active     boolean             Whether the product is displayed
  created_at    timestamptz         Creation timestamp
  updated_at    timestamptz         Last update timestamp

### 8.2 `product_options`

  Column        Type                Description
  ------------- ------------------- ---------------------------------------------
  id            uuid, primary key   Option identifier
  product_id    uuid, foreign key   Related product
  option_type   text                connector, cord_color, braid_style, charm
  option_name   text                Display name
  price_delta   numeric(10,2)       Additional price
  is_required   boolean             Whether selection is required
  is_active     boolean             Whether option is available
  metadata      jsonb               Additional attributes such as compatibility

### 8.3 `carts` --- If Persistent Server-Side Carts Are Required

  -----------------------------------------------------------------------
  Column                  Type                    Description
  ----------------------- ----------------------- -----------------------
  id                      uuid, primary key       Cart identifier

  user_id                 uuid, nullable          Authenticated customer,
                                                  if accounts are used

  session_id              text, nullable          Guest session
                                                  reference, if guest
                                                  carts are used

  created_at              timestamptz             Creation timestamp

  updated_at              timestamptz             Last update timestamp
  -----------------------------------------------------------------------

### 8.4 `cart_items`

  Column             Type                Description
  ------------------ ------------------- -------------------------------
  id                 uuid, primary key   Cart line identifier
  cart_id            uuid, foreign key   Related cart
  product_id         uuid, foreign key   Selected product
  quantity           integer             Quantity
  selected_options   jsonb               Selected customization values
  unit_price         numeric(10,2)       Calculated unit price
  created_at         timestamptz         Creation timestamp

### 8.5 `customers` --- If Customer Records Are Needed

  Column         Type                Description
  -------------- ------------------- ---------------------
  id             uuid, primary key   Customer identifier
  auth_user_id   uuid, nullable      Supabase Auth user
  full_name      text                Customer name
  phone          text                Contact number
  created_at     timestamptz         Creation timestamp

Collect only customer information necessary for the confirmed checkout
and fulfillment process.

### 8.6 `orders`

  Column              Type                Description
  ------------------- ------------------- ---------------------------------
  id                  uuid, primary key   Order identifier
  customer_id         uuid, nullable      Related customer
  order_number        text, unique        Human-readable order number
  status              text                Order status
  subtotal            numeric(10,2)       Item subtotal
  shipping_fee        numeric(10,2)       Shipping fee
  total               numeric(10,2)       Final total
  customer_snapshot   jsonb               Customer/order contact snapshot
  created_at          timestamptz         Order timestamp

### 8.7 `order_items`

  Column             Type                Description
  ------------------ ------------------- ----------------------------
  id                 uuid, primary key   Order line identifier
  order_id           uuid, foreign key   Related order
  product_id         uuid, nullable      Original product reference
  product_name       text                Product name snapshot
  selected_options   jsonb               Customization snapshot
  quantity           integer             Quantity ordered
  unit_price         numeric(10,2)       Unit price at purchase
  line_total         numeric(10,2)       Line total

### 8.8 `payments` --- If Payment Recording Is In Scope

  Column              Type                Description
  ------------------- ------------------- ----------------------------------------
  id                  uuid, primary key   Payment identifier
  order_id            uuid, foreign key   Related order
  amount              numeric(10,2)       Amount paid
  payment_method      text                Confirmed payment method
  payment_status      text                Pending, submitted, verified, rejected
  payment_reference   text, nullable      Reference or slip storage path
  created_at          timestamptz         Creation timestamp

### 8.9 Relationships

-   One product can have many product options.
-   One cart can have many cart items.
-   One order can have many order items.
-   One order can have payment records, if payment tracking is
    implemented.
-   Customer-to-cart and customer-to-order relationships depend on the
    account/guest checkout decision.

## 9. Technical Architecture

### 9.1 Proposed Stack

-   **Frontend:** Next.js with TypeScript
-   **UI:** Responsive component-based design
-   **Backend services:** Next.js server-side routes/actions as
    appropriate
-   **Database:** Supabase PostgreSQL
-   **Authentication:** Supabase Auth, if accounts are required
-   **Image storage:** Supabase Storage
-   **Hosting and deployment:** Vercel
-   **Source control:** GitHub (recommended)

### 9.2 Environment Configuration

Configure environment variables in local development and Vercel:

-   `NEXT_PUBLIC_SUPABASE_URL`
-   `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or publishable key, depending on
    the Supabase project configuration)
-   `SUPABASE_SERVICE_ROLE_KEY` --- server-only; never expose to browser
    code

Use the current Supabase project key format and SDK guidance when
implementing.

### 9.3 Deployment Outline

1.  Create a Supabase project.
2.  Create database tables, constraints, and indexes.
3.  Configure Row Level Security (RLS) policies.
4.  Create a Next.js application.
5.  Configure Supabase client access.
6.  Add environment variables to Vercel.
7.  Connect the source repository to Vercel.
8.  Deploy and test the production build.
9.  Configure the production domain if available.

## 10. Security and Data Integrity

-   Enable RLS on tables exposed through the Supabase API.
-   Customers must only access their own cart and order data when
    customer accounts are used.
-   Guest access must use a secure server-managed approach; never expose
    unrestricted access to all guest carts or orders.
-   Admin-only operations must be protected by server-side
    authorization.
-   Never expose the Supabase service-role key in client-side code.
-   Validate product IDs, option IDs, quantities, and prices on the
    server.
-   Recalculate prices from trusted database values when creating or
    updating an order.
-   Validate uploaded files if payment-slip upload is implemented.
-   Store only necessary personal data and define a retention policy.

## 11. Non-Functional Requirements

-   Responsive layout for mobile, tablet, and desktop.
-   Clear Thai-language interface, unless other languages are later
    requested.
-   Accessible labels and validation messages for form controls.
-   Useful loading, empty, success, and error states.
-   Product images should be optimized for reasonable loading
    performance.
-   Database operations should handle invalid or stale product options
    safely.
-   Checkout should prevent accidental duplicate order submissions.
-   Production deployment should use HTTPS through the hosting platform.

## 12. Acceptance Criteria

### Homepage

-   Customer can understand what the store sells.
-   Customer can navigate to the product catalog and cart.
-   Important product and purchase conditions are visible.

### Productlist

-   Active products are displayed with accurate names, images, and
    prices.
-   Selecting a product opens its detail/customization page.

### Productcart

-   Customer can select all required options.
-   Invalid or incompatible selections are prevented or clearly
    explained.
-   Price updates when price-affecting options change.
-   Adding to cart preserves the exact configuration.

### Shoppingcart

-   Each configured item displays its selected options.
-   Customer can update quantity or remove an item.
-   Totals update correctly.

### Checkprice

-   Customer can review products, options, quantities, and totals.
-   The server validates the final amount.
-   The customer sees payment and production conditions before
    confirmation.
-   A valid confirmation creates an order with item and price snapshots.

## 13. Risks and Dependencies

  -----------------------------------------------------------------------
  Risk / Dependency                   Mitigation
  ----------------------------------- -----------------------------------
  Connector incompatibility           Display compatibility details and
                                      require connector selection

  Unclear option pricing              Define option catalog and surcharge
                                      rules before implementation

  Price mismatch between browser and  Recalculate all prices server-side
  database                            

  Customization details lost          Store option snapshots in cart and
                                      order items

  Customer uncertainty about quality  Use authentic product photos and
                                      clear descriptions

  Payment process not defined         Confirm payment method and
                                      verification workflow before
                                      checkout build

  Shipping fee not defined            Confirm shipping rules before
                                      showing a final payable total
  -----------------------------------------------------------------------

## 14. Open Questions --- Must Be Confirmed

1.  **Product type:** Is this an e-commerce website for selling handmade
    earphones, a task-tracking application, or an e-commerce site that
    also tracks orders/tasks?
2.  **Page definitions:** Do Homepage, Productlist, Productcart,
    Shoppingcart, and Checkprice mean the page behaviors described in
    this document?
3.  **Customization and pricing:** Which exact connector, color,
    braiding, and charm options are available, and how much does each
    option add to the price?
4.  **Checkout and administration:** Will customers register or check
    out as guests? Which payment methods are accepted? Is an admin
    dashboard required?
5.  **Supabase data:** Should the system store products, options, carts,
    customers, orders, order items, and payment records as proposed, or
    are other data entities required?

## 15. Recommended MVP Delivery Phases

### Phase 1 --- Storefront

-   Homepage
-   Productlist
-   Product detail/customization page
-   Product and option data in Supabase

### Phase 2 --- Cart and Pricing

-   Shoppingcart
-   Dynamic price calculation
-   Checkprice
-   Server-side price validation

### Phase 3 --- Order Workflow

-   Customer details and order creation
-   Payment workflow, after confirmation
-   Order status management, if required

### Phase 4 --- Administration and Improvements

-   Admin product and option management
-   Order management
-   Production/shipping status tracking
-   Analytics and customer feedback

------------------------------------------------------------------------

**Document note:** This is a preliminary PRD, not a final implementation
specification. Confirm the five open questions before locking the
schema, checkout flow, pricing rules, and MVP scope.

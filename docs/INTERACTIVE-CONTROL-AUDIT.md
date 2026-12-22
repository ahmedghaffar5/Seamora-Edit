# Interactive Control Audit

The audit is behavioral, not based only on source markers. Representative controls were exercised through Playwright on the running application.

| Control ID | Route | Screen State | Control | Expected Behavior | Actual Behavior | Test ID | Status | Evidence |
|---|---|---|---|---|---|---|---|---|
| NAV-01 | All | Desktop header | Logo | Return home | Navigates to `/` | Academic homepage/navigation | Passed | Browser suite |
| NAV-02 | All | Header | Eastern/Western/Fusion | URL and filter synchronize | Category selected and URL updated | P0-04 / Academic 2b | Passed | Playwright suite |
| NAV-03 | All | Header | New Arrivals | Applies new sort | URL `sort=new` and reversed catalog order | P0/Academic collection tests | Passed | Playwright suite |
| NAV-04 | All | Header | Currency selector | Toggle PKR/USD | Currency state changes | Existing currency implementation | Passed in implementation test set | Playwright suite |
| NAV-05 | All | Mobile | Navigation menu/close/Escape | Open, close and Escape dismiss | Drawer opens/closes | P0 navigation audit | Implemented; regression to run | Browser evidence pending |
| CAT-01 | `/collections` | Filter bar | Category buttons | Filter actual records | Active state and records update | P0-04 | Passed | Playwright suite |
| CAT-02 | `/collections` | Filter bar | Size/Color/Price/Availability | Combined filtering | Matching records update | P0-04 | Passed | Playwright suite |
| CAT-03 | `/collections` | Filter bar | Clear Filters | Reset category, sort and local filters | `/collections` and All state | P0-04 | Passed | Playwright suite |
| CAT-04 | `/collections` | Product grid | Load More | Reveal next 4 once | Records increase 4 to 8 and control disappears | P0-03 | Passed | Playwright suite |
| CAT-05 | `/collections` | Card | Quick View | Open/close dialog | Dialog opens; Escape and close control | P0/Academic 2c | Passed | Playwright suite |
| PROD-01 | `/products/[slug]` | Detail | Gallery thumbnails | Change selected image | Thumbnail state changes | Implementation regression pending | Partial | Manual browser check pending |
| PROD-02 | `/products/[slug]` | Detail | Color buttons | Select available color | Selected color and matching sizes | P0 implementation update | Implemented | Final suite pending |
| PROD-03 | `/products/[slug]` | Detail | Size buttons | Select size and availability | Selected size and stock-aware add | Academic missing-size test | Passed | Validation screenshot |
| PROD-04 | `/products/[slug]` | Detail | Quantity +/- | Minimum 1 and stock maximum | Quantity clamps correctly | P0-02 | Passed | Playwright suite |
| PROD-05 | `/products/[slug]` | Detail | Wishlist | Toggle and persist | Icon/badge state updates | P0-01 | Passed | Playwright suite |
| BAG-01 | `/bag` | Bag line | Quantity +/- | Update quantity and totals | State and grand total update | P0-02 | Passed | Playwright suite |
| BAG-02 | `/bag` | Bag line | Remove | Remove item and empty state | Store updates | Academic bag test | Passed | Playwright suite |
| BAG-03 | `/bag` | Coupon | Apply valid/invalid | Apply or reject coupon | 10% or invalid message | P0/Academic coupon | Passed | Playwright suite |
| BAG-04 | `/bag` | Coupon | Remove Coupon | Restore totals | Discount removed | P0 coupon removal | Passed | Playwright suite |
| WISH-01 | `/wishlist` | Saved card | Move to Bag | Move available variant | Bag receives item; status message | P0 wishlist move | Passed | Playwright suite |
| WISH-02 | `/wishlist` | Saved card | Remove | Remove and empty state | Wishlist state updates | P0 wishlist remove | Passed | Playwright suite |
| AUTH-01 | `/login` | Password field | Show/Hide | Toggle password text and type | Input type changes | P0 password visibility | Passed | Playwright suite |
| AUTH-02 | `/register` | Form | Required/duplicate validation | Block invalid submission | Visible validation message | Academic validation tests | Passed | Screenshots |
| CHECK-01 | `/checkout` | Form | Required field validation | Block incomplete order | Field errors shown | Academic checkout test | Passed | Screenshot |
| CHECK-02 | `/checkout` | Payment | Place Order | Create once, reduce stock | Confirmation and order state | Academic checkout test | Passed | Screenshot |
| ADMIN-01 | `/admin/products` | Search/filter/sort | Filter product table | Actual table records update | Search/status/sort controls operate | Implementation test pending | Partial | Manual browser check pending |
| ADMIN-02 | `/admin/products` | Row | Archive confirmation | Archive and remove storefront availability | Status becomes archived | P0 admin archive | Passed | Playwright suite |
| ADMIN-03 | `/admin/orders/[id]` | Fulfillment | Update status | Tracking synchronization | Tracking status updates | Academic 8 | Passed | Playwright suite |
| ADMIN-04 | `/admin/categories` etc | Supporting tables | Derived records | Reflect shared state | Records derive from store | Implementation audit pending | Partial | Browser check pending |

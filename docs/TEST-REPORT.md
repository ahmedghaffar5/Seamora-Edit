# Test Report

| Test ID | Description | Preconditions | Steps | Expected Result | Actual Result | Status | Evidence |
|---|---|---|---|---|---|---|---|
| UNIT-01 | PKR, coupon and grand total calculation | Built-in Node test runner | Run `npm test` | PKR 12,900, discount 1,290 and total 11,960 | Values matched | Pass | Unit console output |
| UNIT-02 | Invalid coupon | Built-in Node test runner | Run invalid coupon fixture | Zero discount | Matched | Pass | Unit console output |
| UNIT-03 | USD fixed conversion | Built-in Node test runner | Run 12,900 PKR fixture | Demonstration USD conversion | Matched fixed 278 rate | Pass | Unit console output |
| UNIT-04 | Persistence and inventory source checks | Built-in Node test runner | Inspect persistent store and inventory update | Versioned key and stock reduction exist | Matched | Pass | Unit console output |
| E2E-01 | Homepage navigation | Development server and fresh LocalStorage | Open `/`, inspect hero and capture | Homepage loads | Passed at 1440, 768 and 390 widths | Pass | `docs/evidence/{desktop,tablet,mobile}/homepage.png` |
| E2E-02 | Category filtering | Development server | Open collections and filter Eastern | Eastern results and clear filter work | Passed | Pass | Playwright report |
| E2E-03 | Missing size validation | Fresh bag | Open Amara and add without size | Required size message appears | Passed | Pass | `docs/evidence/validation/missing-size.png` |
| E2E-04 | Wishlist persistence | Fresh LocalStorage | Add wishlist item, reload and open wishlist | Saved item remains | Passed | Pass | Playwright report |
| E2E-05 | Bag and coupon feedback | Fresh bag | Add item and enter invalid/valid coupon | Invalid feedback and SEAMORA10 discount | Passed | Pass | `docs/evidence/validation/invalid-coupon.png` |
| E2E-06 | Checkout validation and order | Fresh bag | Submit incomplete checkout, complete fields, place order | Validation and confirmation appear | Passed | Pass | `docs/evidence/validation/{incomplete-checkout,successful-checkout}.png` |
| E2E-07 | Admin login and products | Admin credentials | Sign in and open products | Admin products screen loads | Passed | Pass | Playwright report |
| E2E-08 | Admin status tracking | Seeded order | Update order 1001 to Shipped and track it | Tracking displays Shipped | Passed | Pass | Playwright report |
| E2E-09 | Eastern URL, refresh and history | Desktop/tablet/mobile | Open Eastern URL, reload, change Western, go back | Eastern remains selected and browser history restores state | Passed | Pass | Playwright suite |
| E2E-10 | Quick view and advanced filters | Desktop/tablet/mobile | Open quick view, apply size, clear filters | Dialog and filter state operate | Passed | Pass | Playwright suite |
| E2E-11 | Profile and address persistence | Desktop/tablet/mobile | Update profile/address and reload | Updated values persist | Passed | Pass | Playwright suite |
| UNIT-05 | Category/query normalization | Node test runner | Inspect category and invalid query handling | Eastern/Western/Fusion and All normalization | Passed | Pass | Unit console |
| UNIT-06 | Cart and inventory integrity | Node test runner | Inspect stock and order inventory logic | Stock limits and reductions exist | Passed | Pass | Unit console |
| UNIT-07 | Historical order and status | Node test runner | Inspect status and unit price structures | Historical price and status update support exist | Passed | Pass | Unit console |
| UNIT-08 | Malformed storage merge | Node test runner | Inspect persisted array guards | Invalid arrays are replaced safely | Passed | Pass | Unit console |
| E2E-12 | Empty registration validation | Desktop/tablet/mobile and 320–1920 widths | Submit empty registration form | Required-field message and evidence screenshot | Passed | Pass | `docs/evidence/validation/empty-registration.png` |
| E2E-13 | Invalid customer email | Desktop/tablet/mobile and 320–1920 widths | Enter invalid email and submit | Invalid-email validation feedback | Passed | Pass | `docs/evidence/validation/invalid-email.png` |
| P0-01 | Wishlist card add/remove/persistence | Six viewport projects | Add, reload, open wishlist, remove | Wishlist icon, badge and page stay synchronized | Passed | Pass | P0 Playwright suite |
| P0-02 | Product and bag quantity boundaries | Six viewport projects | Increment, decrement, reach stock maximum | Minimum 1, maximum stock 8, totals update | Passed | Pass | P0 Playwright suite |
| P0-03 | Load More | Six viewport projects | Open 4 records, load more | 8 records appear once; control disappears | Passed | Pass | P0 Playwright suite |
| P0-04 | Combined catalog filters | Six viewport projects | Eastern + size + price + clear | Accurate actual matching records | Passed | Pass | P0 Playwright suite |
| P0-05 | Wishlist move to bag | Six viewport projects | Move saved product, open bag | Bag contains moved variant | Passed | Pass | P0 Playwright suite |
| P0-06 | Coupon removal | Six viewport projects | Apply SEAMORA10, remove coupon | Discount removed and total restored | Passed | Pass | P0 Playwright suite |
| P0-07 | Password visibility | Six viewport projects | Toggle Show/Hide | Input type changes and locator is stable | Passed | Pass | P0 Playwright suite |
| P0-08 | Admin archive propagation | Six viewport projects | Archive Amara, open catalog | Archived product absent storefront | Passed | Pass | P0 Playwright suite |
| EXT-01 | Gallery and out-of-stock variant | Six viewport projects | Select thumbnail, open Zara | Gallery changes; L is disabled | Passed | Pass | Exhaustive Playwright suite |
| EXT-02 | Search and sorting | Six viewport projects | No-result search and price sort | No-result state and lowest-price record | Passed | Pass | Exhaustive Playwright suite |
| EXT-03 | Mobile drawer Escape | Six viewport projects | Open mobile menu, press Escape | Drawer closes | Passed | Pass | Exhaustive Playwright suite |
| EXT-04 | Invalid auth | Six viewport projects | Submit unknown customer/admin | Rejected with visible error | Passed | Pass | Exhaustive Playwright suite |
| EXT-05 | Admin product search/filter/sort | Six viewport projects | Search and filter product table | Actual table rows change | Passed | Pass | Exhaustive Playwright suite |
| EXT-06 | Route and image health | Six viewport projects | Visit key routes and watch responses | No HTTP 4xx/5xx from key route/image requests | Passed | Pass | Exhaustive Playwright suite |
| IMG-01 | Approved photograph preview | Six viewport projects | Upload a local approved PNG | Preview and Primary badge appear | Passed | Pass | `docs/evidence/validation/image-upload-interface.png` |
| IMG-02 | Multiple images, primary, reorder, remove | Six viewport projects | Upload two, set primary, move and remove | Image count and primary state update | Passed | Pass | Image Playwright suite |
| IMG-03 | Replace photograph | Six viewport projects | Replace one preview with another approved PNG | Replacement preview appears | Passed | Pass | Image Playwright suite |
| IMG-04 | Invalid and oversized files | Six viewport projects | Upload TXT and 5 MB+ PNG | Visible type/size validation | Passed | Pass | Image Playwright suite |
| IMG-05 | Create/publish uploaded product | Six viewport projects | Create published product with uploaded image | Storefront, detail and reload show product | Passed | Pass | `docs/evidence/validation/uploaded-product-published.png` |
| IMG-06 | Edit uploaded product | Six viewport projects | Edit product and change primary image | Success state and detail gallery update | Passed | Pass | Image Playwright suite |
| IMG-07 | Storage failure data safety | Six viewport projects | Force QuotaExceededError on save | Existing record remains unchanged | Passed | Pass | Image Playwright suite |
| IMG-08 | Existing approved catalog alternative | Six viewport projects | Select approved catalog image | Preview appears with Primary state | Passed | Pass | Image Playwright suite |

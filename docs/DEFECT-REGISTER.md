# Defect Register

| Defect ID | Severity | Reproduction | Expected | Actual | Root Cause | Fix | Regression | Final Status |
|---|---|---|---|---|---|---|---|---|
| DEF-001 | High | Open `/collections?category=Eastern`, inspect All/Eastern and New Arrivals | Eastern URL selects Eastern and All is unselected | Previously All remained selected and New Arrivals appeared emphasized | Collection state initialized once instead of synchronizing with URL query | Derive category/sort from URL params and push URL changes on filters | P0 and academic Eastern URL tests | Fixed and verified |
| DEF-002 | Medium | Open combined catalog filters | Price filter has an unambiguous accessible name | Sort label containing “Price” caused strict locator ambiguity | Incomplete accessible names | Added `aria-label="Sort catalog"`, `Size`, `Color`, `Price`, `Availability` | P0 combined filter test | Fixed and verified |
| DEF-003 | Medium | Apply filters after Load More | Load More resets for the new result set | Visible count could remain from previous filter set | Pagination count was not reset on every filter change | Reset visible count in filter handlers and clear filters | P0 combined filter test | Fixed and verified |
| DEF-004 | Medium | Use login/password fields | Only password input receives the “Password” label | Label wrapping included Show/Hide button in some locators | Label structure included sibling control | Separated labels with explicit input IDs | P0 password visibility test | Fixed and verified |
| DEF-005 | High | Save wishlist item, open Wishlist and choose Move to Bag | Saved variant moves to bag and remains removable | Wishlist move-to-bag control was absent | Missing store action and page control | Added `moveWishlistToBag` and Move to Bag control | P0 wishlist test | Fixed and verified |
| DEF-006 | Medium | Apply SEAMORA10 and attempt to remove it | Coupon removal restores subtotal and shipping | Remove coupon control absent | Missing coupon state reset control | Added Remove Coupon | P0 coupon test | Fixed and verified |
| DEF-007 | High | Archive Amara in admin, open catalog | Amara is not purchasable | Archive control absent and storefront status not changed | Missing archive action | Added confirmed archive action and storefront status filtering | P0 admin archive test | Fixed and verified |
| DEF-008 | Medium | Open catalog filter and Load More repeatedly | Additional records appear once; no duplicate cards | Load More behavior needed final real-data verification | Previous reports did not assert rendered records | Added 8 published seed records and record-count assertions | P0 load-more test | Fixed and verified |
| DEF-IMG-01 | High | Upload multiple images on a 1024px form | Primary/reorder/remove controls do not overlap | Controls could be intercepted by adjacent Remove button | Image action controls were squeezed into a single narrow row | Changed image action controls to a 2-column 44px grid | IMG-2 at 1024px and 320px | Fixed and verified |
| DEF-IMG-02 | High | Select an uploaded image, save a product, refresh | Upload persists in storefront, details and bag | Previously new product images were not integrated | Add/Edit Product used a fixed fallback image | Integrated `ProductImage[]`, compressed data URLs and `upsertProduct` | IMG-1 through IMG-9 | Fixed and verified |
| DEF-IMG-03 | High | Browser storage quota throws during product save | Existing product record remains unchanged | A quota error could leave a partial update | Store update was not preflighted | Preflight exact LocalStorage payload and only update Zustand after success | IMG-8 | Fixed and verified |

## Remaining limitations

| ID | Severity | Status | Limitation |
|---|---|---|---|
| LIM-001 | Low | Pending manual review | Individual 210 PNG photographs have not been manually visually classified. No generated or external photography was introduced. |
| LIM-002 | Medium | Honest limitation | The application is browser-local; no real backend, real authentication or real payment provider is present. |
| LIM-003 | Low | Pending external task | Assignment 1 source and interactive Figma prototype remain outside this repository audit. |

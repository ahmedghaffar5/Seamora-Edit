# Validation Evidence Report

All validation screenshots were captured from the running application with Playwright.

| Scenario ID | Screen | Input | Expected behavior | Actual behavior | Status | Screenshot |
|---|---|---|---|---|---|---|
| VAL-01 | Product detail | Add to bag without size | Required size message | “Please select a size.” shown | Pass | `docs/evidence/validation/missing-size.png` |
| VAL-02 | Bag | `INVALID` coupon | Invalid coupon feedback | Invalid coupon feedback shown | Pass | `docs/evidence/validation/invalid-coupon.png` |
| VAL-03 | Checkout | Empty required fields | Required-field validation | Name and field errors shown | Pass | `docs/evidence/validation/incomplete-checkout.png` |
| VAL-04 | Confirmation | Complete valid checkout | Demonstration order created | Confirmation route and reference shown | Pass | `docs/evidence/validation/successful-checkout.png` |
| VAL-05 | Customer registration | Empty required fields | Required-field validation | Empty registration message shown | Pass | `docs/evidence/validation/empty-registration.png` |
| VAL-06 | Customer registration | `invalid-email` | Invalid-email feedback | Registration validation feedback shown | Pass | `docs/evidence/validation/invalid-email.png` |
| VAL-07 | Admin Add/Edit Product | Upload approved PNG | Preview, primary, validation and controls | Upload interface and controls shown | Pass | `docs/evidence/validation/image-upload-interface.png` |
| VAL-08 | Published uploaded product | Create with uploaded photograph | Storefront and detail display uploaded image | Published product and uploaded photograph shown | Pass | `docs/evidence/validation/uploaded-product-published.png` |

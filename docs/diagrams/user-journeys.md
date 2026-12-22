# Three Primary User Journeys

## Journey 1 — Registration and account

`/register` -> required/duplicate validation -> browser-local account creation -> `/account` -> profile/address editing -> `/login` -> logout.

Evidence:
- Empty registration screenshot: `docs/evidence/validation/empty-registration.png`
- Invalid email screenshot: `docs/evidence/validation/invalid-email.png`
- Account persistence Playwright case: `tests/e2e/academic.spec.ts`

## Journey 2 — Product discovery

`/` -> `/collections?category=Eastern` or Western/Fusion -> search/filter/sort -> `/products/[slug]` -> size/color/quantity -> wishlist or `/bag`.

Evidence:
- Eastern URL/history Playwright case.
- Quick-view/filter Playwright case.
- Homepage and responsive evidence in `docs/evidence/{desktop,tablet,mobile}/homepage.png`.

## Journey 3 — Order placement and tracking

`/products/[slug]` -> `/bag` -> valid/invalid coupon -> `/checkout` -> validation -> `/order-confirmation/[id]` -> `/track-order`.

Evidence:
- Missing-size, invalid-coupon, incomplete-checkout and successful-checkout screenshots in `docs/evidence/validation/`.
- Checkout and status synchronization Playwright cases.

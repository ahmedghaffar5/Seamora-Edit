# Screen-to-Entity CRUD Mapping

| Screen / Route | User | Product | Variant | Cart | Order | Address | Coupon |
|---|---|---|---|---|---|---|---|
| `/collections`, `/products/[slug]` | Read | Read | Read | - | - | - | - |
| `/wishlist` | Read | Read | - | - | - | - | - |
| `/bag` | - | Read | Read | Create/Update/Delete | - | - | Read |
| `/checkout` | Read/Create | Read | Read/Update inventory | Delete | Create | Create | Read |
| `/account` | Read/Update | - | - | - | Read | Read/Update | - |
| `/track-order` | Read | - | - | - | Read | Read | - |
| `/admin/products` | - | Read/Delete/archive | Read | - | - | - | - |
| `/admin/products/new`, `/[id]/edit` | - | Create/Update | Create/Update | - | - | - | - |
| `/admin/orders/[id]` | Read | Read | Read | - | Read/Update status | Read | - |
| `/admin/customers` | Read | - | - | - | Read | Read | - |
| `/admin/inventory` | - | Read | Read/Update through orders | - | Read | - | - |
| `/admin/analytics` | Read | Read | Read | - | Read | - | - |

The current LocalStorage implementation performs this mapping through the shared Zustand/persisted repository. The proposed ER model remains a backend-ready schema, not an implemented SQL database.

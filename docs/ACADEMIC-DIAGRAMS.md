# Academic Diagrams

## Updated ER diagram

Source: `docs/diagrams/updated-er.mmd`

```mermaid
erDiagram
  USER ||--o{ ADDRESS : saves
  USER ||--o{ WISHLIST_ITEM : owns
  USER ||--o{ ORDER : places
  USER ||--o{ CART : owns
  CART ||--|{ CART_ITEM : contains
  PRODUCT ||--|{ PRODUCT_VARIANT : has
  PRODUCT ||--|{ PRODUCT_IMAGE : has
  PRODUCT }o--|| CATEGORY : belongs_to
  PRODUCT }o--|| COLLECTION : belongs_to
  ORDER ||--|{ ORDER_ITEM : contains
  ORDER ||--|| PAYMENT : has
  ORDER ||--|| SHIPMENT : uses
  COUPON ||--o{ ORDER : discounts

  USER {
    string id PK
    string name
    string email
    enum role
  }
  ADDRESS {
    string id PK
    string userId FK
  }
  PRODUCT {
    string id PK
    string sku
    number price
    enum status
  }
  PRODUCT_VARIANT {
    string id PK
    string productId FK
    string size
    number inventory
  }
  PRODUCT_IMAGE {
    string src
    string alt
    boolean primary
  }
  ORDER {
    string id PK
    string reference
    string customerId FK
    number total
    enum status
  }
```

## Navigation flow diagram

Source: `docs/diagrams/navigation-flow.mmd`

```mermaid
flowchart TD
  HOME["/"] --> COLLECTIONS["/collections"]
  COLLECTIONS --> PRODUCT["/products/[slug]"]
  PRODUCT --> BAG["/bag"]
  BAG --> CHECKOUT["/checkout"]
  CHECKOUT --> CONFIRM["/order-confirmation/[id]"]
  CONFIRM --> TRACK["/track-order"]
  LOGIN["/login"] --> ACCOUNT["/account"]
  REGISTER["/register"] --> ACCOUNT
  ACCOUNT --> ACCOUNT_ORDER["/account/orders/[id]"]
  ADMIN_LOGIN["/admin/login"] --> ADMIN["/admin"]
  ADMIN --> ADMIN_PRODUCTS["/admin/products"]
  ADMIN --> ADMIN_ORDERS["/admin/orders"]
  ADMIN_ORDERS --> ADMIN_ORDER["/admin/orders/[id]"]
  ADMIN_ORDER --> TRACK
```

## CRUD mapping

See `docs/diagrams/crud-mapping.md`.

## User journeys

See `docs/diagrams/user-journeys.md`.

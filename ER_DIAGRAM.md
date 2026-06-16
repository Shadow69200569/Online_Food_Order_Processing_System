# Saffron & Spice - Database ER Diagram

You can use the following Mermaid diagram for your presentation slide to show the database schema. Just like the architecture diagram, copy the code block below and paste it into the [Mermaid Live Editor](https://mermaid.live/) to export it as an image!

```mermaid
erDiagram
    %% Entities
    Order {
        string id PK "e.g., ORD-1234"
        string customerName
        string phoneNumber
        string deliveryAddress
        string specialInstructions
        string priority
        double totalAmount
        string status
        string paymentMethod
        datetime createdAt
        datetime updatedAt
    }

    OrderItem {
        bigint id PK
        string orderId FK
        string foodItemName
        int quantity
        double unitPrice
        double totalPrice
    }

    Payment {
        bigint id PK
        string orderId FK
        double amount
        string paymentStatus
        string transactionId
        datetime createdAt
    }

    KitchenTicket {
        bigint id PK
        string orderId FK
        string status
        string itemsSummary
        datetime createdAt
        datetime updatedAt
    }

    Delivery {
        bigint id PK
        string orderId FK
        string driverId
        string status
        string deliveryAddress
        datetime estimatedDeliveryTime
        datetime createdAt
        datetime updatedAt
    }

    %% Relationships
    Order ||--|{ OrderItem : "contains (1 to Many)"
    Order ||--o| Payment : "has (1 to 1)"
    Order ||--o| KitchenTicket : "generates (1 to 1)"
    Order ||--o| Delivery : "requires (1 to 1)"
```

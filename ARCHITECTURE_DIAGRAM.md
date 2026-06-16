# Saffron & Spice - Architecture Diagram

You can use the following Mermaid diagram for your presentation slide. If your markdown editor supports Mermaid, it will render automatically. Alternatively, you can copy the code block below and paste it into [Mermaid Live Editor](https://mermaid.live/) to export it as a high-quality PNG or SVG image for your presentation!

```mermaid
graph TD
    %% Define Styles
    classDef frontend fill:#61DAFB,stroke:#333,stroke-width:2px,color:#000
    classDef backend fill:#6DB33F,stroke:#333,stroke-width:2px,color:#fff
    classDef database fill:#E48E00,stroke:#333,stroke-width:2px,color:#fff
    classDef broker fill:#D32D27,stroke:#333,stroke-width:2px,color:#fff
    classDef camunda fill:#FF7A00,stroke:#333,stroke-width:2px,color:#fff

    %% Components
    UI["React + Vite Frontend\n(Port 80)"]:::frontend
    API["Spring Boot 3 REST API\n(Port 8080)"]:::backend
    DB[("MySQL 8 Database\n(Port 3307)")]:::database
    MQ{{"ActiveMQ Broker\n(Port 61616)"}}:::broker
    BPM["Camunda BPM Engine\n(Embedded in Spring Boot)"]:::camunda

    %% Connections
    UI -- "1. POST /api/orders\n(Synchronous REST)" --> API
    API -- "2. Insert initial\nOrder Record" --> DB
    API -- "3. Publish 'order.created'\nJSON Payload" --> MQ
    MQ -. "4. Async Consume Event" .-> BPM
    BPM -- "5. Orchestrate Workflow\n(Payment, Kitchen, Delivery)" --> API
    API -- "6. Update Entity States" --> DB
```

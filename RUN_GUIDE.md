# Saffron & Spice — Local Run Guide

This guide describes how to run, verify, and inspect the Saffron & Spice Order Processing System.

---

## 1. Prerequisites
Before starting, ensure the following are installed and configured on your machine:
* **Java Development Kit (JDK) 17** (Verify with `java -version`)
* **Maven 3.8+** (Verify with `mvn -version`)
* **Node.js 18+ & npm** (Verify with `node -v` and `npm -v`)
* **Docker & Docker Compose** (Verify with `docker --version` and `docker-compose --version`)

---

## 2. Run via Docker Compose (Recommended)

This command spins up the entire architecture (MySQL, ActiveMQ, Spring Boot Backend, and React Frontend) inside a single virtual bridge network.

```bash
# 1. Clone/navigate to the project root directory
cd d:/Waffor_Salon_Assignment

# 2. Build and start all services in detached mode
docker-compose up --build -d
```

---

## 3. Accessing the Application

Once the Docker containers are running, you can access the various parts of the system through your web browser:

* **Saffron & Spice Frontend (React UI):** [http://localhost](http://localhost)
* **Backend API Base URL:** [http://localhost:8080/api](http://localhost:8080/api)

---

## 4. Monitoring & Inspection Tools

The system comes with several powerful tools for monitoring the workflow and message queues.

### Camunda Cockpit (Workflow Visualization)
Watch tokens move through the BPMN process in real-time.
* **URL:** [http://localhost:8080/camunda/app/cockpit/default/](http://localhost:8080/camunda/app/cockpit/default/)
* **Credentials:** `demo` / `demo`
* *Navigate to "Processes" -> "Order Fulfillment Process" to see the live map.*

### ActiveMQ Web Console (Message Queues)
Inspect the event-driven message queues and topics.
* **URL:** [http://localhost:8161/admin/](http://localhost:8161/admin/)
* **Credentials:** `admin` / `admin`
* *Navigate to "Topics" to see the `order.created` and `order.status.changed` event streams.*

### MySQL Database Access
You can connect your favorite database GUI (like MySQL Workbench, DBeaver, or VS Code extensions) to view the raw data tables.
* **Host:** `127.0.0.1` (or `localhost`)
* **Port:** `3307` *(Note: Docker exposes it on 3307 to avoid conflicts with local MySQL installations)*
* **Username:** `root`
* **Password:** `rootpassword`
* **Database Name:** `saffron_spice`

---

## 5. End-to-End Workflow Testing

You can use the Frontend UI to test the flow, but you can also trigger the API manually:

### Create an Order (Triggers workflow)
```bash
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Bruce Wayne",
    "phoneNumber": "+91 9999988888",
    "deliveryAddress": "Wayne Manor, Gotham",
    "specialInstructions": "Deliver to Batcave entrance",
    "priority": "HIGH",
    "paymentMethod": "UPI",
    "items": [
      {
        "foodItemName": "Butter Chicken",
        "quantity": 2,
        "unitPrice": 15.00
      },
      {
        "foodItemName": "Payment Failure Tester",
        "quantity": 1,
        "unitPrice": 1.00
      }
    ]
  }'
```

---

## 6. Shutdown Commands

When you are done testing, you can cleanly shut down all services and preserve the database data:

```bash
# Stop containers
docker-compose down

# Stop containers AND wipe the database clean
docker-compose down -v
```

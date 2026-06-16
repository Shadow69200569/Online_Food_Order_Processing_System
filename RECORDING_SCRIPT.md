# 🎙️ Recording Script: Saffron & Spice Technical Presentation

*Note: This is a natural, conversational teleprompter script. Speak at a relaxed pace, use your hands to gesture to the screen, and feel free to pause naturally.*

---

**(0:00) 1. Introduction**  
*(Showing: Title Slide)*  
"Hey everyone, thanks for taking the time to review my project today. My name is [Your Name], and I'm excited to show you 'Saffron & Spice'. It's a full-stack, event-driven food delivery platform that I built. The main goal here was to tackle a classic microservices problem: how do you build a system that is incredibly resilient, scales easily, and doesn't buckle under heavy API traffic? To solve that, I moved away from synchronous REST calls and built an asynchronous architecture using Spring Boot, React, ActiveMQ for message brokering, and Camunda BPM for workflow orchestration. Let me show you how it works."

**(0:30) 2. System Architecture**  
*(Showing: Architecture Diagram)*  
"So, looking at the high-level architecture... at the very edge, we have a React single-page app talking to a Spring Boot backend. But here's where it gets interesting: instead of the backend trying to process the payment, notify the kitchen, and assign a driver all in one massive synchronous request, it just writes the initial order to a MySQL database and instantly fires an `order.created` event into an ActiveMQ topic. That’s it. It immediately returns a 201 Created to the user. This means our checkout API is blazing fast and completely decoupled from whatever happens downstream. A separate consumer picks up that ActiveMQ event and triggers our Camunda workflow engine in the background."

**(1:15) 3. Database Design**  
*(Showing: MySQL Workbench / ER Diagram)*  
"Real quick on the data layer—I’m using MySQL 8 with Hibernate. The schema is highly normalized. I designed the `Order` and `OrderItem` tables as the core aggregate root, but I intentionally isolated the `KitchenTicket` and `Delivery` tables. They are only linked by the `orderId` business key. I built it this way so that if we ever want to literally split this monolithic repository into separate, deployable microservices later on, the database schema is already logically segmented to handle it."

**(1:45) 4. Frontend & Analytics**  
*(Showing: React Frontend - Menu & Analytics)*  
"On the frontend, this is a React app bundled with Vite and styled with Tailwind. I wanted the UI to feel really snappy, so I’m using the Context API for lightweight, localized state management—handling things like the cart and total calculations on the fly without the overhead of Redux. I also wired up Chart.js to a backend analytics controller, so we get these really clean, real-time insights into peak ordering hours and revenue."

**(2:30) 5. Order Creation Flow**  
*(Showing: Adding items to cart and checking out)*  
"Alright, let's actually run data through the pipes. I'll add a Butter Chicken and some Naan to the cart, put in a test name, and hit 'Place Order'. Notice how fast that was? If we look at the Network tab, the API responded instantly. The heavy lifting is already offloaded. Right now, the UI is just simulating a UPI payment scan while it waits for the user."

**(3:00) 6. ActiveMQ Event Processing**  
*(Showing: IDE - OrderEventPublisher.java & Consumer)*  
"So what actually happened under the hood? Our Spring Boot service used a JMS Template to blast a JSON payload onto an ActiveMQ topic. Over here in our `OrderEventConsumer`, we have a listener waiting for that exact topic. The second the message hits the broker, this consumer pulls it off, extracts the Order ID, and tells the Camunda `RuntimeService` to spin up a brand new process instance for this specific order. This handoff is the secret sauce that makes the whole architecture so resilient."

**(3:30) 7. Camunda BPMN Workflow**  
*(Showing: Camunda Cockpit BPMN Diagram)*  
"And that brings us to Camunda. This BPMN diagram isn't just a pretty picture; it is the actual executable code driving the backend. The token lands here at the Start Event, hits the 'Process Payment' task, and moves to an XOR gateway. Assuming the payment is good, it moves into 'Kitchen Preparation', and then it hits this 'Wait for Food Ready' envelope icon. This is a Receive Task. It is crucial because the token physically stops here. Camunda saves the state to the database and goes to sleep. It consumes zero CPU while the chefs are cooking. It only wakes up when ActiveMQ explicitly sends a correlation message telling it to move."

**(4:40) 8. Service Delegates**  
*(Showing: IDE - PaymentDelegate.java)*  
"The automated boxes you saw in that diagram are backed by Spring `JavaDelegate` classes. For example, in this `PaymentDelegate`, we pull the variables out of the Camunda execution context, run our mock payment logic, and then inject the `paymentStatus` right back into Camunda. That status string is exactly what the gateway uses to decide which path the token should take."

**(5:10) 9. End-to-End Success Scenario**  
*(Showing: Kitchen Dashboard next to Camunda Cockpit)*  
"Let's see the token move. On the Kitchen dashboard, the chef sees the ticket and clicks 'Mark Ready'. Watch the Camunda Cockpit as I refresh... boom. The token instantly jumps to the Delivery wait state. What just happened? The frontend updated the database, fired an `order.status.changed` event to ActiveMQ, and our consumer correlated that message using the Order ID to specifically wake up this exact Camunda token. Same thing for delivery—the driver marks it delivered, another event fires, and the workflow completes successfully."

**(6:00) 10. End-to-End Failure Scenario**  
*(Showing: Frontend adding "Failure Tester" item)*  
"But engineering is about handling failures, right? So I built a mock failure trigger. If I add this special 'Payment Failure Tester' item to the cart and try to check out, the backend intercepts it. Watch what happens. The frontend catches the HTTP 500 error from the server and shows a clean, red rejection UI. Meanwhile, back in Camunda, the payment delegate set the status to FAILED, the gateway routed the token down the error path, ran a cleanup delegate, and terminated at the 'Order Failed' state. The system handled the rejection gracefully at every single layer."

**(7:00) 11. Docker Deployment**  
*(Showing: Terminal running docker-compose ps)*  
"To make sure this runs anywhere, the entire stack is dockerized. A single `docker-compose up` command spins up four containers: MySQL, ActiveMQ, the Spring Boot app, and the Vite frontend. I set up custom bridge networks so they can talk securely, mapped the database to a persistent volume so we don't lose data on restarts, and added health checks so the backend won't even try to boot until MySQL is fully initialized."

**(7:40) 12. Conclusion**  
*(Showing: Thank You Slide / GitHub Link)*  
"To wrap things up, by leveraging ActiveMQ to decouple our ingestion API from our processing logic, and using Camunda to visually orchestrate the complex state machine, this architecture is highly scalable and incredibly easy to debug. The system never blocks, and no messages get lost if a service restarts. Thanks for watching, and I'd love to dive deeper into any of the technical decisions or code implementations with you!"

package com.saffronspice.model;

import jakarta.persistence.*;

@Entity
@Table(name = "kitchen_tickets")
public class KitchenTicket extends Auditable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ticket_id")
    private Long ticketId;

    @Column(name = "order_id", nullable = false, length = 50)
    private String orderId;

    @Column(name = "station_id", length = 50)
    private String stationId;

    @Column(name = "assigned_chef", length = 100)
    private String assignedChef;

    @Column(nullable = false, length = 50)
    private String status; // RECEIVED, PREPARING, READY

    @Column(name = "preparation_time")
    private Integer preparationTime; // in minutes

    public KitchenTicket() {}

    public KitchenTicket(String orderId, String stationId, String assignedChef, String status, Integer preparationTime) {
        this.orderId = orderId;
        this.stationId = stationId;
        this.assignedChef = assignedChef;
        this.status = status;
        this.preparationTime = preparationTime;
    }

    public Long getTicketId() { return ticketId; }
    public void setTicketId(Long ticketId) { this.ticketId = ticketId; }

    public String getOrderId() { return orderId; }
    public void setOrderId(String orderId) { this.orderId = orderId; }

    public String getStationId() { return stationId; }
    public void setStationId(String stationId) { this.stationId = stationId; }

    public String getAssignedChef() { return assignedChef; }
    public void setAssignedChef(String assignedChef) { this.assignedChef = assignedChef; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Integer getPreparationTime() { return preparationTime; }
    public void setPreparationTime(Integer preparationTime) { this.preparationTime = preparationTime; }
}

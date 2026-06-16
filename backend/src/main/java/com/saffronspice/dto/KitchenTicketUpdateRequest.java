package com.saffronspice.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public class KitchenTicketUpdateRequest {

    @NotBlank(message = "Status is required")
    @Pattern(regexp = "RECEIVED|PREPARING|READY", message = "Status must be RECEIVED, PREPARING, or READY")
    private String status;

    private String assignedChef;

    private Integer preparationTime;

    public KitchenTicketUpdateRequest() {}

    public KitchenTicketUpdateRequest(String status, String assignedChef, Integer preparationTime) {
        this.status = status;
        this.assignedChef = assignedChef;
        this.preparationTime = preparationTime;
    }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getAssignedChef() { return assignedChef; }
    public void setAssignedChef(String assignedChef) { this.assignedChef = assignedChef; }

    public Integer getPreparationTime() { return preparationTime; }
    public void setPreparationTime(Integer preparationTime) { this.preparationTime = preparationTime; }
}

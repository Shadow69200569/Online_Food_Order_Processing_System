package com.saffronspice.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public class DeliveryUpdateRequest {

    @NotBlank(message = "Delivery status is required")
    @Pattern(regexp = "DRIVER_ASSIGNED|OUT_FOR_DELIVERY|DELIVERED", message = "Delivery status must be DRIVER_ASSIGNED, OUT_FOR_DELIVERY, or DELIVERED")
    private String status;

    private String driverId;
    private String driverName;

    public DeliveryUpdateRequest() {}

    public DeliveryUpdateRequest(String status, String driverId, String driverName) {
        this.status = status;
        this.driverId = driverId;
        this.driverName = driverName;
    }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getDriverId() { return driverId; }
    public void setDriverId(String driverId) { this.driverId = driverId; }

    public String getDriverName() { return driverName; }
    public void setDriverName(String driverName) { this.driverName = driverName; }
}

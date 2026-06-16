package com.saffronspice.dto;

public class DashboardStatsDTO {
    private Long totalOrders;
    private Long activeOrders;
    private Long completedToday;
    private Double revenue;

    public DashboardStatsDTO() {}

    public DashboardStatsDTO(Long totalOrders, Long activeOrders, Long completedToday, Double revenue) {
        this.totalOrders = totalOrders;
        this.activeOrders = activeOrders;
        this.completedToday = completedToday;
        this.revenue = revenue;
    }

    // Getters and Setters
    public Long getTotalOrders() { return totalOrders; }
    public void setTotalOrders(Long totalOrders) { this.totalOrders = totalOrders; }
    public Long getActiveOrders() { return activeOrders; }
    public void setActiveOrders(Long activeOrders) { this.activeOrders = activeOrders; }
    public Long getCompletedToday() { return completedToday; }
    public void setCompletedToday(Long completedToday) { this.completedToday = completedToday; }
    public Double getRevenue() { return revenue; }
    public void setRevenue(Double revenue) { this.revenue = revenue; }
}

package com.saffronspice.dto;

import java.time.LocalDateTime;

public class PaymentResponse {

    private Long paymentId;
    private String orderId;
    private Double amount;
    private String status;
    private String transactionReference;
    private String paymentMethod;
    private LocalDateTime createdAt;

    public PaymentResponse() {}

    public PaymentResponse(Long paymentId, String orderId, Double amount, String status, String transactionReference, String paymentMethod, LocalDateTime createdAt) {
        this.paymentId = paymentId;
        this.orderId = orderId;
        this.amount = amount;
        this.status = status;
        this.transactionReference = transactionReference;
        this.paymentMethod = paymentMethod;
        this.createdAt = createdAt;
    }

    public Long getPaymentId() { return paymentId; }
    public void setPaymentId(Long paymentId) { this.paymentId = paymentId; }

    public String getOrderId() { return orderId; }
    public void setOrderId(String orderId) { this.orderId = orderId; }

    public Double getAmount() { return amount; }
    public void setAmount(Double amount) { this.amount = amount; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getTransactionReference() { return transactionReference; }
    public void setTransactionReference(String transactionReference) { this.transactionReference = transactionReference; }

    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}

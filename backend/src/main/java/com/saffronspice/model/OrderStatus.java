package com.saffronspice.model;

public enum OrderStatus {
    PLACED,
    PAYMENT_PROCESSING,
    PAYMENT_SUCCESS,
    PAYMENT_FAILED,
    KITCHEN_PREPARATION,
    FOOD_READY,
    OUT_FOR_DELIVERY,
    DELIVERED,
    CANCELLED
}

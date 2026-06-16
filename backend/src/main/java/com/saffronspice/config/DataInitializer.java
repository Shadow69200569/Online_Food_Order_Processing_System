package com.saffronspice.config;

import com.saffronspice.model.*;
import com.saffronspice.repository.FoodItemRepository;
import com.saffronspice.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private FoodItemRepository foodItemRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Override
    public void run(String... args) throws Exception {
        if (foodItemRepository.count() == 0) {
            System.out.println("Seeding menu items into Database...");
            foodItemRepository.saveAll(Arrays.asList(
                new FoodItem("Butter Chicken", "Rich creamy tomato gravy with grilled chicken", 15.00, "Mains", "restaurant"),
                new FoodItem("Biryani Feast Tray", "Classic spiced basmati rice with chicken and saffron", 80.00, "Mains", "dining"),
                new FoodItem("Paneer Tikka", "Marinated cottage cheese grilled in tandoor oven", 12.00, "Starters", "local_pizza"),
                new FoodItem("Dal Makhani", "Slow cooked black lentils with cream and butter", 20.00, "Mains", "soup_kitchen"),
                new FoodItem("Naan Bread", "Freshly baked soft flatbread from tandoor", 2.00, "Breads", "bakery_dining"),
                new FoodItem("Gulab Jamun", "Sweet milk dumplings dipped in sugar syrup", 3.00, "Desserts", "icecream")
            ));
        }

        if (orderRepository.count() == 0) {
            System.out.println("Seeding active demo orders...");
            
            Order order1 = new Order();
            order1.setId("ORD-1042");
            order1.setCustomerName("Jonathan Sterling");
            order1.setPhoneNumber("+91 9876543210");
            order1.setDeliveryAddress("4517 Washington Ave, Manchester, KY 39495");
            order1.setSpecialInstructions("No cilantro, extra spicy sauce on the side.");
            order1.setPriority(OrderPriority.EXPRESS);
            order1.setStatus(OrderStatus.KITCHEN_PREPARATION);
            order1.setSubtotal(36.00);
            order1.setTax(2.88);
            order1.setDeliveryFee(3.62);
            order1.setTotalAmount(42.50);
            order1.setPaymentMethod("Credit Card");
            order1.setTransactionId("TXN-99882103");
            
            OrderItem item1 = new OrderItem(order1, "Butter Chicken", 2, 15.00);
            OrderItem item2 = new OrderItem(order1, "Naan Bread", 3, 2.00);
            order1.setItems(Arrays.asList(item1, item2));

            Order order2 = new Order();
            order2.setId("ORD-1041");
            order2.setCustomerName("Sarah Jenkins");
            order2.setPhoneNumber("+91 9123456789");
            order2.setDeliveryAddress("123 Bakers Street, London");
            order2.setSpecialInstructions("");
            order2.setPriority(OrderPriority.NORMAL);
            order2.setStatus(OrderStatus.DELIVERED);
            order2.setSubtotal(15.00);
            order2.setTax(1.20);
            order2.setDeliveryFee(2.70);
            order2.setTotalAmount(18.90);
            order2.setPaymentMethod("UPI");
            order2.setTransactionId("TXN-88204918");

            OrderItem item3 = new OrderItem(order2, "Paneer Tikka", 1, 12.00);
            OrderItem item4 = new OrderItem(order2, "Gulab Jamun", 1, 3.00);
            order2.setItems(Arrays.asList(item3, item4));

            orderRepository.save(order1);
            orderRepository.save(order2);
        }
    }
}

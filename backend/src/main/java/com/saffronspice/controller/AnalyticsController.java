package com.saffronspice.controller;

import com.saffronspice.model.Order;
import com.saffronspice.model.OrderItem;
import com.saffronspice.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.*;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "*")
public class AnalyticsController {

    @Autowired
    private OrderRepository orderRepository;

    @GetMapping("/revenue")
    public ResponseEntity<Map<String, Object>> getRevenueAnalytics() {
        List<Order> orders = orderRepository.findAll();
        
        double totalRevenue = 0;
        double[] dayRevenue = new double[7]; // Sun, Mon, Tue, Wed, Thu, Fri, Sat
        
        for (Order order : orders) {
            if (order.getTotalAmount() != null) {
                totalRevenue += order.getTotalAmount();
                if (order.getCreatedAt() != null) {
                    LocalDateTime dt = order.getCreatedAt();
                    int dayOfWeek = dt.getDayOfWeek().getValue(); // 1=Mon, 7=Sun
                    int idx = (dayOfWeek == 7) ? 0 : dayOfWeek;
                    dayRevenue[idx] += order.getTotalAmount();
                }
            }
        }
        
        List<Double> values = new ArrayList<>();
        for (double val : dayRevenue) {
            values.add(val);
        }

        Map<String, Object> data = new HashMap<>();
        data.put("totalRevenue", totalRevenue);
        data.put("currency", "INR");
        data.put("labels", List.of("Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"));
        data.put("values", values);
        return ResponseEntity.ok(data);
    }

    @GetMapping("/popular-items")
    public ResponseEntity<List<Map<String, Object>>> getPopularItemsAnalytics() {
        List<Order> orders = orderRepository.findAll();
        Map<String, double[]> itemStats = new HashMap<>(); // key -> [unitsSold, revenue]
        
        for (Order order : orders) {
            if (order.getItems() != null) {
                for (OrderItem item : order.getItems()) {
                    String name = item.getFoodItemName();
                    int qty = item.getQuantity();
                    double price = item.getTotalPrice() != null ? item.getTotalPrice() : (qty * item.getUnitPrice());
                    
                    itemStats.putIfAbsent(name, new double[]{0, 0});
                    itemStats.get(name)[0] += qty;
                    itemStats.get(name)[1] += price;
                }
            }
        }
        
        List<Map<String, Object>> items = new ArrayList<>();
        for (Map.Entry<String, double[]> entry : itemStats.entrySet()) {
            items.add(Map.of(
                "name", entry.getKey(),
                "unitsSold", (int) entry.getValue()[0],
                "revenue", entry.getValue()[1],
                "rating", 0.0
            ));
        }
        
        items.sort((a, b) -> Integer.compare((int) b.get("unitsSold"), (int) a.get("unitsSold")));
        
        return ResponseEntity.ok(items);
    }

    @GetMapping("/peak-hours")
    public ResponseEntity<Map<String, Object>> getPeakHoursAnalytics() {
        List<Order> orders = orderRepository.findAll();
        Map<Integer, Integer> hourlyDistribution = new HashMap<>();
        
        for (Order order : orders) {
            if (order.getCreatedAt() != null) {
                LocalDateTime dt = order.getCreatedAt();
                int hour = dt.getHour();
                hourlyDistribution.put(hour, hourlyDistribution.getOrDefault(hour, 0) + 1);
            }
        }
        
        int peakHour = 0;
        int peakVolume = 0;
        Map<String, Integer> stringHourDist = new HashMap<>();
        
        for (Map.Entry<Integer, Integer> entry : hourlyDistribution.entrySet()) {
            String hrKey = String.format("%02d:00", entry.getKey());
            stringHourDist.put(hrKey, entry.getValue());
            if (entry.getValue() > peakVolume) {
                peakVolume = entry.getValue();
                peakHour = entry.getKey();
            }
        }
        
        Map<String, Object> data = new HashMap<>();
        data.put("peakHour", String.format("%02d:00", peakHour));
        data.put("peakVolume", peakVolume);
        data.put("hourlyDistribution", stringHourDist);
        return ResponseEntity.ok(data);
    }
}

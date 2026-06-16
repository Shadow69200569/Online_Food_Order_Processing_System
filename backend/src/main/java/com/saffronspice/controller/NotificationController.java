package com.saffronspice.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "*")
public class NotificationController {

    private final List<Map<String, Object>> notifications = new ArrayList<>();

    public NotificationController() {
        // Initialize with default mock notifications matching frontend design
        notifications.add(createNotif(1L, "CRITICAL", "Kitchen Printer Offline", "Troubleshoot or mark as done.", false));
        notifications.add(createNotif(2L, "ORDER", "New Order #ORD-1043 Placed", "Stark Industries has placed a new order.", false));
        notifications.add(createNotif(3L, "DELIVERY", "Rider Arrived at Kitchen", "Courier is waiting for ORD-1042.", true));
    }

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getNotifications() {
        return ResponseEntity.ok(notifications);
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<Map<String, Object>> markRead(@PathVariable Long id) {
        for (Map<String, Object> notif : notifications) {
            if (id.equals(notif.get("id"))) {
                notif.put("isRead", true);
                return ResponseEntity.ok(notif);
            }
        }
        return ResponseEntity.notFound().build();
    }

    @PutMapping("/read-all")
    public ResponseEntity<Map<String, String>> markAllRead() {
        for (Map<String, Object> notif : notifications) {
            notif.put("isRead", true);
        }
        Map<String, String> response = new HashMap<>();
        response.put("status", "SUCCESS");
        response.put("message", "All notifications marked as read");
        return ResponseEntity.ok(response);
    }

    private Map<String, Object> createNotif(Long id, String type, String title, String message, boolean isRead) {
        Map<String, Object> n = new HashMap<>();
        n.put("id", id);
        n.put("type", type);
        n.put("title", title);
        n.put("message", message);
        n.put("isRead", isRead);
        n.put("createdAt", LocalDateTime.now().minusMinutes(id * 5).toString());
        return n;
    }
}

package com.saffronspice.service;

import com.saffronspice.dto.KitchenTicketResponse;
import com.saffronspice.dto.KitchenTicketUpdateRequest;
import com.saffronspice.model.Order;
import com.saffronspice.model.OrderStatus;
import com.saffronspice.model.KitchenTicket;
import com.saffronspice.repository.OrderRepository;
import com.saffronspice.repository.KitchenTicketRepository;
import org.camunda.bpm.engine.RuntimeService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class KitchenService {

    private static final Logger logger = LoggerFactory.getLogger(KitchenService.class);

    @Autowired
    private KitchenTicketRepository kitchenTicketRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private RuntimeService runtimeService;

    @Transactional
    public KitchenTicketResponse createTicket(String orderId) {
        String numericOrderId = orderId.replace("ORD-", "");
        
        // Check if ticket already exists
        List<KitchenTicket> existing = kitchenTicketRepository.findByOrderId(orderId);
        if (!existing.isEmpty()) {
            return mapToResponse(existing.get(0));
        }

        // Create new ticket with default assigned prep station ST-01
        KitchenTicket ticket = new KitchenTicket(
                orderId,
                "ST-01",
                "Unassigned",
                "RECEIVED",
                15 // default prep time estimation
        );

        KitchenTicket saved = kitchenTicketRepository.save(ticket);
        logger.info("[KitchenService] Order #{} - TICKET CREATED", numericOrderId);
        return mapToResponse(saved);
    }

    @Transactional
    public KitchenTicketResponse updateTicketStatus(Long ticketId, KitchenTicketUpdateRequest request) {
        KitchenTicket ticket = kitchenTicketRepository.findById(ticketId)
                .orElseThrow(() -> new IllegalArgumentException("Kitchen Ticket not found: " + ticketId));

        String numericOrderId = ticket.getOrderId().replace("ORD-", "");
        String newStatus = request.getStatus();

        ticket.setStatus(newStatus);
        if (request.getAssignedChef() != null) {
            ticket.setAssignedChef(request.getAssignedChef());
        }
        if (request.getPreparationTime() != null) {
            ticket.setPreparationTime(request.getPreparationTime());
        }

        KitchenTicket saved = kitchenTicketRepository.save(ticket);

        // Fetch corresponding Order to update its global workflow status
        Order order = orderRepository.findById(ticket.getOrderId())
                .orElseThrow(() -> new IllegalArgumentException("Order not found: " + ticket.getOrderId()));

        if ("PREPARING".equals(newStatus)) {
            order.setStatus(OrderStatus.KITCHEN_PREPARATION);
            orderRepository.save(order);
            logger.info("[KitchenService] Order #{} - PREPARING", numericOrderId);
        } else if ("READY".equals(newStatus)) {
            order.setStatus(OrderStatus.FOOD_READY);
            orderRepository.save(order);
            logger.info("[KitchenService] Order #{} - FOOD READY", numericOrderId);

            // Correlate Camunda message to resume the workflow at the Receive Task
            try {
                runtimeService.createMessageCorrelation("Message_FoodReady")
                        .processInstanceBusinessKey(ticket.getOrderId())
                        .correlate();
                logger.info("[KitchenService] Order #{} - Camunda Message_FoodReady correlated", numericOrderId);
            } catch (Exception e) {
                logger.warn("[KitchenService] Order #{} - Could not correlate Message_FoodReady: {}", numericOrderId, e.getMessage());
            }
        }

        return mapToResponse(saved);
    }

    public List<KitchenTicketResponse> getActiveTickets() {
        return kitchenTicketRepository.findAll().stream()
                .filter(t -> !"READY".equals(t.getStatus()))
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<KitchenTicketResponse> getTicketsByOrderId(String orderId) {
        return kitchenTicketRepository.findByOrderId(orderId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private KitchenTicketResponse mapToResponse(KitchenTicket ticket) {
        return new KitchenTicketResponse(
                ticket.getTicketId(),
                ticket.getOrderId(),
                ticket.getStationId(),
                ticket.getAssignedChef(),
                ticket.getStatus(),
                ticket.getPreparationTime(),
                ticket.getCreatedAt(),
                ticket.getUpdatedAt()
        );
    }
}

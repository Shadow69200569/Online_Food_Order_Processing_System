package com.saffronspice.repository;

import com.saffronspice.model.KitchenTicket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface KitchenTicketRepository extends JpaRepository<KitchenTicket, Long> {
    List<KitchenTicket> findByOrderId(String orderId);
    List<KitchenTicket> findByStatus(String status);
}

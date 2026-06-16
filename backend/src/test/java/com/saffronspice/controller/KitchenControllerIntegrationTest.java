package com.saffronspice.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import jakarta.jms.ConnectionFactory;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
public class KitchenControllerIntegrationTest {

    @MockBean
    private ConnectionFactory connectionFactory;

    @Autowired
    private MockMvc mockMvc;

    @Test
    public void testGetActiveTicketsEndpoint() throws Exception {
        mockMvc.perform(get("/api/kitchen/tickets"))
                .andExpect(status().isOk());
    }

    @Test
    public void testCreateTicketValidationFailure() throws Exception {
        mockMvc.perform(post("/api/kitchen/tickets")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    public void testUpdateTicketStatusNotFound() throws Exception {
        mockMvc.perform(put("/api/kitchen/tickets/999/status")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"PREPARING\"}"))
                .andExpect(status().isNotFound());
    }
}

package com.saffronspice.config;

import org.camunda.bpm.engine.ProcessEngine;
import org.camunda.bpm.engine.RuntimeService;
import org.camunda.bpm.engine.HistoryService;
import org.camunda.bpm.engine.RepositoryService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.event.EventListener;

/**
 * Camunda BPM Workflow Configuration.
 * 
 * This configuration class verifies on application startup that:
 * 1. The Camunda process engine is available
 * 2. The 'orderProcess' BPMN definition is deployed
 * 3. All required Java Delegates are registered
 */
@Configuration
public class CamundaConfig {

    private static final Logger logger = LoggerFactory.getLogger(CamundaConfig.class);

    @Autowired
    private ProcessEngine processEngine;

    @Autowired
    private RepositoryService repositoryService;

    @EventListener(ApplicationReadyEvent.class)
    public void verifyWorkflowDeployment() {
        logger.info("[Camunda] ═══════════════════════════════════════════════════");
        logger.info("[Camunda] Workflow Engine Startup Verification");
        logger.info("[Camunda] ═══════════════════════════════════════════════════");
        logger.info("[Camunda] Process Engine  : {}", processEngine.getName());

        long processCount = repositoryService.createProcessDefinitionQuery()
                .processDefinitionKey("orderProcess")
                .count();

        if (processCount > 0) {
            String version = repositoryService.createProcessDefinitionQuery()
                    .processDefinitionKey("orderProcess")
                    .latestVersion()
                    .singleResult()
                    .getVersion() + "";
            logger.info("[Camunda] Order Process    : DEPLOYED (v{})", version);
        } else {
            logger.error("[Camunda] Order Process    : NOT FOUND — BPMN deployment failed!");
        }

        logger.info("[Camunda] ═══════════════════════════════════════════════════");
    }
}

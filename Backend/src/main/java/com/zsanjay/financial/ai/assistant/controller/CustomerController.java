package com.zsanjay.financial.ai.assistant.controller;

import com.zsanjay.financial.ai.assistant.api.CustomersApi;
import com.zsanjay.financial.ai.assistant.model.CreateCustomerRequest;
import com.zsanjay.financial.ai.assistant.model.CustomerResponse;
import com.zsanjay.financial.ai.assistant.model.PageCustomerResponse;
import com.zsanjay.financial.ai.assistant.model.UpdateCustomerRequest;
import com.zsanjay.financial.ai.assistant.service.CustomerService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
public class CustomerController implements CustomersApi {

    private static final Logger logger = LoggerFactory.getLogger(CustomerController.class);

    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @Override
    public ResponseEntity<CustomerResponse> customersCustomerIdGet(UUID customerId) {
        return ResponseEntity.ok(customerService.getCustomerById(customerId));
    }

    @Override
    public ResponseEntity<CustomerResponse> customersCustomerIdPatch(UUID customerId, UpdateCustomerRequest updateCustomerRequest) {
        return null;
    }

    @Override
    public ResponseEntity<PageCustomerResponse> customersGet(String query, Integer page, Integer size) {
        return null;
    }

    @Override
    public ResponseEntity<CustomerResponse> customersPost(CreateCustomerRequest createCustomerRequest) {
        logger.info("createCustomerRequest={}", createCustomerRequest);
        CustomerResponse customerResponse = customerService.createCustomer(createCustomerRequest);
        return ResponseEntity.status(HttpStatus.CREATED).body(customerResponse);
    }
}

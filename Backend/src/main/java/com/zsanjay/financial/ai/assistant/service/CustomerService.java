package com.zsanjay.financial.ai.assistant.service;

import com.zsanjay.financial.ai.assistant.model.CreateCustomerRequest;
import com.zsanjay.financial.ai.assistant.model.CustomerResponse;

import java.util.UUID;

public interface CustomerService {
    CustomerResponse getCustomerById(UUID customerId);

    CustomerResponse createCustomer(CreateCustomerRequest createCustomerRequest);
}

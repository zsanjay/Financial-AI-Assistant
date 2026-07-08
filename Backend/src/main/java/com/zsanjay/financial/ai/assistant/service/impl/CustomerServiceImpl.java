package com.zsanjay.financial.ai.assistant.service.impl;

import com.zsanjay.financial.ai.assistant.entity.Customer;
import com.zsanjay.financial.ai.assistant.exception.ChatSessionAlreadyExistsException;
import com.zsanjay.financial.ai.assistant.exception.CustomerNotFoundException;
import com.zsanjay.financial.ai.assistant.model.CreateCustomerRequest;
import com.zsanjay.financial.ai.assistant.model.CustomerResponse;
import com.zsanjay.financial.ai.assistant.repository.CustomerRepository;
import com.zsanjay.financial.ai.assistant.service.CustomerService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.OffsetDateTime;
import java.util.Optional;
import java.util.UUID;

@Service
public class CustomerServiceImpl implements CustomerService {

    private static final Logger logger = LoggerFactory.getLogger(CustomerServiceImpl.class);

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;

    public CustomerServiceImpl(CustomerRepository customerRepository, PasswordEncoder passwordEncoder) {
        this.customerRepository = customerRepository;
        this.passwordEncoder = passwordEncoder;
    }
    @Override
    public CustomerResponse getCustomerById(UUID customerId) {
        logger.info("getCustomerById customerId={}", customerId);
        Customer customer = customerRepository.findByCaseId(customerId).orElseThrow(() -> new CustomerNotFoundException("Customer not found with id " + customerId));
        return buildCustomerResponse(customer);
    }

    @Override
    public CustomerResponse createCustomer(CreateCustomerRequest createCustomerRequest) {
        logger.info("createCustomer createCustomerRequest={}", createCustomerRequest);
        Optional<Customer> customer = customerRepository.findByEmail(createCustomerRequest.getEmail());
        if (customer.isPresent()) {
            throw new ChatSessionAlreadyExistsException("Customer with email " + createCustomerRequest.getEmail() + " already exists");
        }
        Customer newCustomer = new Customer();
        newCustomer.setEmail(createCustomerRequest.getEmail());
        newCustomer.setDateOfBirth(createCustomerRequest.getDateOfBirth());
        newCustomer.setCreatedAt(OffsetDateTime.now());
        newCustomer.setNationality(createCustomerRequest.getNationality());
        newCustomer.setFullName(createCustomerRequest.getFullName());
        newCustomer.setMobileNumber(createCustomerRequest.getMobileNumber());
        newCustomer.setPassword(passwordEncoder.encode(createCustomerRequest.getPassword()));
        newCustomer.setCaseId(UUID.randomUUID());
        return buildCustomerResponse(customerRepository.save(newCustomer));
    }

    private CustomerResponse buildCustomerResponse(Customer customer) {
        return new CustomerResponse()
                 .createdAt(customer.getCreatedAt())
                .id(customer.getCaseId())
                .dateOfBirth(customer.getDateOfBirth())
                .nationality(customer.getNationality())
                .fullName(customer.getFullName())
                .mobileNumber(customer.getMobileNumber())
                .email(customer.getEmail());
    }
}

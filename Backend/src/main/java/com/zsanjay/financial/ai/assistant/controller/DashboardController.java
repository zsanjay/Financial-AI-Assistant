package com.zsanjay.financial.ai.assistant.controller;

import com.zsanjay.financial.ai.assistant.api.DashboardApi;
import com.zsanjay.financial.ai.assistant.model.DashboardOverviewResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DashboardController implements DashboardApi {
    @Override
    public ResponseEntity<DashboardOverviewResponse> dashboardOverviewGet() {
        return null;
    }
}

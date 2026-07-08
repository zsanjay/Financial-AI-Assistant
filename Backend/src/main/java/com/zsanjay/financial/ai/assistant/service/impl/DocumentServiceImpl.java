package com.zsanjay.financial.ai.assistant.service.impl;

import com.zsanjay.financial.ai.assistant.model.DocumentResponse;
import com.zsanjay.financial.ai.assistant.model.DocumentType;
import com.zsanjay.financial.ai.assistant.service.DocumentService;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@Service
public class DocumentServiceImpl implements DocumentService {
    @Override
    public DocumentResponse uploadDocument(UUID caseId, MultipartFile file, DocumentType documentType, String notes) {
        return null;
    }

    @Override
    public List<DocumentResponse> getDocumentsByCaseId(UUID caseId) {
        return List.of();
    }
}

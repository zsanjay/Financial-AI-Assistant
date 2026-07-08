package com.zsanjay.financial.ai.assistant.service;

import com.zsanjay.financial.ai.assistant.model.DocumentResponse;
import com.zsanjay.financial.ai.assistant.model.DocumentType;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

public interface DocumentService {

    DocumentResponse uploadDocument(UUID caseId, MultipartFile file, DocumentType documentType, String notes);

    List<DocumentResponse> getDocumentsByCaseId(UUID caseId);
}

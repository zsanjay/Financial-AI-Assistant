package com.zsanjay.financial.ai.assistant.controller;

import com.zsanjay.financial.ai.assistant.api.DocumentsApi;
import com.zsanjay.financial.ai.assistant.entity.Document;
import com.zsanjay.financial.ai.assistant.model.BatchDocumentUploadResponse;
import com.zsanjay.financial.ai.assistant.model.DocumentResponse;
import com.zsanjay.financial.ai.assistant.model.DocumentSummaryResponse;
import com.zsanjay.financial.ai.assistant.model.DocumentType;
import com.zsanjay.financial.ai.assistant.service.DocumentService;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@RestController
public class DocumentController implements DocumentsApi {

    private final DocumentService documentService;

    public DocumentController(@Qualifier("localFileStorageService") DocumentService documentService) {
        this.documentService = documentService;
    }
    @Override
    public ResponseEntity<BatchDocumentUploadResponse> casesCaseIdDocumentsBatchPost(UUID caseId, List<MultipartFile> files, List<DocumentType> documentTypes, String notes) {
        return null;
    }

    @Override
    public ResponseEntity<List<DocumentResponse>> casesCaseIdDocumentsGet(UUID caseId) {
        return ResponseEntity.ok(documentService.getDocumentsByCaseId(caseId));
    }

    @Override
    public ResponseEntity<DocumentResponse> casesCaseIdDocumentsPost(UUID caseId, MultipartFile file, DocumentType documentType, String notes) {
        DocumentResponse response = documentService.uploadDocument(caseId, file, documentType, notes);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @Override
    public ResponseEntity<DocumentSummaryResponse> casesCaseIdDocumentsSummaryGet(UUID caseId) {
        return null;
    }

    @Override
    public ResponseEntity<Void> documentsDocumentIdDelete(UUID documentId) {
        return null;
    }

    @Override
    public ResponseEntity<Resource> documentsDocumentIdDownloadGet(UUID documentId) {
        return null;
    }

    @Override
    public ResponseEntity<DocumentResponse> documentsDocumentIdGet(UUID documentId) {
        return null;
    }
}

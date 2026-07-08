package com.zsanjay.financial.ai.assistant.service.impl;

import com.zsanjay.financial.ai.assistant.entity.Document;
import com.zsanjay.financial.ai.assistant.event.DocumentUploadEvent;
import com.zsanjay.financial.ai.assistant.model.DocumentResponse;
import com.zsanjay.financial.ai.assistant.model.DocumentStatus;
import com.zsanjay.financial.ai.assistant.model.DocumentType;
import com.zsanjay.financial.ai.assistant.repository.DocumentRepository;
import com.zsanjay.financial.ai.assistant.service.DocumentService;
import com.zsanjay.financial.ai.assistant.utility.DocumentStorage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.time.OffsetDateTime;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;

@Service
public class LocalFileStorageService extends DocumentStorage implements DocumentService {

    private static final Logger logger = LoggerFactory.getLogger(LocalFileStorageService.class);

    private final DocumentRepository documentRepository;
    private final ApplicationEventPublisher applicationEventPublisher;

    public LocalFileStorageService(DocumentRepository documentRepository, ApplicationEventPublisher applicationEventPublisher) {
        this.documentRepository = documentRepository;
        this.applicationEventPublisher = applicationEventPublisher;
    }


    @Override
    public DocumentResponse uploadDocument(UUID caseId, MultipartFile file, DocumentType documentType, String notes) {
        try {
            if (file.isEmpty()) {
                throw new IllegalArgumentException("File is empty");
            }

            if (!"application/pdf".equalsIgnoreCase(file.getContentType())) {
                throw new IllegalArgumentException("Only PDF files are allowed");
            }

            Path caseDir = getRoot().resolve(caseId.toString());
            logger.info("Uploading document in path caseDir " + caseDir.toString());
            Files.createDirectories(caseDir);

            Path target = caseDir.resolve(Objects.requireNonNull(file.getOriginalFilename()));
            logger.info("Uploading document in path target " + target.toString());
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);

            Optional<Document> optionalDocument = documentRepository.findByCaseIdAndDocumentType(caseId, documentType);
            Document document = null;
            if (optionalDocument.isPresent()) {
                document = optionalDocument.get();
            } else {
                document = new Document();
                document.setDocumentId(UUID.randomUUID());
                document.setCaseId(caseId);
                document.setDocumentStatus(DocumentStatus.UPLOADED);
            }
            document.setDocumentType(documentType);
            document.setDocumentName(file.getOriginalFilename());
            document.setContentType(file.getContentType());
            document.setDocSize(file.getBytes().length);
            document.setUploadedAt(OffsetDateTime.now());
            DocumentResponse response = getDocumentResponse(documentRepository.save(document));
            applicationEventPublisher.publishEvent(new DocumentUploadEvent(response.getId()));
            return response;
        } catch (IOException e) {
            throw new RuntimeException("Failed to store file", e);
        }
    }

    @Override
    public List<DocumentResponse> getDocumentsByCaseId(UUID caseId) {
        List<Document> documents = documentRepository.findByCaseId(caseId);
        return documents.stream().map(this::getDocumentResponse).toList();
    }

    private DocumentResponse getDocumentResponse(Document document) {
        return new DocumentResponse()
                .documentType(document.getDocumentType())
                .id(document.getDocumentId())
                .fileName(document.getDocumentName())
                .documentType(document.getDocumentType())
                .uploadedAt(document.getUploadedAt())
                .sizeBytes(document.getDocSize())
                .contentType(document.getContentType())
                .status(document.getDocumentStatus())
                .caseId(document.getCaseId());
    }
}

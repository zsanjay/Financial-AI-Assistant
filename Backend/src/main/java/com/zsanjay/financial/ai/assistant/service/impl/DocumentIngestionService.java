package com.zsanjay.financial.ai.assistant.service.impl;

import com.zsanjay.financial.ai.assistant.entity.Document;
import com.zsanjay.financial.ai.assistant.event.DocumentUploadEvent;
import com.zsanjay.financial.ai.assistant.repository.DocumentRepository;
import com.zsanjay.financial.ai.assistant.utility.DocumentStorage;
import org.springframework.ai.reader.pdf.PagePdfDocumentReader;
import org.springframework.ai.reader.pdf.ParagraphPdfDocumentReader;
import org.springframework.ai.transformer.splitter.TextSplitter;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.context.event.EventListener;
import org.springframework.core.io.Resource;
import org.springframework.core.io.PathResource;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.nio.file.Path;
import java.util.Optional;
import java.util.UUID;

@Service
public class DocumentIngestionService {

    private final VectorStore vectorStore;
    private final DocumentRepository documentRepository;
    private final DocumentStorage documentStorage;

    public DocumentIngestionService(VectorStore vectorStore, DocumentRepository documentRepository, DocumentStorage documentStorage) {
        this.vectorStore = vectorStore;
        this.documentRepository = documentRepository;
        this.documentStorage = documentStorage;
    }

    @EventListener(DocumentUploadEvent.class)
    public void onDocumentUpload(DocumentUploadEvent documentUploadEvent) {
        Optional<Document> documentOptional = documentRepository.findByDocumentId(documentUploadEvent.documentId());
        documentOptional.ifPresent(document -> {
            UUID caseId = document.getCaseId();
            Path root = documentStorage.getRoot();
            Path filePath = root.resolve(caseId.toString()).resolve(document.getDocumentName());
            Resource resource = new PathResource(filePath);
            if (!resource.exists()) {
                // resource not found on filesystem - skip processing (could also log or throw)
                return;
            }
            var pdfReader = new PagePdfDocumentReader(resource);
            TextSplitter textSplitter = new TokenTextSplitter();
            vectorStore.accept(textSplitter.apply(pdfReader.get()));
        });
    }
}
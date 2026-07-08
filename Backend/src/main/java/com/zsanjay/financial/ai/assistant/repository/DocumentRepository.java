package com.zsanjay.financial.ai.assistant.repository;

import com.zsanjay.financial.ai.assistant.entity.Document;
import com.zsanjay.financial.ai.assistant.model.DocumentType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface DocumentRepository extends JpaRepository<Document, Long> {
    List<Document> findByCaseId(UUID caseId);
    Optional<Document> findByDocumentId(UUID documentId);

    Optional<Document> findByCaseIdAndDocumentType(UUID caseId, DocumentType documentType);
}

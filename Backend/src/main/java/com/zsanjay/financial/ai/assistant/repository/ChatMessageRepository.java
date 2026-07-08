package com.zsanjay.financial.ai.assistant.repository;

import com.zsanjay.financial.ai.assistant.entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;
import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    List<ChatMessage> findChatMessageBySession_SessionId(UUID sessionId);

    ChatMessage findChatMessageByMessageEqualsIgnoreCase(String message);
}

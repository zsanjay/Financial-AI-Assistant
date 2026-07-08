package com.zsanjay.financial.ai.assistant.controller;

import com.zsanjay.financial.ai.assistant.api.AiChatApi;
import com.zsanjay.financial.ai.assistant.model.ChatMessageRequest;
import com.zsanjay.financial.ai.assistant.model.ChatMessageResponse;
import com.zsanjay.financial.ai.assistant.model.ChatSessionResponse;
import com.zsanjay.financial.ai.assistant.model.CreateChatSessionRequest;
import com.zsanjay.financial.ai.assistant.service.ChatService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
public class ChatController implements AiChatApi {

   private static final Logger logger = LoggerFactory.getLogger(ChatController.class);

   private final ChatService chatService;

   public ChatController(ChatService chatService) {
       this.chatService = chatService;
   }

    @Override
    public ResponseEntity<List<ChatSessionResponse>> casesCaseIdChatSessionsGet(UUID caseId) {
       logger.info("Received request to list chat sessions for case id {}", caseId);
        return ResponseEntity.ok(chatService.getChatSessionsBySessionId(caseId));
    }

    @Override
    public ResponseEntity<ChatSessionResponse> casesCaseIdChatSessionsPost(UUID caseId, CreateChatSessionRequest createChatSessionRequest) {
       logger.info("Received request to create chat session for case id {}", caseId);
        return ResponseEntity.status(HttpStatus.CREATED).body(chatService.createChatSession(createChatSessionRequest, caseId));
    }

    @Override
    public ResponseEntity<ChatSessionResponse> chatSessionsSessionIdGet(UUID sessionId) {
       logger.info("Received request to list chat sessions for session id {}", sessionId);
        return ResponseEntity.ok(chatService.getChatSessionBySessionId(sessionId));
    }

    @Override
    public ResponseEntity<List<ChatMessageResponse>> chatSessionsSessionIdMessagesGet(UUID sessionId) {
       logger.info("Received request to list chat messages for session id {}", sessionId);
        return ResponseEntity.ok(chatService.getChatMessagesBySessionId(sessionId));
    }

    @Override
    public ResponseEntity<ChatMessageResponse> chatSessionsSessionIdMessagesPost(UUID sessionId, ChatMessageRequest chatMessageRequest) {
       logger.info("Received request to create chat session for session id {}", sessionId);
        return ResponseEntity.status(HttpStatus.CREATED).body(chatService.createChatMessage(chatMessageRequest, sessionId));
    }

    @Override
    public ResponseEntity<String> chatSessionsSessionIdMessagesStreamPost(UUID sessionId, ChatMessageRequest chatMessageRequest) {
        return null;
    }
}

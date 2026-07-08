package com.zsanjay.financial.ai.assistant.service.impl;

import com.zsanjay.financial.ai.assistant.entity.ChatMessage;
import com.zsanjay.financial.ai.assistant.entity.ChatSession;
import com.zsanjay.financial.ai.assistant.exception.ChatSessionAlreadyExistsException;
import com.zsanjay.financial.ai.assistant.exception.ChatSessionNotFound;
import com.zsanjay.financial.ai.assistant.model.ChatMessageRequest;
import com.zsanjay.financial.ai.assistant.model.ChatMessageResponse;
import com.zsanjay.financial.ai.assistant.model.ChatSessionResponse;
import com.zsanjay.financial.ai.assistant.model.CreateChatSessionRequest;
import com.zsanjay.financial.ai.assistant.repository.ChatMessageRepository;
import com.zsanjay.financial.ai.assistant.repository.ChatSessionRepository;
import com.zsanjay.financial.ai.assistant.service.ChatService;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.client.advisor.vectorstore.QuestionAnswerAdvisor;
import org.springframework.ai.vectorstore.pgvector.PgVectorStore;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.UUID;

@Service
public class ChatServiceImpl implements ChatService {

    private static final Logger logger = LoggerFactory.getLogger(ChatServiceImpl.class);

    private final ChatClient chatClient;
    private final ChatSessionRepository chatSessionRepository;
    private final ChatMessageRepository chatMessageRepository;

    public ChatServiceImpl(ChatClient.Builder builder, PgVectorStore pgVectorStore,
                           ChatSessionRepository chatSessionRepository,
                           ChatMessageRepository chatMessageRepository) {
        this.chatClient = builder
                .defaultAdvisors(QuestionAnswerAdvisor.builder(pgVectorStore).build())
                .build();
        this.chatSessionRepository = chatSessionRepository;
        this.chatMessageRepository = chatMessageRepository;
    }


    @Override
    public List<ChatSessionResponse> getChatSessionsBySessionId(UUID caseId) {
        logger.info("getChatSessionsBySessionId caseId:{}", caseId);
        List<ChatSession> chatSessionList = chatSessionRepository.findChatSessionByCaseId(caseId);
        return chatSessionList.stream().map(this::buildChatSessionResponse).toList();
    }

    @Override
    public ChatSessionResponse createChatSession(CreateChatSessionRequest createChatSessionRequest, UUID caseId) {
        logger.info("createChatSession caseId:{}", caseId);
        boolean isChatSessionAlreadyExists = chatSessionRepository.findChatSessionByCaseId(caseId).isEmpty();
        logger.info("isChatSessionAlreadyExists:{}", isChatSessionAlreadyExists);
        if (!isChatSessionAlreadyExists) {
            throw new ChatSessionAlreadyExistsException("Chat Session already exists for the case id: " + caseId);
        }
        ChatSession chatSession = new ChatSession();
        chatSession.setCaseId(caseId);
        chatSession.setChatMessages(new ArrayList<>());
        chatSession.setCreatedAt(OffsetDateTime.now());
        chatSession.setTitle(createChatSessionRequest.getTitle());
        chatSession = chatSessionRepository.save(chatSession);
        return buildChatSessionResponse(chatSession);
    }

    private ChatSessionResponse buildChatSessionResponse(ChatSession chatSession) {
        return new ChatSessionResponse()
                .caseId(chatSession.getCaseId())
                .createdAt(chatSession.getCreatedAt())
                .title(chatSession.getTitle())
                .id(chatSession.getSessionId());
    }

    @Override
    public ChatSessionResponse getChatSessionBySessionId(UUID sessionId) {
        logger.info("getChatSessionBySessionId sessionId:{}", sessionId);
        ChatSession chatSession = chatSessionRepository.findChatSessionBySessionId(sessionId);
        return buildChatSessionResponse(chatSession);
    }

    @Override
    public List<ChatMessageResponse> getChatMessagesBySessionId(UUID sessionId) {
        logger.info("getChatMessagesBySessionId sessionId:{}", sessionId);
        List<ChatMessage> chatMessageList = chatMessageRepository.findChatMessageBySession_SessionId(sessionId);
        return chatMessageList.stream().map(this::buildChatMessageResponse).toList();
    }

    private ChatMessageResponse buildChatMessageResponse(ChatMessage chatMessage) {
        return new ChatMessageResponse()
                .id(chatMessage.getId())
                .sessionId(chatMessage.getSession().getSessionId())
                .content(chatMessage.getContent())
                .createdAt(chatMessage.getCreatedAt());
    }

    @Override
    @Transactional
    public ChatMessageResponse createChatMessage(ChatMessageRequest chatMessageRequest, UUID sessionId) {
        logger.info("createChatMessage sessionId:{} and message:{}", sessionId,  chatMessageRequest.getMessage());
        ChatSession chatSession = chatSessionRepository.findChatSessionBySessionId(sessionId);
        String message = chatMessageRequest.getMessage().trim();
        if(Objects.isNull(chatSession)) {
            throw new ChatSessionNotFound("Session not found for the session id: " + sessionId);
        }
        if(StringUtils.isBlank(message)) {
            throw new IllegalArgumentException("Message is empty");
        }

        ChatMessage existingMessage = chatMessageRepository.findChatMessageByMessageEqualsIgnoreCase(message);
        if(Objects.nonNull(existingMessage)) {
            return buildChatMessageResponse(existingMessage);
        }

        String content = chatClient.prompt()
                .user(message)
                .call()
                .content();

        logger.info("createChatMessage content:{}", content);

        ChatMessage chatMessage = new ChatMessage();
        chatMessage.setContent(content);
        chatMessage.setSession(chatSession);
        chatMessage.setCreatedAt(OffsetDateTime.now());
        chatMessage.setMessage(message);
        chatMessage = chatMessageRepository.save(chatMessage);
        chatSession.getChatMessages().add(chatMessage);
        chatSessionRepository.save(chatSession);
        return buildChatMessageResponse(chatMessage);
    }
}

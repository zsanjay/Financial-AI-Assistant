package com.zsanjay.financial.ai.assistant.service;

import com.zsanjay.financial.ai.assistant.model.ChatMessageRequest;
import com.zsanjay.financial.ai.assistant.model.ChatMessageResponse;
import com.zsanjay.financial.ai.assistant.model.ChatSessionResponse;
import com.zsanjay.financial.ai.assistant.model.CreateChatSessionRequest;

import java.util.List;
import java.util.UUID;

public interface ChatService {
    List<ChatSessionResponse> getChatSessionsBySessionId(UUID caseId);

    ChatSessionResponse createChatSession(CreateChatSessionRequest createChatSessionRequest, UUID caseId);

    ChatSessionResponse getChatSessionBySessionId(UUID sessionId);

    List<ChatMessageResponse> getChatMessagesBySessionId(UUID sessionId);

    ChatMessageResponse createChatMessage(ChatMessageRequest chatMessageRequest, UUID sessionId);
}

package com.zsanjay.financial.ai.assistant.exception;

public class ChatSessionNotFound extends RuntimeException {

    public ChatSessionNotFound(String message) {
        super(message);
    }
    public ChatSessionNotFound(String message, Throwable cause) {
        super(message, cause);
    }
}

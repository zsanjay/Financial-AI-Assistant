package com.zsanjay.financial.ai.assistant.exception;

public class ChatSessionAlreadyExistsException extends RuntimeException {
    public ChatSessionAlreadyExistsException(String message) {
        super(message);
    }
    public ChatSessionAlreadyExistsException(String message, Throwable cause) {
        super(message, cause);
    }
}

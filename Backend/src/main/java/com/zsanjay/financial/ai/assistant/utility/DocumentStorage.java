package com.zsanjay.financial.ai.assistant.utility;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.nio.file.Path;
import java.nio.file.Paths;

@Component
public class DocumentStorage {

    @Value("${app.storage.docs-path:src/main/resources/docs/}")
    private String docsPath;

    private Path root;

    @PostConstruct
    public void initializeRoot() {
        this.root = Paths.get(System.getProperty("user.dir") + "/" + docsPath).toAbsolutePath();
    }

    public Path getRoot() {
        return root;
    }
}

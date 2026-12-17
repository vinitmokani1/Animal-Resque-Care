package com.pawsafe;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * PawSafe v2 — Animal Rescue Care Platform
 * Role-based: User | NGO/Rescue Team | Operator
 */
@SpringBootApplication
public class PawSafeApplication {
    public static void main(String[] args) {
        SpringApplication.run(PawSafeApplication.class, args);
    }
}

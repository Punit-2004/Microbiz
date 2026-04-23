package com.vendor.vendorops.controller;

import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class ChatController {

    @PostMapping("/chat")
    public Map<String, String> chat(@RequestBody Map<String, String> request) {

        String message = request.get("message").toLowerCase();

        String reply;

        if (message.contains("add product")) {
            reply = "Go to the Products page and click 'Add Product'.";
        }
        else if (message.contains("sales")) {
            reply = "You can view sales statistics in the Sales section.";
        }
        else if (message.contains("invoice")) {
            reply = "Invoices can be generated from the Orders page.";
        }
        else {
            reply = "I can help with products, sales, or invoices.";
        }

        return Map.of("reply", reply);
    }
}
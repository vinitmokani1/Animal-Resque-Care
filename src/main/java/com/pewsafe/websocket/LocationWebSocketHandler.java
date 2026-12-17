package com.pawsafe.websocket;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.pawsafe.entity.LocationLog;
import com.pawsafe.repository.LocationLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.*;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.io.IOException;
import java.util.*;

@Component
public class LocationWebSocketHandler extends TextWebSocketHandler {

    @Autowired
    private LocationLogRepository locationLogRepo;

    private final ObjectMapper objectMapper = new ObjectMapper();
    // Maps rescueId -> set of WebSocketSessions
    private final Map<Long, Set<WebSocketSession>> rescueSessions = new HashMap<>();

    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        Long rescueId = getRescueIdFromSession(session);
        if (rescueId != null) {
            rescueSessions.computeIfAbsent(rescueId, k -> Collections.synchronizedSet(new HashSet<>())).add(session);
        }
    }

    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
        String payload = message.getPayload();
        try {
            Map<String, Object> data = objectMapper.readValue(payload, Map.class);
            
            Number rescueIdNum = (Number) data.get("rescueId");
            Number latNum = (Number) data.get("latitude");
            Number lngNum = (Number) data.get("longitude");
            Number accNum = (Number) data.get("accuracy");

            if (rescueIdNum != null && latNum != null && lngNum != null) {
                Long rescueId = rescueIdNum.longValue();
                Double lat = latNum.doubleValue();
                Double lng = lngNum.doubleValue();
                Double accuracy = accNum != null ? accNum.doubleValue() : 0.0;

                // Save to database
                LocationLog log = new LocationLog(rescueId, lat, lng, accuracy);
                locationLogRepo.save(log);

                // Broadcast to all active sessions tracking this rescueId
                Set<WebSocketSession> sessions = rescueSessions.get(rescueId);
                if (sessions != null) {
                    TextMessage broadcastMsg = new TextMessage(payload);
                    synchronized (sessions) {
                        for (WebSocketSession s : sessions) {
                            if (s.isOpen()) {
                                s.sendMessage(broadcastMsg);
                            }
                        }
                    }
                }
            }
        } catch (Exception e) {
            System.err.println("Error processing location WebSocket message: " + e.getMessage());
        }
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) throws Exception {
        Long rescueId = getRescueIdFromSession(session);
        if (rescueId != null && rescueSessions.containsKey(rescueId)) {
            rescueSessions.get(rescueId).remove(session);
        }
    }

    private Long getRescueIdFromSession(WebSocketSession session) {
        try {
            String path = session.getUri().getPath(); // e.g. /ws/location/1
            String[] parts = path.split("/");
            if (parts.length > 0) {
                String last = parts[parts.length - 1];
                return Long.parseLong(last);
            }
        } catch (Exception ignored) {}
        return null;
    }
}

package com.msmp.config;

import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/health")
@RequiredArgsConstructor
public class HealthController {

    private final StringRedisTemplate redisTemplate;

    @GetMapping
    public Map<String, String> health() {
        try {
            redisTemplate.opsForValue().set("health-check", "ok");
            String val = redisTemplate.opsForValue().get("health-check");
            return Map.of("status", "UP", "redis", val != null ? "connected" : "error");
        } catch (Exception e) {
            return Map.of("status", "UP", "redis", "disconnected");
        }
    }
}

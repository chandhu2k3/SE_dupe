package com.msmp.persona.controller;

import com.msmp.persona.dto.UserDTO;
import com.msmp.persona.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public ResponseEntity<UserDTO> getCurrentUser(Authentication authentication) {
        return ResponseEntity.ok(userService.getCurrentUser(authentication.getName()));
    }

    @GetMapping
    public ResponseEntity<List<UserDTO>> getUsersBySchool(@RequestParam(required = false) UUID schoolId) {
        return ResponseEntity.ok(userService.getUsersBySchool(schoolId));
    }
}

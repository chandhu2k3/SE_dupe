package com.msmp.persona.controller;

import com.msmp.persona.dto.StudentProfileDTO;
import com.msmp.persona.dto.TeacherProfileDTO;
import com.msmp.persona.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/profiles")
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;

    @GetMapping("/teacher/{userId}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'TEACHER')")
    public ResponseEntity<TeacherProfileDTO> getTeacherProfile(@PathVariable UUID userId) {
        return ResponseEntity.ok(profileService.getTeacherProfile(userId));
    }

    @PutMapping("/teacher/{userId}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN', 'TEACHER')")
    public ResponseEntity<TeacherProfileDTO> updateTeacherProfile(
            @PathVariable UUID userId, @RequestBody TeacherProfileDTO dto) {
        return ResponseEntity.ok(profileService.updateTeacherProfile(userId, dto));
    }

    @GetMapping("/student/{userId}")
    public ResponseEntity<StudentProfileDTO> getStudentProfile(@PathVariable UUID userId) {
        return ResponseEntity.ok(profileService.getStudentProfile(userId));
    }

    @PutMapping("/student/{userId}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<StudentProfileDTO> updateStudentProfile(
            @PathVariable UUID userId, @RequestBody StudentProfileDTO dto) {
        return ResponseEntity.ok(profileService.updateStudentProfile(userId, dto));
    }
}

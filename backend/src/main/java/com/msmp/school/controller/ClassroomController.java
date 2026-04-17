package com.msmp.school.controller;

import com.msmp.school.dto.ClassroomDTO;
import com.msmp.school.service.ClassroomService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/schools/{schoolId}/classrooms")
@RequiredArgsConstructor
public class ClassroomController {

    private final ClassroomService classroomService;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    public ResponseEntity<List<ClassroomDTO>> getClassrooms(@PathVariable UUID schoolId) {
        return ResponseEntity.ok(classroomService.getClassroomsBySchool(schoolId));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    public ResponseEntity<ClassroomDTO> createClassroom(@PathVariable UUID schoolId, @RequestBody ClassroomDTO classroomDTO) {
        classroomDTO.setSchoolId(schoolId);
        return ResponseEntity.ok(classroomService.createClassroom(classroomDTO));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    public ResponseEntity<Void> deleteClassroom(@PathVariable UUID id) {
        classroomService.deleteClassroom(id);
        return ResponseEntity.noContent().build();
    }
}


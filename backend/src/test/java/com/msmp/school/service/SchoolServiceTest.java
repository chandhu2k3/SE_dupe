package com.msmp.school.service;

import com.msmp.school.repository.SchoolRepository;
import com.msmp.school.repository.ClassroomRepository;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.junit.jupiter.api.BeforeEach;

import java.util.Collections;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class SchoolServiceTest {

    @Mock private SchoolRepository schoolRepository;
    @InjectMocks private SchoolService schoolService;

    @BeforeEach
    void setUp() { MockitoAnnotations.openMocks(this); }

    @Test
    void getAllSchools_ShouldReturnEmptyListWhenNoSchools() {
        when(schoolRepository.findAll()).thenReturn(Collections.emptyList());
        var result = schoolService.getAllSchools();
        assertNotNull(result);
        assertTrue(result.isEmpty());
    }

    @Test
    void getSchoolById_ShouldThrowWhenNotFound() {
        UUID id = UUID.randomUUID();
        when(schoolRepository.findById(id)).thenReturn(java.util.Optional.empty());
        assertThrows(RuntimeException.class, () -> schoolService.getSchoolById(id));
    }
}

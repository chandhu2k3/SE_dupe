package com.msmp.persona.service;

import com.msmp.persona.dto.TeacherProfileDTO;
import com.msmp.persona.model.TeacherProfile;
import com.msmp.persona.repository.TeacherProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final TeacherProfileRepository teacherProfileRepository;

    public TeacherProfileDTO getTeacherProfile(UUID userId) {
        TeacherProfile profile = teacherProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Teacher profile not found"));
        return mapTeacherToDTO(profile);
    }

    public TeacherProfileDTO updateTeacherProfile(UUID userId, TeacherProfileDTO dto) {
        TeacherProfile profile = teacherProfileRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Teacher profile not found"));
        profile.setDepartment(dto.getDepartment());
        profile.setQualification(dto.getQualification());
        profile.setJoinedDate(dto.getJoinedDate());
        return mapTeacherToDTO(teacherProfileRepository.save(profile));
    }

    private TeacherProfileDTO mapTeacherToDTO(TeacherProfile profile) {
        return TeacherProfileDTO.builder()
                .id(profile.getId())
                .userId(profile.getUserId())
                .schoolId(profile.getSchoolId())
                .department(profile.getDepartment())
                .qualification(profile.getQualification())
                .joinedDate(profile.getJoinedDate())
                .build();
    }
}

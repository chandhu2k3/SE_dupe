package com.msmp.school.service;

import com.msmp.school.dto.SchoolDTO;
import com.msmp.school.model.School;
import com.msmp.school.repository.SchoolRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SchoolService {

    private final SchoolRepository schoolRepository;

    @Cacheable(value = "schools")
    public List<SchoolDTO> getAllSchools() {
        return schoolRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Cacheable(value = "school", key = "#id")
    public SchoolDTO getSchoolById(UUID id) {
        return schoolRepository.findById(id)
                .map(this::mapToDTO)
                .orElseThrow();
    }

    @CacheEvict(value = {"schools", "school"}, allEntries = true)
    public SchoolDTO createSchool(SchoolDTO dto) {
        School school = School.builder()
                .name(dto.getName())
                .code(dto.getCode())
                .address(dto.getAddress())
                .contactEmail(dto.getContactEmail())
                .contactPhone(dto.getContactPhone())
                .isActive(true)
                .build();
        return mapToDTO(schoolRepository.save(school));
    }

    @CacheEvict(value = {"schools", "school"}, key = "#id", allEntries = true)
    public SchoolDTO updateSchool(UUID id, SchoolDTO dto) {
        School school = schoolRepository.findById(id).orElseThrow();
        school.setName(dto.getName());
        school.setAddress(dto.getAddress());
        school.setContactEmail(dto.getContactEmail());
        school.setContactPhone(dto.getContactPhone());
        school.setActive(dto.isActive());
        return mapToDTO(schoolRepository.save(school));
    }

    @CacheEvict(value = {"schools", "school"}, key = "#id", allEntries = true)
    public void deleteSchool(UUID id) {
        schoolRepository.deleteById(id);
    }

    private SchoolDTO mapToDTO(School school) {
        return SchoolDTO.builder()
                .id(school.getId())
                .name(school.getName())
                .code(school.getCode())
                .address(school.getAddress())
                .contactEmail(school.getContactEmail())
                .contactPhone(school.getContactPhone())
                .isActive(school.isActive())
                .build();
    }
}



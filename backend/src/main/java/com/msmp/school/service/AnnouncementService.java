package com.msmp.school.service;

import com.msmp.school.dto.AnnouncementDTO;
import com.msmp.school.model.Announcement;
import com.msmp.school.repository.AnnouncementRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AnnouncementService {

    private final AnnouncementRepository announcementRepository;

    public List<AnnouncementDTO> getAnnouncementsBySchoolAndRole(UUID schoolId, String role) {
        return announcementRepository
                .findAllBySchoolIdAndTargetRoleOrTargetRoleIsNull(schoolId, role)
                .stream().map(this::mapToDTO).toList();
    }

    private AnnouncementDTO mapToDTO(Announcement a) {
        return AnnouncementDTO.builder()
                .id(a.getId())
                .schoolId(a.getSchoolId())
                .title(a.getTitle())
                .content(a.getContent())
                .authorId(a.getAuthorId())
                .targetRole(a.getTargetRole())
                .createdAt(a.getCreatedAt())
                .build();
    }
}

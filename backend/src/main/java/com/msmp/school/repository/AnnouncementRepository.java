package com.msmp.school.repository;

import com.msmp.school.model.Announcement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface AnnouncementRepository extends JpaRepository<Announcement, UUID> {
    List<Announcement> findAllBySchoolId(UUID schoolId);
    List<Announcement> findAllBySchoolIdAndTargetRoleOrTargetRoleIsNull(UUID schoolId, String targetRole);
}


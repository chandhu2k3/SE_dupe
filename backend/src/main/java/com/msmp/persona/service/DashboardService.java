package com.msmp.persona.service;

import com.msmp.persona.dto.DashboardResponse;
import com.msmp.persona.model.User;
import com.msmp.persona.repository.UserRepository;
import com.msmp.school.repository.SchoolRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final UserRepository userRepository;
    private final SchoolRepository schoolRepository;

    public DashboardResponse getDashboardData(User user) {
        return switch (user.getRole()) {
            case SUPER_ADMIN -> DashboardResponse.builder()
                    .welcomeMessage("Welcome, Super Admin " + user.getFirstName())
                    .stats(Map.of(
                            "totalSchools", schoolRepository.count(),
                            "totalUsers", userRepository.count()
                    ))
                    .build();
            case ADMIN -> DashboardResponse.builder()
                    .welcomeMessage("Welcome, Admin " + user.getFirstName())
                    .stats(Map.of(
                            "totalUsersInSchool", (long) userRepository.findAllBySchoolId(user.getSchoolId()).size()
                    ))
                    .build();
            default -> DashboardResponse.builder()
                    .welcomeMessage("Welcome, " + user.getFirstName())
                    .build();
        };
    }
}

package com.msmp.persona.service;

import com.msmp.persona.dto.UserDTO;
import com.msmp.persona.model.User;
import com.msmp.persona.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public UserDTO getCurrentUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return mapToDTO(user);
    }

    public List<UserDTO> getUsersBySchool(UUID schoolId) {
        return userRepository.findAllBySchoolId(schoolId).stream()
                .map(this::mapToDTO).toList();
    }

    private UserDTO mapToDTO(User user) {
        return UserDTO.builder()
                .id(user.getId())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .role(user.getRole())
                .schoolId(user.getSchoolId())
                .isActive(user.isActive())
                .build();
    }
}

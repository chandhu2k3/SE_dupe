package com.msmp.school.service;

import com.msmp.school.dto.ClassroomDTO;
import com.msmp.school.model.Classroom;
import com.msmp.school.repository.ClassroomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ClassroomService {

    private final ClassroomRepository classroomRepository;

    public List<ClassroomDTO> getClassroomsBySchool(UUID schoolId) {
        return classroomRepository.findAllBySchoolId(schoolId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public ClassroomDTO createClassroom(ClassroomDTO dto) {
        Classroom classroom = Classroom.builder()
                .schoolId(dto.getSchoolId())
                .name(dto.getName())
                .grade(dto.getGrade())
                .section(dto.getSection())
                .capacity(dto.getCapacity())
                .build();
        return mapToDTO(classroomRepository.save(classroom));
    }

    public void deleteClassroom(UUID id) {
        classroomRepository.deleteById(id);
    }

    private ClassroomDTO mapToDTO(Classroom classroom) {
        return ClassroomDTO.builder()
                .id(classroom.getId())
                .schoolId(classroom.getSchoolId())
                .name(classroom.getName())
                .grade(classroom.getGrade())
                .section(classroom.getSection())
                .capacity(classroom.getCapacity())
                .build();
    }
}


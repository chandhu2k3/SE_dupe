package com.msmp.school.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class SchoolDTO {
    private UUID id;
    private String name;
    private String code;
    private String address;
    private String contactEmail;
    private String contactPhone;
    private boolean isActive;
}

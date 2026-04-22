package com.msmp.persona.util;

public class PasswordValidator {

    private static final int MIN_LENGTH = 8;

    public static boolean isValid(String password) {
        if (password == null || password.length() < MIN_LENGTH) {
            return false;
        }
        boolean hasUppercase = password.chars().anyMatch(Character::isUpperCase);
        boolean hasLowercase = password.chars().anyMatch(Character::isLowerCase);
        boolean hasDigit = password.chars().anyMatch(Character::isDigit);
        return hasUppercase && hasLowercase && hasDigit;
    }

    public static String getRequirementsMessage() {
        return "Password must be at least " + MIN_LENGTH
                + " characters with uppercase, lowercase, and digit";
    }
}

package org.example.util;

/**
 * Utility class for validating user inputs and business rules.
 * Centralizes validation logic to keep the Service layer clean and readable.
 */
public final class ValidationUtil {

    /**
     * Private constructor to prevent instantiation of this utility class.
     */
    private ValidationUtil() {
        throw new UnsupportedOperationException("Utility class cannot be instantiated");
    }

    /**
     * Checks if the provided password meets the minimum security requirements.
     * Requirement: Must not be null/empty and must be at least 8 characters long.
     *
     * @param password The password string to validate.
     * @return true if the password is valid, false otherwise.
     */
    public static boolean isValidPassword(String password) {
        if (password == null || password.trim().isEmpty()) {
            return false;
        }
        return password.length() >= 8;
    }

    /**
     * Checks if the provided email address has a valid format using Regular Expressions.
     *
     * @param email The email string to validate.
     * @return true if the email format is valid, false otherwise.
     */
    public static boolean isValidEmail(String email) {
        if (email == null || email.trim().isEmpty()) {
            return false;
        }
        // Standard regex for basic email validation
        String emailRegex = "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,6}$";
        return email.matches(emailRegex);
    }
    
    /**
     * Ensures that a required object is not null.
     *
     * @param object  The object to check.
     * @param message The exception message to throw if the object is null.
     * @throws IllegalArgumentException if the object is null.
     */
    public static void requireNonNull(Object object, String message) {
        if (object == null) {
            throw new IllegalArgumentException(message);
        }
    }
}

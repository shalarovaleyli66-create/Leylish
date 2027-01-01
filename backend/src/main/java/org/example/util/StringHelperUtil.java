package org.example.util;

/**
 * Utility class for common String manipulation operations.
 * Provides null-safe methods to handle text formatting and validation.
 */
public final class StringHelperUtil {

    /**
     * Private constructor to prevent instantiation of this utility class.
     */
    private StringHelperUtil() {
        throw new UnsupportedOperationException("Utility class cannot be instantiated");
    }

    /**
     * Safely trims the input string. Returns an empty string if the input is null.
     *
     * @param input The string to be trimmed (can be null).
     * @return The trimmed string, or an empty string if the input was null.
     */
    public static String safeTrim(String input) {
        return (input != null) ? input.trim() : "";
    }

    /**
     * Checks if a given string is null, empty, or contains only whitespace.
     *
     * @param input The string to check.
     * @return true if the string is null, empty, or blank; false otherwise.
     */
    public static boolean isNullOrEmpty(String input) {
        return input == null || input.trim().isEmpty();
    }

    /**
     * Capitalizes the first letter of the given string.
     *
     * @param input The string to capitalize.
     * @return The string with the first letter capitalized.
     */
    public static String capitalize(String input) {
        if (isNullOrEmpty(input)) {
            return input;
        }
        return input.substring(0, 1).toUpperCase() + input.substring(1).toLowerCase();
    }
}

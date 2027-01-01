package org.example.util;

import org.springframework.http.HttpStatus;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * Utility class for generating standardized API responses.
 * Ensures consistency across all REST API endpoints.
 */
public final class ApiResponseUtil {

    /**
     * Private constructor to prevent instantiation of this utility class.
     */
    private ApiResponseUtil() {
        throw new UnsupportedOperationException("Utility class cannot be instantiated");
    }

    /**
     * Generates a standardized success response map.
     *
     * @param message The success message to be displayed.
     * @param data    The actual data payload to be returned.
     * @return A Map containing the standardized success response.
     */
    public static Map<String, Object> createSuccessResponse(String message, Object data) {
        Map<String, Object> response = new HashMap<>();
        response.put("timestamp", LocalDateTime.now());
        response.put("status", HttpStatus.OK.value());
        response.put("message", message);
        response.put("data", data);
        return response;
    }

    /**
     * Generates a standardized error response map.
     *
     * @param message The error message describing the issue.
     * @param status  The HTTP status code representing the error.
     * @return A Map containing the standardized error response.
     */
    public static Map<String, Object> createErrorResponse(String message, HttpStatus status) {
        Map<String, Object> response = new HashMap<>();
        response.put("timestamp", LocalDateTime.now());
        response.put("status", status.value());
        response.put("error", status.getReasonPhrase());
        response.put("message", message);
        response.put("data", null);
        return response;
    }
}
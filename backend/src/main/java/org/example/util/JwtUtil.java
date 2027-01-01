package org.example.util;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.util.Date;

@Component
public class JwtUtil {

    // HS256 için en az 32 byte (256 bit) uzunluğunda olmalı
    private static final String SECRET = "study-buddy-secret-key-1234567890-abcdef";
    private final SecretKey key = Keys.hmacShaKeyFor(SECRET.getBytes());

    private static final long EXPIRATION_MS = 24 * 60 * 60 * 1000; // 24 saat

    public String generateToken(String email, String role) {
        Date now = new Date();
        Date expiry = new Date(now.getTime() + EXPIRATION_MS);

        return Jwts.builder()
                .subject(email)              // setSubject yerine subject
                .claim("role", role)
                .issuedAt(now)               // setIssuedAt yerine issuedAt
                .expiration(expiry)          // setExpiration yerine expiration
                .signWith(key)               // Algoritma otomatik algılanır
                .compact();
    }

    public Claims parseToken(String token) {
        return Jwts.parser()                 // parserBuilder yerine parser
                .verifyWith(key)             // setSigningKey yerine verifyWith
                .build()
                .parseSignedClaims(token)    // parseClaimsJws yerine parseSignedClaims
                .getPayload();               // getBody yerine getPayload
    }

    public boolean isValid(String token) {
        try {
            parseToken(token);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    public String getEmail(String token) {
        return parseToken(token).getSubject();
    }

    public String getRole(String token) {
        return parseToken(token).get("role", String.class);
    }
}
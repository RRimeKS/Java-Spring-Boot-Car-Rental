package com.rentacar.rentacarproject.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Service
public class JwtService {
    private final SecretKey signingKey;
    private final long expiration;

    public JwtService(@Value("${jwt.secret}") String secret, @Value("${jwt.expiration}") Long expiration){
        this.expiration = expiration;
        this.signingKey = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }

    public String createToken(Long id){
        return Jwts.builder()
                .subject(id.toString())
                .issuedAt(new Date())
                .signWith(signingKey)
                .expiration(new Date(System.currentTimeMillis() + expiration))
                .compact();
    }

    public Long extractUserId(String token){
        String subject = extractClaims(token).getSubject();
        return Long.parseLong(subject);
    }

    public boolean isTokenValid(String token){
        try {
            extractClaims(token);
            return true;
        }
        catch (Exception e){
            return false;
        }
    }

    public Claims extractClaims(String token) {
        return Jwts.parser()
                .verifyWith(signingKey)
                .build().parseSignedClaims(token)
                .getPayload();
    }
}

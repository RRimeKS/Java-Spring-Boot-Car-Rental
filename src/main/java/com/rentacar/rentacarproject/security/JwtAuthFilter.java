package com.rentacar.rentacarproject.security;

import com.rentacar.rentacarproject.entity.User;
import com.rentacar.rentacarproject.repository.UserRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
@RequiredArgsConstructor
public class JwtAuthFilter extends OncePerRequestFilter {
    private final JwtService jwtService;
    private final UserRepository userRepository;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        String token = null;
        Cookie[] cookies = request.getCookies();

        if (cookies == null){
            filterChain.doFilter(request, response);
            return;
        }

        for (Cookie cookie : cookies){
            if (cookie.getName().equals("token")){
                token = cookie.getValue();
                break;
            }
        }

        if (token == null){
            filterChain.doFilter(request, response);
            return;
        }

        if (!jwtService.isTokenValid(token)){
            filterChain.doFilter(request, response);
            return;
        }

        Long userId = jwtService.extractUserId(token);

        if (SecurityContextHolder.getContext().getAuthentication() == null){
            User user = userRepository.findById(userId).orElse(null);
            if (user != null){
                var authorities = List.of(new SimpleGrantedAuthority("ROLE_"+user.getRole().name()));
                var authToken = new UsernamePasswordAuthenticationToken(user, null, authorities);
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }

        filterChain.doFilter(request, response);
    }
}

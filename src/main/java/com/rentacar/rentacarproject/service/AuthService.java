package com.rentacar.rentacarproject.service;

import com.rentacar.rentacarproject.dto.auth.LoginRequest;
import com.rentacar.rentacarproject.dto.auth.LoginResponse;
import com.rentacar.rentacarproject.dto.auth.RegisterRequest;
import com.rentacar.rentacarproject.dto.auth.RegisterResponse;
import com.rentacar.rentacarproject.entity.User;
import com.rentacar.rentacarproject.enums.Role;
import com.rentacar.rentacarproject.exception.AppException;
import com.rentacar.rentacarproject.repository.UserRepository;
import com.rentacar.rentacarproject.security.JwtService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public RegisterResponse register(RegisterRequest request) {
        if(userRepository.existsByEmail(request.getEmail())) {
            throw new AppException(HttpStatus.CONFLICT, "Bu E-Posta adresi ile kayıtlı kullanıcı bulunmaktadır.");
        }

        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.USER)
                .phoneNumber(request.getPhoneNumber())
                .build();

        userRepository.save(user);
        return RegisterResponse.from(user);
    }

    public LoginResponse login(LoginRequest request, HttpServletResponse response){
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new AppException(HttpStatus.UNAUTHORIZED, "E-posta adresi ya da parola hatalı!"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())){
            throw new AppException(HttpStatus.UNAUTHORIZED, "E-posta adresi ya da parola hatalı!");
        }

        String token = jwtService.createToken(user.getId());

        Cookie cookie = new Cookie("token", token);
        cookie.setHttpOnly(true);
        cookie.setSecure(false);
        cookie.setPath("/");
        cookie.setMaxAge(60*60*24);

        response.addCookie(cookie);

        return LoginResponse.builder()
                .id(user.getId())
                .token(token)
                .build();
    }
}

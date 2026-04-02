package com.example.auth_backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Register
    public User register(User user) {
        return userRepository.save(user);
    }

    // Login
    public Optional<User> login(String username, String password) {
        return userRepository
                .findByUsername(username)
                .filter(u -> u.getPassword().equals(password));
    }

    // Get user by ID
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }
}
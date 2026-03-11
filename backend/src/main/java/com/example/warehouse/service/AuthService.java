package com.example.warehouse.service;

import com.example.warehouse.dto.LoginRequestDTO;
import com.example.warehouse.vo.LoginResponseVO;

public interface AuthService {

    LoginResponseVO login(LoginRequestDTO request);
}

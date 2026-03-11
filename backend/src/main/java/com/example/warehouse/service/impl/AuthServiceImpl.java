package com.example.warehouse.service.impl;

import com.example.warehouse.dto.LoginRequestDTO;
import com.example.warehouse.exception.BusinessException;
import com.example.warehouse.service.AuthService;
import com.example.warehouse.vo.LoginResponseVO;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

    @Override
    public LoginResponseVO login(LoginRequestDTO request) {
        throw new BusinessException("S501", "\u767b\u5f55\u80fd\u529b\u5c06\u5728 US1 \u4e2d\u5b9e\u73b0", HttpStatus.NOT_IMPLEMENTED);
    }
}

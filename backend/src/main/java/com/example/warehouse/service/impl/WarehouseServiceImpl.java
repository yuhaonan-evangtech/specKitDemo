package com.example.warehouse.service.impl;

import com.example.warehouse.exception.BusinessException;
import com.example.warehouse.service.WarehouseService;
import com.example.warehouse.vo.PageResult;
import com.example.warehouse.vo.WarehouseListItemVO;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class WarehouseServiceImpl implements WarehouseService {

    @Override
    public PageResult<WarehouseListItemVO> listWarehouses(int page, int pageSize) {
        throw new BusinessException("S501", "\u4ed3\u5e93\u5217\u8868\u80fd\u529b\u5c06\u5728 US2 \u4e2d\u5b9e\u73b0", HttpStatus.NOT_IMPLEMENTED);
    }
}

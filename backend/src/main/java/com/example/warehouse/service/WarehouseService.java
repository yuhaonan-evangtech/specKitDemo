package com.example.warehouse.service;

import com.example.warehouse.vo.PageResult;
import com.example.warehouse.vo.WarehouseListItemVO;

public interface WarehouseService {

    PageResult<WarehouseListItemVO> listWarehouses(int page, int pageSize);
}

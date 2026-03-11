package com.example.warehouse.controller;

import com.example.warehouse.service.WarehouseService;
import com.example.warehouse.vo.ApiResponse;
import com.example.warehouse.vo.PageResult;
import com.example.warehouse.vo.WarehouseListItemVO;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/warehouses")
public class WarehouseController {

    private final WarehouseService warehouseService;

    public WarehouseController(WarehouseService warehouseService) {
        this.warehouseService = warehouseService;
    }

    @GetMapping
    public ApiResponse<PageResult<WarehouseListItemVO>> listWarehouses(
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "20") int pageSize
    ) {
        return ApiResponse.success(warehouseService.listWarehouses(page, pageSize));
    }
}

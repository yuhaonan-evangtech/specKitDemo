package com.example.warehouse.vo;

public record WarehouseListItemVO(
        Long id,
        String code,
        String name,
        String address,
        String manager,
        String status
) {
}

package com.example.warehouse.vo;

import java.util.List;

public record PageResult<T>(long total, List<T> items) {
}

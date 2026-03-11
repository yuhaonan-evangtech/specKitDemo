import { apiClient } from './client';
import type { ApiResponse, PageResult } from '../types/api';
import type { WarehouseItem } from '../types/warehouse';

export interface ListWarehousesParams {
  page?: number;
  pageSize?: number;
}

export function listWarehouses(params: ListWarehousesParams = {}) {
  return apiClient.get<ApiResponse<PageResult<WarehouseItem>>>('/warehouses', {
    params: {
      page: params.page ?? 1,
      pageSize: params.pageSize ?? 20,
    },
  });
}

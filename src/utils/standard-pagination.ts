import { IPaginationOptions } from './types/pagination-options';
import { PaginatedData, PaginationMeta } from './dto/api-response.dto';

export interface IPaginationOptionsWithCount extends IPaginationOptions {
  totalItems?: number;
}

export const standardPagination = <T>(data: T[], options: IPaginationOptionsWithCount): PaginatedData<T> => {
  const totalItems = options.totalItems ?? data.length;
  const totalPages = Math.ceil(totalItems / options.limit);

  const meta: PaginationMeta = {
    totalItems,
    itemCount: data.length,
    itemsPerPage: options.limit,
    totalPages,
    currentPage: options.page,
  };

  return {
    items: data,
    meta,
  };
};

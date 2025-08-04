import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from '@nestjs/common';

export class PaginationMeta {
  @ApiProperty({ description: 'Total number of items', example: 100 })
  totalItems: number;

  @ApiProperty({ description: 'Number of items in current page', example: 10 })
  itemCount: number;

  @ApiProperty({ description: 'Number of items per page', example: 10 })
  itemsPerPage: number;

  @ApiProperty({ description: 'Total number of pages', example: 10 })
  totalPages: number;

  @ApiProperty({ description: 'Current page number', example: 1 })
  currentPage: number;
}

export interface PaginationResult<T> {
  data: T[];
  totalItems: number;
}

export class PaginatedData<T> {
  items: T[];
  meta: PaginationMeta;
}

export class ApiResponseDto<T> {
  @ApiProperty({ description: 'HTTP status code', example: 200 })
  statusCode: number;

  @ApiProperty({ description: 'Response message', example: 'Success' })
  message: string;

  @ApiPropertyOptional({ description: 'Response data' })
  data?: T;

  @ApiPropertyOptional({ description: 'Error details' })
  error?: any;
}

export function ApiResponse<T>(classReference?: Type<T>) {
  if (classReference) {
    abstract class ResponseWithData {
      @ApiProperty({ description: 'HTTP status code', example: 200 })
      statusCode: number;

      @ApiProperty({ description: 'Response message', example: 'Success' })
      message: string;

      @ApiProperty({ type: classReference })
      data: T;

      @ApiPropertyOptional({ description: 'Error details' })
      error?: any;
    }

    Object.defineProperty(ResponseWithData, 'name', {
      writable: false,
      value: `ApiResponse${classReference.name}Dto`,
    });

    return ResponseWithData;
  }

  abstract class ResponseWithoutData {
    @ApiProperty({ description: 'HTTP status code', example: 200 })
    statusCode: number;

    @ApiProperty({ description: 'Response message', example: 'Success' })
    message: string;

    @ApiPropertyOptional({ description: 'Error details' })
    error?: any;
  }

  return ResponseWithoutData;
}

export function PaginatedApiResponse<T>(classReference: Type<T>) {
  abstract class PaginatedResponse {
    @ApiProperty({ description: 'HTTP status code', example: 200 })
    statusCode: number;

    @ApiProperty({ description: 'Response message', example: 'Success' })
    message: string;

    @ApiProperty({ description: 'Paginated data with items and metadata' })
    data: PaginatedData<T>;

    @ApiPropertyOptional({ description: 'Error details' })
    error?: any;
  }

  Object.defineProperty(PaginatedResponse, 'name', {
    writable: false,
    value: `PaginatedApiResponse${classReference.name}Dto`,
  });

  return PaginatedResponse;
}

export function ApiArrayResponse<T>(classReference: Type<T>) {
  abstract class ArrayResponse {
    @ApiProperty({ description: 'HTTP status code', example: 200 })
    statusCode: number;

    @ApiProperty({ description: 'Response message', example: 'Success' })
    message: string;

    @ApiProperty({ type: [classReference] })
    data: T[];

    @ApiPropertyOptional({ description: 'Error details' })
    error?: any;
  }

  Object.defineProperty(ArrayResponse, 'name', {
    writable: false,
    value: `ApiArrayResponse${classReference.name}Dto`,
  });

  return ArrayResponse;
}

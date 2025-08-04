import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, IsEthereumAddress } from 'class-validator';
import { Transform } from 'class-transformer';

export class FindAllTransactionsDto {
  @ApiPropertyOptional({
    description: 'Page number for pagination',
    example: 1,
    minimum: 1,
  })
  @Transform(({ value }) => (value ? Number(value) : 1))
  @IsNumber()
  @IsOptional()
  page?: number;

  @ApiPropertyOptional({
    description: 'Number of items per page',
    example: 10,
    minimum: 1,
    maximum: 100,
  })
  @Transform(({ value }) => (value ? Number(value) : 10))
  @IsNumber()
  @IsOptional()
  limit?: number;

  @ApiPropertyOptional({
    description: 'Filter by wallet address',
    example: '0xabcdef1234567890abcdef1234567890abcdef12',
  })
  @IsOptional()
  @IsEthereumAddress()
  address?: string;

  @ApiPropertyOptional({
    description: 'Filter by function name',
    example: 'transfer',
  })
  @IsOptional()
  @IsString()
  functionName?: string;

  @ApiPropertyOptional({
    description: 'Filter by transaction signature',
    example: '0x1234567890abcdef...',
  })
  @IsOptional()
  @IsString()
  signature?: string;
}

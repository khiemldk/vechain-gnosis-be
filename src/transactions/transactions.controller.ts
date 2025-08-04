import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseInterceptors,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
  ApiOperation,
  ApiNoContentResponse,
  ApiQuery,
} from '@nestjs/swagger';
import { TransformResponseInterceptor } from '../utils/interceptors/transform-response.interceptor';
import { TransactionDto } from './dto/transaction.dto';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { FindAllTransactionsDto } from './dto/find-all-transactions.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { TransactionsService } from './transactions.service';
import { PaginatedApiResponse, PaginatedData } from '../utils/dto/api-response.dto';
import { standardPagination } from '../utils';

@ApiTags('Transactions')
@UseInterceptors(TransformResponseInterceptor)
@Controller({
  path: 'transactions',
  version: '1',
})
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new transaction' })
  @ApiCreatedResponse({
    description: 'Transaction created successfully',
    type: TransactionDto,
  })
  async create(@Body() createTransactionDto: CreateTransactionDto): Promise<TransactionDto> {
    const transaction = await this.transactionsService.create(createTransactionDto);
    return new TransactionDto(transaction);
  }

  @Get()
  @ApiOperation({ summary: 'Get all transactions with pagination and filtering' })
  @ApiOkResponse({
    description: 'Transactions retrieved successfully',
    type: PaginatedApiResponse(TransactionDto),
  })
  @ApiQuery({ name: 'page', required: false, type: Number, description: 'Page number' })
  @ApiQuery({ name: 'limit', required: false, type: Number, description: 'Items per page' })
  @ApiQuery({ name: 'address', required: false, type: String, description: 'Filter by address' })
  @ApiQuery({ name: 'functionName', required: false, type: String, description: 'Filter by function name' })
  @ApiQuery({ name: 'signature', required: false, type: String, description: 'Filter by signature' })
  async findAll(@Query() query: FindAllTransactionsDto): Promise<PaginatedData<TransactionDto>> {
    const page = query?.page ?? 1;
    let limit = query?.limit ?? 10;
    if (limit > 50) {
      limit = 50;
    }

    const result = await this.transactionsService.findAllWithPagination({
      paginationOptions: {
        page,
        limit,
      },
      filterOptions: query,
    });

    const transactionDtos = result.data.map((transaction) => new TransactionDto(transaction));

    return standardPagination(transactionDtos, {
      page,
      limit,
      totalItems: result.totalItems,
    });
  }

  @Get('address/:address')
  @ApiOperation({ summary: 'Get transactions by address' })
  @ApiParam({
    name: 'address',
    type: String,
    required: true,
    description: 'Wallet address',
  })
  @ApiOkResponse({
    description: 'Transactions retrieved successfully',
    type: [TransactionDto],
  })
  async findByAddress(@Param('address') address: string): Promise<TransactionDto[]> {
    const transactions = await this.transactionsService.findByAddress(address);
    return transactions.map((transaction) => new TransactionDto(transaction));
  }

  @Get('signature/:signature')
  @ApiOperation({ summary: 'Get transaction by signature' })
  @ApiParam({
    name: 'signature',
    type: String,
    required: true,
    description: 'Transaction signature',
  })
  @ApiOkResponse({
    description: 'Transaction retrieved successfully',
    type: TransactionDto,
  })
  async findBySignature(@Param('signature') signature: string): Promise<TransactionDto> {
    const transaction = await this.transactionsService.findBySignature(signature);
    return new TransactionDto(transaction);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get transaction by ID' })
  @ApiParam({
    name: 'id',
    type: String,
    required: true,
    description: 'Transaction ID',
  })
  @ApiOkResponse({
    description: 'Transaction retrieved successfully',
    type: TransactionDto,
  })
  async findById(@Param('id') id: string): Promise<TransactionDto> {
    const transaction = await this.transactionsService.findById(id);
    return new TransactionDto(transaction);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update transaction by ID' })
  @ApiParam({
    name: 'id',
    type: String,
    required: true,
    description: 'Transaction ID',
  })
  @ApiOkResponse({
    description: 'Transaction updated successfully',
    type: TransactionDto,
  })
  async update(@Param('id') id: string, @Body() updateTransactionDto: UpdateTransactionDto): Promise<TransactionDto> {
    const transaction = await this.transactionsService.update(id, updateTransactionDto);
    return new TransactionDto(transaction);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete transaction by ID' })
  @ApiParam({
    name: 'id',
    type: String,
    required: true,
    description: 'Transaction ID',
  })
  @ApiNoContentResponse({
    description: 'Transaction deleted successfully',
  })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    return this.transactionsService.remove(id);
  }
}

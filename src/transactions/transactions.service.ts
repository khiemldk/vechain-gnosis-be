import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PaginationResult } from '../utils/dto/api-response.dto';
import { IPaginationOptions } from '../utils/types/pagination-options';
import { Transaction } from './domain/transaction';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { FindAllTransactionsDto } from './dto/find-all-transactions.dto';
import { TransactionRepository } from './infrastructure/persistence/transaction.repository';

@Injectable()
export class TransactionsService {
  constructor(private readonly transactionRepository: TransactionRepository) {}

  async create(createTransactionDto: CreateTransactionDto): Promise<Transaction> {
    // Check if transaction with same signature already exists
    const existingTransaction = await this.transactionRepository.findBySignature(createTransactionDto.signature);

    if (existingTransaction) {
      throw new ConflictException('Transaction with this signature already exists');
    }

    // Validate contract object
    if (!this.isValidContract(createTransactionDto.contract)) {
      throw new BadRequestException('Invalid contract format');
    }

    return this.transactionRepository.create({
      signature: createTransactionDto.signature,
      address: createTransactionDto.address,
      contract: createTransactionDto.contract,
      functionName: createTransactionDto.functionName,
    });
  }

  findAllWithPagination({
    paginationOptions,
    filterOptions,
  }: {
    paginationOptions: IPaginationOptions;
    filterOptions?: FindAllTransactionsDto;
  }): Promise<PaginationResult<Transaction>> {
    return this.transactionRepository.findAllWithPagination({
      paginationOptions: {
        page: paginationOptions.page,
        limit: paginationOptions.limit,
      },
      filterOptions,
    });
  }

  async findById(id: Transaction['id']): Promise<Transaction> {
    const transaction = await this.transactionRepository.findById(id);

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return transaction;
  }

  findByIds(ids: Transaction['id'][]): Promise<Transaction[]> {
    return this.transactionRepository.findByIds(ids);
  }

  findByAddress(address: string): Promise<Transaction[]> {
    return this.transactionRepository.findByAddress(address);
  }

  async findBySignature(signature: string): Promise<Transaction> {
    const transaction = await this.transactionRepository.findBySignature(signature);

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return transaction;
  }

  async update(id: Transaction['id'], updateTransactionDto: UpdateTransactionDto): Promise<Transaction> {
    const existingTransaction = await this.transactionRepository.findById(id);

    if (!existingTransaction) {
      throw new NotFoundException('Transaction not found');
    }

    // If signature is being updated, check for conflicts
    if (updateTransactionDto.signature && updateTransactionDto.signature !== existingTransaction.signature) {
      const conflictingTransaction = await this.transactionRepository.findBySignature(updateTransactionDto.signature);

      if (conflictingTransaction && conflictingTransaction.id !== id) {
        throw new ConflictException('Transaction with this signature already exists');
      }
    }

    // Validate contract object if provided
    if (updateTransactionDto.contract && !this.isValidContract(updateTransactionDto.contract)) {
      throw new BadRequestException('Invalid contract format');
    }

    const result = await this.transactionRepository.update(id, updateTransactionDto);

    if (!result) {
      throw new NotFoundException('Transaction not found');
    }

    return result;
  }

  async remove(id: Transaction['id']): Promise<void> {
    const existingTransaction = await this.transactionRepository.findById(id);

    if (!existingTransaction) {
      throw new NotFoundException('Transaction not found');
    }

    return this.transactionRepository.remove(id);
  }

  private isValidContract(contract: any): boolean {
    if (!contract || typeof contract !== 'object') {
      return false;
    }

    // Basic validation for contract object
    // You can extend this based on your specific requirements
    return true;
  }
}

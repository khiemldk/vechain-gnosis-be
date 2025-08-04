import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository, FindOptionsWhere, ILike } from 'typeorm';
import { PaginationResult } from '../../../../../utils/dto/api-response.dto';
import { NullableType } from '../../../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../../../utils/types/pagination-options';
import { Transaction } from '../../../../domain/transaction';
import { TransactionRepository } from '../../transaction.repository';
import { TransactionEntity } from '../entities/transaction.entity';
import { TransactionMapper } from '../mappers/transaction.mapper';
import { FindAllTransactionsDto } from '../../../../dto/find-all-transactions.dto';

@Injectable()
export class TransactionRelationalRepository implements TransactionRepository {
  constructor(
    @InjectRepository(TransactionEntity)
    private readonly transactionRepository: Repository<TransactionEntity>,
  ) {}

  async create(data: Transaction): Promise<Transaction> {
    const persistenceModel = TransactionMapper.toPersistence(data);
    const newEntity = await this.transactionRepository.save(this.transactionRepository.create(persistenceModel));
    return TransactionMapper.toDomain(newEntity);
  }

  async findAllWithPagination({
    paginationOptions,
    filterOptions,
  }: {
    paginationOptions: IPaginationOptions;
    filterOptions?: FindAllTransactionsDto;
  }): Promise<PaginationResult<Transaction>> {
    const where: FindOptionsWhere<TransactionEntity> = {};

    if (filterOptions?.address) {
      where.address = filterOptions.address;
    }

    if (filterOptions?.functionName) {
      where.functionName = ILike(`%${filterOptions.functionName}%`);
    }

    if (filterOptions?.signature) {
      where.signature = filterOptions.signature;
    }

    const [entities, totalItems] = await this.transactionRepository.findAndCount({
      where,
      skip: (paginationOptions.page - 1) * paginationOptions.limit,
      take: paginationOptions.limit,
      order: { createdAt: 'DESC' },
    });

    return {
      data: entities.map((entity) => TransactionMapper.toDomain(entity)),
      totalItems,
    };
  }

  async findById(id: Transaction['id']): Promise<NullableType<Transaction>> {
    const entity = await this.transactionRepository.findOne({
      where: { id },
    });

    return entity ? TransactionMapper.toDomain(entity) : null;
  }

  async findByIds(ids: Transaction['id'][]): Promise<Transaction[]> {
    const entities = await this.transactionRepository.find({
      where: { id: In(ids) },
    });

    return entities.map((entity) => TransactionMapper.toDomain(entity));
  }

  async findByAddress(address: string): Promise<Transaction[]> {
    const entities = await this.transactionRepository.find({
      where: { address },
      order: { createdAt: 'DESC' },
    });

    return entities.map((entity) => TransactionMapper.toDomain(entity));
  }

  async findBySignature(signature: string): Promise<NullableType<Transaction>> {
    const entity = await this.transactionRepository.findOne({
      where: { signature },
    });

    return entity ? TransactionMapper.toDomain(entity) : null;
  }

  async update(id: Transaction['id'], payload: Partial<Transaction>): Promise<Transaction> {
    const entity = await this.transactionRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new Error('Record not found');
    }

    const updatedEntity = await this.transactionRepository.save(
      this.transactionRepository.create(
        TransactionMapper.toPersistence({
          ...TransactionMapper.toDomain(entity),
          ...payload,
        }),
      ),
    );

    return TransactionMapper.toDomain(updatedEntity);
  }

  async remove(id: Transaction['id']): Promise<void> {
    await this.transactionRepository.delete(id);
  }
}

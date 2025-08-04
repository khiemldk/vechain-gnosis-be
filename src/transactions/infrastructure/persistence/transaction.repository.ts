import { PaginationResult } from '../../../utils/dto/api-response.dto';
import { DeepPartial } from '../../../utils/types/deep-partial.type';
import { NullableType } from '../../../utils/types/nullable.type';
import { IPaginationOptions } from '../../../utils/types/pagination-options';
import { Transaction } from '../../domain/transaction';
import { FindAllTransactionsDto } from '../../dto/find-all-transactions.dto';

export abstract class TransactionRepository {
  abstract create(data: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>): Promise<Transaction>;

  abstract findAllWithPagination({
    paginationOptions,
    filterOptions,
  }: {
    paginationOptions: IPaginationOptions;
    filterOptions?: FindAllTransactionsDto;
  }): Promise<PaginationResult<Transaction>>;

  abstract findById(id: Transaction['id']): Promise<NullableType<Transaction>>;

  abstract findByIds(ids: Transaction['id'][]): Promise<Transaction[]>;

  abstract findByAddress(address: string): Promise<Transaction[]>;

  abstract findBySignature(signature: string): Promise<NullableType<Transaction>>;

  abstract update(id: Transaction['id'], payload: DeepPartial<Transaction>): Promise<Transaction | null>;

  abstract remove(id: Transaction['id']): Promise<void>;
}

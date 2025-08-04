import { Transaction } from '../../../../domain/transaction';
import { TransactionEntity } from '../entities/transaction.entity';

export class TransactionMapper {
  static toDomain(raw: TransactionEntity): Transaction {
    const domainEntity = new Transaction();
    domainEntity.id = raw.id;
    domainEntity.signature = raw.signature;
    domainEntity.address = raw.address;
    domainEntity.contract = raw.contract;
    domainEntity.functionName = raw.functionName;
    domainEntity.createdAt = raw.createdAt;
    domainEntity.updatedAt = raw.updatedAt;

    return domainEntity;
  }

  static toPersistence(domainEntity: Transaction): TransactionEntity {
    const persistenceEntity = new TransactionEntity();
    if (domainEntity.id) {
      persistenceEntity.id = domainEntity.id;
    }
    persistenceEntity.signature = domainEntity.signature;
    persistenceEntity.address = domainEntity.address;
    persistenceEntity.contract = domainEntity.contract;
    persistenceEntity.functionName = domainEntity.functionName;
    persistenceEntity.createdAt = domainEntity.createdAt;
    persistenceEntity.updatedAt = domainEntity.updatedAt;

    return persistenceEntity;
  }
}

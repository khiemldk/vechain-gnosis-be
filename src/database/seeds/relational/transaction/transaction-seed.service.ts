import { DataSource } from 'typeorm';
import { TransactionEntity } from '../../../../transactions/infrastructure/persistence/relational/entities/transaction.entity';

export class TransactionSeedService {
  constructor(private dataSource: DataSource) {}

  async run(): Promise<void> {
    const repository = this.dataSource.getRepository(TransactionEntity);
    const count = await repository.count();

    if (count === 0) {
      await repository.save([
        repository.create({
          signature: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef12',
          address: '0xabcdef1234567890abcdef1234567890abcdef12',
          contract: {
            address: '0x9876543210fedcba9876543210fedcba98765432',
            abi: [],
            name: 'TokenContract',
          },
          functionName: 'transfer',
        }),
        repository.create({
          signature: '0xfedcba0987654321fedcba0987654321fedcba0987654321fedcba0987654321',
          address: '0x1234567890abcdef1234567890abcdef12345678',
          contract: {
            address: '0x5432109876fedcba5432109876fedcba54321098',
            abi: [],
            name: 'NFTContract',
          },
          functionName: 'mint',
        }),
        repository.create({
          signature: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
          address: '0xabcdef1234567890abcdef1234567890abcdef12',
          contract: {
            address: '0x9876543210fedcba9876543210fedcba98765432',
            abi: [],
            name: 'TokenContract',
          },
          functionName: 'approve',
        }),
      ]);
    }
  }
}

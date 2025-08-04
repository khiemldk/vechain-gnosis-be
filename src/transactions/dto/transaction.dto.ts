import { ApiProperty } from '@nestjs/swagger';
import { Transaction } from '../domain/transaction';

export class TransactionDto {
  @ApiProperty({
    type: String,
    description: 'Unique identifier for the transaction',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    description: 'Transaction signature',
    example: '0x1234567890abcdef...',
  })
  signature: string;

  @ApiProperty({
    description: 'Wallet address that initiated the transaction',
    example: '0xabcdef1234567890...',
  })
  address: string;

  @ApiProperty({
    description: 'Smart contract information',
  })
  contract: object;

  @ApiProperty({
    description: 'Name of the contract function being called',
    example: 'transfer',
  })
  functionName: string;

  @ApiProperty({
    description: 'Transaction creation timestamp',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Transaction last update timestamp',
  })
  updatedAt: Date;

  constructor(transaction: Transaction) {
    this.id = transaction.id;
    this.signature = transaction.signature;
    this.address = transaction.address;
    this.contract = transaction.contract;
    this.functionName = transaction.functionName;
    this.createdAt = transaction.createdAt;
    this.updatedAt = transaction.updatedAt;
  }
}

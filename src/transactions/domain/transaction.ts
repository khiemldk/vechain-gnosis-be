import { ApiProperty } from '@nestjs/swagger';

export class Transaction {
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
    example: {
      address: '0x9876543210fedcba...',
      abi: [],
      name: 'TokenContract',
    },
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
}

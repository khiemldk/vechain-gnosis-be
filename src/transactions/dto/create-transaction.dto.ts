import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsObject, IsEthereumAddress } from 'class-validator';

export class CreateTransactionDto {
  @ApiProperty({
    description: 'Transaction signature',
    example: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef12',
  })
  @IsNotEmpty()
  @IsString()
  signature: string;

  @ApiProperty({
    description: 'Wallet address that initiated the transaction',
    example: '0xabcdef1234567890abcdef1234567890abcdef12',
  })
  @IsNotEmpty()
  @IsEthereumAddress()
  address: string;

  @ApiProperty({
    description: 'Smart contract information',
    example: {
      address: '0x9876543210fedcba9876543210fedcba98765432',
      abi: [],
      name: 'TokenContract',
    },
  })
  @IsNotEmpty()
  @IsObject()
  contract: object;

  @ApiProperty({
    description: 'Name of the contract function being called',
    example: 'transfer',
  })
  @IsNotEmpty()
  @IsString()
  functionName: string;
}

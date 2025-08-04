import { NotFoundException } from '@nestjs/common';

export class TransactionNotFoundException extends NotFoundException {
  constructor(identifier?: string) {
    super(identifier ? `Transaction with identifier "${identifier}" not found` : 'Transaction not found');
  }
}

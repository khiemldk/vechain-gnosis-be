import { ConflictException } from '@nestjs/common';

export class TransactionAlreadyExistsException extends ConflictException {
  constructor(signature: string) {
    super(`Transaction with signature "${signature}" already exists`);
  }
}

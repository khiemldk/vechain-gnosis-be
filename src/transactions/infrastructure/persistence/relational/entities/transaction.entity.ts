import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { EntityRelationalHelper } from '../../../../../utils/relational-entity-helper';

@Entity({
  name: 'transaction',
})
@Index('IDX_TRANSACTION_SIGNATURE', ['signature', 'address'], { unique: true })
@Index('IDX_TRANSACTION_ADDRESS', ['address'])
@Index('IDX_TRANSACTION_FUNCTION_NAME', ['functionName'])
@Index('IDX_TRANSACTION_CREATED_AT', ['createdAt'])
export class TransactionEntity extends EntityRelationalHelper {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  signature: string;

  @Column()
  address: string;

  @Column({ type: 'json' })
  contract: object;

  @Column()
  functionName: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

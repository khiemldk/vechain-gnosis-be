import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTransaction1750425972355 implements MigrationInterface {
  name = 'CreateTransaction1750425972355';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create transaction table
    await queryRunner.query(
      `CREATE TABLE "transaction" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(), 
        "signature" character varying NOT NULL, 
        "address" character varying NOT NULL, 
        "contract" json NOT NULL, 
        "functionName" character varying NOT NULL, 
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(), 
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), 
        CONSTRAINT "PK_89eadb93a89810556e1cbcd6ab9" PRIMARY KEY ("id")
      )`,
    );

    // Add unique constraint on signature
    await queryRunner.query(`ALTER TABLE "transaction" ADD CONSTRAINT "UQ_transaction_signature" UNIQUE ("signature")`);

    // Create indexes for better query performance
    await queryRunner.query(`CREATE INDEX "IDX_TRANSACTION_SIGNATURE" ON "transaction" ("signature", "address")`);

    await queryRunner.query(`CREATE INDEX "IDX_TRANSACTION_ADDRESS" ON "transaction" ("address")`);

    await queryRunner.query(`CREATE INDEX "IDX_TRANSACTION_FUNCTION_NAME" ON "transaction" ("functionName")`);

    await queryRunner.query(`CREATE INDEX "IDX_TRANSACTION_CREATED_AT" ON "transaction" ("createdAt")`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop indexes first
    await queryRunner.query(`DROP INDEX "IDX_TRANSACTION_CREATED_AT"`);
    await queryRunner.query(`DROP INDEX "IDX_TRANSACTION_FUNCTION_NAME"`);
    await queryRunner.query(`DROP INDEX "IDX_TRANSACTION_ADDRESS"`);
    await queryRunner.query(`DROP INDEX "IDX_TRANSACTION_SIGNATURE"`);

    // Drop table
    await queryRunner.query(`DROP TABLE "transaction"`);
  }
}

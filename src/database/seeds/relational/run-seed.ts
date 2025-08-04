import { NestFactory } from '@nestjs/core';
import { SeedModule } from './seed.module';
import { TransactionSeedService } from './transaction/transaction-seed.service';

const runSeed = async () => {
  const app = await NestFactory.create(SeedModule);

  // run seeds
  await app.get(TransactionSeedService).run();

  await app.close();
};

void runSeed();

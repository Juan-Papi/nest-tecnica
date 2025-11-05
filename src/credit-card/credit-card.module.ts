import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreditCardService } from './credit-card.service';
import { CreditCardController } from './credit-card.controller';
import { CreditCard } from './entities/credit-card.entity';
import { Customer } from '../customers/entities/customer.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CreditCard, Customer])],
  controllers: [CreditCardController],
  providers: [CreditCardService],
})
export class CreditCardModule {}

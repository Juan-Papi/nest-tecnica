import { Column, Entity, PrimaryGeneratedColumn, OneToOne } from 'typeorm';
import { CreditCard } from '../../credit-card/entities/credit-card.entity';

@Entity()
export class Customer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ unique: true })
  documentoIdentidad: string;

  @Column({ unique: true })
  email: string;

  @Column()
  telefono: string;

  @OneToOne(() => CreditCard, (creditCard) => creditCard.customer, {
    nullable: true,
  })
  creditCard?: CreditCard;
}

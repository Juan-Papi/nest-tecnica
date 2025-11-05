import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Customer } from '../../customers/entities/customer.entity';
import { ApiProperty } from '@nestjs/swagger';

export enum EstadoSolicitud {
  SOLICITADO = 'solicitado',
  APROBADO = 'aprovado',
  RECHAZADO = 'rechazado',
}

@Entity()
export class CreditCard {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty()
  @Column({ nullable: true })
  data: string;

  @ApiProperty()
  @Column({
    type: 'enum',
    enum: EstadoSolicitud,
    default: EstadoSolicitud.SOLICITADO,
  })
  estado_solicitud: EstadoSolicitud;

  @OneToOne(() => Customer, { nullable: false, eager: true })
  @JoinColumn()
  customer: Customer;
}

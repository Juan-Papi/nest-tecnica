import {
  Injectable,
  NotFoundException,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCreditCardDto } from './dto/create-credit-card.dto';
import { CreditCard, EstadoSolicitud } from './entities/credit-card.entity';
import { Customer } from '../customers/entities/customer.entity';

@Injectable()
export class CreditCardService {
  constructor(
    @InjectRepository(CreditCard)
    private readonly creditCardRepository: Repository<CreditCard>,
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  async create(createCreditCardDto: CreateCreditCardDto): Promise<CreditCard> {
    try {
      return await this.creditCardRepository.manager.transaction(
        async (manager) => {
          const customer = this.customerRepository.create({
            nombre: createCreditCardDto.nombre,
            documentoIdentidad: createCreditCardDto.documentoIdentidad,
            email: createCreditCardDto.email,
            telefono: createCreditCardDto.telefono,
          });
          let savedCustomer: Customer;
          try {
            savedCustomer = await manager.save(Customer, customer);
          } catch (error) {
            if (error.code === '23505') {
              throw new BadRequestException(
                'El email o documento de identidad ya está registrado.',
              );
            }
            throw new InternalServerErrorException(
              'Error al crear el cliente.',
            );
          }
          const existing = await manager.findOne(CreditCard, {
            where: { customer: { id: savedCustomer.id } },
          });
          if (existing) {
            throw new BadRequestException(
              'El cliente ya solicitó una tarjeta de Crédito o ya tiene una tarjeta asociada.',
            );
          }
          const creditCard = this.creditCardRepository.create({
            data: createCreditCardDto.data,
            customer: savedCustomer,
          });
          try {
            return await manager.save(CreditCard, creditCard);
          } catch (error) {
            throw new InternalServerErrorException(
              'Error al crear la tarjeta de crédito.',
            );
          }
        },
      );
    } catch (error) {
      if (
        error instanceof BadRequestException ||
        error instanceof NotFoundException
      ) {
        throw error;
      }
      if (error.code === '23505') {
        throw new BadRequestException('Datos duplicados detectados.');
      }
      throw new InternalServerErrorException(
        'Error inesperado, contacte al administrador.',
      );
    }
  }

  async findAll(): Promise<CreditCard[]> {
    return this.creditCardRepository.find({ relations: ['customer'] });
  }

  async findAprovadas(): Promise<CreditCard[]> {
    return this.creditCardRepository.find({
      where: { estado_solicitud: EstadoSolicitud.APROBADO },
      relations: ['customer'],
    });
  }

  async findSolicitadas(): Promise<CreditCard[]> {
    return this.creditCardRepository.find({
      where: { estado_solicitud: EstadoSolicitud.SOLICITADO },
      relations: ['customer'],
    });
  }

  async aprobar(id: number): Promise<CreditCard> {
    const card = await this.creditCardRepository.findOne({ where: { id } });
    if (!card) throw new NotFoundException('Tarjeta no encontrada');
    if (card.estado_solicitud === EstadoSolicitud.APROBADO)
      throw new BadRequestException('La tarjeta ya está aprobada');
    card.estado_solicitud = EstadoSolicitud.APROBADO;
    return this.creditCardRepository.save(card);
  }

  async rechazar(id: number): Promise<CreditCard> {
    const card = await this.creditCardRepository.findOne({ where: { id } });
    if (!card) throw new NotFoundException('Tarjeta no encontrada');
    if (card.estado_solicitud === EstadoSolicitud.RECHAZADO)
      throw new BadRequestException('La tarjeta ya está rechazada');
    card.estado_solicitud = EstadoSolicitud.RECHAZADO;
    return this.creditCardRepository.save(card);
  }
}

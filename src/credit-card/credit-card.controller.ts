import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { CreditCardService } from './credit-card.service';
import { CreateCreditCardDto } from './dto/create-credit-card.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('CreditCard')
@Controller('credit-card')
export class CreditCardController {
  constructor(private readonly creditCardService: CreditCardService) {}

  @Post()
  create(@Body() createCreditCardDto: CreateCreditCardDto) {
    return this.creditCardService.create(createCreditCardDto);
  }

  @Get()
  findAll() {
    return this.creditCardService.findAll();
  }

  @Get('aprovadas')
  findAprovadas() {
    return this.creditCardService.findAprovadas();
  }

  @Get('solicitadas')
  findSolicitadas() {
    return this.creditCardService.findSolicitadas();
  }

  @Patch(':id/aprobar')
  aprobar(@Param('id') id: string) {
    return this.creditCardService.aprobar(+id);
  }

  @Patch(':id/rechazar')
  rechazar(@Param('id') id: string) {
    return this.creditCardService.rechazar(+id);
  }
}

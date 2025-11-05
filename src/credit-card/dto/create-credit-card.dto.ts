import { IsNotEmpty, IsOptional, IsString, IsEmail } from 'class-validator';
export class CreateCreditCardDto {
  @IsOptional()
  @IsString()
  data?: string;

  @IsNotEmpty()
  @IsString()
  nombre: string;

  @IsNotEmpty()
  @IsString()
  documentoIdentidad: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  telefono: string;
}

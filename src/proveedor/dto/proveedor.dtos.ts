import { IsString, IsOptional, MinLength } from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';

export class CreateProveedorDto {
  @ApiProperty({ example: 'Juan Pérez' })
  @IsString()
  @MinLength(3)
  nombre: string;

  @ApiProperty({ example: 'Tech Solutions SA de CV' })
  @IsString()
  empresa: string;

  @ApiProperty({ example: '4921234567', required: false })
  @IsString()
  @IsOptional()
  telefono?: string;
}

export class UpdateProveedorDto extends PartialType(CreateProveedorDto) {}

export class ResponseProveedorDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  nombre: string;

  @ApiProperty()
  empresa: string;

  @ApiProperty()
  telefono: string;
}

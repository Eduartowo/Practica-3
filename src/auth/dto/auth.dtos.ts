import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'Carlos Eduardo' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'lalo@correo.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Password123' })
  @IsString()
  @MinLength(8)
  password: string;
}

export class LoginUserDto {
  @ApiProperty({ example: 'lalo@correo.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Password123' })
  @IsString()
  @MinLength(8)
  password: string;
}

export class ResponseUserDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  email: string;
}

export class ResponseTokenDto {
  @ApiProperty()
  access_token: string;
}

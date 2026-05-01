import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import {
  CreateUserDto,
  LoginUserDto,
  ResponseUserDto,
  ResponseTokenDto,
} from './dto/auth.dtos';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async register(createUserDto: CreateUserDto): Promise<ResponseUserDto> {
    const { password, email, ...userData } = createUserDto;

    const userExists = await this.userRepository.findOne({ where: { email } });
    if (userExists)
      throw new ConflictException('Correo duplicado en base de datos');

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = this.userRepository.create({
      ...userData,
      email,
      password: hashedPassword,
    });
    await this.userRepository.save(user);

    delete user.password;
    return user as ResponseUserDto;
  }

  async login(loginUserDto: LoginUserDto): Promise<ResponseTokenDto> {
    const { email, password } = loginUserDto;
    const user = await this.userRepository.findOne({ where: { email } });

    // Aquí agregamos la validación extra: si no hay usuario O no hay password, lanza el error
    if (!user || !user.password)
      throw new UnauthorizedException('Credenciales inválidas');

    // Como ya validamos arriba, TypeScript ya sabe que user.password es un string seguro
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid)
      throw new UnauthorizedException('Credenciales inválidas');

    const payload = { sub: user.id, email: user.email };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
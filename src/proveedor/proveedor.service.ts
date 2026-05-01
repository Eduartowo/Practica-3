import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Proveedor } from './entities/proveedor.entity';
import { CreateProveedorDto, UpdateProveedorDto } from './dto/proveedor.dtos';

@Injectable()
export class ProveedorService {
  constructor(
    @InjectRepository(Proveedor) private provRepository: Repository<Proveedor>,
  ) {}

  create(createProveedorDto: CreateProveedorDto) {
    const nuevo = this.provRepository.create(createProveedorDto);
    return this.provRepository.save(nuevo);
  }

  findAll() {
    return this.provRepository.find();
  }

  async findOne(id: number) {
    const prov = await this.provRepository.findOne({ where: { id } });
    if (!prov)
      throw new NotFoundException(`Proveedor con ID ${id} no encontrado`);
    return prov;
  }

  async update(id: number, updateProveedorDto: UpdateProveedorDto) {
    const prov = await this.findOne(id);
    this.provRepository.merge(prov, updateProveedorDto);
    return this.provRepository.save(prov);
  }

  async remove(id: number) {
    const prov = await this.findOne(id);
    return this.provRepository.remove(prov);
  }
}

import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('proveedores')
export class Proveedor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column()
  empresa: string;

  @Column({ nullable: true }) // Este es tu campo opcional
  telefono: string;
}

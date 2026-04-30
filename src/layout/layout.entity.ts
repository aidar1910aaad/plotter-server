import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Brand } from '../brand/brand.entity';
import { Model } from '../model/model.entity';

export type LayoutKind = 'model-template' | 'cut-job';

@Entity('layouts')
export class Layout {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'int' })
  brandId: number;

  @Column({ type: 'int' })
  modelId: number;

  @Column({ type: 'varchar', default: 'model-template' })
  kind: LayoutKind;

  @Column({ type: 'float', nullable: true })
  widthMm: number | null;

  @Column({ type: 'float', nullable: true })
  heightMm: number | null;

  @Column({ type: 'jsonb' })
  placementSnapshot: Record<string, any>;

  @ManyToOne(() => Brand, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'brandId' })
  brand: Brand;

  @ManyToOne(() => Model, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'modelId' })
  model: Model;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

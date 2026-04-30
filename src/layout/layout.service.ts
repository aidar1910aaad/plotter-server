import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateLayoutDto } from './dto/create-layout.dto';
import { UpdateLayoutDto } from './dto/update-layout.dto';
import { Layout, LayoutKind } from './layout.entity';

@Injectable()
export class LayoutService {
  constructor(
    @InjectRepository(Layout)
    private readonly layoutRepository: Repository<Layout>,
  ) {}

  findByModel(modelId: number, kind?: LayoutKind): Promise<Layout[]> {
    return this.layoutRepository.find({
      where: kind ? { modelId, kind } : { modelId },
      order: { updatedAt: 'DESC' },
    });
  }

  async findById(id: number): Promise<Layout> {
    const layout = await this.layoutRepository.findOne({ where: { id } });
    if (!layout) {
      throw new NotFoundException(`Layout with id ${id} not found`);
    }
    return layout;
  }

  create(dto: CreateLayoutDto): Promise<Layout> {
    const layout = this.layoutRepository.create({
      ...dto,
      kind: dto.kind ?? 'model-template',
      widthMm: dto.widthMm ?? null,
      heightMm: dto.heightMm ?? null,
    });
    return this.layoutRepository.save(layout);
  }

  async update(id: number, dto: UpdateLayoutDto): Promise<Layout> {
    const layout = await this.findById(id);
    Object.assign(layout, dto);
    return this.layoutRepository.save(layout);
  }

  async remove(id: number): Promise<void> {
    const layout = await this.findById(id);
    await this.layoutRepository.remove(layout);
  }
}

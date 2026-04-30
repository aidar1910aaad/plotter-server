import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Model } from './model.entity';
import { CreateModelDto } from './dto/create-model.dto';
import { UpdateModelDto } from './dto/update-model.dto';

@Injectable()
export class ModelService {
  constructor(
    @InjectRepository(Model)
    private readonly modelRepository: Repository<Model>,
  ) {}

  findAll(brandId?: number): Promise<Model[]> {
    const where = brandId ? { brandId } : {};
    return this.modelRepository.find({ where, order: { name: 'ASC' } });
  }

  async findById(id: number): Promise<Model> {
    const model = await this.modelRepository.findOne({ where: { id } });
    if (!model) {
      throw new NotFoundException(`Model with id ${id} not found`);
    }
    return model;
  }

  async create(dto: CreateModelDto): Promise<Model> {
    const model = this.modelRepository.create(dto);
    return this.modelRepository.save(model);
  }

  async update(id: number, dto: UpdateModelDto): Promise<Model> {
    const model = await this.findById(id);
    Object.assign(model, dto);
    return this.modelRepository.save(model);
  }

  async remove(id: number): Promise<void> {
    const model = await this.findById(id);
    await this.modelRepository.remove(model);
  }
}

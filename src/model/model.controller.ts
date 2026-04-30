import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { ModelService } from './model.service';
import { CreateModelDto } from './dto/create-model.dto';
import { UpdateModelDto } from './dto/update-model.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';

@ApiTags('admin/models')
@ApiBearerAuth('JWT-auth')
@Controller('admin/models')
@UseGuards(JwtAuthGuard, AdminGuard)
export class ModelController {
  constructor(private readonly modelService: ModelService) {}

  @Get()
  @ApiOperation({ summary: 'Получить все модели (с фильтром по brandId)' })
  @ApiQuery({ name: 'brandId', required: false, type: Number })
  findAll(@Query('brandId') brandId?: string) {
    return this.modelService.findAll(brandId ? parseInt(brandId) : undefined);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Получить модель по ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.modelService.findById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Создать модель' })
  create(@Body() dto: CreateModelDto) {
    return this.modelService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Обновить модель' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateModelDto) {
    return this.modelService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить модель' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.modelService.remove(id);
  }
}

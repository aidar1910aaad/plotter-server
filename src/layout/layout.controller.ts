import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { AdminGuard } from '../auth/guards/admin.guard';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateLayoutDto } from './dto/create-layout.dto';
import { UpdateLayoutDto } from './dto/update-layout.dto';
import type { LayoutKind } from './layout.entity';
import { LayoutService } from './layout.service';

@ApiTags('admin/layouts')
@ApiBearerAuth('JWT-auth')
@Controller()
@UseGuards(JwtAuthGuard, AdminGuard)
export class LayoutController {
  constructor(private readonly layoutService: LayoutService) {}

  @Get('admin/models/:modelId/layouts')
  @ApiOperation({ summary: 'Получить раскладки модели' })
  @ApiQuery({ name: 'kind', required: false, enum: ['model-template', 'cut-job'] })
  findByModel(
    @Param('modelId', ParseIntPipe) modelId: number,
    @Query('kind') kind?: LayoutKind,
  ) {
    return this.layoutService.findByModel(modelId, kind);
  }

  @Get('admin/layouts/:id')
  @ApiOperation({ summary: 'Получить раскладку по ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.layoutService.findById(id);
  }

  @Post('admin/layouts')
  @ApiOperation({ summary: 'Создать раскладку' })
  create(@Body() dto: CreateLayoutDto) {
    return this.layoutService.create(dto);
  }

  @Put('admin/layouts/:id')
  @ApiOperation({ summary: 'Обновить раскладку' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLayoutDto) {
    return this.layoutService.update(id, dto);
  }

  @Delete('admin/layouts/:id')
  @ApiOperation({ summary: 'Удалить раскладку' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.layoutService.remove(id);
  }
}

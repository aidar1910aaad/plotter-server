import {
  IsIn,
  IsInt,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
} from 'class-validator';
import type { LayoutKind } from '../layout.entity';

export class UpdateLayoutDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsInt()
  brandId?: number;

  @IsOptional()
  @IsInt()
  modelId?: number;

  @IsOptional()
  @IsIn(['model-template', 'cut-job'])
  kind?: LayoutKind;

  @IsOptional()
  @IsNumber()
  widthMm?: number;

  @IsOptional()
  @IsNumber()
  heightMm?: number;

  @IsOptional()
  @IsObject()
  placementSnapshot?: Record<string, any>;
}

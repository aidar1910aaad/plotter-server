import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
} from 'class-validator';
import type { LayoutKind } from '../layout.entity';

export class CreateLayoutDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  brandId: number;

  @IsInt()
  modelId: number;

  @IsOptional()
  @IsIn(['model-template', 'cut-job'])
  kind?: LayoutKind;

  @IsOptional()
  @IsNumber()
  widthMm?: number;

  @IsOptional()
  @IsNumber()
  heightMm?: number;

  @IsObject()
  placementSnapshot: Record<string, any>;
}

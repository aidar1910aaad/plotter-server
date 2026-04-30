import { IsString, IsOptional, IsInt, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateModelDto {
  @ApiProperty({ example: 'Camry' })
  @IsString()
  @MinLength(1)
  name: string;

  @ApiProperty({ example: 'Седан', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 1 })
  @IsInt()
  brandId: number;
}

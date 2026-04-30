import { IsString, IsOptional, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBrandDto {
  @ApiProperty({ example: 'Toyota' })
  @IsString()
  @MinLength(1)
  name: string;

  @ApiProperty({ example: 'Японский автопроизводитель', required: false })
  @IsOptional()
  @IsString()
  description?: string;
}

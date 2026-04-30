import { IsOptional, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ActivateUserDto {
  @ApiProperty({ example: 1, description: 'Количество месяцев активации (опционально)', required: false, minimum: 1 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  months?: number;
}


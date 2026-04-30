import { IsEmail, IsString, MinLength, IsOptional, IsBoolean, IsEnum, IsDateString, ValidateIf } from 'class-validator';
import { UserRole } from '../user.entity';

export class UpdateUserDto {
  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @MinLength(6)
  password?: string;

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @ValidateIf((o) => o.activationExpiresAt !== null)
  @IsDateString()
  activationExpiresAt?: string | null;
}


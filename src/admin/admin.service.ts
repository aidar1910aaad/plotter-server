import { Injectable, NotFoundException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { UpdateUserDto } from '../user/dto/update-user.dto';

@Injectable()
export class AdminService {
  constructor(private readonly userService: UserService) {}

  findAll() {
    return this.userService.findAll();
  }

  findOne(id: number) {
    return this.userService.findById(id);
  }

  create(createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return this.userService.update(id, updateUserDto);
  }

  remove(id: number) {
    return this.userService.remove(id);
  }

  async activateUser(id: number, months?: number) {
    const user = await this.userService.findById(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const activationExpiresAt = months
      ? new Date(Date.now() + months * 30 * 24 * 60 * 60 * 1000)
      : null;

    return this.userService.update(id, {
      isActive: true,
      activationExpiresAt: activationExpiresAt?.toISOString(),
    });
  }

  async deactivateUser(id: number) {
    return this.userService.update(id, {
      isActive: false,
      activationExpiresAt: null,
    });
  }
}


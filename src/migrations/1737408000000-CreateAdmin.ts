import { MigrationInterface, QueryRunner } from 'typeorm';
import * as bcrypt from 'bcrypt';

export class CreateAdmin1737408000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Захардкоженные данные админа
    const adminEmail = 'admin@plotter.com';
    const adminPassword = 'admin123';
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    // Проверяем, существует ли уже админ
    const existingAdmin = await queryRunner.query(
      `SELECT id FROM users WHERE email = $1 AND role = 'admin'`,
      [adminEmail],
    );

    if (existingAdmin.length === 0) {
      await queryRunner.query(
        `INSERT INTO users (email, password, role, "isActive", "activationExpiresAt", "createdAt", "updatedAt")
         VALUES ($1, $2, 'admin', true, NULL, NOW(), NOW())`,
        [adminEmail, hashedPassword],
      );
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM users WHERE email = $1 AND role = 'admin'`,
      ['admin@plotter.com'],
    );
  }
}


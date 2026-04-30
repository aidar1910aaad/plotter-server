import { MigrationInterface, QueryRunner } from 'typeorm';
import * as bcrypt from 'bcrypt';

export class CreateTestUsers1737408001000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const users = [
      { email: 'user1@example.com', password: 'password123', role: 'user', months: 1 },
      { email: 'user2@example.com', password: 'password123', role: 'user', months: 2 },
      { email: 'user3@example.com', password: 'password123', role: 'user', months: 3 },
      { email: 'user4@example.com', password: 'password123', role: 'user', months: null },
      { email: 'user5@example.com', password: 'password123', role: 'user', months: 6 },
      { email: 'user6@example.com', password: 'password123', role: 'user', months: null },
      { email: 'user7@example.com', password: 'password123', role: 'user', months: 1 },
      { email: 'user8@example.com', password: 'password123', role: 'user', months: 12 },
      { email: 'user9@example.com', password: 'password123', role: 'user', months: null },
      { email: 'user10@example.com', password: 'password123', role: 'user', months: 3 },
      { email: 'user11@example.com', password: 'password123', role: 'user', months: 2 },
      { email: 'user12@example.com', password: 'password123', role: 'user', months: null },
      { email: 'user13@example.com', password: 'password123', role: 'user', months: 6 },
      { email: 'user14@example.com', password: 'password123', role: 'user', months: 1 },
      { email: 'user15@example.com', password: 'password123', role: 'user', months: null },
    ];

    for (const userData of users) {
      // Проверяем, существует ли уже пользователь
      const existingUser = await queryRunner.query(
        `SELECT id FROM users WHERE email = $1`,
        [userData.email],
      );

      if (existingUser.length === 0) {
        const hashedPassword = await bcrypt.hash(userData.password, 10);
        
        // Вычисляем дату окончания активации
        let activationExpiresAt: string | null = null;
        if (userData.months !== null) {
          const expiresDate = new Date();
          expiresDate.setMonth(expiresDate.getMonth() + userData.months);
          activationExpiresAt = expiresDate.toISOString();
        }

        await queryRunner.query(
          `INSERT INTO users (email, password, role, "isActive", "activationExpiresAt", "createdAt", "updatedAt")
           VALUES ($1, $2, $3, true, $4, NOW(), NOW())`,
          [userData.email, hashedPassword, userData.role, activationExpiresAt],
        );
      }
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const emails = [
      'user1@example.com',
      'user2@example.com',
      'user3@example.com',
      'user4@example.com',
      'user5@example.com',
      'user6@example.com',
      'user7@example.com',
      'user8@example.com',
      'user9@example.com',
      'user10@example.com',
      'user11@example.com',
      'user12@example.com',
      'user13@example.com',
      'user14@example.com',
      'user15@example.com',
    ];

    for (const email of emails) {
      await queryRunner.query(
        `DELETE FROM users WHERE email = $1 AND role = 'user'`,
        [email],
      );
    }
  }
}


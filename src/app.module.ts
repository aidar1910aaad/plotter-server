import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { AdminModule } from './admin/admin.module';
import { BrandModule } from './brand/brand.module';
import { ModelModule } from './model/model.module';
import { User } from './user/user.entity';
import { Brand } from './brand/brand.entity';
import { Model } from './model/model.entity';
import { LayoutModule } from './layout/layout.module';
import { Layout } from './layout/layout.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        const databaseUrl = configService.get<string>('DATABASE_URL');
        
        if (databaseUrl) {
          // Используем DATABASE_URL если он указан
          return {
            type: 'postgres',
            url: databaseUrl,
            entities: [User, Brand, Model, Layout],
            synchronize: configService.get<string>('DB_SYNCHRONIZE') === 'true' || true,
            ssl: { rejectUnauthorized: false },
          };
        }
        
        // Fallback на отдельные параметры
        return {
          type: (configService.get<string>('DB_TYPE') as any) || 'postgres',
          host: configService.get<string>('DB_HOST') || 'localhost',
          port: parseInt(configService.get<string>('DB_PORT') || '5432', 10),
          username: configService.get<string>('DB_USERNAME'),
          password: configService.get<string>('DB_PASSWORD'),
          database: configService.get<string>('DB_NAME'),
          entities: [User, Brand, Model, Layout],
          synchronize: configService.get<string>('DB_SYNCHRONIZE') === 'true' || false,
          ssl: configService.get<string>('DB_SSL') === 'true' ? { rejectUnauthorized: false } : false,
        };
      },
      inject: [ConfigService],
    }),
    UserModule,
    AuthModule,
    AdminModule,
    BrandModule,
    ModelModule,
    LayoutModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

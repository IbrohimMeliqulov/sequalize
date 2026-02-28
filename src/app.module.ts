import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './models/user.models';
import { UsersModule } from './modules/users/users.module';
import { ConfigModule } from '@nestjs/config';
import { PostsModule } from './modules/posts/posts.module';
import { Post } from './models/post.models';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env`
    }),
    SequelizeModule.forRoot({
      dialect: "postgres",
      host: process.env.host,
      port: Number(process.env.port),
      database: process.env.database,
      username: process.env.username,
      password: process.env.password,
      autoLoadModels: true,
      synchronize: true,
      models: [User, Post]
    }),
    UsersModule,
    PostsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

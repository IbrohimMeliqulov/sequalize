import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from 'src/models/user.models';
import { Post } from 'src/models/post.models';

@Module({
  imports: [
    SequelizeModule.forFeature([User, Post])
  ],
  controllers: [UsersController],
  providers: [UsersService]
})
export class UsersModule { }

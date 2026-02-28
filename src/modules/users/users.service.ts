import { Injectable } from '@nestjs/common';
import { User } from 'src/models/user.models';
import { InjectModel } from '@nestjs/sequelize';
import { Post } from 'src/models/post.models';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User)
        private userModel: typeof User
    ) { }


    async createUser(payload: any) {
        await this.userModel.create({
            ...payload,
            age: +payload.age
        })

        return {
            success: true,
            message: "User created"
        }
    }


    async getAllUsers() {
        const users = await this.userModel.findAll({
            include: [Post]
        })
        return {
            success: true,
            data: users
        }
    }


    async updateUser(Id: number, payload: any) {
        const user = await this.userModel.findByPk(Id);

        if (!user) {
            return {
                success: false,
                message: "User not found"
            };
        }

        await user.update(payload);

        return {
            success: true,
            data: user
        }
    }



    async deleteUser(Id: number) {
        await this.userModel.destroy({
            where: { Id }
        })


        return {
            success: true,
            message: "User deleted"
        }
    }

}

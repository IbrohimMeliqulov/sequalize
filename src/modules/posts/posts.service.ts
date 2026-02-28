import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Post } from 'src/models/post.models';
import { User } from 'src/models/user.models';

@Injectable()
export class PostsService {
    constructor(
        @InjectModel(Post)
        private postModel: typeof Post
    ) { }


    async getAllPosts() {
        const posts = await this.postModel.findAll({
            include: [User]
        })

        return {
            success: true,
            data: posts
        }
    }




    async createPost(payload: any) {
        await this.postModel.create({
            ...payload,
            userId: +payload.userId
        })

        return {
            success: true,
            message: "Post created"
        }
    }



    async updatePost(Id: number, payload: any) {
        const post = await this.postModel.findByPk(Id)

        if (!post) { throw new NotFoundException("post not found") }

        await post.update(payload)

        return {
            success: true,
            message: "Post updated",
            data: post
        }
    }


    async deletePost(Id: number) {
        await this.postModel.destroy({ where: { Id } })


        return {
            success: true,
            message: "Post deleted"
        }
    }
}

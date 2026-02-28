import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
    constructor(private readonly postService: PostsService) { }


    @Get()
    getAllPosts() {
        return this.postService.getAllPosts()
    }


    @Post()
    createPost(
        @Body() paylaod: any
    ) {
        return this.postService.createPost(paylaod)
    }


    @Put(":id")
    updatePost(
        @Body() payload: any,
        @Param("id", ParseIntPipe) id: number
    ) {
        return this.postService.updatePost(id, payload)
    }


    @Delete(":id")
    deletePost(
        @Param("id", ParseIntPipe) id: number
    ) {
        return this.postService.deletePost(id)
    }
}

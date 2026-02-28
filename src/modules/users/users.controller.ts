import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService) { }

    @Get()
    getAllUsers() {
        return this.userService.getAllUsers()
    }

    @Post()
    createUser(
        @Body() payload: any
    ) {
        return this.userService.createUser(payload)
    }


    @Put(":id")
    updateUser(
        @Body() payload: any,
        @Param("id", ParseIntPipe) id: number
    ) {

        return this.userService.updateUser(id, payload)
    }


    @Delete(":id")
    deleteUser(
        @Param("id", ParseIntPipe) id: number
    ) {
        return this.userService.deleteUser(id)
    }
}

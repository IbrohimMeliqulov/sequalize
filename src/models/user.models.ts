import { HasMany, Model } from "sequelize-typescript";
import { Column, DataType, Table } from "sequelize-typescript";
import { Post } from "./post.models";


@Table
export class User extends Model<User> {
    @Column({
        primaryKey: true,
        autoIncrement: true,
    })
    Id: number;


    @Column({
        type: DataType.STRING
    })
    name: string


    @Column({
        type: DataType.INTEGER
    })
    age: number


    @Column({
        type: DataType.STRING,
        unique: true
    })
    email: string

    @HasMany(() => Post)
    posts: Post[]
}

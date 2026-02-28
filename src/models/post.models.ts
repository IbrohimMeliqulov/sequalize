import { BelongsTo, Column, DataType, ForeignKey, Model } from "sequelize-typescript";
import { Table } from "sequelize-typescript";
import { User } from "./user.models";

@Table
export class Post extends Model<Post> {
    @Column({
        primaryKey: true,
        autoIncrement: true
    })
    Id: number

    @ForeignKey(() => User)
    @Column
    userId: number

    @BelongsTo(() => User)
    user: User

    @Column({
        type: DataType.STRING
    })
    title: string

    @Column({
        type: DataType.TEXT
    })
    text: string
}
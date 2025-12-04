import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { User } from '@prisma/client';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
    constructor(private usersRepository: UsersRepository) { }

    async findAll(): Promise<User[]> {
        return this.usersRepository.findAll();
    }
    async findUserByName(username: string): Promise<User | null> {
        return this.usersRepository.findByUsername(username);
    }

    async createUser(data: CreateUserDto): Promise<User> {
        return this.usersRepository.create(data);
    }
}

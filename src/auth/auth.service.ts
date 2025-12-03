import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User, UsersService } from 'src/users/users.service';

export type AuthInput = {
    username: string;
    password: string;
}
export type SignInData = {
    userId: string;
    username: string;
}
export type AuthResult = {
    accessToken: string;
    userId: string;
    username: string;
}

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService
    ) { }

    async authenticate(input: AuthInput): Promise<AuthResult | null> {
        const user = await this.validateUser(input);

        if (!user) {
            throw new UnauthorizedException();
        }

        return this.signIn(user);
    }

    async validateUser(input: AuthInput): Promise<SignInData | null> {
        const user = await this.usersService.findUserByName(input.username);

        if (user && user.password === input.password) {
            return {
                userId: user.userId,
                username: user.username,
            };
        }

        return null;
    }

    async signIn(user: SignInData): Promise<AuthResult> {
        const tokenPayload = {
            sub: user.userId,
            username: user.username,
        };

        const accessToken = await this.jwtService.signAsync(tokenPayload);

        return {
            accessToken,
            userId: user.userId,
            username: user.username,
        };
    }
}

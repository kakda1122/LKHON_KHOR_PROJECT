import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from './auth.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-response.dto';
export declare class AuthService {
    private usersRepository;
    private jwtService;
    constructor(usersRepository: Repository<User>, jwtService: JwtService);
    register(dto: RegisterDto): Promise<LoginResponseDto>;
    login(dto: LoginDto): Promise<LoginResponseDto>;
    getProfile(userId: number): Promise<{
        id: number;
        email: string;
        name: string;
        role: string;
    }>;
    getAllUsers(): Promise<{
        id: number;
        email: string;
        name: string;
        role: string;
        created_at: Date;
    }[]>;
}

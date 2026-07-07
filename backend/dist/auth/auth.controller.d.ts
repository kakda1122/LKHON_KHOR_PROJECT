import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<import("./dto/login-response.dto").LoginResponseDto>;
    login(dto: LoginDto): Promise<import("./dto/login-response.dto").LoginResponseDto>;
    getProfile(req: any): Promise<{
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

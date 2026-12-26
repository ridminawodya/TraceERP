import { AuthService } from './auth.service';
import { RegisterDto } from './register.dto';
export declare class AuthController {
    private readonly auth;
    constructor(auth: AuthService);
    register(dto: RegisterDto): Promise<{
        tenantId: string;
        userId: string;
    }>;
}

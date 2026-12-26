import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './register.dto';
export declare class AuthService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    register(dto: RegisterDto): Promise<{
        tenantId: string;
        userId: string;
    }>;
}

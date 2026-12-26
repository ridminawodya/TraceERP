import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString() @IsNotEmpty() @MaxLength(100)
  companyName!: string;

  @IsEmail()
  email!: string;

  @IsString() @MinLength(10) @MaxLength(128)
  password!: string;
}
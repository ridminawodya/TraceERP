import {
  ArrayNotEmpty,
  ArrayUnique,
  IsArray,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateRoleDto {
  @IsString() @IsNotEmpty() @MaxLength(50)
  name!: string;

  @IsArray() @ArrayNotEmpty() @ArrayUnique() @IsString({ each: true })
  permissions!: string[];
}

export class AssignRoleDto {
  @Matches(/^\d{1,18}$/)
  userId!: string;

  @Matches(/^\d{1,18}$/)
  roleId!: string;
}
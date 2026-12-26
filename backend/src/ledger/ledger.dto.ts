import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsISO8601,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  ValidateNested,
} from 'class-validator';

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const MONEY = /^\d{1,13}(\.\d{1,2})?$/;

export class CreatePeriodDto {
  @Matches(DATE) @IsISO8601({ strict: true })
  startDate!: string;

  @Matches(DATE) @IsISO8601({ strict: true })
  endDate!: string;
}

export class LineDto {
  @Matches(/^\d{1,18}$/)
  accountId!: string;

  @IsOptional() @Matches(MONEY)
  debit?: string;

  @IsOptional() @Matches(MONEY)
  credit?: string;
}

export class CreateJournalDto {
  @Matches(DATE) @IsISO8601({ strict: true })
  date!: string;

  @IsString() @IsNotEmpty() @MaxLength(200)
  memo!: string;

  @IsArray() @ArrayMinSize(2) @ArrayMaxSize(100)
  @ValidateNested({ each: true })
  @Type(() => LineDto)
  lines!: LineDto[];
}
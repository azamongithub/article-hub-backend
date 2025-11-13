import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength, IsOptional } from 'class-validator';

export class UpdateArticleDto {
  @ApiProperty({
    description: 'Article title',
    example: 'Updated Article Title',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MinLength(1, { message: 'Title must not be empty' })
  title?: string;

  @ApiProperty({
    description: 'Article body/content',
    example: 'Updated article content...',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MinLength(1, { message: 'Body must not be empty' })
  body?: string;
}


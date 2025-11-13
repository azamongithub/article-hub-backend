import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MinLength } from 'class-validator';

export class CreateArticleDto {
  @ApiProperty({
    description: 'Article title',
    example: 'My First Article',
    minLength: 1,
  })
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  @MinLength(1, { message: 'Title must not be empty' })
  title: string;

  @ApiProperty({
    description: 'Article body/content',
    example: 'This is the content of my article...',
    minLength: 1,
  })
  @IsString()
  @IsNotEmpty({ message: 'Body is required' })
  @MinLength(1, { message: 'Body must not be empty' })
  body: string;
}


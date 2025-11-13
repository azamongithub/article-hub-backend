import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { ArticleQueryDto } from './dto/article-query.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { CurrentUserPayload } from '../auth/decorators/current-user.decorator';
import { Public } from '../auth/decorators/public.decorator';

@ApiTags('Articles')
@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Create a new article (auth required)' })
  @ApiResponse({
    status: 201,
    description: 'Article successfully created',
    schema: {
      example: {
        id: 'uuid',
        title: 'My Article',
        body: 'Article content...',
        authorEmail: 'user@example.com',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 400, description: 'Validation error' })
  async create(
    @Body() createArticleDto: CreateArticleDto,
    @CurrentUser() user: CurrentUserPayload,
  ) {
    return this.articlesService.create(createArticleDto, user.userId);
  }

  @Get()
  @Public()
  @ApiOperation({
    summary: 'Get all articles with optional search and pagination (public)',
  })
  @ApiQuery({ name: 'search', required: false, description: 'Search term' })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Page number',
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Items per page',
    example: 10,
  })
  @ApiQuery({
    name: 'authorId',
    required: false,
    description: 'Filter articles by author ID',
    example: 'uuid',
  })
  @ApiResponse({
    status: 200,
    description: 'Articles retrieved successfully',
    schema: {
      example: {
        data: [
          {
            id: 'uuid',
            title: 'My Article',
            body: 'Article content...',
            authorEmail: 'user@example.com',
            createdAt: '2024-01-01T00:00:00.000Z',
            updatedAt: '2024-01-01T00:00:00.000Z',
          },
        ],
        meta: {
          page: 1,
          limit: 10,
          total: 1,
          totalPages: 1,
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findAll(@Query() query: ArticleQueryDto) {
    return this.articlesService.findAll(query);
  }

  @Get(':id')
  @Public()
  @ApiOperation({ summary: 'Get a single article by ID (public)' })
  @ApiParam({ name: 'id', description: 'Article ID' })
  @ApiResponse({
    status: 200,
    description: 'Article retrieved successfully',
    schema: {
      example: {
        id: 'uuid',
        title: 'My Article',
        body: 'Article content...',
        authorEmail: 'user@example.com',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Article not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findOne(@Param('id') id: string) {
    return this.articlesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Update an article (auth required, own articles only)',
  })
  @ApiParam({ name: 'id', description: 'Article ID' })
  @ApiResponse({
    status: 200,
    description: 'Article successfully updated',
    schema: {
      example: {
        id: 'uuid',
        title: 'Updated Article',
        body: 'Updated content...',
        authorEmail: 'user@example.com',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Article not found' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - not the article owner',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 400, description: 'Validation error' })
  async update(
    @Param('id') id: string,
    @Body() updateArticleDto: UpdateArticleDto,
    @CurrentUser() user: CurrentUserPayload,
  ) {
    return this.articlesService.update(id, updateArticleDto, user.userId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Delete an article (auth required, own articles only)',
  })
  @ApiParam({ name: 'id', description: 'Article ID' })
  @ApiResponse({
    status: 200,
    description: 'Article successfully deleted',
    schema: {
      example: {
        message: 'Article deleted successfully',
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Article not found' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden - not the article owner',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async remove(
    @Param('id') id: string,
    @CurrentUser() user: CurrentUserPayload,
  ) {
    return this.articlesService.remove(id, user.userId);
  }
}

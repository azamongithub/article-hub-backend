import { Injectable } from '@nestjs/common';
import { ArticleRepository } from './repositories/article.repository';
import { ArticleWithAuthor } from './types/article.interfaces';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { ArticleQueryDto } from './dto/article-query.dto';
import { ArticleWhereInput } from './types/article.types';
import { ResourceNotFoundException } from '../common/exceptions/not-found.exception';
import { ForbiddenResourceException } from '../common/exceptions/forbidden.exception';
import {
  PaginationResponseDto,
  PaginationMetaDto,
} from '../common/dto/pagination-response.dto';
import { ArticleResponseDto } from './dto/article-response.dto';

@Injectable()
export class ArticlesService {
  constructor(private readonly articleRepository: ArticleRepository) {}

  async create(
    createArticleDto: CreateArticleDto,
    userId: string,
  ): Promise<ArticleWithAuthor> {
    return this.articleRepository.create({
      title: createArticleDto.title,
      body: createArticleDto.body,
      authorId: userId,
    });
  }

  async findAll(
    query: ArticleQueryDto,
  ): Promise<PaginationResponseDto<ArticleResponseDto>> {
    const { search, page = 1, limit = 10, authorId } = query;
    const skip = (page - 1) * limit;

    // Build where clause for filtering
    const whereClause: ArticleWhereInput = {};
    if (authorId) {
      whereClause.authorId = authorId;
    }

    let articles;
    let total;

    if (search) {
      articles = await this.articleRepository.search(
        search,
        skip,
        limit,
        whereClause,
      );
      total = await this.articleRepository.searchCount(search, whereClause);
    } else {
      articles = await this.articleRepository.findMany(
        whereClause,
        skip,
        limit,
      );
      total = await this.articleRepository.count(whereClause);
    }

    const totalPages = Math.ceil(total / limit);

    const meta: PaginationMetaDto = {
      page,
      limit,
      total,
      totalPages,
    };

    return {
      data: articles.map(
        (article): ArticleResponseDto => ({
          id: article.id,
          title: article.title,
          body: article.body,
          authorEmail: article.author.email,
          createdAt: article.createdAt,
          updatedAt: article.updatedAt,
        }),
      ),
      meta,
    };
  }

  async findOne(id: string): Promise<ArticleResponseDto> {
    const article = await this.articleRepository.findById(id);
    if (!article) {
      throw new ResourceNotFoundException('Article', id);
    }

    return {
      id: article.id,
      title: article.title,
      body: article.body,
      authorEmail: article.author.email,
      createdAt: article.createdAt,
      updatedAt: article.updatedAt,
    };
  }

  async update(
    id: string,
    updateArticleDto: UpdateArticleDto,
    userId: string,
  ): Promise<ArticleWithAuthor> {
    const article = await this.articleRepository.findById(id);
    if (!article) {
      throw new ResourceNotFoundException('Article', id);
    }

    if (article.authorId !== userId) {
      throw new ForbiddenResourceException(
        'You can only update your own articles',
      );
    }

    return this.articleRepository.update(id, updateArticleDto);
  }

  async remove(id: string, userId: string): Promise<{ message: string }> {
    const article = await this.articleRepository.findById(id);
    if (!article) {
      throw new ResourceNotFoundException('Article', id);
    }

    if (article.authorId !== userId) {
      throw new ForbiddenResourceException(
        'You can only delete your own articles',
      );
    }

    await this.articleRepository.delete(id);
    return { message: 'Article deleted successfully' };
  }
}

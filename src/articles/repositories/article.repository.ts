import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  ArticleWithAuthor,
  ArticleDeleteResult,
} from '../types/article.interfaces';
import { ArticleWhereInput } from '../types/article.types';

@Injectable()
export class ArticleRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<ArticleWithAuthor | null> {
    return this.prisma.article.findUnique({
      where: { id },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async findMany(
    where?: ArticleWhereInput,
    skip?: number,
    take?: number,
  ): Promise<ArticleWithAuthor[]> {
    return this.prisma.article.findMany({
      where,
      skip,
      take,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async count(where?: ArticleWhereInput): Promise<number> {
    return this.prisma.article.count({ where });
  }

  async create(data: {
    title: string;
    body: string;
    authorId: string;
  }): Promise<ArticleWithAuthor> {
    return this.prisma.article.create({
      data,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async update(
    id: string,
    data: { title?: string; body?: string },
  ): Promise<ArticleWithAuthor> {
    return this.prisma.article.update({
      where: { id },
      data,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async delete(id: string): Promise<ArticleDeleteResult> {
    return this.prisma.article.delete({
      where: { id },
    });
  }

  async search(
    searchTerm: string,
    skip?: number,
    take?: number,
    additionalWhere?: ArticleWhereInput,
  ): Promise<ArticleWithAuthor[]> {
    const where: ArticleWhereInput = {
      OR: [
        { title: { contains: searchTerm, mode: 'insensitive' } },
        { body: { contains: searchTerm, mode: 'insensitive' } },
      ],
    };

    if (additionalWhere) {
      return this.prisma.article.findMany({
        where: {
          AND: [where, additionalWhere],
        },
        skip,
        take,
        include: {
          author: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      });
    }

    return this.prisma.article.findMany({
      where,
      skip,
      take,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async searchCount(
    searchTerm: string,
    additionalWhere?: ArticleWhereInput,
  ): Promise<number> {
    const where: ArticleWhereInput = {
      OR: [
        { title: { contains: searchTerm, mode: 'insensitive' } },
        { body: { contains: searchTerm, mode: 'insensitive' } },
      ],
    };

    if (additionalWhere) {
      return this.prisma.article.count({
        where: {
          AND: [where, additionalWhere],
        },
      });
    }

    return this.prisma.article.count({
      where,
    });
  }
}

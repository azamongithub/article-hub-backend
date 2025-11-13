import { PrismaService } from '../../prisma/prisma.service';

export abstract class BaseRepository<T> {
  constructor(
    protected readonly prisma: PrismaService,
    protected readonly model: string,
  ) {}

  async findById(id: string): Promise<T | null> {
    return (this.prisma as any)[this.model].findUnique({
      where: { id },
    }) as Promise<T | null>;
  }

  async findMany(
    where?: Record<string, any>,
    include?: Record<string, any>,
  ): Promise<T[]> {
    return (this.prisma as any)[this.model].findMany({
      where,
      include,
    }) as Promise<T[]>;
  }

  async findFirst(
    where?: Record<string, any>,
    include?: Record<string, any>,
  ): Promise<T | null> {
    return (this.prisma as any)[this.model].findFirst({
      where,
      include,
    }) as Promise<T | null>;
  }

  async create(
    data: Record<string, any>,
  ): Promise<T> {
    return (this.prisma as any)[this.model].create({
      data,
      include: data.include,
    }) as Promise<T>;
  }

  async update(
    id: string,
    data: Record<string, any>,
  ): Promise<T> {
    return (this.prisma as any)[this.model].update({
      where: { id },
      data,
      include: data.include,
    }) as Promise<T>;
  }

  async delete(id: string): Promise<T> {
    return (this.prisma as any)[this.model].delete({
      where: { id },
    }) as Promise<T>;
  }

  async count(
    where?: Record<string, any>,
  ): Promise<number> {
    return (this.prisma as any)[this.model].count({
      where,
    });
  }
}

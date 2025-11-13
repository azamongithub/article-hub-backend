export type ArticleWhereInput = {
  id?: string | { equals?: string; in?: string[] };
  title?: string | { contains?: string; mode?: 'default' | 'insensitive' };
  body?: string | { contains?: string; mode?: 'default' | 'insensitive' };
  authorId?: string;
  createdAt?: Date | { gte?: Date; lte?: Date };
  updatedAt?: Date | { gte?: Date; lte?: Date };
  OR?: ArticleWhereInput[];
  AND?: ArticleWhereInput[];
  NOT?: ArticleWhereInput | ArticleWhereInput[];
};

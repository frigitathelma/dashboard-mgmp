import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
} from 'drizzle-orm/pg-core';
import { resourceCategory } from './resource-category.js';

export const resource = pgTable('resource', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  categoryId: integer('category_id').references(() => resourceCategory.id),
  fileUrl: text('file_url').notNull(),
  fileType: text('file_type'),
  fileSize: integer('file_size'),
  downloadCount: integer('download_count').default(0),
  viewCount: integer('view_count').default(0),
  isFeatured: boolean('is_featured').default(false),
  thumbnailUrl: text('thumbnail_url'),
  uploadedById: text('uploaded_by_id'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export type Resource = typeof resource.$inferSelect;
export type NewResource = typeof resource.$inferInsert;

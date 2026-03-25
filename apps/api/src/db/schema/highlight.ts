import {
  pgTable,
  serial,
  text,
  boolean,
  integer,
  timestamp,
} from 'drizzle-orm/pg-core';

export const highlight = pgTable('highlight', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  tag: text('tag'),
  imageUrl: text('image_url'),
  isFeatured: boolean('is_featured').default(false),
  sortOrder: integer('sort_order').default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type Highlight = typeof highlight.$inferSelect;
export type NewHighlight = typeof highlight.$inferInsert;

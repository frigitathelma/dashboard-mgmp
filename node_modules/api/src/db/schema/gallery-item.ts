import {
  pgTable,
  serial,
  text,
  integer,
  timestamp,
} from 'drizzle-orm/pg-core';

export const galleryItem = pgTable('gallery_item', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  type: text('type').notNull(),
  location: text('location'),
  date: text('date'),
  imageUrl: text('image_url').notNull(),
  uploadedById: text('uploaded_by_id'),
  sortOrder: integer('sort_order').default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type GalleryItem = typeof galleryItem.$inferSelect;
export type NewGalleryItem = typeof galleryItem.$inferInsert;

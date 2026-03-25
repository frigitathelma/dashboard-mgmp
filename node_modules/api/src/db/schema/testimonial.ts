import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
} from 'drizzle-orm/pg-core';
import { member } from './member.js';

export const testimonial = pgTable('testimonial', {
  id: serial('id').primaryKey(),
  quote: text('quote').notNull(),
  authorName: text('author_name').notNull(),
  authorTitle: text('author_title'),
  authorImageUrl: text('author_image_url'),
  memberId: integer('member_id').references(() => member.id),
  isActive: boolean('is_active').default(true),
  sortOrder: integer('sort_order').default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type Testimonial = typeof testimonial.$inferSelect;
export type NewTestimonial = typeof testimonial.$inferInsert;

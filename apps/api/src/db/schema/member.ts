import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
} from 'drizzle-orm/pg-core';

export const member = pgTable('member', {
  id: serial('id').primaryKey(),
  userId: text('user_id'),
  name: text('name').notNull(),
  role: text('role').notNull(),
  imageUrl: text('image_url'),
  sortOrder: integer('sort_order').default(0),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type Member = typeof member.$inferSelect;
export type NewMember = typeof member.$inferInsert;

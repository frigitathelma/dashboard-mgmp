import {
  pgTable,
  serial,
  text,
  integer,
} from 'drizzle-orm/pg-core';

export const resourceCategory = pgTable('resource_category', {
  id: serial('id').primaryKey(),
  name: text('name').notNull().unique(),
  slug: text('slug').notNull().unique(),
  sortOrder: integer('sort_order').default(0),
});

export type ResourceCategory = typeof resourceCategory.$inferSelect;
export type NewResourceCategory = typeof resourceCategory.$inferInsert;

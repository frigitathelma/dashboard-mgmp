import {
  pgTable,
  serial,
  text,
  timestamp,
  jsonb,
} from 'drizzle-orm/pg-core';

export const organization = pgTable('organization', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'),
  vision: text('vision'),
  mission: jsonb('mission').$type<string[]>(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export type Organization = typeof organization.$inferSelect;
export type NewOrganization = typeof organization.$inferInsert;

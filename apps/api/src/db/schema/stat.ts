import {
  pgTable,
  serial,
  text,
  integer,
  timestamp,
} from 'drizzle-orm/pg-core';

export const stat = pgTable('stat', {
  id: serial('id').primaryKey(),
  label: text('label').notNull(),
  value: integer('value').notNull(),
  subtitle: text('subtitle'),
  sortOrder: integer('sort_order').default(0),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export type Stat = typeof stat.$inferSelect;
export type NewStat = typeof stat.$inferInsert;

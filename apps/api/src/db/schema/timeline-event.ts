import {
  pgTable,
  serial,
  text,
  integer,
  timestamp,
} from 'drizzle-orm/pg-core';

export const timelineEvent = pgTable('timeline_event', {
  id: serial('id').primaryKey(),
  year: integer('year').notNull(),
  title: text('title').notNull(),
  description: text('description'),
  sortOrder: integer('sort_order').default(0),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type TimelineEvent = typeof timelineEvent.$inferSelect;
export type NewTimelineEvent = typeof timelineEvent.$inferInsert;

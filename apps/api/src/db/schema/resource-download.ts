import {
  pgTable,
  serial,
  text,
  integer,
  timestamp,
} from 'drizzle-orm/pg-core';
import { resource } from './resource.js';

export const resourceDownload = pgTable('resource_download', {
  id: serial('id').primaryKey(),
  resourceId: integer('resource_id').references(() => resource.id).notNull(),
  userId: text('user_id'),
  downloadedAt: timestamp('downloaded_at').defaultNow().notNull(),
});

export type ResourceDownload = typeof resourceDownload.$inferSelect;
export type NewResourceDownload = typeof resourceDownload.$inferInsert;

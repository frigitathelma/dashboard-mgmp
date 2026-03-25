import { eq, asc } from 'drizzle-orm';
import { timelineEvent } from '../db/schema/index.js';
import type { DrizzleDB } from '../lib/db.js';
import type { NewTimelineEvent, TimelineEvent } from '../db/schema/index.js';

export class TimelineService {
  constructor(private db: DrizzleDB) {}

  async list() {
    return this.db
      .select()
      .from(timelineEvent)
      .orderBy(asc(timelineEvent.sortOrder), asc(timelineEvent.year));
  }

  async create(data: NewTimelineEvent) {
    const [created] = await this.db
      .insert(timelineEvent)
      .values(data)
      .returning();
    return created;
  }

  async update(id: number, data: Partial<TimelineEvent>) {
    const [updated] = await this.db
      .update(timelineEvent)
      .set(data)
      .where(eq(timelineEvent.id, id))
      .returning();
    return updated;
  }

  async delete(id: number) {
    const [deleted] = await this.db
      .delete(timelineEvent)
      .where(eq(timelineEvent.id, id))
      .returning();
    return deleted;
  }
}

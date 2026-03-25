import { eq, asc } from 'drizzle-orm';
import { stat } from '../db/schema/index.js';
import type { DrizzleDB } from '../lib/db.js';
import type { Stat } from '../db/schema/index.js';

export class StatService {
  constructor(private db: DrizzleDB) {}

  async list() {
    return this.db
      .select()
      .from(stat)
      .orderBy(asc(stat.sortOrder));
  }

  async update(id: number, data: Partial<Stat>) {
    const [updated] = await this.db
      .update(stat)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(stat.id, id))
      .returning();
    return updated;
  }
}

import { eq, asc, desc } from 'drizzle-orm';
import { highlight } from '../db/schema/index.js';
import type { DrizzleDB } from '../lib/db.js';
import type { NewHighlight, Highlight } from '../db/schema/index.js';

export class HighlightService {
  constructor(private db: DrizzleDB) {}

  async list() {
    return this.db
      .select()
      .from(highlight)
      .orderBy(desc(highlight.isFeatured), asc(highlight.sortOrder));
  }

  async create(data: NewHighlight) {
    const [created] = await this.db
      .insert(highlight)
      .values(data)
      .returning();
    return created;
  }

  async update(id: number, data: Partial<Highlight>) {
    const [updated] = await this.db
      .update(highlight)
      .set(data)
      .where(eq(highlight.id, id))
      .returning();
    return updated;
  }

  async delete(id: number) {
    const [deleted] = await this.db
      .delete(highlight)
      .where(eq(highlight.id, id))
      .returning();
    return deleted;
  }
}

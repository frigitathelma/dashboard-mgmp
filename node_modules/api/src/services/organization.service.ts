import { eq } from 'drizzle-orm';
import { organization } from '../db/schema/index.js';
import type { DrizzleDB } from '../lib/db.js';
import type { NewOrganization } from '../db/schema/index.js';

export class OrganizationService {
  constructor(private db: DrizzleDB) {}

  async get() {
    const rows = await this.db.select().from(organization).limit(1);
    return rows[0] || null;
  }

  async upsert(data: Partial<NewOrganization>) {
    const existing = await this.get();
    if (existing) {
      const [updated] = await this.db
        .update(organization)
        .set({ ...data, updatedAt: new Date() })
        .where(eq(organization.id, existing.id))
        .returning();
      return updated;
    }
    const [created] = await this.db
      .insert(organization)
      .values(data as NewOrganization)
      .returning();
    return created;
  }
}

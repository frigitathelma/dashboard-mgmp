import { eq, asc } from 'drizzle-orm';
import { member } from '../db/schema/index.js';
import type { DrizzleDB } from '../lib/db.js';
import type { NewMember, Member } from '../db/schema/index.js';

export class MemberService {
  constructor(private db: DrizzleDB) {}

  async list() {
    return this.db
      .select()
      .from(member)
      .where(eq(member.isActive, true))
      .orderBy(asc(member.sortOrder));
  }

  async getById(id: number) {
    const [row] = await this.db
      .select()
      .from(member)
      .where(eq(member.id, id));
    return row || null;
  }

  async create(data: NewMember) {
    const [created] = await this.db
      .insert(member)
      .values(data)
      .returning();
    return created;
  }

  async update(id: number, data: Partial<Member>) {
    const [updated] = await this.db
      .update(member)
      .set(data)
      .where(eq(member.id, id))
      .returning();
    return updated;
  }

  async delete(id: number) {
    const [deleted] = await this.db
      .delete(member)
      .where(eq(member.id, id))
      .returning();
    return deleted;
  }
}

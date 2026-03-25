import { eq, asc } from 'drizzle-orm';
import { testimonial } from '../db/schema/index.js';
import type { DrizzleDB } from '../lib/db.js';
import type { NewTestimonial, Testimonial } from '../db/schema/index.js';

export class TestimonialService {
  constructor(private db: DrizzleDB) {}

  async list() {
    return this.db
      .select()
      .from(testimonial)
      .where(eq(testimonial.isActive, true))
      .orderBy(asc(testimonial.sortOrder));
  }

  async create(data: NewTestimonial) {
    const [created] = await this.db
      .insert(testimonial)
      .values(data)
      .returning();
    return created;
  }

  async update(id: number, data: Partial<Testimonial>) {
    const [updated] = await this.db
      .update(testimonial)
      .set(data)
      .where(eq(testimonial.id, id))
      .returning();
    return updated;
  }

  async delete(id: number) {
    const [deleted] = await this.db
      .delete(testimonial)
      .where(eq(testimonial.id, id))
      .returning();
    return deleted;
  }
}

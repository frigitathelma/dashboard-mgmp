import { eq, asc } from 'drizzle-orm';
import { galleryItem } from '../db/schema/index.js';
import type { DrizzleDB } from '../lib/db.js';
import type { NewGalleryItem, GalleryItem } from '../db/schema/index.js';

export class GalleryService {
  constructor(private db: DrizzleDB) {}

  async list(type?: string) {
    const query = this.db
      .select()
      .from(galleryItem)
      .orderBy(asc(galleryItem.sortOrder));

    if (type && type !== 'Semua') {
      return this.db
        .select()
        .from(galleryItem)
        .where(eq(galleryItem.type, type))
        .orderBy(asc(galleryItem.sortOrder));
    }

    return query;
  }

  async getById(id: number) {
    const [row] = await this.db
      .select()
      .from(galleryItem)
      .where(eq(galleryItem.id, id));
    return row || null;
  }

  async create(data: NewGalleryItem) {
    const [created] = await this.db
      .insert(galleryItem)
      .values(data)
      .returning();
    return created;
  }

  async update(id: number, data: Partial<GalleryItem>) {
    const [updated] = await this.db
      .update(galleryItem)
      .set(data)
      .where(eq(galleryItem.id, id))
      .returning();
    return updated;
  }

  async delete(id: number) {
    const [deleted] = await this.db
      .delete(galleryItem)
      .where(eq(galleryItem.id, id))
      .returning();
    return deleted;
  }
}

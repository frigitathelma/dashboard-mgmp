import { eq, asc, ilike, sql, and } from 'drizzle-orm';
import { resource, resourceCategory, resourceDownload } from '../db/schema/index.js';
import type { DrizzleDB } from '../lib/db.js';
import type { NewResource, Resource } from '../db/schema/index.js';

export class ResourceService {
  constructor(private db: DrizzleDB) {}

  async list(filters: {
    categoryId?: number;
    search?: string;
    page?: number;
    limit?: number;
  } = {}) {
    const { categoryId, search, page = 1, limit = 12 } = filters;
    const offset = (page - 1) * limit;

    const conditions = [];
    if (categoryId) {
      conditions.push(eq(resource.categoryId, categoryId));
    }
    if (search) {
      conditions.push(ilike(resource.title, `%${search}%`));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [items, countResult] = await Promise.all([
      this.db
        .select({
          resource: resource,
          category: resourceCategory,
        })
        .from(resource)
        .leftJoin(resourceCategory, eq(resource.categoryId, resourceCategory.id))
        .where(whereClause)
        .orderBy(asc(resource.createdAt))
        .limit(limit)
        .offset(offset),
      this.db
        .select({ count: sql<number>`count(*)` })
        .from(resource)
        .where(whereClause),
    ]);

    return {
      items,
      total: Number(countResult[0].count),
      page,
      limit,
      totalPages: Math.ceil(Number(countResult[0].count) / limit),
    };
  }

  async getById(id: number) {
    const [row] = await this.db
      .select({
        resource: resource,
        category: resourceCategory,
      })
      .from(resource)
      .leftJoin(resourceCategory, eq(resource.categoryId, resourceCategory.id))
      .where(eq(resource.id, id));
    return row || null;
  }

  async getFeatured() {
    const [row] = await this.db
      .select({
        resource: resource,
        category: resourceCategory,
      })
      .from(resource)
      .leftJoin(resourceCategory, eq(resource.categoryId, resourceCategory.id))
      .where(eq(resource.isFeatured, true))
      .limit(1);
    return row || null;
  }

  async create(data: NewResource) {
    const [created] = await this.db
      .insert(resource)
      .values(data)
      .returning();
    return created;
  }

  async update(id: number, data: Partial<Resource>) {
    const [updated] = await this.db
      .update(resource)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(resource.id, id))
      .returning();
    return updated;
  }

  async delete(id: number) {
    const [deleted] = await this.db
      .delete(resource)
      .where(eq(resource.id, id))
      .returning();
    return deleted;
  }

  async trackDownload(resourceId: number, userId?: string) {
    // Insert download record
    await this.db.insert(resourceDownload).values({
      resourceId,
      userId: userId || null,
    });

    // Increment counter
    const [updated] = await this.db
      .update(resource)
      .set({
        downloadCount: sql`${resource.downloadCount} + 1`,
      })
      .where(eq(resource.id, resourceId))
      .returning();

    return updated;
  }

  // Category methods
  async listCategories() {
    return this.db
      .select()
      .from(resourceCategory)
      .orderBy(asc(resourceCategory.sortOrder));
  }

  async createCategory(data: { name: string; slug: string; sortOrder?: number }) {
    const [created] = await this.db
      .insert(resourceCategory)
      .values(data)
      .returning();
    return created;
  }
}

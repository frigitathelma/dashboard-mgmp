import { pgTable, serial, text, integer, timestamp, boolean, jsonb, foreignKey, unique } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const galleryItem = pgTable("gallery_item", {
	id: serial().primaryKey().notNull(),
	title: text().notNull(),
	description: text(),
	type: text().notNull(),
	location: text(),
	date: text(),
	imageUrl: text("image_url").notNull(),
	uploadedById: text("uploaded_by_id"),
	sortOrder: integer("sort_order").default(0),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
});

export const highlight = pgTable("highlight", {
	id: serial().primaryKey().notNull(),
	title: text().notNull(),
	description: text(),
	tag: text(),
	imageUrl: text("image_url"),
	isFeatured: boolean("is_featured").default(false),
	sortOrder: integer("sort_order").default(0),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
});

export const organization = pgTable("organization", {
	id: serial().primaryKey().notNull(),
	name: text().notNull(),
	description: text(),
	vision: text(),
	mission: jsonb(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
});

export const resourceDownload = pgTable("resource_download", {
	id: serial().primaryKey().notNull(),
	resourceId: integer("resource_id").notNull(),
	userId: text("user_id"),
	downloadedAt: timestamp("downloaded_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.resourceId],
			foreignColumns: [resource.id],
			name: "resource_download_resource_id_resource_id_fk"
		}),
]);

export const member = pgTable("member", {
	id: serial().primaryKey().notNull(),
	userId: text("user_id"),
	name: text().notNull(),
	role: text().notNull(),
	imageUrl: text("image_url"),
	sortOrder: integer("sort_order").default(0),
	isActive: boolean("is_active").default(true),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
});

export const stat = pgTable("stat", {
	id: serial().primaryKey().notNull(),
	label: text().notNull(),
	value: integer().notNull(),
	subtitle: text(),
	sortOrder: integer("sort_order").default(0),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
});

export const resourceCategory = pgTable("resource_category", {
	id: serial().primaryKey().notNull(),
	name: text().notNull(),
	slug: text().notNull(),
	sortOrder: integer("sort_order").default(0),
}, (table) => [
	unique("resource_category_name_unique").on(table.name),
	unique("resource_category_slug_unique").on(table.slug),
]);

export const timelineEvent = pgTable("timeline_event", {
	id: serial().primaryKey().notNull(),
	year: integer().notNull(),
	title: text().notNull(),
	description: text(),
	sortOrder: integer("sort_order").default(0),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
});

export const resource = pgTable("resource", {
	id: serial().primaryKey().notNull(),
	title: text().notNull(),
	description: text(),
	categoryId: integer("category_id"),
	fileUrl: text("file_url").notNull(),
	fileType: text("file_type"),
	fileSize: integer("file_size"),
	downloadCount: integer("download_count").default(0),
	viewCount: integer("view_count").default(0),
	isFeatured: boolean("is_featured").default(false),
	thumbnailUrl: text("thumbnail_url"),
	uploadedById: text("uploaded_by_id"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.categoryId],
			foreignColumns: [resourceCategory.id],
			name: "resource_category_id_resource_category_id_fk"
		}),
]);

export const testimonial = pgTable("testimonial", {
	id: serial().primaryKey().notNull(),
	quote: text().notNull(),
	authorName: text("author_name").notNull(),
	authorTitle: text("author_title"),
	authorImageUrl: text("author_image_url"),
	memberId: integer("member_id"),
	isActive: boolean("is_active").default(true),
	sortOrder: integer("sort_order").default(0),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.memberId],
			foreignColumns: [member.id],
			name: "testimonial_member_id_member_id_fk"
		}),
]);

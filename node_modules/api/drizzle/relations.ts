import { relations } from "drizzle-orm/relations";
import { resource, resourceDownload, resourceCategory, member, testimonial } from "./schema";

export const resourceDownloadRelations = relations(resourceDownload, ({one}) => ({
	resource: one(resource, {
		fields: [resourceDownload.resourceId],
		references: [resource.id]
	}),
}));

export const resourceRelations = relations(resource, ({one, many}) => ({
	resourceDownloads: many(resourceDownload),
	resourceCategory: one(resourceCategory, {
		fields: [resource.categoryId],
		references: [resourceCategory.id]
	}),
}));

export const resourceCategoryRelations = relations(resourceCategory, ({many}) => ({
	resources: many(resource),
}));

export const testimonialRelations = relations(testimonial, ({one}) => ({
	member: one(member, {
		fields: [testimonial.memberId],
		references: [member.id]
	}),
}));

export const memberRelations = relations(member, ({many}) => ({
	testimonials: many(testimonial),
}));
import {
  boolean,
  date,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const enquiryStatusEnum = pgEnum("enquiry_status", [
  "new",
  "read",
  "archived",
]);

export const siteAdminRoleEnum = pgEnum("site_admin_role", [
  "admin",
  "editor",
]);

const createdAt = () =>
  timestamp("created_at", { withTimezone: true }).defaultNow().notNull();
const updatedAt = () =>
  timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date());

export const siteContentTable = pgTable("tautlou_site_content", {
  key: text("key").primaryKey(),
  value: jsonb("value").notNull(),
  updatedAt: updatedAt(),
});

export const servicesTable = pgTable("tautlou_services", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url"),
  sortOrder: integer("sort_order").default(0).notNull(),
  isPublished: boolean("is_published").default(true).notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const projectsTable = pgTable("tautlou_projects", {
  id: serial("id").primaryKey(),
  municipality: text("municipality").notNull(),
  projectName: text("project_name").notNull(),
  client: text("client").notNull(),
  involvement: text("involvement").notNull(),
  location: text("location").notNull(),
  contactPerson: text("contact_person").notNull(),
  imageUrl: text("image_url"),
  sortOrder: integer("sort_order").default(0).notNull(),
  isPublished: boolean("is_published").default(true).notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const vacanciesTable = pgTable("tautlou_vacancies", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  posterUrl: text("poster_url"),
  closingDate: date("closing_date"),
  isPublished: boolean("is_published").default(true).notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const galleryImagesTable = pgTable("tautlou_gallery_images", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  altText: text("alt_text").notNull(),
  imageUrl: text("image_url").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isPublished: boolean("is_published").default(true).notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const galleryVideosTable = pgTable("tautlou_gallery_videos", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  videoUrl: text("video_url").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  sortOrder: integer("sort_order").default(0).notNull(),
  isPublished: boolean("is_published").default(true).notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const enquiriesTable = pgTable(
  "tautlou_enquiries",
  {
    id: serial("id").primaryKey(),
    fullName: text("full_name").notNull(),
    contactNumber: text("contact_number").notNull(),
    email: text("email").notNull(),
    subject: text("subject").notNull(),
    message: text("message").notNull(),
    status: enquiryStatusEnum("status").default("new").notNull(),
    idempotencyKey: text("idempotency_key").notNull(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [
    uniqueIndex("tautlou_enquiries_idempotency_key_idx").on(
      table.idempotencyKey,
    ),
  ],
);

export const companyProfileTable = pgTable("tautlou_company_profile", {
  id: integer("id").primaryKey().default(1),
  documentUrl: text("document_url"),
  fileName: text("file_name"),
  updatedAt: updatedAt(),
});

export const siteAdminsTable = pgTable(
  "tautlou_site_admins",
  {
    id: serial("id").primaryKey(),
    clerkUserId: text("clerk_user_id"),
    email: text("email").notNull(),
    role: siteAdminRoleEnum("role").default("admin").notNull(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [
    uniqueIndex("tautlou_site_admins_user_idx").on(table.clerkUserId),
    uniqueIndex("tautlou_site_admins_email_idx").on(table.email),
  ],
);

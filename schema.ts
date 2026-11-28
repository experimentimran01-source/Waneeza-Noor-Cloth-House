import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  varchar,
} from "drizzle-orm/pg-core";

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  description: text("description"),
  image: text("image"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  slug: varchar("slug", { length: 160 }).notNull().unique(),
  categoryId: integer("category_id").references(() => categories.id, {
    onDelete: "set null",
  }),
  description: text("description"),
  price: integer("price").notNull().default(0), // PKR
  wholesalePrice: integer("wholesale_price").default(0),
  fabric: text("fabric"),
  workType: text("work_type"), // e.g. Hand Embroidery, Dabka, Naqshi, etc
  colors: text("colors"), // comma separated
  sizes: text("sizes"), // comma separated
  images: jsonb("images").$type<string[]>().default([]),
  featured: boolean("featured").default(false),
  inStock: boolean("in_stock").default(true),
  stockQty: integer("stock_qty").default(20),
  rating: integer("rating").default(5),
  createdAt: timestamp("created_at").defaultNow(),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: varchar("order_number", { length: 32 }).notNull().unique(),
  customerName: text("customer_name").notNull(),
  phone: varchar("phone", { length: 32 }).notNull(),
  email: text("email"),
  address: text("address"),
  city: text("city"),
  orderType: varchar("order_type", { length: 32 })
    .notNull()
    .default("retail"), // retail | wholesale | custom_embroidery
  items: jsonb("items")
    .$type<
      { productId: number | null; name: string; qty: number; price: number; image?: string; meta?: string }[]
    >()
    .default([]),
  totalAmount: integer("total_amount").notNull().default(0),
  advancePaid: integer("advance_paid").default(0),
  status: varchar("status", { length: 32 }).notNull().default("pending"), // pending|confirmed|in_progress|ready|delivered|cancelled
  notes: text("notes"),
  measurements: jsonb("measurements").$type<Record<string, string>>().default({}),
  deliveryDate: text("delivery_date"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: varchar("phone", { length: 32 }).notNull(),
  service: text("service"),
  message: text("message").notNull(),
  status: varchar("status", { length: 24 }).default("new"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  location: text("location"),
  message: text("message").notNull(),
  rating: integer("rating").default(5),
  approved: boolean("approved").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export type Category = typeof categories.$inferSelect;
export type Product = typeof products.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type Inquiry = typeof inquiries.$inferSelect;
export type Testimonial = typeof testimonials.$inferSelect;

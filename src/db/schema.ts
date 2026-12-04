import {
  pgTable,
  text,
  integer,
  boolean,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const teams = pgTable("teams", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamCode: text("team_code").notNull().unique(),
  generatedTeamId: text("generated_team_id"),
  contestId: text("contest_id"),
  teamName: text("team_name").notNull().unique(),
  category: text("category").notNull(), // 'Polytechnic' | 'School'
  institution: text("institution").notNull(),
  memberCount: integer("member_count").notNull(), // 1 | 2 | 3
  feeAmount: integer("fee_amount").notNull(), // 800 | 1200 | 1500
  captainId: uuid("captain_id")
  .notNull()
  .references(() => profiles.id),
  coachName: text("coach_name"),
  coachEmail: text("coach_email"),
  coachPhone: text("coach_phone"),
  coachDesignation: text("coach_designation"),
  paymentMethod: text("payment_method").notNull(), // 'bKash' | 'Nagad' | 'Rocket' | 'Bank'
  transactionId: text("transaction_id").notNull(),
  senderPhone: text("sender_phone"),
  paymentScreenshot: text("payment_screenshot"),
  paymentStatus: text("payment_status").notNull().default("pending"), // 'pending' | 'verified' | 'rejected'
  registrationStatus: text("registration_status").notNull().default("pending"), // 'pending' | 'accepted' | 'rejected'
  adminNotes: text("admin_notes"),
  agreedTerms: boolean("agreed_terms").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const teamMembers = pgTable("team_members", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamId: uuid("team_id")
    .notNull()
    .references(() => teams.id, { onDelete: "cascade" }),
  memberOrder: integer("member_order").notNull(), // 1 | 2 | 3
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  institution: text("institution").notNull(),
  studentId: text("student_id").notNull(),
  department: text("department").notNull(),
  semesterOrClass: text("semester_or_class").notNull(),
  language: text("language").notNull(), // 'C' | 'C++' | 'Java' | 'Python'
  codeforcesHandle: text("codeforces_handle"),
  githubUrl: text("github_url"),
  tshirtSize: text("tshirt_size").notNull().default("L"),
});

export const announcements = pgTable("announcements", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  type: text("type").notNull().default("info"), // 'info' | 'important' | 'schedule' | 'result'
  isPublished: boolean("is_published").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const sponsors = pgTable("sponsors", {
  id: uuid("id").defaultRandom().primaryKey(),

  name: text("name").notNull(),

  tier: text("tier").notNull(),

  website: text("website"),

  description: text("description"),

  logoText: text("logo_text"),

  logoUrl: text("logo_url"),

  displayOrder: integer("display_order").notNull().default(0),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const faqs = pgTable("faqs", {
  id: uuid("id").defaultRandom().primaryKey(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  category: text("category").notNull().default("General"),
  displayOrder: integer("display_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const emailLogs = pgTable("email_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  teamId: uuid("team_id").references(() => teams.id, { onDelete: "set null" }),
  recipientEmail: text("recipient_email").notNull(),
  subject: text("subject").notNull(),
  body: text("body").notNull(),
  status: text("status").notNull().default("sent"),
  sentAt: timestamp("sent_at").defaultNow().notNull(),
});

export const contactMessages = pgTable("contact_messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  isResolved: boolean("is_resolved").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});


export const profiles = pgTable("profiles", {
  id: uuid("id").defaultRandom().primaryKey(),

  // Supabase auth user id
  userId: uuid("user_id").notNull().unique(),

  fullName: text("full_name").notNull(),
  email: text("email").notNull().unique(),

  phone: text("phone"),
  institution: text("institution"),
  studentId: text("student_id"),

  role: text("role")
    .notNull()
    .default("participant"),
    // participant | admin | judge | problem_setter

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull(),
});

export const profilesRelations = relations(profiles, ({ many }) => ({
  teams: many(teams),
}));

export const teamsRelations = relations(teams, ({ one, many }) => ({
  captain: one(profiles, {
    fields: [teams.captainId],
    references: [profiles.id],
  }),

  members: many(teamMembers),
  emails: many(emailLogs),
}));
export const teamMembersRelations = relations(teamMembers, ({ one }) => ({
  team: one(teams, {
    fields: [teamMembers.teamId],
    references: [teams.id],
  }),
}));

export const emailLogsRelations = relations(emailLogs, ({ one }) => ({
  team: one(teams, {
    fields: [emailLogs.teamId],
    references: [teams.id],
  }),
}));

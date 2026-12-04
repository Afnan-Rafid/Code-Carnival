ALTER TABLE "teams" DROP CONSTRAINT "teams_captain_id_profiles_id_fk";
--> statement-breakpoint
ALTER TABLE "profiles" ALTER COLUMN "user_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "teams" ALTER COLUMN "captain_id" SET DATA TYPE uuid;
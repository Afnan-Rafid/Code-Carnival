ALTER TABLE "email_logs" ALTER COLUMN "team_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "team_members" ALTER COLUMN "team_id" SET DATA TYPE uuid;--> statement-breakpoint
ALTER TABLE "teams" ADD CONSTRAINT "teams_captain_id_profiles_id_fk" FOREIGN KEY ("captain_id") REFERENCES "public"."profiles"("id") ON DELETE no action ON UPDATE no action;
import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_about_pillars_icon" AS ENUM('factory', 'chart', 'shield', 'leaf', 'recycle', 'people', 'globe', 'bolt', 'mind', 'idea', 'network', 'target');
  ALTER TYPE "public"."enum_services_icon" ADD VALUE 'mind';
  ALTER TYPE "public"."enum_services_icon" ADD VALUE 'idea';
  ALTER TYPE "public"."enum_services_icon" ADD VALUE 'network';
  ALTER TYPE "public"."enum_services_icon" ADD VALUE 'target';
  ALTER TYPE "public"."enum__services_v_version_icon" ADD VALUE 'mind';
  ALTER TYPE "public"."enum__services_v_version_icon" ADD VALUE 'idea';
  ALTER TYPE "public"."enum__services_v_version_icon" ADD VALUE 'network';
  ALTER TYPE "public"."enum__services_v_version_icon" ADD VALUE 'target';
  ALTER TYPE "public"."enum_about_directions_icon" ADD VALUE 'mind';
  ALTER TYPE "public"."enum_about_directions_icon" ADD VALUE 'idea';
  ALTER TYPE "public"."enum_about_directions_icon" ADD VALUE 'network';
  ALTER TYPE "public"."enum_about_directions_icon" ADD VALUE 'target';
  ALTER TYPE "public"."enum_about_values_icon" ADD VALUE 'mind';
  ALTER TYPE "public"."enum_about_values_icon" ADD VALUE 'idea';
  ALTER TYPE "public"."enum_about_values_icon" ADD VALUE 'network';
  ALTER TYPE "public"."enum_about_values_icon" ADD VALUE 'target';
  CREATE TABLE "about_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"icon" "enum_about_pillars_icon"
  );
  
  ALTER TABLE "services_highlights" ADD COLUMN "section" varchar;
  ALTER TABLE "_services_v_version_highlights" ADD COLUMN "section" varchar;
  ALTER TABLE "about_values" ADD COLUMN "subtitle" varchar;
  ALTER TABLE "about_locales" ADD COLUMN "name_meaning" varchar;
  ALTER TABLE "settings" ADD COLUMN "full_name" varchar;
  ALTER TABLE "about_pillars" ADD CONSTRAINT "about_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "about_pillars_order_idx" ON "about_pillars" USING btree ("_order");
  CREATE INDEX "about_pillars_parent_id_idx" ON "about_pillars" USING btree ("_parent_id");
  CREATE INDEX "about_pillars_locale_idx" ON "about_pillars" USING btree ("_locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "about_pillars" CASCADE;
  ALTER TABLE "services" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "services" ALTER COLUMN "icon" SET DEFAULT 'leaf'::text;
  DROP TYPE "public"."enum_services_icon";
  CREATE TYPE "public"."enum_services_icon" AS ENUM('factory', 'chart', 'shield', 'leaf', 'recycle', 'people', 'globe', 'bolt');
  ALTER TABLE "services" ALTER COLUMN "icon" SET DEFAULT 'leaf'::"public"."enum_services_icon";
  ALTER TABLE "services" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_services_icon" USING "icon"::"public"."enum_services_icon";
  ALTER TABLE "_services_v" ALTER COLUMN "version_icon" SET DATA TYPE text;
  ALTER TABLE "_services_v" ALTER COLUMN "version_icon" SET DEFAULT 'leaf'::text;
  DROP TYPE "public"."enum__services_v_version_icon";
  CREATE TYPE "public"."enum__services_v_version_icon" AS ENUM('factory', 'chart', 'shield', 'leaf', 'recycle', 'people', 'globe', 'bolt');
  ALTER TABLE "_services_v" ALTER COLUMN "version_icon" SET DEFAULT 'leaf'::"public"."enum__services_v_version_icon";
  ALTER TABLE "_services_v" ALTER COLUMN "version_icon" SET DATA TYPE "public"."enum__services_v_version_icon" USING "version_icon"::"public"."enum__services_v_version_icon";
  ALTER TABLE "about_directions" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_about_directions_icon";
  CREATE TYPE "public"."enum_about_directions_icon" AS ENUM('factory', 'chart', 'shield', 'leaf', 'recycle', 'people', 'globe', 'bolt');
  ALTER TABLE "about_directions" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_about_directions_icon" USING "icon"::"public"."enum_about_directions_icon";
  ALTER TABLE "about_values" ALTER COLUMN "icon" SET DATA TYPE text;
  DROP TYPE "public"."enum_about_values_icon";
  CREATE TYPE "public"."enum_about_values_icon" AS ENUM('factory', 'chart', 'shield', 'leaf', 'recycle', 'people', 'globe', 'bolt');
  ALTER TABLE "about_values" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_about_values_icon" USING "icon"::"public"."enum_about_values_icon";
  ALTER TABLE "services_highlights" DROP COLUMN "section";
  ALTER TABLE "_services_v_version_highlights" DROP COLUMN "section";
  ALTER TABLE "about_values" DROP COLUMN "subtitle";
  ALTER TABLE "about_locales" DROP COLUMN "name_meaning";
  ALTER TABLE "settings" DROP COLUMN "full_name";
  DROP TYPE "public"."enum_about_pillars_icon";`)
}

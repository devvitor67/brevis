CREATE TABLE "links" (
	"id" text PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"destination" text NOT NULL,
	"created_at" date DEFAULT now() NOT NULL
);

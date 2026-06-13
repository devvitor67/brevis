import { db } from "@/db"
import { links } from "@/db/schema/link"
import Elysia, { InternalServerError } from "elysia"
import z from "zod"

const app = new Elysia()

const encurtateLinkSchema = z.strictObject({
  destination: z.url("Forneça uma URL válida").nonempty("Campo obrigatório"),
  slug: z.string().nonempty("Campo obrigatório").max(64).slugify()
})

export const encurtateLink = app.post(
  "/encurtate",
  async ({ body: { slug, destination } }) => {
    try {
      await db.insert(links).values({
        slug,
        destination
      })

      return {
        shortUrl: `http://localhost:3000/${slug}`
      }
    } catch (error) {
      console.error(error)
      throw new InternalServerError("Erro ao criar link")
    }
  },
  {
    body: encurtateLinkSchema
  }
)

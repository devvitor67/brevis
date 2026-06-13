import { db } from "@/db"
import { links } from "@/db/schema/link"
import { eq } from "drizzle-orm"
import Elysia, { InternalServerError, NotFoundError } from "elysia"
import z from "zod"

const app = new Elysia()

const redirectLinkSchema = z.strictObject({
  slug: z.string().nonempty("Campo obrigatório").slugify()
})

export const redirectLink = app.get(
  "/:slug",
  async ({ params: { slug }, redirect }) => {
    try {
      const link = await db.query.links.findFirst({
        where: eq(links.slug, slug)
      })

      if (!link) {
        throw new NotFoundError("Erro ao encontrar link")
      }

      return redirect(link.destination, 302)
    } catch (error) {
      console.error(error)
      throw new InternalServerError()
    }
  },
  {
    params: redirectLinkSchema
  }
)

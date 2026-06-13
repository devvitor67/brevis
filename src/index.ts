import { encurtateLink, redirectLink } from "@/http"
import Elysia from "elysia"

const app = new Elysia()

app.get("/", () => "Hello from Elysia")

app.use(encurtateLink)
app.use(redirectLink)

app.listen(3000, ({ url }) => {
  console.log(`Server running at ${url}`)
})

import { Elysia } from "elysia";
import { db } from "./db";
import { users } from "./db/schema";

const app = new Elysia()
  .get("/", () => ({
    status: "OK",
    message: "Server is healthy",
    timestamp: new Date().toISOString(),
  }))
  .get("/users", async ({ set }) => {
    try {
      const allUsers = await db.select().from(users);
      return { success: true, data: allUsers };
    } catch (error: any) {
      set.status = 500;
      return { success: false, error: error.message };
    }
  })
  .post("/users", async ({ body, set }) => {
    const { name, email } = body as { name: string; email: string };
    if (!name || !email) {
      set.status = 400;
      return { success: false, error: "Name and email are required" };
    }
    try {
      await db.insert(users).values({ name, email });
      return { success: true, message: "User created successfully" };
    } catch (error: any) {
      set.status = 500;
      return { success: false, error: error.message };
    }
  })
  .listen(process.env.PORT || 3000);

console.log(
  `🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`
);

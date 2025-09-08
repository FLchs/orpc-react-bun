import type { IncomingHttpHeaders } from "node:http";
import { ORPCError, os } from "@orpc/server";
import * as z from "zod";

const TodoSchema = z.object({
  id: z.number().int().min(1),
  name: z.string(),
  description: z.string().optional(),
});

export const listTodo = os
  .route({ method: "GET", path: "/todos" })
  .input(
    z.object({
      limit: z.coerce.number().int().min(1).max(100).optional(),
      cursor: z.coerce.number().int().min(0).default(0),
    }),
  )
  .output(z.array(TodoSchema))
  .handler(async ({ input }) => {
    // your list code here
    return [{ id: 1, name: "buy eggs", description: "buy eggs for pancakes" }];
  });

export const findTodo = os
  .route({ method: "GET", path: "/todos/{id}" })
  .input(z.object({ id: z.coerce.number().int().min(1) }))
  .output(TodoSchema)
  .handler(async ({ input }) => {
    // your find code here
    return { id: 1, name: "name" };
  });

export const createTodo = os
  .$context<{ headers: IncomingHttpHeaders }>()
  .use(({ context, next }) => {
    //   const user = parseJWT(context.headers.authorization?.split(' ')[1])
    //
    //   if (user) {
    //     return next({ context: { user } })
    //   }
    //
    throw new ORPCError("UNAUTHORIZED");
  })
  .route({ method: "POST", path: "/todos" })
  .input(TodoSchema.omit({ id: true }))
  .output(TodoSchema)
  .handler(async ({ input, context }) => {
    // your create code here
    return { id: 1, name: "name" };
  });

export const router = {
  Todo: {
    list: listTodo,
    find: findTodo,
    create: createTodo,
  },
};

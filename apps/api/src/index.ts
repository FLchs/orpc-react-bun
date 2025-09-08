import { OpenAPIHandler } from "@orpc/openapi/fetch";
import { CORSPlugin } from "@orpc/server/plugins";
import { serve } from "bun";
import { router } from "./routes/todo";

const handler = new OpenAPIHandler(router, {
  plugins: [new CORSPlugin()],
});

serve({
  port: 3001,
  async fetch(request: Request) {
    const { matched, response } = await handler.handle(request, {
      prefix: "/api",
      context: {
        headers: Object.fromEntries(request.headers),
      },
    });

    if (matched) {
      return response;
    }

    return new Response("Not found", { status: 404 });
  },
});


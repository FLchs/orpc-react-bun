import { OpenAPIHandler } from "@orpc/openapi/fetch";
import { CORSPlugin } from "@orpc/server/plugins";
import { serve } from "bun";
import { router } from "./routes/todo";
import { minifyContractRouter } from "@orpc/contract";
import { writeFileSync } from "fs";

const handler = new OpenAPIHandler(router, {
  plugins: [
    new CORSPlugin({
      origin: ["http://localhost:5173"],
      credentials: true,
    }),
  ],
});

const minifiedRouter = minifyContractRouter(router);
writeFileSync("./contract.json", JSON.stringify(minifiedRouter));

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


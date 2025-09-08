import { serve } from "bun";

serve({
  port: 3001,
  fetch(req: Request) {
    return new Response("Success !");
  },
});


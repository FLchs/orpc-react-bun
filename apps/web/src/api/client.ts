import contract from "../../../api/contract.json";
import type { JsonifiedClient } from "@orpc/openapi-client";
import type { ContractRouterClient } from "@orpc/contract";
import { createORPCClient, onError } from "@orpc/client";
import { OpenAPILink } from "@orpc/openapi-client/fetch";
import { router } from "../../../api/src/routes/todo";

const link = new OpenAPILink(contract as typeof router, {
  url: "http://localhost:3001/api",
  headers: () => ({
    // "x-api-key": "my-api-key",
  }),
  fetch: (request, init) => {
    return globalThis.fetch(request, {
      ...init,
      credentials: "include", // Include cookies for cross-origin requests
    });
  },
  interceptors: [
    onError((error) => {
      console.error(error);
    }),
  ],
});

export const client: JsonifiedClient<ContractRouterClient<typeof router>> =
  createORPCClient(link);

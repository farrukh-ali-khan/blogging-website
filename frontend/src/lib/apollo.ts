// src/lib/apollo.ts
import { GraphQLClient } from "graphql-request";

export const gqlClient = new GraphQLClient(
  process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT as string,
  {
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    mode: "cors",
  }
);

import { createORPCClient } from '@orpc/client';
import { RPCLink } from '@orpc/client/fetch';
import type { RouterClient } from '@orpc/server';

type TodoRouter = typeof import('@/app/server/routers/todoRouter').todoRouter;

const baseUrl =
  typeof window !== 'undefined'
    ? window.location.origin
    : process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

export const orpcClient: RouterClient<TodoRouter> = createORPCClient(
  new RPCLink({ url: `${baseUrl}/api/orpc` })
);

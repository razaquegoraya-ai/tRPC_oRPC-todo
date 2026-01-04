import { NextRequest } from 'next/server';
import { todoRouter } from '@/app/server/routers/todoRouter';
import { OpenAPIGenerator } from '@orpc/openapi';
import { ZodToJsonSchemaConverter } from '@orpc/zod';

export async function GET(request: NextRequest) {
  const origin = request.headers.get('origin') ?? request.nextUrl.origin;

  const generator = new OpenAPIGenerator({
    schemaConverters: [new ZodToJsonSchemaConverter()],
  });

  const spec = await generator.generate({ todos: todoRouter }, {
    info: { title: 'Todo API', version: '1.0.0' },
    servers: [{ url: `${origin}/api` }],
  });

  return new Response(JSON.stringify(spec), {
    headers: { 'content-type': 'application/json' },
  });
}

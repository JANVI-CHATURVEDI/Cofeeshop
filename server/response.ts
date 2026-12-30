export class CheckoutError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
  }
}

export function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function handleRequest(handler: () => Promise<Response>) {
  try {
    return await handler();
  } catch (error) {
    if (error instanceof CheckoutError) return json({ error: error.message }, error.status);
    return json({ error: 'Test checkout is temporarily unavailable. Please try again.' }, 503);
  }
}

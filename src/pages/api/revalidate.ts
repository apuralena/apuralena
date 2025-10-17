// src/pages/api/revalidate.ts
import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ request }) => {
  // Este endpoint puede ser llamado desde Sanity para forzar una recarga
  // Por ahora solo retorna OK

  return new Response(
    JSON.stringify({
      revalidated: true,
      time: new Date().toISOString(),
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
};

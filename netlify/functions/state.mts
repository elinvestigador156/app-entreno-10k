import { getUser, verifyRequestOrigin } from "@netlify/identity";
import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";

const STORE_OPTS = {
  name: "user-workouts-v2",
  consistency: "strong" as const,
  region: "eu-central-1" as const
};

export default async (req: Request, _context: Context) => {
  try {
    const user = await getUser();
    if (!user || !user.id) {
      return Response.json({ error: "No autenticado" }, { status: 401 });
    }

    const store = getStore(STORE_OPTS);
    const key = `user/${user.id}`;

    if (req.method === "GET") {
      const data = await store.get(key, { type: "json" });
      return Response.json({ state: data || null });
    }

    if (req.method === "PUT") {
      verifyRequestOrigin(req);
      const body = await req.json();
      if (!body || typeof body !== "object" || !body.state) {
        return Response.json({ error: "Estado inválido" }, { status: 400 });
      }
      await store.setJSON(key, body.state, {
        metadata: { updatedAt: new Date().toISOString() }
      });
      return Response.json({ ok: true, savedAt: new Date().toISOString() });
    }

    return Response.json({ error: "Método no permitido" }, { status: 405 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Error de sincronización";
    return Response.json({ error: msg }, { status: 500 });
  }
};

export const config: Config = {
  path: "/api/state"
};

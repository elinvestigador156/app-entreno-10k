import { getUser, login, signup, logout, verifyRequestOrigin } from "@netlify/identity";
import type { Config, Context } from "@netlify/functions";

export default async (req: Request, _context: Context) => {
  try {
    if (req.method === "GET") {
      const user = await getUser();
      if (!user) {
        return Response.json({ authenticated: false, user: null }, { status: 200 });
      }
      return Response.json({
        authenticated: true,
        user: {
          id: user.id,
          email: user.email,
          fullName: (user.user_metadata as Record<string, string> | undefined)?.full_name || user.email?.split("@")[0] || "Atleta"
        }
      });
    }

    if (req.method === "POST") {
      verifyRequestOrigin(req);
      const body = await req.json();
      const action = body?.action;

      if (action === "logout") {
        await logout();
        return Response.json({ ok: true });
      }

      const email = String(body?.email || "").trim().toLowerCase();
      const password = String(body?.password || "");
      const fullName = String(body?.fullName || "").trim();

      if (!email || !password || password.length < 6) {
        return Response.json(
          { error: "Introduce un correo válido y una contraseña de al menos 6 caracteres." },
          { status: 400 }
        );
      }

      if (action === "signup") {
        const created = (await signup(
          email,
          password,
          fullName ? { full_name: fullName } : undefined
        )) as Record<string, any> | undefined;

        let sessionUser = created;
        let needsConfirmation = false;
        try {
          const logged = (await login(email, password)) as Record<string, any> | undefined;
          if (logged && logged.id) sessionUser = logged;
        } catch (e: unknown) {
          const m = e instanceof Error ? e.message : "";
          if (/confirm/i.test(m)) {
            needsConfirmation = true;
          }
        }

        return Response.json({
          ok: true,
          needsConfirmation,
          user:
            !needsConfirmation && sessionUser && sessionUser.id
              ? {
                  id: sessionUser.id,
                  email: sessionUser.email || email,
                  fullName:
                    sessionUser.user_metadata?.full_name ||
                    fullName ||
                    String(sessionUser.email || email).split("@")[0]
                }
              : null
        });
      }

      if (action === "login") {
        // login() verifica las credenciales, lanza error si son inválidas y pone la cookie de sesión en la respuesta.
        // No llamamos a getUser() aquí porque getUser() lee la cookie de la petición entrante (aún vacía en el primer login).
        const logged = (await login(email, password)) as Record<string, any> | undefined;
        return Response.json({
          ok: true,
          user:
            logged && logged.id
              ? {
                  id: logged.id,
                  email: logged.email || email,
                  fullName:
                    logged.user_metadata?.full_name ||
                    String(logged.email || email).split("@")[0] ||
                    "Atleta"
                }
              : null
        });
      }

      return Response.json({ error: "Acción no soportada" }, { status: 400 });
    }

    return Response.json({ error: "Método no permitido" }, { status: 405 });
  } catch (err: unknown) {
    const rawMsg = err instanceof Error ? err.message : "Error de autenticación";
    const status = /403|origin|csrf/i.test(rawMsg)
      ? 403
      : /401|invalid|password|confirm|grant|not found/i.test(rawMsg)
        ? 401
        : 500;
    const friendly =
      /invalid_grant|invalid login|wrong password|invalid email|no user found/i.test(rawMsg)
        ? "Correo o contraseña incorrectos."
        : /already.*registered|already.*exists|duplicate/i.test(rawMsg)
          ? "Ese correo ya tiene cuenta. Pulsa en «Entrar»."
          : rawMsg;
    return Response.json({ error: friendly }, { status });
  }
};

export const config: Config = {
  path: "/api/auth"
};

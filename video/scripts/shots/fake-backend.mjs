// A tiny stand-in for the app's Supabase backend, used only to take the
// onboarding video's screenshots. It answers every request as one signed-in
// sample user and serves the made-up debates in sample-data.mjs, so the real
// app can run locally with no account, no database and no AI calls.
import http from "node:http";
import { USER_ID, dashboard, debates } from "./sample-data.mjs";

export const PORT = 54399;

const user = {
  id: USER_ID,
  aud: "authenticated",
  role: "authenticated",
  email: "sample.debater@example.com",
  email_confirmed_at: "2026-12-01T00:00:00Z",
  app_metadata: { provider: "email" },
  user_metadata: { display_name: "Sample Debater" },
  created_at: "2026-12-01T00:00:00Z",
};

const b64 = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
const accessToken = `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: USER_ID, role: "authenticated", aud: "authenticated", exp: 4102444800 })}.sample`;
const session = { access_token: accessToken, refresh_token: "sample", token_type: "bearer", expires_in: 3600, expires_at: 4102444800, user };

/** The cookie the app reads to treat the browser as signed in. */
export const authCookie = { name: "sb-localhost-auth-token", value: `base64-${b64(session)}` };

const byId = Object.values(debates);
const idFilter = (url, column) => url.searchParams.get(column)?.replace(/^eq\./, "");

const rows = (table, url) => {
  if (table === "debates") {
    const id = idFilter(url, "id");
    const found = id ? byId.filter((d) => d.id === id) : dashboard;
    return found.map(({ turns, ...debate }) => debate);
  }
  if (table === "debate_turns") return byId.find((d) => d.id === idFilter(url, "debate_id"))?.turns ?? [];
  if (table === "profiles") return [{ user_id: USER_ID, display_name: "Sample Debater", avatar_url: null, subscription_status: null, subscription_current_period_end: null }];
  // Personas and topics come back empty, so the app uses its built-in lists.
  return [];
};

export const start = () =>
  http
    .createServer((req, res) => {
      const url = new URL(req.url, `http://localhost:${PORT}`);
      const send = (status, body) => {
        res.writeHead(status, {
          "content-type": "application/json",
          "access-control-allow-origin": "*",
          "access-control-allow-headers": "*",
          "access-control-allow-methods": "*",
        });
        res.end(JSON.stringify(body));
      };
      if (req.method === "OPTIONS") return send(200, {});
      if (url.pathname === "/auth/v1/user") return send(200, user);
      if (url.pathname.startsWith("/auth/v1/")) return send(200, session);
      if (url.pathname.startsWith("/rest/v1/rpc/")) return send(200, []);
      if (url.pathname.startsWith("/rest/v1/")) {
        const found = rows(url.pathname.split("/")[3], url);
        // `.single()` and `.maybeSingle()` ask for one object instead of a list.
        if ((req.headers.accept ?? "").includes("vnd.pgrst.object")) {
          return found.length ? send(200, found[0]) : send(406, { code: "PGRST116", message: "no rows" });
        }
        return send(200, found);
      }
      return send(404, {});
    })
    .listen(PORT);

if (import.meta.url === `file://${process.argv[1]}`) {
  start();
  console.log(`Sample backend on http://localhost:${PORT}`);
}

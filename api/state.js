import { put, get } from "@vercel/blob";

export default async function handler(req, res) {
  const expected = process.env.SYNC_CODE || "";
  const given = req.headers["x-sync-code"] || "";
  if (expected && given !== expected) {
    return res.status(401).json({ error: "sync code mismatch" });
  }
  try {
    if (req.method === "GET") {
      const blob = await get("state.json", { access: "private", useCache: false });
      if (!blob) return res.status(404).json({ empty: true });
      const text = await new Response(blob.stream).text();
      return res.status(200).setHeader("Content-Type", "application/json").send(text);
    }
    if (req.method === "PUT") {
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
      const payload = { ...body, updatedAt: Date.now() };
      await put("state.json", JSON.stringify(payload), {
        access: "private",
        contentType: "application/json",
        addRandomSuffix: false,
        allowOverwrite: true,
      });
      return res.status(200).json({ ok: true, updatedAt: payload.updatedAt });
    }
    return res.status(405).json({ error: "method not allowed" });
  } catch (e) {
    return res.status(500).json({ error: "server error" });
  }
}

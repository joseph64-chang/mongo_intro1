import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { validateEmail } from "@/lib/email";

const FILE = path.join(process.cwd(), "data", "subscribers.csv");

export async function POST(req: Request) {
  let email = "";
  try {
    const body = await req.json();
    email = String(body?.email ?? "").trim().toLowerCase();
  } catch {
    /* 內容不是 JSON，視為格式錯誤 */
  }
  const problem = validateEmail(email);
  if (problem) return Response.json({ error: problem }, { status: 400 });

  try {
    await mkdir(path.dirname(FILE), { recursive: true });
    const existing = await readFile(FILE, "utf8").catch(() => "");
    const dup = existing.split("\n").some((line) => line.split(",")[1] === email);
    if (dup) return Response.json({ ok: true, duplicate: true });
    if (!existing) await appendFile(FILE, "time,email\n");
    await appendFile(FILE, `${new Date().toISOString()},${email}\n`);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "儲存失敗，請稍後再試" }, { status: 500 });
  }
}

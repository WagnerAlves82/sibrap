// Backup de dados do Supabase (todas as tabelas do schema public + contas do Auth) em JSON compactado.
// Uso (de C:\sibrap): node scripts/backup-dados.mjs [pasta-destino]   (padrão E:/sibrap-backups)
// A estrutura (tabelas, funções, RLS) fica nas migrações do git: supabase/migrations.
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import zlib from "node:zlib";
import path from "node:path";

const env = Object.fromEntries(fs.readFileSync(".env.local", "utf8").split(/\r?\n/).filter((l) => l.includes("=") && !l.startsWith("#")).map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim().replace(/^"|"$/g, "")]));
const url = env.NEXT_PUBLIC_SUPABASE_URL, chave = env.SUPABASE_SERVICE_ROLE_KEY;
const db = createClient(url, chave, { auth: { persistSession: false } });

const hoje = new Date().toLocaleString("sv-SE", { timeZone: "America/Sao_Paulo" }).replace(" ", "_").replace(/:/g, "-").slice(0, 16);
const destino = path.join(process.argv[2] || "E:/sibrap-backups", hoje);
fs.mkdirSync(destino, { recursive: true });

// lista de tabelas pelo OpenAPI do PostgREST
const spec = await (await fetch(`${url}/rest/v1/`, { headers: { apikey: chave, Authorization: `Bearer ${chave}` } })).json();
const tabelas = Object.keys(spec.definitions || {}).sort();
const resumo = {};
for (const t of tabelas) {
  const linhas = [];
  for (let de = 0; ; de += 1000) {
    const { data, error } = await db.from(t).select("*").range(de, de + 999);
    if (error) { resumo[t] = `ERRO: ${error.message}`; break; }
    linhas.push(...data);
    if (data.length < 1000) break;
  }
  if (typeof resumo[t] === "string") continue;
  fs.writeFileSync(path.join(destino, `${t}.json.gz`), zlib.gzipSync(JSON.stringify(linhas)));
  resumo[t] = linhas.length;
}
// contas do Auth
const usuarios = [];
for (let page = 1; ; page++) {
  const { data, error } = await db.auth.admin.listUsers({ page, perPage: 1000 });
  if (error) { resumo["auth.users"] = `ERRO: ${error.message}`; break; }
  usuarios.push(...data.users);
  if (data.users.length < 1000) break;
}
fs.writeFileSync(path.join(destino, "auth_users.json.gz"), zlib.gzipSync(JSON.stringify(usuarios)));
resumo["auth.users"] ??= usuarios.length;
fs.writeFileSync(path.join(destino, "_resumo.json"), JSON.stringify({ criado_em: new Date().toISOString(), tabelas: resumo }, null, 2));
const erros = Object.entries(resumo).filter(([, v]) => typeof v === "string");
const total = Object.values(resumo).filter((v) => typeof v === "number").reduce((a, b) => a + b, 0);
console.log(JSON.stringify({ destino, tabelas: Object.keys(resumo).length, linhas: total, erros }));

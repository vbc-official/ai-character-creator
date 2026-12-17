import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-character-creator",
  "title": "AI Character Creator - Design consistent original characters, turnaround sheets, lore profiles, and seed-locked prompts | Thiết kế nhân vật nguyên bản đồng nhất đa góc nhìn kèm hồ sơ tính cách chi tiết",
  "description": "Design consistent original characters, turnaround sheets, lore profiles, and seed-locked prompts. Thiết kế nhân vật nguyên bản đồng nhất đa góc nhìn kèm hồ sơ tính cách chi tiết. Target: Storytellers, Game/Brand Designers / Tác giả, Thiết kế.",
  "prompts": [
    "When a game developer, author, comic artist, or brand needs a recurring mascot or protagonist",
    "Khi nhà làm game, tác giả truyện tranh hoặc thương hiệu cần tạo nhân vật chính hoặc linh vật (mascot) xuyên suốt",
    "When AI-generated characters keep changing faces, hairstyles, or outfits across scenes"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

export function formatPromptChecklist(): string {
  return SKILL_SPEC.prompts.map((p, i) => `${i + 1}. [ ] ${p}`).join("\n");
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}

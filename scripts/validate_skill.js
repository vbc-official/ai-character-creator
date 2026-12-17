#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };

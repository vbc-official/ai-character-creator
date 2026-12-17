# AI Character Creator

> **EN:** Design consistent original characters, turnaround sheets, lore profiles, and seed-locked prompts | **VI:** Thiết kế nhân vật nguyên bản đồng nhất đa góc nhìn kèm hồ sơ tính cách chi tiết
> **Target Users / Đối tượng:** Storytellers, Game/Brand Designers / Tác giả, Thiết kế | **Group:** Global Bilingual | **Categories:** `Design, Writing`

Design consistent original characters, turnaround sheets, lore profiles, and seed-locked prompts. Thiết kế nhân vật nguyên bản đồng nhất đa góc nhìn kèm hồ sơ tính cách chi tiết.

---

## When to Use / Khi nào sử dụng

- When a game developer, author, comic artist, or brand needs a recurring mascot or protagonist.
- Khi nhà làm game, tác giả truyện tranh hoặc thương hiệu cần tạo nhân vật chính hoặc linh vật (mascot) xuyên suốt.
- When AI-generated characters keep changing faces, hairstyles, or outfits across scenes.
- Khi tạo ảnh nhân vật bằng AI nhưng bị thay đổi khuôn mặt, kiểu tóc hoặc trang phục giữa các khung hình.
- When preparing a character bible for 2D illustration, animation, or 3D modeling handoff.

## Workflow / Quy trình thực hiện

1. **Define Visual Anchor Tokens (Khóa từ khóa nhận diện hình ảnh):**
2. **Establish Color & Material Palette (Chốt bảng màu 60-30-10):**
3. **Draft the 3-View Turnaround Prompt (Tạo prompt bảng xoay 3 góc nhìn):**
4. **Design the Expression & Pose Matrix (Xây dựng lưới biểu cảm):**
5. **Write the Lore & Personality Bible (Hoàn thiện hồ sơ tính cách & bối cảnh):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-character-creator/SKILL.md](./skills/ai-character-creator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-character-creator/references/templates.md](./skills/ai-character-creator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-character-creator.git
```

### Antigravity (Plugin)
Copy `ai-character-creator/` into your plugins directory / Chép thư mục `ai-character-creator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-character-creator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-character-creator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-character-creator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-character-creator/SKILL.md` and bilingual templates in `skills/ai-character-creator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"When a game developer, author, comic artist, or brand needs a recurring mascot or protagonist"*
- *"Khi nhà làm game, tác giả truyện tranh hoặc thương hiệu cần tạo nhân vật chính hoặc linh vật (mascot) xuyên suốt"*
- *"When AI-generated characters keep changing faces, hairstyles, or outfits across scenes"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).

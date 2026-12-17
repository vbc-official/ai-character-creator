---
name: ai-character-creator
description: "Design consistent original characters, turnaround sheets, lore profiles, and seed-locked prompts. Thiết kế nhân vật nguyên bản đồng nhất đa góc nhìn kèm hồ sơ tính cách chi tiết."
metadata:
  title: "AI Character Creator"
  group: "Global Bilingual"
  target_users: "Storytellers, Game/Brand Designers / Tác giả, Thiết kế"
  menu_categories: ["Design", "Writing"]
  version: "1.0.0"
---

# AI Character Creator

Build memorable, visually consistent original characters (OCs) with locked anchor tokens, 3-view turnaround sheets, expression matrices, and structured lore profiles.
Xây dựng nhân vật nguyên bản (OC) có chiều sâu và độ đồng nhất cao qua các từ khóa neo hình ảnh, bảng xoay 3 góc nhìn, lưới biểu cảm và hồ sơ tính cách chi tiết.

**Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- When a game developer, author, comic artist, or brand needs a recurring mascot or protagonist.
- Khi nhà làm game, tác giả truyện tranh hoặc thương hiệu cần tạo nhân vật chính hoặc linh vật (mascot) xuyên suốt.
- When AI-generated characters keep changing faces, hairstyles, or outfits across scenes.
- Khi tạo ảnh nhân vật bằng AI nhưng bị thay đổi khuôn mặt, kiểu tóc hoặc trang phục giữa các khung hình.
- When preparing a character bible for 2D illustration, animation, or 3D modeling handoff.
- Khi cần chuẩn hóa hồ sơ nhân vật (character bible) để bàn giao cho họa sĩ minh họa, animator hoặc đội dựng hình 3D.
- **Example Triggers / Ví dụ yêu cầu:**
  - *"Create an original cyberpunk courier character with a 3-view turnaround prompt and lore."*
  - *"Thiết kế nhân vật nữ y sư cổ trang Việt Nam đồng nhất ngoại hình qua nhiều cảnh truyện."*
  - *"Lock visual anchor tokens for my brand mascot so AI keeps the same face and outfit."*

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Input / Đầu vào | Required / Bắt buộc | Smart Default / Mặc định thông minh |
| --- | --- | --- |
| Genre & Art Style / Thể loại & Phong cách | Yes / Có | Stylized 2D Animation / Semi-realistic |
| Role & Archetype / Vai trò nhân vật | Yes / Có | Protagonist, Mentor, Villain, or Mascot |
| Age, Gender, Silhouette / Độ tuổi, Dáng người | No / Không | Young adult, distinct asymmetric silhouette |
| Signature Prop or Color / Đạo cụ & Màu chủ đạo | No / Không | 1 primary color + 1 accent + 1 signature item |
| Target Use / Mục đích dùng | No / Không | Comic/Storybook or Game Concept Art |

- If the user provides only a vague idea (e.g., "a cyberpunk courier"), immediately propose a complete anchor profile and ask if they want to tweak the palette or personality.
- Nếu người dùng chỉ đưa ý tưởng ngắn (ví dụ: "một y sư cổ trang"), lập tức đề xuất bộ neo hình ảnh hoàn chỉnh kèm bảng màu để họ dễ chỉnh sửa.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Define Visual Anchor Tokens (Khóa từ khóa nhận diện hình ảnh):**
   - Lock 5 immutable traits that must appear in every prompt: (1) Hair shape & color, (2) Eye color & distinctive mark, (3) Facial structure/age, (4) Core outfit & layering, (5) Signature prop/accessory.
   - Apply the **Silhouette Test**: ensure the character is recognizable even as a solid black shadow (via cape, hat, hairstyle, or asymmetrical gear).
   - Tránh các từ mơ hồ như "cool" hoặc "beautiful"; thay bằng mô tả cụ thể như `messy dark indigo undercut hair`, `crescent birthmark`, `cropped charcoal jacket`.
2. **Establish Color & Material Palette (Chốt bảng màu 60-30-10):**
   - Assign 60% dominant neutral/base color, 30% secondary outfit color, and 10% high-saturation accent (eyes, scarf, weapon glow, or badge).
   - Note surface materials (matte cotton, worn leather, brushed brass, glowing glass) so lighting renders consistently across tools.
3. **Draft the 3-View Turnaround Prompt (Tạo prompt bảng xoay 3 góc nhìn):**
   - Specify a clean neutral gray (`#E5E7EB`) or white studio background, `T-pose` or `A-pose` relaxed standing, orthographic `Front view, Side profile view, Back view` side by side, flat even lighting, no dynamic shadows.
   - Remind users to save the generated turnaround sheet as a **Character Reference (`--cref` / Image Reference)** for all future story scenes.
4. **Design the Expression & Pose Matrix (Xây dựng lưới biểu cảm):**
   - Include 4-6 core emotions (`Neutral, Happy/Smirk, Angry, Shocked, Sad, Determined`) in a uniform grid so illustrators or AI reference weights stay consistent.
   - Add 2 signature action poses reflecting the character's role (e.g., crouching on a ledge, examining a vial).
5. **Write the Lore & Personality Bible (Hoàn thiện hồ sơ tính cách & bối cảnh):**
   - Document Backstory, Core Goal, Fatal Flaw, Speech Pattern/Catchphrase, and Relationships so writers and artists stay aligned.
   - **Consistency Pitfalls to Avoid (Lỗi dễ mất đồng nhất nhân vật):**
     - Changing the order or wording of Visual Anchor Tokens between scene prompts.
     - Adding complex tiny patterns (e.g., intricate lace or micro-runes) that AI models morph randomly on every generation.
     - Generating turnaround sheets with dramatic 3-point lighting or dynamic action poses instead of flat orthographic A/T-poses.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

- **1. Character Identity Card:** Name, Role, Archetype, Age, Height/Build.
- **2. Visual Anchor Tokens (Locked):** Exact reusable descriptor block for consistent AI generation.
- **3. 60-30-10 Color Palette:** Hex codes and material notes (leather, matte fabric, metal).
- **4. 3-View Turnaround Sheet Prompt:** Orthographic Front / Side / Back prompt ready for image models.
- **5. Expression Matrix & Lore Profile:** 4-6 expressions + Goal, Flaw, Backstory, and Voice notes.
- **6. Scene-Reuse Prompt Formula:** Ready-to-edit template showing how to drop the character into new environments.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] Visual Anchor Tokens specify exact hair, eyes, outfit, and signature item without vague adjectives.
- [ ] Turnaround prompt explicitly requests `front view, side view, back view` on a plain neutral background.
- [ ] Color palette follows clear hierarchy (60% / 30% / 10%) with readable contrast.
- [ ] Lore profile includes both motivation (goal) and conflict (flaw/weakness).
- [ ] Includes instructions for reusing the locked anchor block across new scenes.
- [ ] Reference templates checked in [references/templates.md](./references/templates.md).

### Consistency Workflow Summary (Quy trình giữ nét xuyên suốt)
- **Step A:** Generate the 3-view turnaround sheet first and pick the cleanest result.
- **Step B:** Save that image as your master Character Reference (`--cref` in Midjourney, Reference Image in Gemini/Flux, or IP-Adapter).
- **Step C:** Paste the exact **Locked Visual Anchor Tokens** at the start of every new scene prompt, changing only pose, camera angle, and background.
- **Step D:** Keep outfit swaps intentional (only swap outer layer while keeping hair, face mark, and accent color identical).

### Style & Tool Adaptation Tips (Mẹo tối ưu theo công cụ & thể loại)
- **Children's Book / Mascot:** Exaggerate head-to-body ratio (`1:2.5` or `1:3`), use rounded friendly shapes, and pick 2-3 bright primary/pastel colors.
- **Game Concept / RPG:** Emphasize readable silhouette from top-down or third-person camera (distinct shoulders, backpack, cape, or weapon shape).
- **Webtoon / Comic:** Lock hair parting direction (`left-swept bangs`), eye shape, and signature accessory so side-profile panels stay recognizable.
- **Vietnamese Cultural / Historical Themes:** Specify exact garment terms (`áo dài ngũ thân`, `áo giao lĩnh`, `nón lá`, `trâm cài`) instead of generic "ancient robe" so models avoid mixing unrelated styles.
- **Seed & Aspect Ratio:** Use `--ar 16:9` for 3-view horizontal turnarounds and `--ar 1:1` for 2x2 expression grids.
- **Expression Grid Tip:** Label each quadrant (`top-left happy, top-right angry, bottom-left sad, bottom-right surprised`) so faces stay centered and easy to crop.
- **Accessory Isolation:** If a character carries a complex weapon or staff, generate a separate 1:1 prop callout sheet on white `#FFFFFF` to keep hand anatomy clean.
- **Color Bleeding Fix:** When bright hair or cape colors bleed onto skin or shirts, add `clean cel separation, distinct color blocking` to the style suffix.
- **Versioning:** Append `v1.0`, `v1.1` notes whenever you update an outfit variation (e.g., winter coat vs. summer armor) while keeping the base face tokens unchanged.

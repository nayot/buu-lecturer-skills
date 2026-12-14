# BUU Lecturer Skills

ชุด Agent Skills สำหรับอาจารย์มหาวิทยาลัยบูรพา ช่วยงานในหน้าที่อาจารย์ เช่น
จัดทำ มคอ.3 และ มคอ.5 ออกข้อสอบและ rubric ตรวจงานและให้ feedback
โดยอาจารย์ตรวจทุกขั้นตอนก่อนนำไปใช้ (human in the loop)

Agent Skills for Burapha University (BUU) lecturers: course documents, exams,
grading and other academic duties. Each skill is a folder with a `SKILL.md`
in the open [Agent Skills](https://agentskills.io) format.

## ติดตั้งใน Gemini Enterprise (เมนู Skills)

1. ดาวน์โหลด zip ของ skill ที่ต้องการทีละไฟล์จากตารางด้านล่าง (คอลัมน์ ดาวน์โหลด แล้วกดปุ่มดาวน์โหลดในหน้าไฟล์)
2. ใน Gemini Enterprise เปิด Skills (หรือ Customize > Skills) กด + หรือ Add skill > Upload skill
3. ลากไฟล์ zip มาวาง กด Import ห้ามแตกไฟล์ก่อน ทำซ้ำทีละ skill

**อย่าใช้ปุ่ม Code > Download ZIP** ของทั้งที่เก็บ ไฟล์นั้นมีหลาย skill ซ้อนในโฟลเดอร์
Gemini รับ zip ที่มี `SKILL.md` เพียงไฟล์เดียว จึงขึ้นว่าหา SKILL.md ไม่พบ
ถ้าไม่มีเมนู Skills ใช้คู่มือตั้งค่าของแต่ละ skill (วางคำสั่งใน agent แทน)

## Skills

| Skill | งาน | ดาวน์โหลด | สถานะ |
|---|---|---|---|
| [buu-tqf](skills/buu-tqf/) | ร่าง มคอ.3 ครบ 8 แท็บ (หมวดที่ 1–6) สำหรับวางในระบบ TQF (tqf.buu.ac.th) พร้อมตรวจชั่วโมง สัดส่วนคะแนน CLO–PLO และอักขระต้องห้าม ใช้กับ Gemini Gem ได้ ([คู่มือตั้งค่า](skills/buu-tqf/gemini-setup.th.md)) | [buu-tqf.zip](dist/buu-tqf.zip) | 1.0.0, ยังไม่ได้ทดสอบบน Gemini |
| [buu-term-calendar](skills/buu-term-calendar/) | ทำปฏิทินสอนประจำภาคจากปฏิทินการศึกษาใน reg และตารางสอน: คาบสอนรายสัปดาห์ (งดวันหยุดและช่วงสอบกลางภาค) วันเปิดปิดภาค ช่วงสอบ วันส่งต้นฉบับข้อสอบ วันส่งเกรด และ มคอ.5 เป็นไฟล์ .ics หรือ CSV สำหรับนำเข้า Google Calendar ([คู่มือตั้งค่า](skills/buu-term-calendar/gemini-setup.th.md)) | [buu-term-calendar.zip](dist/buu-term-calendar.zip) | 1.0.0, ยังไม่ได้ทดสอบบน Gemini |
| [buu-roster](skills/buu-roster/) | ทำชีตรายชื่อนิสิตใน Google Sheets จากรายชื่อที่คัดลอกจาก reg (รหัส ชื่อ สาขา กลุ่ม สถานะ W อีเมล) พร้อมคอลัมน์การเข้าเรียนและคะแนน ([คู่มือตั้งค่า](skills/buu-roster/gemini-setup.th.md)) | [buu-roster.zip](dist/buu-roster.zip) | 1.0.0, ยังไม่ได้ทดสอบบน Gemini |
| [buu-attendance](skills/buu-attendance/) | เติมการเข้าเรียนลงชีตรายชื่อจากระบบเช็คชื่อ eng-ai.buu.ac.th/attendance (อีเมลรายงานหรือ CSV) จับคู่ด้วยอีเมล แจ้งคนขาดและอีเมลที่ไม่พบ มี Apps Script ให้เติมอัตโนมัติทุกชั่วโมง (ทางเลือก) ([คู่มือตั้งค่า](skills/buu-attendance/gemini-setup.th.md)) | [buu-attendance.zip](dist/buu-attendance.zip) | 1.0.0, ยังไม่ได้ทดสอบบน Gemini; สคริปต์ทดสอบด้วย Node เท่านั้น |

## Layout

```
skills/
  <skill-name>/
    SKILL.md        # name, description, steps and rules
    references/     # optional: templates, examples, forms
    scripts/        # optional: helper scripts
```

## Using a skill

- **Claude Code / Claude apps:** copy the skill folder into `~/.claude/skills/`
  (or upload it as a skill in Claude.ai).
- **Gemini Enterprise with Skills turned on:** upload `dist/<skill-name>.zip`
  (one skill per zip; rebuild with `python3 tools/build_zips.py`).
- **Other agents (for example a Gemini Gem or no-code agent):** paste the body
  of `SKILL.md` into the agent's instructions and attach its reference files
  as knowledge. Plugins and MCP are not available on AiPASS seats.

## Rules for every skill

- The lecturer reviews every output. A skill never submits, sends or signs
  anything on its own (for example it never presses ส่ง มคอ.3).
- No student personal data in examples or test files (PDPA).
- Formal Thai (อาจารย์, นิสิต) and Arabic numerals, as BUU documents require.

## Licence

MIT. See [LICENSE](LICENSE).

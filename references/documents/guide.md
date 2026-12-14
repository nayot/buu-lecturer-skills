# PDF documents in the BUU Bar theme (เอกสารแผนการสอน and others)

When the lecturer asks for a PDF or a printable document, such as
เอกสารแผนการสอน (the lesson plan that มคอ.3 tab 3.2 asks to attach), a course
outline or a handout, make it in the **BUU Bar theme** (grey and gold) with the
**BUU emblem**. Files:

- `assets/pdf-theme/buu-bar-theme.tex`: the theme (XeLaTeX);
- `assets/pdf-theme/lesson-plan.tex`: a made-up เอกสารแผนการสอน that uses it;
- `assets/pdf-theme/lesson-plan.html`: the same layout in HTML, for agents
  without XeLaTeX (the lecturer prints it to PDF);
- `assets/logos/`: `buu-emblem.png`, `buu-eng-modern.png`, `buu-bbs-modern.png`.

## The theme

| Part | How it looks |
|---|---|
| Bars | Every page: a dark grey bar (#4A4A4A) with a gold line (#FFCE00) on the top edge, and the same on the bottom edge |
| Title block, page 1 | The BUU emblem on the left, the title (bold), the course line, the department and faculty in light grey; a gold rule under it |
| Faculty logo | Only when the lecturer asks: BUU ENG or BUU BBS on the right of the title block, on white, never on a bar |
| Headings | A short gold bar, then the heading in bold dark grey |
| Tables | Header row light grey (#EBEBEB), thin gold lines between rows, no vertical lines |
| Running header and footer | From page 2: the document name left, มหาวิทยาลัยบูรพา right; page numbers "หน้า N จาก M" bottom right (XeLaTeX) |
| Text | Sarabun, dark grey, A4, Arabic numerals |

Logos: use the files as they are. Never stretch, recolour, crop or redraw
them, and never put a logo on the grey bar. `buu-bbs-modern.png` is small
(262 x 74 px): keep it at most 30 mm wide.

## Stage 1: content

- **เอกสารแผนการสอน:** take everything from the มคอ.3 draft in this chat
  (course data, CLOs, the 3.1 weeks with hours, topics, activities and CLOs, the
  4.2 components and grades, หมวดที่ 5 books). Without a draft, ask for the
  inputs of `references/tqf3/input-template.md`, or read the lecturer's sent
  มคอ.3 if they paste it.
- **Other documents:** ask for the content in one message. Keep the title
  block, headings, tables and bars; leave out the week table if it does not fit.
- Never invent dates, hours, names or books. No student data.

## Stage 2: check (a table, before building)

Hours total = the มคอ.3 total; the weeks, topics and CLOs match 3.1; components
sum to 100; the grade ranges have no gaps; no student data. Fix or ask.

## Stage 3: build

Choose the first route that works where you run:

1. **You can run code with XeLaTeX and read this skill's files:** copy
   `buu-bar-theme.tex`, `lesson-plan.tex` and `buu-emblem.png` (and a faculty
   logo if asked) into one folder; change the values in `lesson-plan.tex`, keep
   its layout; run `xelatex` twice; look at every page; give the PDF.
2. **You can make files but not run XeLaTeX:** fill `lesson-plan.html` and
   give it as a file.
3. **Chat only:** give the filled `lesson-plan.html` in one `html` code block.

For routes 2 and 3 tell the lecturer: save the file as `lesson-plan.html` in the
same folder as `buu-emblem.png` (from `assets/logos/` in the skill zip), open it
in Chrome or Edge, Print > Save as PDF, paper A4, margins None, tick
Background graphics.

Say exactly what you produced. Never say a PDF was made unless you made the file.

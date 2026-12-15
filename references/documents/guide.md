# PDF documents (เอกสารแผนการสอน and others)

When the lecturer asks for a PDF or a printable document, such as
เอกสารแผนการสอน (the lesson plan that มคอ.3 tab 3.2 asks to attach), a course
outline or a handout, make it in a **plain layout**: black text on white, no
colour, no logos, no images. Templates, made-up values:

- `assets/templates/lesson-plan.html`: the layout in HTML (prints to PDF from
  any browser with the default settings);
- `assets/templates/lesson-plan.tex`: the same layout in XeLaTeX.

## The layout

| Part | How it looks |
|---|---|
| Title, page 1 | Centred: the document name in bold, the course line, the department and faculty |
| Headings | Bold, a little larger than the text |
| Tables | Thin black lines; header row bold |
| Text | Black, Sarabun or TH Sarabun New, A4, 20 mm margins, Arabic numerals |

Do not add colour, logos, emblems or pictures, even if a template elsewhere has them.

## Stage 1: content

- **เอกสารแผนการสอน:** take everything from the มคอ.3 draft in this chat
  (course data, CLOs, the 3.1 weeks with hours, topics, activities and CLOs, the
  4.2 components and grades, หมวดที่ 5 books). Without a draft, ask for the
  inputs of `references/tqf3/input-template.md`, or read the lecturer's sent
  มคอ.3 if they paste it.
- **Other documents:** ask for the content in one message. Keep the title,
  headings and tables; leave out the week table if it does not fit.
- Never invent dates, hours, names or books. No student data.

## Stage 2: check (a table, before building)

Hours total = the มคอ.3 total; the weeks, topics and CLOs match 3.1; components
sum to 100; the grade ranges have no gaps; no student data. Fix or ask.

## Stage 3: build

Choose the first route that works where you run:

1. **You can make a PDF file yourself** (your own document or PDF tool, or code
   with XeLaTeX): make it in the plain layout, look at every page, give the file.
2. **You can make files but not a PDF:** fill `lesson-plan.html` and give it as
   a file.
3. **Chat only:** give the filled `lesson-plan.html` in one `html` code block.

For routes 2 and 3 tell the lecturer: copy the code into a text file named
`lesson-plan.html` (or save the file), open it in Chrome or Edge, press
Print, choose Save as PDF, paper A4, and untick Headers and footers
(otherwise the date and the file name print at the page edges).

Say exactly what you produced. Never say a PDF was made unless you made the file.

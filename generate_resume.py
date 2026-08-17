from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch, mm
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "output" / "pdf" / "Nipun_Patel_Thumu_Resume.pdf"
BLACK = colors.HexColor("#111111")
GRAY = colors.HexColor("#303030")


def link(label: str, url: str) -> str:
    return f'<link href="{url}"><u>{label}</u></link>'


def build_resume() -> None:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    doc = SimpleDocTemplate(
        str(OUTPUT),
        pagesize=A4,
        leftMargin=0.55 * inch,
        rightMargin=0.55 * inch,
        topMargin=0.47 * inch,
        bottomMargin=0.47 * inch,
        title="Nipun Patel Thumu - Resume",
        author="Nipun Patel Thumu",
        subject="Software engineering resume",
    )

    base = getSampleStyleSheet()
    styles = {
        "name": ParagraphStyle(
            "Name", parent=base["Normal"], fontName="Helvetica-Bold", fontSize=20,
            leading=22, alignment=TA_CENTER, textColor=BLACK, spaceAfter=2.5,
        ),
        "header": ParagraphStyle(
            "Header", parent=base["Normal"], fontName="Helvetica", fontSize=8.25,
            leading=10, alignment=TA_CENTER, textColor=BLACK, spaceAfter=1.1,
        ),
        "header_bold": ParagraphStyle(
            "HeaderBold", parent=base["Normal"], fontName="Helvetica-Bold", fontSize=8.25,
            leading=10, alignment=TA_CENTER, textColor=BLACK, spaceAfter=1.2,
        ),
        "section": ParagraphStyle(
            "Section", parent=base["Normal"], fontName="Helvetica-Bold", fontSize=11.4,
            leading=12.3, textColor=BLACK, spaceBefore=4, spaceAfter=0.6,
        ),
        "body": ParagraphStyle(
            "Body", parent=base["Normal"], fontName="Helvetica", fontSize=8.2,
            leading=10.1, textColor=BLACK, spaceAfter=0.8,
        ),
        "skill": ParagraphStyle(
            "Skill", parent=base["Normal"], fontName="Helvetica", fontSize=7.9,
            leading=9.6, textColor=BLACK, spaceAfter=0.25,
        ),
        "title": ParagraphStyle(
            "Title", parent=base["Normal"], fontName="Helvetica-Bold", fontSize=8.9,
            leading=10.2, textColor=BLACK,
        ),
        "right": ParagraphStyle(
            "Right", parent=base["Normal"], fontName="Helvetica", fontSize=8,
            leading=9.6, alignment=TA_RIGHT, textColor=BLACK,
        ),
        "right_bold": ParagraphStyle(
            "RightBold", parent=base["Normal"], fontName="Helvetica-Bold", fontSize=8,
            leading=9.6, alignment=TA_RIGHT, textColor=BLACK,
        ),
        "meta": ParagraphStyle(
            "Meta", parent=base["Normal"], fontName="Helvetica-Oblique", fontSize=7.75,
            leading=9.1, textColor=GRAY,
        ),
        "bullet": ParagraphStyle(
            "Bullet", parent=base["Normal"], fontName="Helvetica", fontSize=7.8,
            leading=9.55, leftIndent=9, firstLineIndent=-6, textColor=BLACK, spaceAfter=0.45,
        ),
    }

    story = [
        Paragraph("Nipun Patel Thumu", styles["name"]),
        Paragraph("Hyderabad / Bengaluru, India", styles["header"]),
        Paragraph(
            link("nipunthumu17@gmail.com", "mailto:nipunthumu17@gmail.com")
            + " &nbsp; | &nbsp; "
            + link("linkedin.com/in/nipun-thumu17", "https://in.linkedin.com/in/nipun-thumu17")
            + " &nbsp; | &nbsp; "
            + link("github.com/nipun172006", "https://github.com/nipun172006"),
            styles["header"],
        ),
        Paragraph("SST CGPA: 8.53 / 10 &nbsp;&nbsp; | &nbsp;&nbsp; BITS CGPA: 9.00 / 10", styles["header_bold"]),
    ]

    def section(title: str) -> None:
        story.append(Paragraph(title, styles["section"]))
        story.append(HRFlowable(width="100%", thickness=0.55, color=BLACK, spaceBefore=0, spaceAfter=1.6))

    def row(title: str, right: str = "", *, right_bold: bool = False):
        table = Table(
            [[Paragraph(title, styles["title"]), Paragraph(right, styles["right_bold" if right_bold else "right"])]],
            colWidths=[137 * mm, 38 * mm],
            hAlign="LEFT",
        )
        table.setStyle(TableStyle([
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("TOPPADDING", (0, 0), (-1, -1), 0),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
        ]))
        return table

    def meta(text: str):
        return Paragraph(text, styles["meta"])

    def bullet(text: str):
        return Paragraph(f"&bull;&nbsp; {text}", styles["bullet"])

    section("Profile")
    story.append(Paragraph(
        "Computer Science undergraduate focused on backend systems, distributed software, and applied AI. "
        "Builds tested, documented products and brings paid Teaching Assistant experience supporting first-year Computer Science and MERN full-stack cohorts.",
        styles["body"],
    ))

    section("Technical Skills")
    for value in [
        "<b>Languages:</b> Java, Python, JavaScript, TypeScript, SQL, C++",
        "<b>Frontend:</b> React, HTML5, CSS3",
        "<b>Backend:</b> Node.js, Express.js, Spring Boot, FastAPI, REST APIs",
        "<b>Databases / Infrastructure:</b> PostgreSQL, Supabase, MongoDB, SQLite, Redis, Docker, GitHub Actions",
        "<b>AI / Machine Learning:</b> RAG, Vector Search, Embeddings, Gemini API, Deepgram, PyTorch",
        "<b>Core CS:</b> Data Structures &amp; Algorithms, OOP, DBMS, Operating Systems, System Design, Caching",
    ]:
        story.append(Paragraph(value, styles["skill"]))

    section("Projects")
    projects = [
        (
            "ScribeFlow - AI Meeting Intelligence Platform",
            link("Live Demo", "https://scribeflow.onrender.com/"),
            "TypeScript | React | Express.js | PostgreSQL | pgvector | Deepgram | Gemini",
            [
                "Contributed to a team-built meeting intelligence platform with resumable uploads, speaker-aware transcripts, structured summaries, action items, and evidence-linked semantic search.",
                "Worked across typed contracts, interface states, backend behavior, validation, persistence, and reliability-focused product decisions.",
            ],
        ),
        (
            "Distributed Search Typeahead System",
            link("GitHub", "https://github.com/nipun172006/search-typeahead-system"),
            "Java | Spring Boot | Redis | SQLite",
            [
                "Designed a Redis-backed typeahead service using consistent hashing, targeted cache invalidation, request batching, and graceful SQLite fallback.",
                "Focused on latency-aware retrieval, failure handling, and predictable behavior during partial cache outages.",
            ],
        ),
        (
            "LexGuard - AI Contract Analyzer",
            link("Live Demo", "https://lexguard-6ed6jofgeq-uc.a.run.app/"),
            "TypeScript | React | Express.js | Gemini | Vertex AI",
            [
                "Built a contract-intelligence prototype that converts risky clauses into plain-language consequences, obligations, and negotiation prompts.",
                "Added structured model output, server-side Gemini access, normalization, and deterministic fallback behavior for predictable reports.",
            ],
        ),
        (
            "University Library Platform",
            link("Live Demo", "https://mern-final-project-phi.vercel.app/"),
            "MongoDB | Express.js | React | Node.js | JWT",
            [
                "Developed a multi-tenant MERN library platform with university-scoped inventory, student and administrator roles, lending workflows, and secure cookie-based sessions.",
            ],
        ),
    ]
    for index, (title, action, stack, bullets) in enumerate(projects):
        group = [row(title, action), meta(stack)]
        group.extend(bullet(item) for item in bullets)
        story.append(KeepTogether(group))
        if index != len(projects) - 1:
            story.append(Spacer(1, 1.2))

    section("Experience &amp; Leadership")
    story.append(KeepTogether([
        row("Teaching Assistant - MERN Full-Stack Development", "Aug 2026 - Nov 2026", right_bold=True),
        meta("Scaler School of Technology | Paid, Part-time | Current"),
        bullet("Support 40 students across MongoDB, Express, React, and Node.js through two labs each week plus additional sessions before examinations or whenever needed."),
        bullet("Review assignments and full-stack projects, conduct evaluations, and help debug frontend, API, database, and integration issues."),
        bullet("Prepare teaching material and coordinate with instructors to reinforce application structure, testing, and practical debugging habits."),
    ]))
    story.append(Spacer(1, 1.4))
    story.append(KeepTogether([
        row("Buddy - First-Year Computer Science Curriculum", "Aug 2025 - Jun 2026", right_bold=True),
        meta("Scaler School of Technology | Paid, Part-time"),
        bullet("Mentored approximately 30 first-year students across programming, data structures, web development, mathematics, databases, and operating systems."),
        bullet("Conducted or supported office hours, labs, and class-wide doubt sessions approximately three times per week."),
        bullet("Reviewed assignments and projects, conducted evaluations, prepared learning material, and coordinated with instructors and program owners."),
    ]))

    section("Education")
    story.append(row("BITS Pilani", "Expected 2027", right_bold=True))
    story.append(row("B.Sc. in CSE", "BITS CGPA: 9.00 / 10"))
    story.append(Spacer(1, 1.4))
    story.append(row("Scaler School of Technology", "Expected 2028", right_bold=True))
    story.append(row("Computer Science programme", "SST CGPA: 8.53 / 10"))
    story.append(Spacer(1, 1.8))
    story.append(Paragraph(
        "<b>Relevant Coursework:</b> Data Structures &amp; Algorithms, Object-Oriented Programming, DBMS, Operating Systems, Computer Networks, System Design, Machine Learning, Generative AI",
        styles["body"],
    ))

    doc.build(story)
    print(OUTPUT)


if __name__ == "__main__":
    build_resume()

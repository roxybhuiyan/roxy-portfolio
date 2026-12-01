"""Regenerate public/roxy-bhuiyan-resume.pdf with Python and ReportLab."""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer

output = Path(__file__).resolve().parents[1] / "public" / "roxy-bhuiyan-resume.pdf"
ink = colors.HexColor("#20241c")
soft_ink = colors.HexColor("#4a5046")
accent = colors.HexColor("#a83d20")

body = ParagraphStyle("Body", alignment=TA_LEFT, fontName="Helvetica",
                      fontSize=9.7, leading=13.3, textColor=ink, spaceAfter=4)
title = ParagraphStyle("Title", parent=body, fontName="Helvetica-Bold",
                       fontSize=25, leading=28, spaceAfter=5)
subtitle = ParagraphStyle("Subtitle", parent=body, fontSize=10.7,
                          leading=14, textColor=soft_ink)
section = ParagraphStyle("Section", parent=body, fontName="Helvetica-Bold",
                         fontSize=10.7, leading=14, textColor=accent,
                         spaceBefore=9, spaceAfter=4, keepWithNext=True)
item = ParagraphStyle("Item", parent=body, fontName="Helvetica-Bold",
                      spaceBefore=2, spaceAfter=2, keepWithNext=True)
bullet = ParagraphStyle("Bullet", parent=body, leftIndent=11,
                        bulletIndent=2, spaceAfter=3)

story = []


def add(text, style=body, bullet_text=None):
    story.append(Paragraph(text, style, bulletText=bullet_text))


add("Md Majadul Islam (Roxy Bhuiyan)", title)
add("Full-Stack Developer | Next.js, Node.js, TypeScript, AI/LLM Integration", subtitle)
add(
    '<link href="mailto:majadul.roxybhuiyan@gmail.com">majadul.roxybhuiyan@gmail.com</link>'
    ' &nbsp;|&nbsp; <link href="https://github.com/roxybhuiyan">GitHub</link>'
    ' &nbsp;|&nbsp; <link href="https://www.linkedin.com/in/majadulislamroxybhuiyan/">LinkedIn</link>'
)
story.append(Spacer(1, 2))

add("PROFILE", section)
add("Project-driven developer building and deploying responsive web applications and SaaS products. "
    "Hands-on experience across React interfaces, REST APIs, databases, authentication, cloud deployment, and AI integrations.")

add("EXPERIENCE", section)
add("Full-Stack Developer | Devwhite Ltd", item)
add("Built and deployed full-stack web apps using Next.js, React, TypeScript, Node.js/Express, and PostgreSQL or MongoDB.", bullet, "•")
add("Designed REST APIs with JWT authentication, role-based access control, input validation, and audit logging.", bullet, "•")

add("Independent Full-Stack Developer / Freelancer | Project-Based", item)
add("Built web applications and SaaS projects from requirements to deployment, working with clients and partners and improving applications through testing and feedback.", bullet, "•")

add("SELECTED PROJECTS", section)
add('<link href="https://traffixly.com/">Traffixly</link> | Advertising Traffic Platform', item)
add("Built an advertiser-focused platform using Next.js, TypeScript, Express, PostgreSQL (Neon), and Prisma.", bullet, "•")
add("Implemented advertiser and admin authentication using Argon2id, JWT access and refresh tokens, session rotation, role-based access control, and audit events.", bullet, "•")
add("Built deposit and wallet workflows, campaign funding and reservations, marketplace pricing, and admin workflows. Added frontend and backend tests with Vitest.", bullet, "•")

add('<link href="https://travel-affiliate-frontend.vercel.app/">TravelCall</link> | Travel Affiliate Web App', item)
add("Built a responsive travel affiliate website using Next.js and TypeScript. Worked with Node.js and Express patterns, database and API integration, and deployment.", bullet, "•")

add("TECHNICAL SKILLS", section)
add("<b>Frontend</b> &nbsp; React, Next.js, TypeScript, JavaScript, Tailwind CSS, shadcn/ui, Redux")
add("<b>Backend and data</b> &nbsp; Node.js, Express, REST, JWT, RBAC, PostgreSQL, MongoDB, Prisma, Mongoose, Supabase, Convex")
add("<b>AI, testing, and deployment</b> &nbsp; OpenAI API, Gemini API, Claude integrations, RAG concepts, Vitest, Postman, Git, Vercel, AWS, DigitalOcean, Render, Netlify")
add("<b>Additional</b> &nbsp; GA4, GTM, Meta Pixel/CAPI, Zapier, Make, n8n, Solidity, Hardhat, Ethers.js, WalletConnect")

add("EDUCATION AND LANGUAGES", section)
add("Bachelor of Business Administration (BBA) | National University, Bangladesh")
add("Bangla (native), English (professional working proficiency), Hindi and Urdu (conversational)")

document = SimpleDocTemplate(str(output), pagesize=A4, leftMargin=21 * mm,
                             rightMargin=21 * mm, topMargin=16 * mm,
                             bottomMargin=16 * mm, title="Résumé | Roxy Bhuiyan",
                             author="Md Majadul Islam")
document.build(story)

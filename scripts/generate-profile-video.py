#!/usr/bin/env python3
"""Generate profile overview video slides and MP4. Run from repo root."""
from __future__ import annotations

import subprocess
import textwrap
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "public" / "videos" / "slides"
VIDEO_PATH = ROOT / "public" / "videos" / "ronit-experience-skills.mp4"
W, H = 1920, 1080

BG = (28, 28, 30)
VIOLET = (107, 70, 193)
LIME = (212, 255, 92)
IVORY = (250, 248, 245)
MUTED = (160, 155, 150)


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    paths = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for p in paths:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def wrap(draw: ImageDraw.ImageDraw, text: str, fnt: ImageFont.FreeTypeFont, width: int) -> list[str]:
    avg = max(12, fnt.size // 2)
    chars = max(20, width // avg)
    return textwrap.wrap(text, width=chars)


def slide_base(title: str, subtitle: str = "") -> Image.Image:
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 12], fill=VIOLET)
    d.text((80, 72), title.upper(), font=font(56, True), fill=IVORY)
    if subtitle:
        d.text((80, 148), subtitle, font=font(32), fill=MUTED)
    return img, d


def save_slide(idx: int, img: Image.Image) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    img.save(OUT_DIR / f"slide_{idx:02d}.png", "PNG")


def slide_intro() -> None:
    img, d = slide_base("Ronit N. Shah", "Senior Salesforce QA Engineer · Ahmedabad, India")
    headshot = ROOT / "public/images/profile/ronit-shah-headshot.jpg"
    if headshot.exists():
        photo = Image.open(headshot).convert("RGB")
        photo = photo.resize((420, 560), Image.Resampling.LANCZOS)
        img.paste(photo, (W - 500, 200))
        d.rounded_rectangle([W - 510, 190, W - 70, 780], radius=24, outline=LIME, width=4)
    body = (
        "6+ years in software testing · Salesforce-focused delivery since 2022\n"
        "Full-cycle QA across Sales, Service, Experience Cloud, B2B Commerce & FSL"
    )
    y = 260
    for line in body.split("\n"):
        d.text((80, y), line, font=font(34), fill=IVORY)
        y += 52
    d.text((80, H - 120), "Traceable quality across every Salesforce release.", font=font(36, True), fill=VIOLET)
    save_slide(1, img)


def slide_experience() -> None:
    img, d = slide_base("Professional experience", "Employers & scope")
    roles = [
        ("Astound Digital", "QA Consultant — Salesforce QA", "2025 — Present", "Multicloud QA · Playwright · Jira"),
        ("Tech Mahindra", "Senior Test Engineer (QA Lead)", "2022 — 2025", "E-commerce + Salesforce · Team 2 → 25+"),
        ("Lodestone Software", "QA Analyst", "2020 — 2022", "E-commerce · BDD · SQL validation"),
    ]
    y = 220
    for org, role, period, tag in roles:
        d.rounded_rectangle([60, y, W - 60, y + 200], radius=20, fill=(40, 40, 44))
        d.text((100, y + 28), org, font=font(40, True), fill=LIME)
        d.text((100, y + 85), role, font=font(32), fill=IVORY)
        d.text((100, y + 130), period, font=font(28), fill=MUTED)
        d.text((100, y + 168), tag, font=font(26), fill=VIOLET)
        y += 230
    save_slide(2, img)


def slide_skills() -> None:
    img, d = slide_base("Core skills", "Platforms · methods · tools")
    columns = [
        ("Salesforce QA", ["Sales & Service Cloud", "Experience Cloud", "B2B Commerce / SFCC", "Field Service Lightning", "Lightning UI & config rules"]),
        ("Testing practice", ["STLC & traceability", "BDD & test design", "API / GraphQL (Postman)", "Integration & data reconciliation", "UAT with Product Owners"]),
        ("Automation", ["Playwright (MCP-assisted)", "Selenium (Java)", "UTAM page objects", "AI QA agents & API suites"]),
    ]
    x_positions = [80, 680, 1280]
    for x, (heading, items) in zip(x_positions, columns):
        d.text((x, 220), heading, font=font(34, True), fill=LIME)
        yy = 290
        for item in items:
            d.text((x, yy), f"• {item}", font=font(26), fill=IVORY)
            yy += 44
    save_slide(3, img)


def slide_certs() -> None:
    img, d = slide_base("Credentials", "7× Salesforce certified · ISTQB Foundation")
    certs = [
        "Business Analyst",
        "Platform Administrator I",
        "Platform Foundation",
        "Experience Cloud Consultant",
        "Agentforce Specialist",
        "Agentforce Sales Consultant",
        "Agentforce Service Consultant",
        "ISTQB Foundation Level",
    ]
    y = 230
    col = 0
    for i, c in enumerate(certs):
        x = 100 + (col % 2) * 900
        d.text((x, y), f"✓  {c}", font=font(30), fill=IVORY)
        if i % 2 == 1:
            y += 56
        col += 1
    d.text((80, H - 100), "Delivery awards: Pat on Back & Bravo — Tech Mahindra", font=font(28), fill=MUTED)
    save_slide(4, img)


def slide_innovation() -> None:
    img, d = slide_base("Open-source QA innovation", "github.com/shahronit")
    cover = ROOT / "public/images/work-covers/salesforce-qa-studio.jpg"
    if cover.exists():
        ph = Image.open(cover).convert("RGB").resize((520, 325), Image.Resampling.LANCZOS)
        img.paste(ph, (W - 600, 240))
        d.rounded_rectangle([W - 610, 230, W - 70, 580], radius=16, outline=VIOLET, width=3)
    bullets = [
        "Salesforce QA Studio — STLC AI agents",
        "Permission intelligence & API testing agents",
        "UTAM AI Agent · LayerLens analytics QA",
        "Accessibility & performance testing tools",
    ]
    y = 260
    for b in bullets:
        d.text((80, y), f"• {b}", font=font(32), fill=IVORY)
        y += 56
    d.text((80, H - 120), "10 public repositories linked on this portfolio", font=font(30), fill=LIME)
    save_slide(5, img)


def slide_cta() -> None:
    img, d = slide_base("Let's connect", "Salesforce QA consulting · test automation")
    d.text((80, 280), "ronit.shah2010@gmail.com", font=font(40, True), fill=LIME)
    d.text((80, 360), "+91 76009 72891 · Ahmedabad, India", font=font(32), fill=IVORY)
    d.text((80, 440), "LinkedIn: linkedin.com/in/ronitshah20", font=font(30), fill=MUTED)
    d.text((80, 500), "GitHub: github.com/shahronit", font=font(30), fill=MUTED)
    d.rounded_rectangle([80, 600, 520, 700], radius=16, fill=VIOLET)
    d.text((130, 638), "Download resume on portfolio", font=font(32, True), fill=IVORY)
    save_slide(6, img)


def build_video() -> None:
    slide_intro()
    slide_experience()
    slide_skills()
    slide_certs()
    slide_innovation()
    slide_cta()
    VIDEO_PATH.parent.mkdir(parents=True, exist_ok=True)
    # 6s per slide, 1080p30
    cmd = [
        "ffmpeg",
        "-y",
        "-framerate",
        "1/6",
        "-i",
        str(OUT_DIR / "slide_%02d.png"),
        "-vf",
        "fps=30,format=yuv420p,scale=1920:1080",
        "-c:v",
        "libx264",
        "-movflags",
        "+faststart",
        "-pix_fmt",
        "yuv420p",
        str(VIDEO_PATH),
    ]
    subprocess.run(cmd, check=True)
    print(f"Wrote {VIDEO_PATH}")


if __name__ == "__main__":
    build_video()
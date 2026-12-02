#!/usr/bin/env python3
"""Generate voiced profile overview video. Run from repo root: npm run generate:profile-video"""
from __future__ import annotations

import asyncio
import json
import subprocess
import textwrap
from dataclasses import dataclass
from io import BytesIO
from pathlib import Path

import cairosvg
import edge_tts
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "public" / "videos" / "slides"
NARR_DIR = ROOT / "public" / "videos" / "narration"
SEG_DIR = ROOT / "public" / "videos" / "segments"
VIDEO_PATH = ROOT / "public" / "videos" / "ronit-experience-skills.mp4"
VOICE_SOURCE = ROOT / "public" / "videos" / "ronit-voice-source.m4a"
MANIFEST = ROOT / "public" / "videos" / "slide-manifest.json"
W, H = 1920, 1080
VOICE = "en-IN-PrabhatNeural"
# Sped-up export so the walkthrough feels punchier (Drive recording = voice track when present).
PLAYBACK_SPEED = 1.25
SEGMENT_PAD_S = 0.15

BG = (28, 28, 30)
VIOLET = (107, 70, 193)
LIME = (212, 255, 92)
IVORY = (250, 248, 245)
MUTED = (160, 155, 150)
CARD = (40, 40, 44)


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    paths = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for p in paths:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def slide_base(title: str, subtitle: str = "") -> tuple[Image.Image, ImageDraw.ImageDraw]:
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 12], fill=VIOLET)
    d.text((80, 72), title.upper(), font=font(52, True), fill=IVORY)
    if subtitle:
        d.text((80, 140), subtitle, font=font(30), fill=MUTED)
    return img, d


def load_logo(path: Path, max_w: int, max_h: int) -> Image.Image | None:
    if not path.exists():
        return None
    if path.suffix.lower() == ".svg":
        png = cairosvg.svg2png(url=str(path), output_width=max_w * 2)
        logo = Image.open(BytesIO(png)).convert("RGBA")
    else:
        logo = Image.open(path).convert("RGBA")
    logo.thumbnail((max_w, max_h), Image.Resampling.LANCZOS)
    return logo


def paste_logo(img: Image.Image, logo: Image.Image, x: int, y: int) -> None:
    img.paste(logo, (x, y), logo)


def draw_bullets(d: ImageDraw.ImageDraw, items: list[str], x: int, y: int, size: int = 28, gap: int = 42) -> int:
    for item in items:
        for line in textwrap.wrap(item, width=52):
            d.text((x, y), f"• {line}", font=font(size), fill=IVORY)
            y += gap
    return y


@dataclass
class Slide:
    id: str
    title: str
    subtitle: str
    narration: str
    draw: str  # key into DRAWERS


DRAWERS: dict[str, callable] = {}


def register_draw(key: str):
    def deco(fn):
        DRAWERS[key] = fn
        return fn
    return deco


@register_draw("intro")
def draw_intro() -> Image.Image:
    img, d = slide_base("Ronit N. Shah", "Senior Salesforce QA Engineer · Ahmedabad")
    headshot = ROOT / "public/images/profile/ronit-shah-headshot.jpg"
    if headshot.exists():
        photo = Image.open(headshot).convert("RGB")
        photo = photo.resize((400, 530), Image.Resampling.LANCZOS)
        img.paste(photo, (W - 480, 210))
        d.rounded_rectangle([W - 492, 198, W - 72, 758], radius=24, outline=LIME, width=4)
    bullets = [
        "6+ years in software testing",
        "Salesforce-focused QA since 2022",
        "Sales · Service · Experience · Commerce · FSL",
        "Traceable STLC · UAT · AI-assisted regression",
    ]
    draw_bullets(d, bullets, 80, 240, 32, 48)
    d.text((80, H - 100), profile_tagline(), font=font(34, True), fill=VIOLET)
    return img


def profile_tagline() -> str:
    return "Traceable quality across every Salesforce release."


@register_draw("experience")
def draw_experience() -> Image.Image:
    img, d = slide_base("My professional journey", "Employers · roles · impact")
    employers = [
        {
            "logo": ROOT / "public/images/brands/astound.svg",
            "org": "Astound Digital",
            "role": "QA Consultant — Salesforce QA",
            "period": "Jun 2025 — Present",
            "line": "Multicloud Salesforce QA · Playwright · Jira",
        },
        {
            "logo": ROOT / "public/images/brands/tech-mahindra.png",
            "org": "Tech Mahindra",
            "role": "Senior Test Engineer (QA Lead)",
            "period": "Jan 2022 — May 2025",
            "line": "Salesforce e-commerce · Team scaled 2 → 25+",
        },
        {
            "logo": ROOT / "public/images/brands/lodestone.svg",
            "org": "Lodestone Software Services",
            "role": "QA Analyst",
            "period": "Oct 2020 — Jan 2022",
            "line": "BDD · SQL validation · E-commerce QA",
        },
    ]
    y = 200
    for emp in employers:
        d.rounded_rectangle([56, y, W - 56, y + 210], radius=18, fill=CARD, outline=(70, 70, 75))
        logo = load_logo(emp["logo"], 200, 72)
        if logo:
            paste_logo(img, logo, 90, y + 56)
        tx = 340
        d.text((tx, y + 24), emp["org"], font=font(36, True), fill=LIME)
        d.text((tx, y + 72), emp["role"], font=font(28), fill=IVORY)
        d.text((tx, y + 112), emp["period"], font=font(26), fill=MUTED)
        d.text((tx, y + 152), emp["line"], font=font(24), fill=VIOLET)
        y += 230
    return img


@register_draw("skills")
def draw_skills() -> Image.Image:
    img, d = slide_base("How I deliver quality", "Platforms · methods · automation")
    cols = [
        (
            "Salesforce stacks",
            ["Sales, Service, Experience Cloud", "B2B Commerce / SFCC", "Field Service Lightning", "Config, workflows & Lightning UI"],
        ),
        (
            "Testing discipline",
            ["STLC & traceability matrices", "BDD and acceptance criteria", "API / GraphQL with Postman", "Integration & data reconciliation"],
        ),
        (
            "Automation & AI",
            ["MCP-assisted Playwright", "Selenium (Java) regression", "UTAM page-object flows", "AI agents for STLC & APIs"],
        ),
    ]
    xs = [70, 670, 1270]
    for x, (head, items) in zip(xs, cols):
        d.text((x, 210), head, font=font(32, True), fill=LIME)
        draw_bullets(d, items, x, 270, 24, 38)
    return img


@register_draw("credentials")
def draw_credentials() -> Image.Image:
    img, d = slide_base("Credentials & recognition", "7× Salesforce · ISTQB Foundation")
    left = [
        "Salesforce Certified Business Analyst",
        "Platform Administrator I & Platform Foundation",
        "Experience Cloud Consultant",
        "Agentforce Specialist",
    ]
    right = [
        "Agentforce Sales Consultant",
        "Agentforce Service Consultant",
        "ISTQB Foundation Level",
        "Pat on Back & Bravo — Tech Mahindra",
    ]
    y = 230
    for a, b in zip(left, right):
        d.text((80, y), f"✓  {a}", font=font(26), fill=IVORY)
        d.text((960, y), f"✓  {b}", font=font(26), fill=IVORY)
        y += 58
    d.text((80, H - 90), "MCA — CHARUSAT · BSc IT — K. J. Somaiya, Mumbai", font=font(26), fill=MUTED)
    return img


@register_draw("opensource")
def draw_opensource() -> Image.Image:
    img, d = slide_base("Open-source QA tools", "github.com/shahronit")
    cover = ROOT / "public/images/work-covers/salesforce-qa-studio.jpg"
    if cover.exists():
        ph = Image.open(cover).convert("RGB").resize((500, 310), Image.Resampling.LANCZOS)
        img.paste(ph, (W - 560, 220))
        d.rounded_rectangle([W - 570, 210, W - 50, 550], radius=16, outline=VIOLET, width=3)
    tools = [
        "Salesforce QA Studio — STLC AI agents & Jira",
        "Permission Set Intelligence — read-only audits",
        "API Testing Agent · UTAM AI Agent · LayerLens",
        "Accessibility, performance, and voice QA agents",
        "10 public repositories on this portfolio",
    ]
    draw_bullets(d, tools, 80, 230, 30, 50)
    return img


@register_draw("connect")
def draw_connect() -> Image.Image:
    img, d = slide_base("Let's connect", "Salesforce QA · consulting · automation")
    lines = [
        ("ronit.shah2010@gmail.com", LIME, 38, True),
        ("+91 76009 72891", IVORY, 32, False),
        ("Ahmedabad, Gujarat, India", MUTED, 30, False),
        ("linkedin.com/in/ronitshah20", IVORY, 28, False),
        ("github.com/shahronit", IVORY, 28, False),
    ]
    y = 260
    for text, color, size, bold in lines:
        d.text((80, y), text, font=font(size, bold), fill=color)
        y += 56
    d.rounded_rectangle([80, 580, 780, 700], radius=16, fill=VIOLET)
    d.text((110, 618), "Download resume PDF", font=font(34, True), fill=IVORY)
    d.text((110, 658), "/documents/Ronit-Shah-Resume.pdf", font=font(26), fill=LIME)
    return img


SLIDES: list[Slide] = [
    Slide(
        "01-intro",
        "Introduction",
        "",
        (
            "Hello. I'm Ronit N. Shah, a Senior Salesforce Q A Engineer and consultant based in Ahmedabad, India. "
            "For more than six years I've worked in software testing, with a Salesforce-focused practice since twenty twenty-two. "
            "I help enterprises validate Sales Cloud, Service Cloud, Experience Cloud, B2B Commerce, and Field Service—"
            "with traceable quality from requirements analysis through production sign-off."
        ),
        "intro",
    ),
    Slide(
        "02-experience",
        "Experience",
        "",
        (
            "My professional journey spans three employers, shown here with their logos. "
            "Today at Astound Digital, I'm a Q A Consultant owning full-cycle Salesforce Q A across multicloud programs—"
            "from test design and Experience Cloud storefronts to integrations and MCP-assisted Playwright regression. "
            "At Tech Mahindra, I served as Senior Test Engineer and Q A Lead, scaling our team from two to more than twenty-five engineers "
            "and leading fourteen people across two Salesforce-integrated e-commerce product lines. "
            "I started at Lodestone Software Services as a Q A Analyst, building strong foundations in B D D, integration testing, "
            "and S Q L-backed validation for enterprise web and commerce applications."
        ),
        "experience",
    ),
    Slide(
        "03-skills",
        "Skills",
        "",
        (
            "Here's how I work day to day. I combine disciplined S T L C execution with hands-on Salesforce platform validation—"
            "workflow and assignment rules, Lightning U I, portals, catalog-to-checkout commerce flows, and bidirectional integration checks. "
            "I partner with Product Owners through U A T, exercise APIs with Postman and GraphQL, and blend Selenium Java suites "
            "with MCP-assisted Playwright for Lightning regression. I also build and maintain open-source A I agents that support test design and automation."
        ),
        "skills",
    ),
    Slide(
        "04-credentials",
        "Credentials",
        "",
        (
            "My credentials include seven Salesforce certifications—covering business analysis, platform administration, "
            "Experience Cloud, and Agentforce—plus I S T Q B Foundation Level. "
            "At Tech Mahindra I was recognized with Pat on Back and Bravo awards for delivery quality and cross-team coordination. "
            "I hold an M C A from CHARUSAT and a B Sc in Information Technology from K. J. Somaiya College in Mumbai."
        ),
        "credentials",
    ),
    Slide(
        "05-opensource",
        "Open source",
        "",
        (
            "Beyond client delivery, I publish open-source Q A tooling on GitHub under shahronit. "
            "That includes Salesforce Q A Studio with A I agents and Jira integration, "
            "a read-only permission intelligence agent, an API testing platform, U T A M automation, LayerLens for analytics Q A, "
            "and accessibility and performance testing agents. "
            "This portfolio links all ten of my public repositories so you can explore working code."
        ),
        "opensource",
    ),
    Slide(
        "06-connect",
        "Connect",
        "",
        (
            "If you're hiring for Salesforce Q A, test automation leadership, or consulting, I'd welcome a conversation. "
            "Email me at ronit dot shah twenty ten at gmail dot com, connect on LinkedIn at ronitshah twenty, "
            "or browse my work on GitHub and this portfolio. "
            "Thank you for watching—I'm Ronit N. Shah, and I look forward to helping your team ship with confidence."
        ),
        "connect",
    ),
]


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "json",
            str(path),
        ],
        text=True,
    )
    data = json.loads(out)
    return float(data["format"]["duration"])


async def synthesize(slide: Slide, idx: int) -> Path:
    NARR_DIR.mkdir(parents=True, exist_ok=True)
    mp3 = NARR_DIR / f"{idx:02d}_{slide.id}.mp3"
    await edge_tts.Communicate(slide.narration, VOICE).save(str(mp3))
    return mp3


def render_slides() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    manifest = []
    for i, slide in enumerate(SLIDES, start=1):
        img = DRAWERS[slide.draw]()
        png = OUT_DIR / f"slide_{i:02d}.png"
        img.save(png, "PNG")
        manifest.append({"index": i, "id": slide.id, "title": slide.title, "image": png.name})
    MANIFEST.write_text(json.dumps(manifest, indent=2), encoding="utf-8")


def proportional_durations(total: float, slides: list[Slide]) -> list[float]:
    weights = [max(1, len(s.narration)) for s in slides]
    s = sum(weights)
    durs = [total * w / s for w in weights]
    durs[-1] = max(0.5, total - sum(durs[:-1]))
    return durs


def extract_audio_slice(source: Path, start: float, duration: float, out: Path) -> None:
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-ss",
            f"{start:.3f}",
            "-t",
            f"{duration:.3f}",
            "-i",
            str(source),
            "-vn",
            "-ac",
            "1",
            "-ar",
            "44100",
            str(out),
        ],
        check=True,
        capture_output=True,
    )


def build_segment(png: Path, audio: Path, seg: Path, duration: float) -> None:
    dur = duration + SEGMENT_PAD_S
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-loop",
            "1",
            "-i",
            str(png),
            "-i",
            str(audio),
            "-c:v",
            "libx264",
            "-tune",
            "stillimage",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-pix_fmt",
            "yuv420p",
            "-r",
            "30",
            "-vf",
            f"scale={W}:{H},format=yuv420p",
            "-t",
            f"{dur:.3f}",
            "-shortest",
            str(seg),
        ],
        check=True,
        capture_output=True,
    )


def concat_segments(segments: list[Path], out: Path) -> None:
    list_file = SEG_DIR / "concat.txt"
    list_file.write_text("".join(f"file '{s.resolve()}'\n" for s in segments), encoding="utf-8")
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(list_file),
            "-c",
            "copy",
            "-movflags",
            "+faststart",
            str(out),
        ],
        check=True,
    )


def apply_playback_speed(src: Path, dst: Path, speed: float) -> None:
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(src),
            "-filter_complex",
            f"[0:v]setpts=PTS/{speed}[v];[0:a]atempo={speed}[a]",
            "-map",
            "[v]",
            "-map",
            "[a]",
            "-c:v",
            "libx264",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-movflags",
            "+faststart",
            str(dst),
        ],
        check=True,
    )


def build_with_recorded_voice() -> None:
    render_slides()
    NARR_DIR.mkdir(parents=True, exist_ok=True)
    SEG_DIR.mkdir(parents=True, exist_ok=True)
    total_audio = probe_duration(VOICE_SOURCE)
    durs = proportional_durations(total_audio, SLIDES)
    segments: list[Path] = []
    t0 = 0.0
    for i, (slide, dur) in enumerate(zip(SLIDES, durs), start=1):
        clip = NARR_DIR / f"{i:02d}_{slide.id}.m4a"
        extract_audio_slice(VOICE_SOURCE, t0, dur, clip)
        png = OUT_DIR / f"slide_{i:02d}.png"
        seg = SEG_DIR / f"seg_{i:02d}.mp4"
        build_segment(png, clip, seg, dur)
        segments.append(seg)
        print(f"  slide {i}: {dur:.1f}s — {slide.title} (your recording)")
        t0 += dur
    raw = SEG_DIR / "combined_raw.mp4"
    concat_segments(segments, raw)
    apply_playback_speed(raw, VIDEO_PATH, PLAYBACK_SPEED)
    out_dur = probe_duration(VIDEO_PATH)
    print(
        f"Wrote {VIDEO_PATH} (~{out_dur:.0f}s after {PLAYBACK_SPEED}× speed, voice: ronit-voice-source.m4a)"
    )


async def build_async_tts() -> None:
    render_slides()
    SEG_DIR.mkdir(parents=True, exist_ok=True)
    VIDEO_PATH.parent.mkdir(parents=True, exist_ok=True)
    segments: list[Path] = []
    total = 0.0
    for i, slide in enumerate(SLIDES, start=1):
        mp3 = await synthesize(slide, i)
        dur = probe_duration(mp3)
        total += dur + SEGMENT_PAD_S
        png = OUT_DIR / f"slide_{i:02d}.png"
        seg = SEG_DIR / f"seg_{i:02d}.mp4"
        build_segment(png, mp3, seg, dur)
        segments.append(seg)
        print(f"  slide {i}: {dur:.1f}s audio — {slide.title}")
    raw = SEG_DIR / "combined_raw.mp4"
    concat_segments(segments, raw)
    apply_playback_speed(raw, VIDEO_PATH, PLAYBACK_SPEED)
    print(f"Wrote {VIDEO_PATH} (~{total / PLAYBACK_SPEED:.0f}s, voice: {VOICE})")


def build_video() -> None:
    if VOICE_SOURCE.exists():
        build_with_recorded_voice()
    else:
        asyncio.run(build_async_tts())


if __name__ == "__main__":
    build_video()
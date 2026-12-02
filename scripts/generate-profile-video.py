#!/usr/bin/env python3
"""Generate voiced profile overview video. Run from repo root: npm run generate:profile-video"""
from __future__ import annotations

import asyncio
import json
import os
import subprocess
import textwrap
from dataclasses import dataclass
from io import BytesIO
from pathlib import Path

import cairosvg
import edge_tts
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "public" / "videos" / "slides"
NARR_DIR = ROOT / "public" / "videos" / "narration"
SEG_DIR = ROOT / "public" / "videos" / "segments"
VIDEO_PATH = ROOT / "public" / "videos" / "ronit-experience-skills.mp4"
VOICE_SOURCE = ROOT / "public" / "videos" / "ronit-voice-source.m4a"
MANIFEST = ROOT / "public" / "videos" / "slide-manifest.json"
W, H = 1920, 1080
VOICE = "en-IN-PrabhatNeural"
PLAYBACK_SPEED = 1.0
SEGMENT_PAD_S = 0.0
TIMESTAMPS_PATH = ROOT / "public" / "videos" / "slide-timestamps.json"
NARRATION_BY_SLIDE_DIR = ROOT / "public" / "videos" / "narration-by-slide"
NARRATION_SCRIPT = ROOT / "public/videos/SLIDE_NARRATION_SCRIPT.md"
HEADSHOT = ROOT / "public/images/profile/ronit-shah-headshot.jpg"
ASSETS_DIR = ROOT / "public/videos/assets"
DEPTH_DIR = ROOT / "public/videos/slides-3d"
PRESENTER_PATH = ASSETS_DIR / "presenter-bubble.png"
VOICE_REF_WAV = ROOT / "public/videos/ronit-voice-reference.wav"
FPS = 30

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


def paste_logo_panel(
    img: Image.Image,
    d: ImageDraw.ImageDraw,
    logo_path: Path,
    card_x: int,
    card_y: int,
    card_h: int,
    *,
    panel_w: int = 280,
    panel_h: int = 80,
    logo_max_w: int = 248,
    logo_max_h: int = 56,
) -> int:
    """Light logo tile on dark cards; returns x for body text."""
    pad_x = card_x + 20
    pad_y = card_y + (card_h - panel_h) // 2
    d.rounded_rectangle(
        [pad_x, pad_y, pad_x + panel_w, pad_y + panel_h],
        radius=14,
        fill=IVORY,
        outline=(210, 208, 204),
        width=1,
    )
    logo = load_logo(logo_path, logo_max_w, logo_max_h)
    if logo:
        lx = pad_x + (panel_w - logo.width) // 2
        ly = pad_y + (panel_h - logo.height) // 2
        paste_logo(img, logo, lx, ly)
    return pad_x + panel_w + 36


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
            "logo_max_w": 230,
        },
        {
            "logo": ROOT / "public/images/brands/tech-mahindra.png",
            "org": "Tech Mahindra",
            "role": "Senior Test Engineer (QA Lead)",
            "period": "Jan 2022 — May 2025",
            "line": "Salesforce e-commerce · Team scaled 2 → 25+",
            "logo_max_w": 220,
        },
        {
            "logo": ROOT / "public/images/brands/lodestone.png",
            "org": "Lodestone Software Services",
            "role": "QA Analyst",
            "period": "Oct 2020 — Jan 2022",
            "line": "BDD · SQL validation · E-commerce QA",
            "logo_max_w": 252,
            "logo_max_h": 58,
        },
    ]
    card_x = 56
    card_w = W - 112
    card_h = 198
    gap = 16
    y = 186
    for emp in employers:
        d.rounded_rectangle([card_x, y, card_x + card_w, y + card_h], radius=18, fill=CARD, outline=(70, 70, 75))
        tx = paste_logo_panel(
            img,
            d,
            emp["logo"],
            card_x,
            y,
            card_h,
            logo_max_w=emp.get("logo_max_w", 248),
            logo_max_h=int(emp.get("logo_max_h", 52)),
        )
        d.text((tx, y + 22), emp["org"], font=font(34, True), fill=LIME)
        d.text((tx, y + 66), emp["role"], font=font(26), fill=IVORY)
        d.text((tx, y + 102), emp["period"], font=font(24), fill=MUTED)
        d.text((tx, y + 138), emp["line"], font=font(22), fill=VIOLET)
        y += card_h + gap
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
        "Nine public repositories on this portfolio",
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
            "Hello, and thank you for watching. I'm Ronit N. Shah, Senior Salesforce Q A Engineer in Ahmedabad. "
            "I'll present my practice the way I deliver on engagements—clear, structured, and grounded in outcomes. "
            "On this slide: six plus years in software testing, Salesforce Q A since twenty twenty-two, "
            "and depth across Sales, Service, Experience Cloud, B2B Commerce, and Field Service, "
            "with traceable S T L C, strong U A T partnership, and A I-assisted regression."
        ),
        "intro",
    ),
    Slide(
        "02-experience",
        "Experience",
        "",
        (
            "Let's walk through my career—each employer is on screen with its logo. "
            "Today at Astound Digital, I'm Q A Consultant on multicloud Salesforce programs: Playwright, Jira, Experience Cloud. "
            "At Tech Mahindra, Senior Test Engineer and Q A Lead—Salesforce e-commerce, scaling quality from two engineers to twenty-five plus. "
            "Earlier at Lodestone Software Services, Q A Analyst—B D D, integration testing, and S Q L-backed validation for enterprise commerce."
        ),
        "experience",
    ),
    Slide(
        "03-skills",
        "Skills",
        "",
        (
            "How I execute quality—three pillars on this slide. "
            "First, Salesforce stacks: configuration, workflows, portals, catalog-to-checkout, Field Service. "
            "Second, testing discipline: traceable S T L C, B D D, Postman and GraphQL, integration and data reconciliation. "
            "Third, automation and A I: MCP Playwright for Lightning, Selenium Java regression, U T A M, and agents that speed up test design."
        ),
        "skills",
    ),
    Slide(
        "04-credentials",
        "Credentials",
        "",
        (
            "Credentials matter when stakeholders need trust fast. "
            "Seven Salesforce certifications on screen—including business analyst, administrator, Experience Cloud, and Agentforce—"
            "plus I S T Q B Foundation. "
            "Pat on Back and Bravo awards at Tech Mahindra, and formal education: M C A from CHARUSAT, B Sc I T from K. J. Somaiya, Mumbai."
        ),
        "credentials",
    ),
    Slide(
        "05-opensource",
        "Open source",
        "",
        (
            "I don't only test products—I ship tooling. "
            "On GitHub at shahronit you'll find Salesforce Q A Studio, permission intelligence, API and U T A M agents, LayerLens, "
            "and accessibility, performance, and voice Q A utilities. "
            "Nine public repositories are wired into this portfolio for evidence, not claims."
        ),
        "opensource",
    ),
    Slide(
        "06-connect",
        "Connect",
        "",
        (
            "If this aligns with your Salesforce quality goals, let's connect. "
            "Email ronit dot shah twenty ten at gmail dot com, LinkedIn ronitshah twenty, GitHub shahronit—"
            "details and resume download are on this slide. "
            "I'm Ronit N. Shah. Thank you for your time—I look forward to the conversation."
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


def video_style() -> str:
    return os.environ.get("VIDEO_STYLE", "3d").strip().lower()


def tts_speaking_rate() -> str:
    """Slightly slower delivery—closer to a thoughtful voiceover read."""
    return os.environ.get("TTS_RATE", "-10%")


def ensure_voice_reference_wav() -> Path | None:
    if not VOICE_SOURCE.is_file():
        return None
    if VOICE_REF_WAV.is_file() and VOICE_REF_WAV.stat().st_mtime >= VOICE_SOURCE.stat().st_mtime:
        return VOICE_REF_WAV
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-i",
            str(VOICE_SOURCE),
            "-t",
            "28",
            "-ar",
            "44100",
            "-ac",
            "1",
            str(VOICE_REF_WAV),
        ],
        check=True,
        capture_output=True,
    )
    return VOICE_REF_WAV


def ensure_presenter_bubble() -> Path:
    ASSETS_DIR.mkdir(parents=True, exist_ok=True)
    if not HEADSHOT.is_file():
        raise FileNotFoundError(f"Headshot missing: {HEADSHOT}")
    if PRESENTER_PATH.is_file():
        try:
            if PRESENTER_PATH.stat().st_mtime >= HEADSHOT.stat().st_mtime:
                return PRESENTER_PATH
        except OSError:
            pass
    size = 380
    img = Image.open(HEADSHOT).convert("RGBA")
    w, h = img.size
    side = min(w, h)
    left = (w - side) // 2
    top = max(0, (h - side) // 3)
    img = img.crop((left, top, left + side, top + side)).resize((size, size), Image.Resampling.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse((10, 10, size - 10, size - 10), fill=255)
    img.putalpha(mask)
    ring = Image.new("RGBA", (size + 20, size + 20), (0, 0, 0, 0))
    rd = ImageDraw.Draw(ring)
    rd.ellipse((0, 0, size + 19, size + 19), outline=(*LIME, 255), width=7)
    rd.ellipse((3, 3, size + 16, size + 16), outline=(*VIOLET, 200), width=3)
    ring.paste(img, (10, 10), img)
    canvas = Image.new("RGBA", (size + 64, size + 64), (0, 0, 0, 0))
    shadow = Image.new("RGBA", ring.size, (0, 0, 0, 160))
    shadow = shadow.filter(ImageFilter.GaussianBlur(14))
    canvas.paste(shadow, (30, 30), shadow)
    canvas.paste(ring, (22, 22), ring)
    canvas.save(PRESENTER_PATH, "PNG")
    return PRESENTER_PATH


def compose_depth_frame(slide_png: Path) -> Path:
    DEPTH_DIR.mkdir(parents=True, exist_ok=True)
    out = DEPTH_DIR / slide_png.name
    src = Image.open(slide_png).convert("RGB")
    bg = src.resize((W, H), Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(24))
    bg = Image.eval(bg, lambda p: int(p * 0.32))
    canvas = bg.convert("RGBA")
    card_w, card_h = int(W * 0.86), int(H * 0.82)
    card = src.resize((card_w, card_h), Image.Resampling.LANCZOS)
    shadow = Image.new("RGBA", (card_w + 48, card_h + 48), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle(
        (22, 22, card_w + 25, card_h + 25), radius=26, fill=(0, 0, 0, 150)
    )
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    cx = (W - card_w) // 2 + 24
    cy = (H - card_h) // 2 - 16
    canvas.paste(shadow, (cx - 22, cy - 12), shadow)
    canvas.paste(card, (cx, cy))
    ImageDraw.Draw(canvas).rounded_rectangle(
        (cx - 1, cy - 1, cx + card_w, cy + card_h), radius=18, outline=(*VIOLET, 100), width=3
    )
    canvas.convert("RGB").save(out, "PNG")
    return out


def build_segment_3d(bg_png: Path, presenter_png: Path, audio: Path, seg: Path) -> None:
    dur = probe_duration(audio)
    frames = max(2, int(dur * FPS) + 2)
    vf = (
        f"[0:v]scale={W}:{H}:flags=lanczos,"
        f"zoompan=z='min(1.05,1.0+0.0001*on)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':"
        f"d={frames}:s={W}x{H}:fps={FPS},format=yuv420p[base];"
        f"[1:v]scale=420:-1,format=rgba[pres];"
        f"[base][pres]overlay=x=48:y=main_h-overlay_h-52:format=auto,format=yuv420p[v]"
    )
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-loop",
            "1",
            "-framerate",
            str(FPS),
            "-i",
            str(bg_png),
            "-loop",
            "1",
            "-framerate",
            str(FPS),
            "-i",
            str(presenter_png),
            "-i",
            str(audio),
            "-filter_complex",
            vf,
            "-map",
            "[v]",
            "-map",
            "2:a",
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
            "-shortest",
            str(seg),
        ],
        check=True,
    )


async def synthesize(slide: Slide, idx: int) -> Path:
    NARR_DIR.mkdir(parents=True, exist_ok=True)
    mp3 = NARR_DIR / f"{idx:02d}_{slide.id}.mp3"
    comm = edge_tts.Communicate(slide.narration, VOICE, rate=tts_speaking_rate())
    await comm.save(str(mp3))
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


def equal_durations(total: float, count: int) -> list[float]:
    base = total / count
    durs = [base] * count
    durs[-1] = total - base * (count - 1)
    return durs


def detect_silence_chapter_cuts(source: Path, slide_count: int) -> list[float]:
    """Find natural pauses in the recording to align slide changes with speech."""
    proc = subprocess.run(
        [
            "ffmpeg",
            "-i",
            str(source),
            "-af",
            "silencedetect=noise=-35dB:d=0.75",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
    )
    pauses: list[tuple[float, float]] = []
    start = None
    for line in proc.stderr.splitlines():
        if "silence_start:" in line:
            start = float(line.split("silence_start:")[1].strip().split()[0])
        elif "silence_end:" in line and start is not None:
            rest = line.split("silence_end:")[1].strip()
            end = float(rest.split("|")[0].strip())
            dur_part = rest.split("silence_duration:")[-1].strip() if "silence_duration" in rest else ""
            duration = float(dur_part) if dur_part else end - start
            if duration >= 0.75:
                pauses.append((start, end))
            start = None
    total = probe_duration(source)
    if len(pauses) < slide_count - 1:
        return [0.0] + [total * i / slide_count for i in range(1, slide_count)] + [total]

    # Pick (slide_count - 1) pause midpoints spread across the timeline
    pause_mids = sorted((s + e) / 2 for s, e in pauses)
    needed = slide_count - 1
    if len(pause_mids) > needed:
        step = len(pause_mids) / needed
        chosen = [pause_mids[int(round(i * step))] for i in range(needed)]
    else:
        chosen = pause_mids
    cuts = [0.0] + sorted(chosen) + [total]
    return cuts[: slide_count + 1]


def durations_from_cuts(cuts: list[float]) -> list[float]:
    return [cuts[i + 1] - cuts[i] for i in range(len(cuts) - 1)]


def load_or_build_cuts(total: float) -> list[float]:
    slide_count = len(SLIDES)
    if TIMESTAMPS_PATH.exists():
        data = json.loads(TIMESTAMPS_PATH.read_text(encoding="utf-8"))
        cuts = data.get("cuts_seconds")
        if cuts and len(cuts) == slide_count + 1:
            return [float(x) for x in cuts]
    cuts = detect_silence_chapter_cuts(VOICE_SOURCE, slide_count)
    TIMESTAMPS_PATH.parent.mkdir(parents=True, exist_ok=True)
    TIMESTAMPS_PATH.write_text(
        json.dumps(
            {
                "source": "ronit-voice-source.m4a",
                "cuts_seconds": [round(c, 2) for c in cuts],
                "note": "Edit cuts to match your narration; re-run npm run generate:profile-video",
            },
            indent=2,
        ),
        encoding="utf-8",
    )
    return cuts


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


def build_segment(png: Path, audio: Path, seg: Path, duration: float | None = None) -> None:
    cmd = [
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
        "-shortest",
        str(seg),
    ]
    if duration is not None and SEGMENT_PAD_S > 0:
        cmd[cmd.index("-shortest")] = "-t"
        cmd.insert(cmd.index("-t") + 1, f"{duration + SEGMENT_PAD_S:.3f}")
    subprocess.run(cmd, check=True, capture_output=True)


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
    cuts = load_or_build_cuts(total_audio)
    durs = durations_from_cuts(cuts)
    segments: list[Path] = []
    for i, (slide, dur, t0) in enumerate(zip(SLIDES, durs, cuts[:-1]), start=1):
        clip = NARR_DIR / f"{i:02d}_{slide.id}.m4a"
        extract_audio_slice(VOICE_SOURCE, t0, dur, clip)
        png = OUT_DIR / f"slide_{i:02d}.png"
        seg = SEG_DIR / f"seg_{i:02d}.mp4"
        build_segment(png, clip, seg)
        segments.append(seg)
        print(f"  slide {i}: {dur:.1f}s @ {t0:.1f}s — {slide.title} (your voice)")
    raw = SEG_DIR / "combined_raw.mp4"
    concat_segments(segments, raw)
    if abs(PLAYBACK_SPEED - 1.0) < 0.01:
        subprocess.run(
            ["ffmpeg", "-y", "-i", str(raw), "-c", "copy", "-movflags", "+faststart", str(VIDEO_PATH)],
            check=True,
        )
    else:
        apply_playback_speed(raw, VIDEO_PATH, PLAYBACK_SPEED)
    out_dur = probe_duration(VIDEO_PATH)
    print(f"Wrote {VIDEO_PATH} (~{out_dur:.0f}s, natural speed, voice: ronit-voice-source.m4a)")


def voice_mode() -> str:
    """slides (default): narration matches each slide. monolith: slice ronit-voice-source.m4a."""
    return os.environ.get("VIDEO_VOICE", "slides").strip().lower()


def per_slide_recording(index: int, slide: Slide) -> Path | None:
    if not NARRATION_BY_SLIDE_DIR.is_dir():
        return None
    tail = slide.id.split("-", 1)[-1]
    for name in (
        f"{index:02d}_{slide.id}.m4a",
        f"{index:02d}_{slide.id}.mp3",
        f"{index:02d}_{slide.id}.wav",
        f"{index:02d}-{tail}.m4a",
        f"{index:02d}-{tail}.mp3",
    ):
        path = NARRATION_BY_SLIDE_DIR / name
        if path.is_file():
            return path
    return None


def write_narration_script() -> None:
    lines = [
        "# Slide narration script",
        "",
        "Each slide has its own audio track. The video stays on a slide for exactly as long as that track plays.",
        "",
        "To use **your voice**, record six clips (one per slide) and save them in:",
        "`public/videos/narration-by-slide/` as `01_01-intro.m4a`, `02_02-experience.m4a`, …",
        "",
        "Read the lines below (or paraphrase while describing what is on screen).",
        "",
    ]
    for i, slide in enumerate(SLIDES, start=1):
        lines.append(f"## Slide {i} — {slide.title}")
        lines.append(f"**File:** `{i:02d}_{slide.id}.m4a`")
        lines.append("")
        lines.append(slide.narration.strip())
        lines.append("")
    NARRATION_SCRIPT.parent.mkdir(parents=True, exist_ok=True)
    NARRATION_SCRIPT.write_text("\n".join(lines), encoding="utf-8")


async def build_with_slide_narration() -> None:
    render_slides()
    write_narration_script()
    SEG_DIR.mkdir(parents=True, exist_ok=True)
    NARR_DIR.mkdir(parents=True, exist_ok=True)
    VIDEO_PATH.parent.mkdir(parents=True, exist_ok=True)
    use_3d = video_style() == "3d"
    presenter = ensure_presenter_bubble() if use_3d else None
    voice_ref = ensure_voice_reference_wav()
    if voice_ref:
        print(f"  voice reference (for your timbre when you add clips): {voice_ref.relative_to(ROOT)}")
    segments: list[Path] = []
    used_personal = 0
    style_note = "3D presenter" if use_3d else "flat"
    for i, slide in enumerate(SLIDES, start=1):
        user_clip = per_slide_recording(i, slide)
        if user_clip:
            audio = user_clip
            label = f"your voiceover ({user_clip.name})"
            used_personal += 1
        else:
            audio = await synthesize(slide, i)
            label = f"professional script · paced TTS"
        dur = probe_duration(audio)
        png = OUT_DIR / f"slide_{i:02d}.png"
        seg = SEG_DIR / f"seg_{i:02d}.mp4"
        if use_3d and presenter:
            depth = compose_depth_frame(png)
            build_segment_3d(depth, presenter, audio, seg)
        else:
            build_segment(png, audio, seg)
        segments.append(seg)
        print(f"  slide {i}: {dur:.1f}s — {slide.title} ({label}) [{style_note}]")
    raw = SEG_DIR / "combined_raw.mp4"
    concat_segments(segments, raw)
    if abs(PLAYBACK_SPEED - 1.0) < 0.01:
        subprocess.run(
            ["ffmpeg", "-y", "-i", str(raw), "-c", "copy", "-movflags", "+faststart", str(VIDEO_PATH)],
            check=True,
        )
    else:
        apply_playback_speed(raw, VIDEO_PATH, PLAYBACK_SPEED)
    out_dur = probe_duration(VIDEO_PATH)
    if used_personal == len(SLIDES):
        voice_note = "narration-by-slide (all clips)"
    elif used_personal:
        voice_note = f"narration-by-slide ({used_personal}/{len(SLIDES)} clips) + TTS"
    else:
        voice_note = f"TTS until you add clips in narration-by-slide/"
    print(f"Wrote {VIDEO_PATH} (~{out_dur:.0f}s, {voice_note})")
    print(f"Script for re-recording: {NARRATION_SCRIPT.relative_to(ROOT)}")


def build_video() -> None:
    mode = voice_mode()
    if mode == "monolith" and VOICE_SOURCE.is_file():
        print("VIDEO_VOICE=monolith — using ronit-voice-source.m4a time slices (may not match slide copy).")
        build_with_recorded_voice()
    else:
        if mode == "monolith" and not VOICE_SOURCE.is_file():
            print("monolith voice file missing; falling back to per-slide narration.")
        asyncio.run(build_with_slide_narration())


if __name__ == "__main__":
    build_video()
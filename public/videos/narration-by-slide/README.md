# Per-slide voice recordings

Drop **one audio file per slide** here so the overview video narrates exactly what is on screen.

| File | Slide |
|------|--------|
| `01_01-intro.m4a` | Introduction |
| `02_02-experience.m4a` | Experience (employer logos) |
| `03_03-skills.m4a` | Skills |
| `04_04-credentials.m4a` | Credentials |
| `05_05-opensource.m4a` | Open source |
| `06_06-connect.m4a` | Connect |

Read the script in `../SLIDE_NARRATION_SCRIPT.md`, then run:

```bash
npm run generate:profile-video
```

Missing clips use text-to-speech for that slide only. The old single-file `ronit-voice-source.m4a` is **not** used unless you set `VIDEO_VOICE=monolith`.
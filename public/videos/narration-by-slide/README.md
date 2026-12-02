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

Missing clips use paced TTS with the professional script in `../SLIDE_NARRATION_SCRIPT.md`.

**3D presenter mode (default):** your headshot appears in the lower-left while depth-framed slides animate. Record each clip in the same calm, professional tone as your `ronit-voice-source.m4a` sample—then drop files here and run `npm run generate:profile-video`.
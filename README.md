# Demon Core — parallel cloud render

Remotion composition `DemonCore` (720x1280, 30 fps, 2205 frames / 73.48 s) rendered on
GitHub-hosted Linux runners in parallel.

## Pipeline

`.github/workflows/render.yml` (trigger: **Actions → Render Demon Core → Run workflow**):

1. **20 matrix jobs** on `ubuntu-latest`, each rendering an equal slice of frames
   `0–2204` with `--gl=swangle --image-format=jpeg --concurrency=2 --muted`.
2. **npm** and **Remotion browser** (`node_modules/.remotion`) caches.
3. A **stitch** job downloads all chunks, concatenates them with
   `ffmpeg -f concat -safe 0 -i list.txt -c copy`, muxes the voiceover, and uploads
   **`final.mp4`** as an artifact.

## Local

```bash
npm ci
npx remotion compositions      # -> DemonCore
```

Assets live in `public/` (`demon-core-voice.wav`, `demon-core-captions.json`, `demon-core-words.json`).

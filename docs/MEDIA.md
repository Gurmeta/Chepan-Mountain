# Media guide

Add only media we have the right to publish, and record the author and licence of each file.

## Video (FFmpeg)

```bash
# Compress, drop audio for background use, allow playback before the download ends
ffmpeg -i source.mp4 -an -c:v libx264 -preset slow -crf 30 -r 24   -pix_fmt yuv420p -movflags +faststart public/media/clip.mp4

# Poster frame taken at 3 seconds
ffmpeg -ss 3 -i source.mp4 -frames:v 1 -vf "scale=1280:-2" -q:v 4 public/media/clip.jpg
```

## Images

```bash
ffmpeg -i original.jpg -vf "scale=1280:-2:flags=lanczos" -c:v libwebp -quality 82   -compression_level 6 public/media/photo-1280.webp
```

Keep background videos below about 8 MB, give them a poster, and give informative images meaningful `alt` text.

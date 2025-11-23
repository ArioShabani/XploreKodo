# Adding Your Own Video

To use your own video in the AR/VR Demo:

1. Place your video file (MP4 format recommended) in this `public` folder
2. Name it `demo-video.mp4` (or update the filename in App.tsx)
3. The video will be accessible at `/demo-video.mp4`

## Supported Formats
- MP4 (recommended)
- WebM
- OGG

## Recommended Settings
- Resolution: 1280x720 (720p) or 1920x1080 (1080p)
- Codec: H.264
- File size: Keep under 50MB for best performance

## Current Video Source
The demo currently uses a sample video from Google's test video bucket. 
To use your own video, update the `<source>` tag in `App.tsx` (line ~380) to:
```html
<source src="/demo-video.mp4" type="video/mp4" />
```


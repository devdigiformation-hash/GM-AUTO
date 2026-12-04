import os
import glob
import json
import subprocess

VIDEOS = [
    {
        "id": "video_01",
        "pattern": "*repairing_cars_in_work*.mp4",
        "title": "Mechanical Repair & Suspension",
        "approved_duration": 15,
    },
    {
        "id": "video_02",
        "pattern": "*performing_automotive*.mp4",
        "title": "Auto Electrical & Computer Diagnostics",
        "approved_duration": 10,
    },
    {
        "id": "video_03",
        "pattern": "*repairing_car_AC*.mp4",
        "title": "Car AC Repair & Climate Systems",
        "approved_duration": 10,
    },
    {
        "id": "video_04",
        "pattern": "*dent_and_bumper*.mp4",
        "title": "Denting & Bumper Repair",
        "approved_duration": 10,
    },
    {
        "id": "video_05",
        "pattern": "*painting_car*.mp4",
        "title": "Car Painting & Body Finishing",
        "approved_duration": 10,
    },
]

base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out_videos_dir = os.path.join(base_dir, "public", "videos")
out_images_dir = os.path.join(base_dir, "public", "images")
os.makedirs(out_videos_dir, exist_ok=True)
os.makedirs(out_images_dir, exist_ok=True)

manifest = {}

for item in VIDEOS:
    vid_id = item["id"]
    matches = sorted(glob.glob(os.path.join(base_dir, item["pattern"])))
    if not matches:
        raise FileNotFoundError(f"Source MP4 not found for pattern: {item['pattern']}")
    src_mp4 = matches[0]
    dst_mp4 = os.path.join(out_videos_dir, f"{vid_id}.mp4")
    dst_poster = os.path.join(out_images_dir, f"{vid_id}-poster.webp")

    # Probe source
    probe_cmd = [
        "ffprobe", "-v", "quiet", "-print_format", "json",
        "-show_format", "-show_streams", src_mp4
    ]
    src_info = json.loads(subprocess.check_output(probe_cmd, text=True))
    src_v = next(s for s in src_info["streams"] if s["codec_type"] == "video")
    src_fps = src_v.get("r_frame_rate", "24/1")

    # Re-encode silently with H.264 Main@4.1 yuv420p, regular 1s keyframes for instant reset/seek, +faststart
    ff_cmd = [
        "ffmpeg", "-y", "-i", src_mp4,
        "-an",
        "-c:v", "libx264",
        "-profile:v", "main",
        "-level:v", "4.1",
        "-pix_fmt", "yuv420p",
        "-crf", "25",
        "-maxrate", "2200k",
        "-bufsize", "4400k",
        "-preset", "slow",
        "-g", "24",
        "-keyint_min", "24",
        "-sc_threshold", "0",
        "-movflags", "+faststart",
        dst_mp4,
    ]
    print(f"Encoding {vid_id}.mp4 from {os.path.basename(src_mp4)}...")
    subprocess.run(ff_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)

    # Extract fast-loading 1280x720 WebP poster from first frame
    poster_cmd = [
        "ffmpeg", "-y", "-i", src_mp4,
        "-vf", "scale=1280:720",
        "-frames:v", "1",
        "-c:v", "libwebp",
        "-quality", "78",
        dst_poster,
    ]
    subprocess.run(poster_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)

    # Extract an advisory bay preview from last frame of video_01
    if vid_id == "video_01":
        advisory_poster = os.path.join(out_images_dir, "workshop-advisory.webp")
        adv_cmd = [
            "ffmpeg", "-y", "-sseof", "-0.2", "-i", src_mp4,
            "-vf", "scale=1280:720",
            "-frames:v", "1",
            "-c:v", "libwebp",
            "-quality", "78",
            advisory_poster,
        ]
        subprocess.run(adv_cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)

    # Verify encoded output
    out_info = json.loads(subprocess.check_output([
        "ffprobe", "-v", "quiet", "-print_format", "json",
        "-show_format", "-show_streams", dst_mp4
    ], text=True))
    out_v = next(s for s in out_info["streams"] if s["codec_type"] == "video")
    has_audio = any(s["codec_type"] == "audio" for s in out_info["streams"])

    manifest[vid_id] = {
        "id": vid_id,
        "title": item["title"],
        "source": os.path.basename(src_mp4),
        "videoUrl": f"/videos/{vid_id}.mp4",
        "posterUrl": f"/images/{vid_id}-poster.webp",
        "width": int(out_v["width"]),
        "height": int(out_v["height"]),
        "fps": out_v.get("r_frame_rate"),
        "sourceFrames": int(src_v.get("nb_frames", 0)),
        "outputFrames": int(out_v.get("nb_frames", 0)),
        "duration": float(out_info["format"]["duration"]),
        "sizeBytes": int(out_info["format"]["size"]),
        "audioRemoved": not has_audio,
    }
    print(
        f"  -> {vid_id}.mp4: {manifest[vid_id]['width']}x{manifest[vid_id]['height']}, "
        f"{manifest[vid_id]['outputFrames']}/{manifest[vid_id]['sourceFrames']} frames, "
        f"{manifest[vid_id]['duration']:.2f}s, "
        f"{manifest[vid_id]['sizeBytes']/(1024*1024):.2f} MB, audioRemoved={manifest[vid_id]['audioRemoved']}"
    )

manifest_path = os.path.join(out_videos_dir, "manifest.json")
with open(manifest_path, "w", encoding="utf-8") as mf:
    json.dump(manifest, mf, indent=2)

print(f"\nVideo preparation complete. Manifest written to {manifest_path}")

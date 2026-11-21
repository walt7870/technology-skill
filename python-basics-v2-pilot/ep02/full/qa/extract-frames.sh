#!/usr/bin/env bash
set -euo pipefail
ffmpeg -y -v error -ss 19.164 -i output/ep02-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep02/01-opening.jpg
ffmpeg -y -v error -ss 47.736 -i output/ep02-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep02/02-what.jpg
ffmpeg -y -v error -ss 71.688 -i output/ep02-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep02/03-runtime.jpg
ffmpeg -y -v error -ss 96.276 -i output/ep02-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep02/04-easy.jpg
ffmpeg -y -v error -ss 121.644 -i output/ep02-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep02/05-ecosystem.jpg
ffmpeg -y -v error -ss 150.108 -i output/ep02-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep02/06-basics.jpg
ffmpeg -y -v error -ss 175.428 -i output/ep02-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep02/07-ai.jpg
ffmpeg -y -v error -ss 197.628 -i output/ep02-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep02/08-llm.jpg
ffmpeg -y -v error -ss 222.552 -i output/ep02-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep02/09-summary.jpg
ffmpeg -y -v error -ss 253.368 -i output/ep02-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep02/10-why.jpg

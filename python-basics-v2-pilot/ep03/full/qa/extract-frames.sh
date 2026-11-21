#!/usr/bin/env bash
set -euo pipefail
ffmpeg -y -v error -ss 17.724 -i output/ep03-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep03/01-opening.jpg
ffmpeg -y -v error -ss 53.640 -i output/ep03-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep03/02-install.jpg
ffmpeg -y -v error -ss 87.780 -i output/ep03-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep03/03-terminal.jpg
ffmpeg -y -v error -ss 116.568 -i output/ep03-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep03/04-cwd.jpg
ffmpeg -y -v error -ss 142.968 -i output/ep03-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep03/05-project.jpg
ffmpeg -y -v error -ss 168.576 -i output/ep03-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep03/06-app.jpg
ffmpeg -y -v error -ss 195.540 -i output/ep03-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep03/07-venv.jpg
ffmpeg -y -v error -ss 224.520 -i output/ep03-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep03/08-pip.jpg
ffmpeg -y -v error -ss 253.452 -i output/ep03-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep03/09-shape.jpg
ffmpeg -y -v error -ss 284.880 -i output/ep03-full.mp4 -frames:v 1 -q:v 3 qa/frames-ep03/10-conclusion.jpg

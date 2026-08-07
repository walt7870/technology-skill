set -e
ffmpeg -y -v error -ss 16.224 -i output/ep01-full.mp4 -frames:v 1 -q:v 3 qa/frames/01-opening.jpg
ffmpeg -y -v error -ss 48.252 -i output/ep01-full.mp4 -frames:v 1 -q:v 3 qa/frames/02-what.jpg
ffmpeg -y -v error -ss 80.928 -i output/ep01-full.mp4 -frames:v 1 -q:v 3 qa/frames/03-runtime.jpg
ffmpeg -y -v error -ss 118.032 -i output/ep01-full.mp4 -frames:v 1 -q:v 3 qa/frames/04-easy.jpg
ffmpeg -y -v error -ss 165.912 -i output/ep01-full.mp4 -frames:v 1 -q:v 3 qa/frames/05-ecosystem.jpg
ffmpeg -y -v error -ss 218.964 -i output/ep01-full.mp4 -frames:v 1 -q:v 3 qa/frames/06-ai.jpg
ffmpeg -y -v error -ss 266.148 -i output/ep01-full.mp4 -frames:v 1 -q:v 3 qa/frames/07-llm.jpg
ffmpeg -y -v error -ss 308.220 -i output/ep01-full.mp4 -frames:v 1 -q:v 3 qa/frames/08-summary.jpg

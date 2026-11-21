#!/usr/bin/env python3
"""Minimal VAD experiment: print speech intervals from a mono PCM WAV."""

import argparse
import wave

import webrtcvad


def read_frames(path: str, frame_ms: int):
    with wave.open(path, "rb") as audio:
        rate = audio.getframerate()
        channels = audio.getnchannels()
        width = audio.getsampwidth()
        if channels != 1 or width != 2 or rate not in (8000, 16000, 32000, 48000):
            raise ValueError("input must be mono, 16-bit PCM WAV at 8/16/32/48 kHz")
        samples = rate * frame_ms // 1000
        frame_bytes = samples * width
        index = 0
        while True:
            data = audio.readframes(samples)
            if len(data) < frame_bytes:
                break
            yield index * frame_ms, data, rate
            index += 1


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("wav")
    parser.add_argument("--mode", type=int, choices=range(4), default=1)
    parser.add_argument("--frame-ms", type=int, choices=(10, 20, 30), default=20)
    args = parser.parse_args()

    vad = webrtcvad.Vad(args.mode)
    active_start = None
    intervals = []
    last_offset = 0
    for offset_ms, frame, rate in read_frames(args.wav, args.frame_ms):
        last_offset = offset_ms
        speech = vad.is_speech(frame, rate)
        if speech and active_start is None:
            active_start = offset_ms
        if not speech and active_start is not None:
            intervals.append((active_start, offset_ms))
            active_start = None
    if active_start is not None:
        intervals.append((active_start, last_offset + args.frame_ms))

    for start, end in intervals:
        print(f"{start / 1000:.3f}\t{end / 1000:.3f}\t{(end - start) / 1000:.3f}")


if __name__ == "__main__":
    main()

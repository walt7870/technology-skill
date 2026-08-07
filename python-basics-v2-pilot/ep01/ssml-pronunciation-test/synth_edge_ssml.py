import asyncio
import sys
from pathlib import Path
import edge_tts
import edge_tts.communicate as communicate
from edge_tts import SubMaker

async def main(ssml_path, out_base):
    ssml = Path(ssml_path).read_text(encoding='utf8')

    def custom_mkssml(tc, escaped_text):
        return ssml

    communicate.mkssml = custom_mkssml
    comm = edge_tts.Communicate('SSML_PLACEHOLDER', 'zh-CN-YunyangNeural', rate='+0%', pitch='+0Hz')
    # Keep one tiny text chunk so stream sends exactly one SSML request.
    comm.texts = ['x']
    sub = SubMaker()
    mp3 = Path(out_base + '.mp3')
    srt = Path(out_base + '.srt')
    with mp3.open('wb') as f:
        async for chunk in comm.stream():
            if chunk['type'] == 'audio':
                f.write(chunk['data'])
            elif chunk['type'] == 'WordBoundary':
                sub.feed(chunk)
    srt.write_text(sub.get_srt(), encoding='utf8')

asyncio.run(main(sys.argv[1], sys.argv[2]))

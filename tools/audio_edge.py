"""Maakt mp3-bestanden met de neurale stemmen van Microsoft Edge. Leest audio/todo.json: [{key, text, voice}]."""
import asyncio, json, pathlib, sys
import edge_tts

DIR = pathlib.Path(__file__).resolve().parent.parent / 'audio'

async def one(item, sem, fails):
    out = DIR / f"{item['key']}.mp3"
    async with sem:
        for attempt in range(3):
            try:
                await edge_tts.Communicate(item['text'], item['voice'], rate=item.get('rate', '-8%')).save(str(out))
                if out.stat().st_size > 500:
                    return
            except Exception as e:  # netwerk of dienst: opnieuw proberen
                err = e
            await asyncio.sleep(1 + attempt)
        out.unlink(missing_ok=True)
        fails.append(item['key'])

async def main():
    todo = json.loads((DIR / 'todo.json').read_text())
    sem, fails = asyncio.Semaphore(6), []
    await asyncio.gather(*(one(i, sem, fails) for i in todo))
    print(json.dumps(fails))

asyncio.run(main())

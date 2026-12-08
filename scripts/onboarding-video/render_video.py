"""Render a narrated 1080p tutorial from verified live-app captures."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps
import json, subprocess, wave, textwrap, re

ROOT = Path(__file__).resolve().parent
SCENES = json.loads((ROOT/'scenes.json').read_text(encoding='utf-8'))
FONT = Path('C:/Windows/Fonts')
def font(size, bold=False):
    return ImageFont.truetype(str(FONT/('segoeuib.ttf' if bold else 'segoeui.ttf')), size)
NAVY, PAPER, GOLD, MUTED = '#101923', '#f5f3ed', '#d7ab67', '#afbeca'
def wrap(draw, txt, face, maxwidth):
    result=[]
    for para in txt.split('\n'):
        row=''
        for word in para.split():
            candidate=(row+' '+word).strip()
            if row and draw.textlength(candidate,font=face)>maxwidth:
                result.append(row); row=word
            else: row=candidate
        result.append(row)
    return result
def stamp(t, srt=True):
    ms=round(t*1000); h,ms=divmod(ms,3600000); m,ms=divmod(ms,60000); sec,ms=divmod(ms,1000)
    return f'{h:02}:{m:02}:{sec:02}{"," if srt else "."}{ms:03}'

subtitles=[]; chapters=[]; clips=[]; time=0; counter=1; story=[]
for i,s in enumerate(SCENES):
    with wave.open(str(ROOT/f'voice-{i:02}.wav')) as wav:
        length=wav.getnframes()/wav.getframerate()
    duration=round((length+1.0)*30)/30
    canvas=Image.new('RGB',(1920,1080),NAVY); d=ImageDraw.Draw(canvas)
    d.text((52,34),'DEBATE MASTER',font=font(25,True),fill=GOLD)
    d.text((1450,36),'GETTING STARTED  /  WEB',font=font(19),fill=MUTED)
    d.line((52,84,1868,84),fill='#354350',width=1)
    d.text((52,137),s['label'],font=font(18,True),fill=GOLD)
    y=205
    for line in wrap(d,s['title'],font(48,True),365):
        d.text((50,y),line,font=font(48,True),fill=PAPER); y+=61
    d.rectangle((52,y+29,105,y+33),fill=GOLD)
    y+=72
    for line in wrap(d,s['cue'],font(25),345):
        d.text((52,y),line,font=font(25),fill=MUTED); y+=38
    d.text((52,866),f'{i+1:02} / {len(SCENES):02}',font=font(21),fill=GOLD)
    d.text((52,903),'REAL APP WALKTHROUGH',font=font(16),fill=MUTED)
    screen=Image.open(ROOT/s['image']).convert('RGB')
    if s.get('crop'): screen=screen.crop(tuple(s['crop']))
    screen.thumbnail((1390,834),Image.Resampling.LANCZOS)
    x=470+(1390-screen.width)//2; sy=110+(834-screen.height)//2
    canvas.paste(screen,(x,sy))
    d.rectangle((x-1,sy-1,x+screen.width,sy+screen.height),outline='#556371',width=1)
    d.line((52,963,1868,963),fill='#354350',width=1)
    # Full narration captions are also available as a selectable subtitle track.
    frame=ROOT/f'frame-{i:02}.png'; canvas.save(frame)
    words=s['voice'].split(); chunks=[]; row=[]
    for word in words:
        row.append(word)
        if len(' '.join(row))>91 and (word.endswith(('.', '?', ';')) or len(' '.join(row))>115):
            chunks.append(' '.join(row)); row=[]
    if row: chunks.append(' '.join(row))
    caption_total=sum(len(c) for c in chunks); local=0.22
    local_srt=[]
    for c in chunks:
        span=(length-0.22)*len(c)/caption_total
        lines='\n'.join(textwrap.wrap(c,75))
        subtitles.append(f'{counter}\n{stamp(time+local)} --> {stamp(time+local+span)}\n{lines}\n')
        local_srt.append(f'{len(local_srt)+1}\n{stamp(local)} --> {stamp(local+span)}\n{lines}\n')
        counter+=1;local+=span
    (ROOT/f'captions-{i:02}.srt').write_text('\n'.join(local_srt),encoding='utf-8')
    clip=ROOT/f'clip-{i:02}.mp4'; clips.append(clip)
    # A timed gold progress line and gentle fades guide the motion between screens.
    vf=(f"drawbox=x=52:y=950:w=1816:h=3:color=0x354350:t=fill,"
        f"drawbox=x=52:y=950:w='1816*{(i+1)/len(SCENES)}':h=3:color=0xd7ab67:t=fill,"
        f"subtitles=captions-{i:02}.srt:force_style='FontName=Segoe UI,FontSize=11,PrimaryColour=&H00F5F3ED,Outline=0,Shadow=0,MarginV=8,Alignment=2',"
        f"fade=t=in:st=0:d=0.25,fade=t=out:st={duration-0.3}:d=0.3")
    cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-loop','1','-framerate','30','-i',frame.name,
         '-i',f'voice-{i:02}.wav','-vf',vf,'-af','apad=pad_dur=1,afade=t=in:d=0.04,afade=t=out:st='+str(duration-.25)+':d=0.25',
         '-t',str(duration),'-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',
         '-c:a','aac','-b:a','160k','-ar','48000','-ac','2','-movflags','+faststart',clip.name]
    subprocess.run(cmd,cwd=ROOT,check=True)
    chapters.append((round(time*1000),round((time+duration)*1000),s['title'].replace('\n',' ')))
    story.append(f"### {stamp(time,False)[:8]} — {s['title'].replace(chr(10),' ')}\n\n{s['voice']}\n")
    time+=duration
    print(f'Rendered {i+1}/{len(SCENES)}: {duration:.1f}s',flush=True)

(ROOT/'debate-master-onboarding.srt').write_text('\n'.join(subtitles),encoding='utf-8')
(ROOT/'concat.txt').write_text('\n'.join(f"file '{p.name}'" for p in clips),encoding='utf-8')
metadata=';FFMETADATA1\ntitle=Debate Master - Your First Debate\ncomment=Web app walkthrough with synthetic narration and captions. Captured October 8, 2026.\n'
for start,end,title in chapters:
    metadata+=f'[CHAPTER]\nTIMEBASE=1/1000\nSTART={start}\nEND={end}\ntitle={title}\n'
(ROOT/'chapters.ffmeta').write_text(metadata,encoding='utf-8')
subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-f','concat','-safe','0','-i','concat.txt','-i','chapters.ffmeta','-i','debate-master-onboarding.srt','-map','0:v','-map','0:a','-map','2:0','-map_metadata','1','-map_chapters','1','-c','copy','-c:a','aac','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ar','48000','-b:a','160k','-c:s','mov_text','-metadata:s:s:0','language=eng','-movflags','+faststart','debate-master-onboarding.mp4'],cwd=ROOT,check=True)
(ROOT/'tutorial-script.md').write_text('# Debate Master onboarding tutorial\n\n1080p web walkthrough, English synthetic narration, baked captions, selectable English subtitles, and chapter markers. Captured from the deployed web app on October 8, 2026. Android native screens and Google Play installation are not demonstrated.\n\n'+''.join(story),encoding='utf-8')
Image.open(ROOT/'frame-00.png').save(ROOT/'debate-master-onboarding-poster.jpg',quality=90)
print(f'Finished: {time:.2f}s',flush=True)

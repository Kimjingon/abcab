"""Edit only the recorded Sound clips on the actual captured game clock. No synthesized tracks."""
from pathlib import Path
import numpy as np, json, subprocess as sp, functools
p=Path
data=json.loads(p('ch3-score.json').read_text())
data['volume'].update(turnPage=.41,backPage=.39)
sr=48000;frame=1600;n=data['frames']*frame
@functools.lru_cache(maxsize=64)
def clip(key):
 path=p('audio')/(key+'.wav')
 if not path.exists():path=path.with_suffix('.mp3')
 return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',str(path),'-ar',str(sr),'-ac','2','-f','f32le','-']),'<f4').reshape(-1,2)
assert len(set(k for _,k in data['tracks']))>=2,data['tracks']
voices=json.loads(p('audio/voices.json').read_text())
data['ev']=[event for event in data['ev'] if not event[1].endswith('VO') or voices.get(event[1]) is True]
print('Approved lines:',[k for _,k,_ in data['ev'] if k.endswith('VO')])
print('frames',data['frames'],'music',data['tracks'],'events',len(data['ev']))
music=np.zeros((n,2),np.float32);gain=np.ones(n,np.float32)
for f,q in data['quiet']:
 i=f*frame;j=min(n,i+9600);dest=.23/.48 if q else 1
 gain[i:j]=np.linspace(gain[max(0,i-1)],dest,j-i);gain[j:]=dest
points=data['tracks']+[[data['frames'],'']]
for (a,k),(b,_) in zip(points,points[1:]):
 start=a*frame;end=min(n,b*frame+16320);wav=clip(k)
 if k=='river' and points[points.index([a,k])-1][1]=='puzzle':
  offset=(points[points.index([a,k])-1][0]-points[points.index([a,k])-2][0])*frame%len(wav)
  wav=np.roll(wav,-offset,axis=0)
 sample=np.tile(wav,((end-start)//len(wav)+1,1))[:end-start].copy()
 for side in (sample,sample[::-1]):
  d=min(len(side),15000);side[:d]*=np.linspace(0,1,d,dtype=np.float32)[:,None]
 music[start:end]+=sample*.48
fx=np.zeros_like(music);last={}
for t,k,v in data['ev']:
 if t-last.get(k,-5)<dict(step=.13,alert=.19,shot=.085).get(k,.06 if k=='break' else .045):continue
 last[k]=t
 i=round(t*sr);sample=clip(k)[:n-i]
 fx[i:i+len(sample)]+=sample*data['volume'][k]*v*.90
 if k in ('turn','star','crash','finish','down','focusVO','bariVO','retakeVO'):
  voice=k.endswith('VO');quiet=.24 if voice else .40;tail=len(sample) if voice else 5280
  d=min(n-i,tail+13000)
  if voice: print(k,'at',t,'sec')
  gain[i:i+d]=np.minimum(gain[i:i+d],np.interp(np.arange(d),[0,1200,tail,tail+13000],[1,quiet,quiet,1]))
mix=music
mix*=gain[:,None];mix+=fx;mix*=.82
mix*=min(1.7,.92/np.max(abs(mix)))
mix[-24000:]*=np.linspace(1,0,24000)[:,None]
lead=data.get('lead',0)
if lead:mix=np.pad(mix,((lead*frame,0),(0,0)))
print('peak',np.amax(abs(mix)),'rms',np.sqrt((mix**2).mean()))
sp.run(['ffmpeg','-loglevel','error','-y','-i','ch3-picture.mp4','-f','f32le','-ar',str(sr),'-ac','2','-i','pipe:0','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','Starline-Retake-Ch3.mp4'],input=mix.astype('<f4').tobytes(),check=True)

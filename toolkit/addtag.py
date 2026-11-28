import sys,os,wave,json,numpy as np,subprocess
key=sys.argv[1];I=json.load(open(key+'.json'))['intro']
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',os.path.join(os.path.dirname(os.path.abspath(__file__)),'tagline.wav'),'-ar','48000','-ac','1','/tmp/tag48.wav'],check=True)
r=lambda f:np.frombuffer(wave.open(f).readframes(10**9),np.int16).astype(float)/32768
m=r(key+'_mix.wav');t=r('/tmp/tag48.wav');i=int((I+2.2)*48000);n=min(len(t),len(m)-i)
t=t*(.8/np.abs(t).max());m[i:i+n]=m[i:i+n]*.55+t[:n];m*=min(1,.97/np.abs(m).max())
with wave.open(key+'_final.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(48000);w.writeframes((m*32767).astype(np.int16).tobytes())
print('tag at',I+2.2)

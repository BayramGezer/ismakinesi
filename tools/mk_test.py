s=open('/home/claude/ekskavator/index.html').read()
hook="""window.__ex=ex;window.__T=T;window.__dbg={keys,start,to(j,key,target,max,fstop){let i=0;keys[key]=true;const sgn=Math.sign(target-ex[j]);while(i++<max*120&&Math.sign(target-ex[j])===sgn&&!(fstop&&ex.fdig>fstop)){hits.bed=hits.ground=0;step(H);if(i%2==0){T.relax(1);Bed.relax(1)}}keys[key]=false;return i/120},run(sec){for(let i=0;i<sec*120;i++){hits.bed=hits.ground=0;step(H);if(i%2==0){T.relax(1);Bed.relax(1)}}}};
"""
assert s.count("\nrequestAnimationFrame(frame);\n")==1;s=s.replace("\nrequestAnimationFrame(frame);\n","\nrequestAnimationFrame(frame);\n"+hook)
open('/home/claude/ekskavator/test.html','w').write(s)

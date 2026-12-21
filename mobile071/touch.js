const fingers=new Map();
function buttons(){let n=battle.n,a=[['KeyA','◀',101,637,60],['KeyD','▶',237,637,60],['Space','跳跃',918,641,52],['KeyK','闪避',1040,641,52]];if(n)a.push(['KeyJ',n==11?'断刀':'攻击',1180,628,67]);if(n>=3)for(let i=0;i<3;i++)a.push([['KeyU','KeyI','KeyO'][i],['重剑','空冲','回溯'][i],447+i*143,645,49]);return a}
function mobileHUD(){let p=battle.p;for(let [k,name,x,y,r] of buttons()){let j=['KeyU','KeyI','KeyO'].indexOf(k),lost=battle.n===11&&j>=0&&battle.tm>.62*(j+1),cd=j<0?0:[p.heavy,p.air,p.back][j];if(lost&&battle.tm>3.8)continue;let c=lost?'#445365':cd>0?warm:k=='KeyJ'?white:col;dot(x,y,r,keys[k]?'#277590':'#10263bdd');ring(x,y,r,c,keys[k]?4:2);if(keys[k])ring(x,y,r-8,col,2);txt(lost?'×':cd>0?(j==1?'落地':cd.toFixed(1)):name,x,y,k=='KeyJ'?31:25,c,'center',0,700)}}
function pauseButton(){dot(1220,52,35,'#0b213bcc');ring(1220,52,34,'#d2fbffb0');for(let x of [1208,1225])rect(x,39,7,26,white)}
function position(e){let r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
function releaseFinger(id){let k=fingers.get(id);fingers.delete(id);if(k&&![...fingers.values()].includes(k)){keys[k]=false;if(k=='KeyE')hold=0}}
function takeFinger(id,k){if(k===fingers.get(id))return;releaseFinger(id);if(k){fingers.set(id,k);if(!keys[k])press(k)}}
function clearTouches(){for(let id of [...fingers.keys()])releaseFinger(id);keys={};tap={}}
function mobileSuspend(){clearTouches();if(!paused&&['story','fight','hold'].includes(mode))pause()}
function androidBack(){if(mode=='menu'&&page=='main')return;clearTouches();if(mode=='dead'||mode=='end')main();else press('Escape')}
function controlAt(x,y){let b=buttons().find(([k,t,a,v,r])=>hypot(x-a,y-v)<=r+10);return b?b[0]:null}
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();let [x,y]=position(e);try{cv.setPointerCapture(e.pointerId)}catch{}if(paused||['menu','dead','end'].includes(mode)){pointer(e,true);return}if(x>1158&&y<109){clearTouches();pause();return}if(mode=='story'){advance();return}if(mode=='hold'){takeFinger(e.pointerId,'KeyE');return}if(mode=='fight')takeFinger(e.pointerId,controlAt(x,y))});
cv.addEventListener('pointermove',e=>{if(mode!='fight'||paused||!fingers.has(e.pointerId))return;let [x,y]=position(e);takeFinger(e.pointerId,controlAt(x,y))});
for(let type of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(type,e=>releaseFinger(e.pointerId));
cv.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('visibilitychange',()=>{if(document.hidden)mobileSuspend()});window.addEventListener('blur',clearTouches);

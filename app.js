const $=s=>document.querySelector(s);
let seed=20261218;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const P={101:'Logitech MX Master 3S 無線滑鼠',102:'Logitech MX Master 3S 石墨黑',103:'Keychron K2 無線機械鍵盤',104:'Anker 737 140W 充電器',105:'Sony WH-1000XM5 降噪耳機',106:'Samsung T7 1TB 外接 SSD'};
const KW={101:'logitech mx master 3s wireless mouse',102:'logitech mx master 3s graphite mouse',103:'keychron k2 keyboard',104:'anker 737 charger',105:'sony wh-1000xm5 headphones',106:'samsung t7 1tb ssd'};
const IC={101:'🖱️',102:'🖱️',103:'⌨️',104:'🔌',105:'🎧',106:'💾'};
const BASE={101:3290,102:3390,103:2490,104:1990,105:9990,106:3190};
const CAT={},ART={101:['mouse','#64748b'],102:['mouse','#334155'],103:['kb','#0ea5e9'],104:['charger','#1f2937'],105:['headphone','#475569'],106:['ssd','#2563eb']};
[[107,'iPhone 16 128GB 智慧型手機','iphone apple phone 手機 蘋果',27900,'手機平板','phone','#6366f1','📱'],[108,'Samsung Galaxy S25 智慧型手機','samsung galaxy phone 手機 三星',25900,'手機平板','phone','#0ea5e9','📱'],[109,'iPad 10 64GB 平板電腦','ipad apple tablet 平板 蘋果',12900,'手機平板','tablet','#f59e0b','📲'],[110,'Apple Watch SE 智慧手錶','apple watch 手錶 智慧手錶',8990,'手機平板','watch','#ef4444','⌚'],[111,'Nintendo Switch OLED 遊戲主機','nintendo switch game 遊戲 主機 任天堂',9480,'3C 電腦周邊','console','#e60012','🎮'],[112,'Dyson V12 無線吸塵器','dyson vacuum 吸塵器 家電',21900,'家電廚房','vacuum','#a855f7','🧹'],[113,'Philips 氣炸鍋 4.1L','philips airfryer fryer 氣炸鍋 家電 廚房',5490,'家電廚房','fryer','#14b8a6','🍟'],[114,'Nespresso 膠囊咖啡機','nespresso coffee machine 咖啡 咖啡機 家電',4990,'家電廚房','coffee','#b45309','☕'],[115,'Nike Air Max 運動鞋','nike shoes sneakers 運動 鞋 球鞋',4200,'運動戶外','shoe','#f97316','👟'],[116,'Adidas 運動後背包','adidas backpack bag 運動 背包 後背包',1290,'運動戶外','bag','#22c55e','🎒'],[117,'SK-II 青春露 230ml','sk-ii skii essence 保養 美妝 精華',5200,'美妝保養','bottle','#ec4899','🧴'],[118,'La Roche-Posay 防曬乳 50ml','larocheposay sunscreen 防曬 美妝 保養',880,'美妝保養','bottle','#06b6d4','🧴'],[119,'麥香紅茶 24入 箱裝','tea 麥香 紅茶 飲料 食品 飲品',330,'食品飲料','box','#dc2626','🥤'],[120,'Lindt 瑞士蓮巧克力禮盒','lindt chocolate 巧克力 食品 禮盒 零食',690,'食品飲料','box','#92400e','🍫']].forEach(([id,n,kw,b,c,t,col,e])=>{P[id]=n;KW[id]=kw;BASE[id]=b;CAT[id]=c;ART[id]=[t,col];IC[id]=e});
[101,102,103,104,105,106].forEach(i=>CAT[i]='3C 電腦周邊');
const SH={mouse:c=>`<rect x="34" y="12" width="32" height="56" rx="16" fill="${c}"/><line x1="50" y1="12" x2="50" y2="34" stroke="#fff" stroke-width="2"/><rect x="47" y="22" width="6" height="10" rx="3" fill="#fff"/>`,
kb:c=>`<rect x="10" y="22" width="80" height="36" rx="5" fill="${c}"/>`+[0,1,2].map(r=>[...Array(10)].map((_,k)=>`<rect x="${14+k*7.4}" y="${27+r*9}" width="6" height="6" rx="1" fill="#fff" opacity=".85"/>`).join('')).join(''),
charger:c=>`<rect x="32" y="12" width="36" height="44" rx="8" fill="${c}"/><rect x="42" y="56" width="5" height="10" fill="#9ca3af"/><rect x="53" y="56" width="5" height="10" fill="#9ca3af"/><rect x="40" y="24" width="20" height="4" rx="2" fill="#fff" opacity=".6"/>`,
headphone:c=>`<path d="M24 50V40a26 26 0 0 1 52 0v10" fill="none" stroke="${c}" stroke-width="6"/><rect x="18" y="44" width="14" height="22" rx="6" fill="${c}"/><rect x="68" y="44" width="14" height="22" rx="6" fill="${c}"/>`,
ssd:c=>`<rect x="26" y="16" width="48" height="48" rx="8" fill="${c}"/><rect x="34" y="26" width="32" height="6" rx="3" fill="#fff" opacity=".8"/><circle cx="62" cy="54" r="3" fill="#fff"/>`,
phone:c=>`<rect x="34" y="8" width="32" height="64" rx="7" fill="${c}"/><rect x="38" y="14" width="24" height="50" rx="3" fill="#fff" opacity=".9"/><circle cx="50" cy="68" r="1.6" fill="#fff"/>`,
tablet:c=>`<rect x="22" y="12" width="56" height="56" rx="6" fill="${c}"/><rect x="27" y="17" width="46" height="46" rx="2" fill="#fff" opacity=".9"/>`,
watch:c=>`<rect x="40" y="4" width="20" height="14" fill="${c}" opacity=".6"/><rect x="40" y="62" width="20" height="14" fill="${c}" opacity=".6"/><rect x="32" y="18" width="36" height="44" rx="11" fill="${c}"/><rect x="37" y="23" width="26" height="34" rx="7" fill="#fff" opacity=".9"/>`,
console:c=>`<rect x="10" y="26" width="14" height="28" rx="6" fill="${c}"/><rect x="76" y="26" width="14" height="28" rx="6" fill="#00b0ea"/><rect x="24" y="22" width="52" height="36" rx="3" fill="#222"/><rect x="27" y="25" width="46" height="30" fill="#fff" opacity=".85"/>`,
vacuum:c=>`<rect x="44" y="6" width="8" height="46" rx="4" fill="${c}"/><rect x="36" y="48" width="24" height="10" rx="4" fill="#667085"/><rect x="26" y="58" width="48" height="10" rx="5" fill="${c}"/>`,
fryer:c=>`<rect x="24" y="20" width="52" height="46" rx="14" fill="${c}"/><rect x="34" y="29" width="32" height="12" rx="6" fill="#fff" opacity=".85"/><rect x="72" y="40" width="14" height="5" rx="2" fill="#555"/>`,
coffee:c=>`<rect x="30" y="10" width="40" height="56" rx="8" fill="${c}"/><rect x="38" y="18" width="24" height="8" rx="4" fill="#fff" opacity=".6"/><rect x="40" y="48" width="20" height="14" rx="3" fill="#fff"/>`,
shoe:c=>`<path d="M14 54V36Q30 34 38 28L46 36Q62 38 80 48Q88 52 88 58H14Z" fill="${c}"/><rect x="12" y="58" width="78" height="6" rx="3" fill="#e5e7eb"/>`,
bag:c=>`<path d="M38 22a12 12 0 0 1 24 0" fill="none" stroke="${c}" stroke-width="5"/><rect x="26" y="22" width="48" height="48" rx="12" fill="${c}"/><rect x="36" y="44" width="28" height="14" rx="4" fill="#fff" opacity=".75"/>`,
bottle:c=>`<rect x="44" y="5" width="12" height="10" fill="#444"/><rect x="40" y="15" width="20" height="8" rx="2" fill="${c}"/><rect x="34" y="23" width="32" height="48" rx="8" fill="${c}"/><rect x="40" y="38" width="20" height="18" rx="2" fill="#fff" opacity=".85"/>`,
box:c=>`<rect x="20" y="24" width="60" height="44" rx="4" fill="${c}"/><rect x="20" y="24" width="60" height="10" fill="#000" opacity=".15"/><rect x="30" y="42" width="40" height="14" rx="2" fill="#fff" opacity=".85"/>`};
const art=id=>{const[t,c]=ART[id];return`<svg viewBox="0 0 100 80" role="img" aria-label="${P[id]}"><ellipse cx="50" cy="74" rx="30" ry="3" fill="#000" opacity=\".12\"/>${SH[t](c)}</svg>`};
const CATS=['全部',...new Set(Object.values(CAT))];
$('#cats').innerHTML=CATS.map(c=>`<button class="cat${c=='全部'?' on':''}" onclick="pickCat('${c}',this)">${c}</button>`).join('');
function pickCat(c,b){document.querySelectorAll('.cat').forEach(x=>x.classList.toggle('on',x==b));render(ALL.filter(id=>c=='全部'||CAT[id]==c));$('#rs').textContent=''}
const ST=[{id:'A',n:'蝦皮商城',fee:60,th:500,c:{t:'pct',v:.10,min:1000,max:100}},{id:'B',n:'PChome 24h',fee:80,th:1000,c:{t:'fix',v:150,min:3000,max:150}},{id:'C',n:'momo 購物',fee:70,th:800,c:{t:'pct',v:.08,min:2000,max:200}}];
const FAC={A:.97,B:1.02,C:1.0},COL={A:'#ff6b2c',B:'#2563eb',C:'#7c3aed'};
const H={};for(const id in P)for(const s of ST){let a=[],p=BASE[id]*FAC[s.id];for(let d=1;d<=90;d++){p=Math.round(p*(1+(rnd()-.5)*.03)/10)*10;p=Math.min(Math.max(p,BASE[id]*.8),BASE[id]*1.2);a.push({d,p})}H[id+s.id]=a}
const cur=(id,s)=>H[id+s].at(-1).p;
function fp(sub,s){const ship=sub>=s.th?0:s.fee;let disc=0;const c=s.c;if(sub>=c.min)disc=c.t=='pct'?Math.min(sub*c.v,c.max):Math.min(c.v,c.max);disc=Math.round(disc);return{sub,ship,disc,fin:Math.max(0,sub+ship-disc)}}
function msort(a,f){if(a.length<2)return a;const m=a.length>>1,l=msort(a.slice(0,m),f),r=msort(a.slice(m),f),o=[];let i=0,j=0;while(i<l.length&&j<r.length)o.push(f(l[i])<=f(r[j])?l[i++]:r[j++]);return o.concat(l.slice(i),r.slice(j))}
const stats=a=>{const p=a.map(x=>x.p);return{min:Math.min(...p),max:Math.max(...p),avg:Math.round(p.reduce((x,y)=>x+y,0)/p.length)}};
function rec(c,t,prev){if(Math.abs(c-prev)/prev>.12)return['PRICE ALERT','bad','短期價格異常波動'];if(c<=t.min)return['BUY 建議入手','ok','目前價格低於或等於近 90 天最低價'];if(c<=t.min*1.03)return['GOOD DEAL 值得考慮','ok','接近近 90 天最低價'];if(c>t.avg*1.15)return['WAIT 建議觀望','bad','明顯高於近 90 天平均價'];return['NORMAL 價格正常','','價格落在正常區間，可視需求購買']}
function info(id){const rows=msort(ST.map(s=>({s,...fp(cur(id,s.id),s)})),x=>x.fin),b=rows[0],a=H[id+b.s.id],t=stats(a),pct=Math.round((t.avg-b.sub)/t.avg*100),r=rec(b.sub,t,a.at(-2).p);return{rows,b,t,pct,r,a}}
function card(id){const i=info(id),bd=i.r[1]=='ok'?`<span class="bd">${i.pct>0?'低於均價 '+i.pct+'%':'歷史低價'}</span>`:i.r[1]=='bad'?`<span class="bd w">${i.r[0].split(' ')[0]}</span>`:`<span class="bd n">價格正常</span>`;
return`<div class="pc" onclick="detail(${id})">${bd}<div class="ph" style="background:linear-gradient(135deg,#fff,${ART[id][1]}44)">${art(id)}</div><h3>${P[id]}</h3><div class="pr">$${i.b.fin.toLocaleString()}<small>$${i.t.avg.toLocaleString()}</small></div><div class="mu">最低實付 ｜ ${i.b.s.n}</div></div>`}
function render(ids){$('#ga').innerHTML=ids.length?ids.map(card).join(''):'<p class="mu">找不到符合的商品</p>'}
const ALL=Object.keys(P).map(Number);
$('#gd').innerHTML=msort(ALL,id=>-info(id).pct).slice(0,8).map(card).join('');render(ALL);
$('#cps').innerHTML=ST.map(s=>{const c=s.c;return`<div class="cp"><div class="l">${c.t=='pct'?c.v*100+'%<br>OFF':'$'+c.v}</div><div class="r"><b>${s.n}</b><br>滿 $${c.min.toLocaleString()} 可用，最高折 $${c.max}<br><span class="mu">免運門檻 $${s.th.toLocaleString()}｜運費 $${s.fee}</span></div></div>`}).join('');
// inverted index
const INV={};for(const id in KW)for(const w of new Set(KW[id].split(' ')))(INV[w]??=[]).push(+id);
function search(){const ws=$('#q').value.toLowerCase().split(/\s+/).filter(Boolean);let ids=ALL;if(ws.length){ids=null;for(const w of ws){const l=INV[w]||[];ids=ids?ids.filter(x=>l.includes(x)):l}}
$('#rs').textContent=ws.length?`反轉索引命中 ${ids.length} 項`:'';render(ids);$('#all').scrollIntoView()}
const qs=w=>{$('#q').value=w;search()};
function chart(id){const w=600,h=150,ser=ST.map(s=>H[id+s.id]),all=ser.flat().map(x=>x.p),mn=Math.min(...all),mx=Math.max(...all);
return`<svg viewBox="0 0 ${w} ${h}" style="width:100%">${ser.map((a,k)=>`<polyline fill="none" stroke="${COL[ST[k].id]}" stroke-width="2" points="${a.map((e,i)=>(i/89*w).toFixed(1)+','+(h-8-(e.p-mn)/(mx-mn||1)*(h-16)).toFixed(1)).join(' ')}"/>`).join('')}</svg><div class="mu">${ST.map(s=>`<span style="color:${COL[s.id]}">●</span> ${s.n}`).join('　')}　近 90 天</div>`}
function detail(id){const i=info(id);$('#mb').innerHTML=`<div style="display:flex;gap:14px;align-items:center;margin-right:28px"><div style="width:120px;height:96px;flex:none;border-radius:12px;background:linear-gradient(135deg,#fff,${ART[id][1]}44)">${art(id)}</div><h3 style="margin:0 0 4px">${P[id]}</h3></div><p style="margin:0 0 12px">購買建議：<span class="tag ${i.r[1]}">${i.r[0]}</span> <span class="mu">${i.r[2]}</span></p>
<div class="sc"><table><tr><th>排名</th><th>商家</th><th>標價</th><th>運費</th><th>優惠</th><th>實際入手價</th></tr>${i.rows.map((r,k)=>`<tr class="${k?'':'best'}"><td>${k+1}</td><td>${r.s.n}</td><td>${r.sub}</td><td>${r.ship}</td><td>-${r.disc}</td><td>${r.fin}</td></tr>`).join('')}</table></div>
<p style="background:var(--ac2);border-radius:10px;padding:8px 12px;margin:10px 0 4px;font-size:14px"><b>實際入手價</b> = 標價 + 運費 − 優惠（已包含免運與優惠券判斷），並以 <b>Merge Sort</b> 由低到高排序。</p><p class="mu">近 90 天（${i.b.s.n}）：最低 ${i.t.min}／平均 ${i.t.avg}／最高 ${i.t.max}</p>${chart(id)}
<div class="row" style="margin-top:10px"><button class="btn" onclick="add(${id})">加入購物車</button><span class="mu">用 Binary Search 查第</span><input id="dd" type="number" min="1" max="90" value="45" style="width:64px;padding:5px;border-radius:6px;border:1px solid var(--bd);background:var(--bg);color:var(--tx)"><span class="mu">天</span><button class="btn g" onclick="bs(${id},'${i.b.s.id}')">查詢</button><b id="bso"></b></div>${relHTML(id)}`;CUR=id;CTX.last=id;chip();$('#ov').classList.add('on');$('#ov').scrollTop=0}
function bs(id,s){const a=H[id+s],d=+$('#dd').value;let lo=0,hi=89,n=0,r=null;while(lo<=hi){n++;const m=(lo+hi)>>1;if(a[m].d==d){r=a[m].p;break}a[m].d<d?lo=m+1:hi=m-1}$('#bso').textContent=r==null?'找不到':`$${r}（比較 ${n} 次）`}
const cl=()=>{$('#ov').classList.remove('on');CUR=null;chip()};
let CART=[];const add=id=>{if(!CART.includes(id)&&CART.length<8)CART.push(id);$('#cn').textContent=CART.length;openCart()};
function openCart(){CUR=null;chip();$('#mb').innerHTML=`<h3 style="margin:0 28px 8px 0">🛒 購物車</h3>${CART.length?CART.map(id=>`<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--bd);padding:6px 0"><span>${IC[id]} ${P[id]}</span><button class="btn g" onclick="rm(${id})">移除</button></div>`).join('')+'<div class="row" style="margin-top:12px"><button class="btn" onclick="optim()">計算最省買法</button></div><div id="co"></div>':'<p class="mu">購物車是空的，先到商品頁加入商品吧。</p>'}`;$('#ov').classList.add('on')}
const rm=id=>{CART=CART.filter(x=>x!=id);$('#cn').textContent=CART.length;openCart()};
function groups(asg,items){const g={};asg.forEach((s,i)=>(g[s]??=[]).push(items[i]));return g}
function cost(asg,items){const g=groups(asg,items);let t=0;for(const s in g)t+=fp(g[s].reduce((a,i)=>a+cur(i,s),0),ST.find(x=>x.id==s)).fin;return t}
function optim(){const items=CART,n=items.length,ids=ST.map(s=>s.id),minP=items.map(i=>Math.min(...ids.map(s=>cur(i,s)))),maxD=ST.reduce((a,s)=>a+(s.c.t=='pct'?s.c.max:s.c.v),0);let bA=items.map(i=>ids.reduce((m,s)=>cur(i,s)<cur(i,m)?s:m)),best=cost(bA,items),nodes=0,pr=0;
(function dfs(i,asg,sum){nodes++;if(i==n){const c=cost(asg,items);if(c<best){best=c;bA=[...asg]}return}if(sum+minP.slice(i).reduce((a,b)=>a+b,0)-maxD>=best){pr++;return}for(const s of ids){asg.push(s);dfs(i+1,asg,sum+cur(items[i],s));asg.pop()}})(0,[],0);
const sep=items.reduce((a,i)=>a+info(i).b.fin,0),g=groups(bA,items);
$('#co').innerHTML=`<div class="sc" style="margin-top:10px"><table><tr><th>商家</th><th>商品</th><th>小計</th><th>運費</th><th>優惠</th><th>應付</th></tr>${Object.keys(g).map(s=>{const S=ST.find(x=>x.id==s),f=fp(g[s].reduce((a,i)=>a+cur(i,s),0),S);return`<tr><td>${S.n}</td><td>${g[s].map(i=>IC[i]+' '+P[i]).join('<br>')}</td><td>${f.sub}</td><td>${f.ship}</td><td>-${f.disc}</td><td><b>${f.fin}</b></td></tr>`}).join('')}</table></div>
<p><b>最省總花費 $${best.toLocaleString()}</b>${sep>best?`，比各項分開買最低價（$${sep.toLocaleString()}）省 <span class="tag ok">$${(sep-best).toLocaleString()}</span>`:''}</p><p class="mu">Branch and Bound 探索 ${nodes} 個節點、剪枝 ${pr} 次（暴力搜尋需 ${(Math.pow(3,n+1)-1)/2} 個）。</p>`}
// tech
const clean=n=>n.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5\s\-]/g,' ').replace(/\s+/g,' ').trim();
const RULES=[[/mx master 3s.*(graphite|石墨)/,102],[/mx master 3s/,101],[/keychron k2/,103],[/anker.*737/,104],[/sony.*xm5/,105],[/samsung.*t7/,106]];
const RAW=[['A','Logitech MX Master 3S'],['B','Logitech MX Master 3S Wireless Mouse'],['C','LOGITECH  MX Master 3S (無線滑鼠)'],['A','Logitech MX Master 3S Graphite'],['C','Logitech MX Master 3S 石墨黑'],['A','Keychron K2 Keyboard'],['B','KEYCHRON K2 Keyboard!!'],['B','Anker 737 Charger'],['A','Sony WH-1000XM5 Headphones'],['C','Sony WH-1000XM5 Headphones'],['B','Samsung T7 1TB SSD']];
const hash=(k,m)=>{let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))%m;return h};
function runClean(){const T=Array.from({length:8},()=>[]);let dup=0,col=0;
const rows=RAW.map(([s,r])=>{const n=clean(r),id=(RULES.find(x=>x[0].test(n))||[])[1],b=hash(n,8);let st='新增';if(T[b].some(e=>e.k==n)){st='重複';dup++}else{if(T[b].length)col++;T[b].push({k:n,id})}return`<tr><td>${s}</td><td>${r}</td><td>${n}</td><td><b>${id}</b></td><td>${b}</td><td>${st}</td></tr>`}).join('');
$('#to').innerHTML=`<div class="sc"><table><tr><th>通路</th><th>原始名稱</th><th>標準化</th><th>product_id</th><th>雜湊位置</th><th>結果</th></tr>${rows}</table></div><p>重複 ${dup} 筆、雜湊碰撞 ${col} 次（Chaining）。102 石墨黑是不同變體，不與 101 合併。</p><pre>${JSON.stringify(INV).replace(/\],/g,'],\n')}</pre>`}
function runBench(){$('#bb').disabled=true;$('#to').textContent='測試中…';const out=[],sz=[1000,5000,10000,20000,50000,100000];let k=0;
(function step(){if(k==sz.length){const mx=Math.max(...out.map(o=>o.r[0]));$('#to').innerHTML=`<div class="sc"><table><tr><th>筆數</th><th>Linear O(n)</th><th>Binary O(log n)</th><th>Hash O(1)</th><th></th></tr>${out.map(o=>`<tr><td>${o.n.toLocaleString()}</td><td>${o.r[0].toFixed(2)} µs</td><td>${o.r[1].toFixed(3)} µs</td><td>${o.r[2].toFixed(3)} µs</td><td style="min-width:120px"><div class="bar" style="width:${o.r[0]/mx*100}%"></div></td></tr>`).join('')}</table></div><p class="mu">相同資料與查詢，每種方法重複執行至總時間達 30 ms 後取平均。Big-O 為理論趨勢，Benchmark 為實測時間。</p>`;$('#bb').disabled=false;return}
const n=sz[k++],a=Array.from({length:n},()=>Math.floor(rnd()*1e7)).sort((x,y)=>x-y),q=Array.from({length:300},()=>a[Math.floor(rnd()*n)]),m=new Map(a.map((v,i)=>[v,i])),r=[0,0,0];
let SK=0;const tm=f=>{let R=1,t;do{R*=2;const s=performance.now();for(let i=0;i<R;i++)f(q[i%300]);t=performance.now()-s}while(t<30&&R<(1<<24));return t/R*1000};r[0]=tm(v=>{let i=0;while(a[i]!==v)i++;SK+=i});
r[1]=tm(v=>{let lo=0,hi=n-1;while(lo<=hi){const mid=(lo+hi)>>1;if(a[mid]==v){SK+=mid;break}a[mid]<v?lo=mid+1:hi=mid-1}});
r[2]=tm(v=>{SK+=m.get(v)});out.push({n,r});setTimeout(step,0)})()}
function runAgent(){const rows=[103,104,105,106].map(id=>{const i=info(id),prev=i.b.sub,np=Math.round(prev*(1+(rnd()-.55)*.3)/10)*10,r=rec(np,i.t,prev);return`<tr><td>${P[id]}</td><td>${i.b.s.n}</td><td>${prev} → <b>${np}</b></td><td><span class="tag ${r[1]}">${r[0]}</span></td><td>${r[2]}</td></tr>`}).join('');
$('#to').innerHTML=`<p><b>感知</b>收到最新價格 → <b>推論</b>套用規則庫 → <b>行動</b>產生建議 → <b>回饋</b>更新追蹤紀錄</p><div class="sc"><table><tr><th>商品</th><th>商家</th><th>價格變化</th><th>建議</th><th>理由</th></tr>${rows}</table></div>`}
// ===== 相關商品推薦 =====
const BR={101:'Logitech',102:'Logitech',103:'Keychron',104:'Anker',105:'Sony',106:'Samsung',107:'Apple',108:'Samsung',109:'Apple',110:'Apple',111:'Nintendo',112:'Dyson',113:'Philips',114:'Nespresso',115:'Nike',116:'Adidas',117:'SK-II',118:'La Roche-Posay',119:'麥香',120:'Lindt'};
const BF=[['Logitech','Keychron','Anker'],['Apple','Samsung'],['Sony','Samsung','Apple','Nintendo'],['Nike','Adidas'],['Dyson','Philips','Nespresso'],['SK-II','La Roche-Posay'],['麥香','Lindt']];
const ALT=[[101,102],[107,108,109,110],[117,118],[119,120],[113,114]];
const PZ={},pz=id=>PZ[id]??=info(id).b.fin;
function simp(a,b){const c=CAT[a]==CAT[b]?1:0,br=BR[a]==BR[b]?1:BF.some(g=>g.includes(BR[a])&&g.includes(BR[b]))?.5:0,pr=Math.max(0,1-Math.abs(Math.log(pz(a)/pz(b)))/Math.log(4)),al=ALT.some(g=>g.includes(a)&&g.includes(b))?1:0;return{c,br,pr,al,s:Math.round(100*(.35*c+.2*br+.25*pr+.2*al))}}
const related=(id,n=6)=>msort(ALL.filter(x=>x!=id).map(x=>({id:x,...simp(id,x)})),o=>-o.s).slice(0,n);
const tg=o=>[o.c&&'同分類',o.br==1?'同品牌':o.br?'相近品牌':'',o.pr>=.75&&'價格相近',o.al&&'替代商品'].filter(Boolean);
const relHTML=id=>`<div class="rel"><h4>為你推薦的相關商品 <small class="mu">依分類、品牌、價格與替代關係計算</small></h4><div class="rg">${related(id,6).map(o=>`<div class="rc" onclick="detail(${o.id})"><div class="ph" style="background:linear-gradient(135deg,#fff,${ART[o.id][1]}44)">${art(o.id)}</div><b>${P[o.id]}</b><div class="pr">$${pz(o.id).toLocaleString()}</div><div class="mu">相似度 ${o.s}%</div><div class="rt">${tg(o).map(t=>`<i>${t}</i>`).join('')}</div></div>`).join('')}</div></div>`;
// ===== AI 購物助理（以站內商品資料為依據）=====
const AI_ENDPOINT=''; // 選填：你自己的後端網址（API Key 只放在伺服器端）。留空＝使用站內規則式助理
let CUR=null;const CTX={last:null,list:null,hist:[]};
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/\n/g,'<br>');
const M=n=>'$'+n.toLocaleString(),vs=p=>p>0?`低於均價 ${p}%`:p<0?`高於均價 ${-p}%`:'與均價相當';
const D=id=>{const i=info(id);return{id,n:P[id],cat:CAT[id],br:BR[id],fin:i.b.fin,sub:i.b.sub,ship:i.b.ship,disc:i.b.disc,store:i.b.s.n,avg:i.t.avg,min:i.t.min,max:i.t.max,pct:i.pct,rec:i.r,rows:i.rows}};
const G=d=>({name:d.n,category:d.cat,brand:d.br,bestFinalPrice:d.fin,listPrice:d.sub,bestStore:d.store,avg90:d.avg,min90:d.min,max90:d.max,advice:d.rec[0]});
const GEN=new Set(['wireless','mouse','keyboard','phone','headphones','charger','tablet','game','vacuum','coffee','machine','shoes','tea','chocolate','backpack','bag','sunscreen','essence','watch','fryer','airfryer','sneakers']);
const CNK={101:'滑鼠',102:'滑鼠',103:'鍵盤',104:'充電器',105:'耳機',106:'ssd',109:'平板',110:'手錶',111:'主機',112:'吸塵器',113:'氣炸鍋',114:'咖啡機',115:'運動鞋',116:'後背包',117:'青春露',118:'防曬',119:'紅茶',120:'巧克力'};
function findP(t){const sc=ALL.map(id=>[id,KW[id].split(' ').filter(w=>w.length>=3&&/^[a-z0-9\-]+$/.test(w)&&!GEN.has(w)&&t.includes(w)).length+(CNK[id]&&t.includes(CNK[id])?2:0)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]),h=sc.map(x=>x[0]);h.top=sc.filter(x=>x[1]==(sc[0]||[])[1]).map(x=>x[0]);return h}
const CK=[['手機平板',/手機|平板|手錶|phone|ipad/],['3C 電腦周邊',/3c|滑鼠|鍵盤|耳機|充電|ssd|硬碟|電腦|周邊|遊戲/],['家電廚房',/家電|吸塵|氣炸|咖啡|廚房/],['運動戶外',/運動|鞋|背包|戶外/],['美妝保養',/保養|美妝|防曬|精華/],['食品飲料',/食品|飲料|零食|巧克力|紅茶|飲品/]];
const catOf=t=>(CK.find(x=>x[1].test(t))||[])[0];
const budget=t=>{let m=t.match(/(\d+(?:\.\d+)?)\s*萬/);if(m)return Math.round(m[1]*1e4);m=t.match(/(\d[\d,]{2,})/);return m?+m[1].replace(/,/g,''):null};
const tbl=ids=>`<div class="sc"><table><tr><th>商品</th><th>最低實付</th><th>通路</th><th>對比均價</th><th>建議</th></tr>${ids.map(i=>{const d=D(i);return`<tr><td>${d.n}</td><td>${M(d.fin)}</td><td>${d.store}</td><td>${vs(d.pct)}</td><td>${d.rec[0].split(' ')[0]}</td></tr>`}).join('')}</table></div>`;
const need=()=>'請先點開一項商品，或告訴我商品名稱（例如「Sony WH-1000XM5」），我才能依資料回答。';
const NOTE='<br><span class="mu">以上皆為站內模擬資料；資料庫沒有的資訊我不會亂猜。</span>';
function reply(t){
const L=t.toLowerCase(),h=findP(L),has=r=>r.test(L);
let id=h.length?(h.top.includes(CUR)?CUR:h[0]):(CUR??CTX.last);if(h.length)CTX.last=id;
const d=id!=null?D(id):null,cn=catOf(L),bud=budget(L);
if(has(/^(你好|嗨|哈囉|hi|hello)/)&&!has(/買|價|比|推薦/))return'你好！'+(d?`你正在看「${d.n}」。`:'')+'可以問我價格、優惠、值不值得買、更便宜的選擇，或請我比較、依預算推薦。';
if(has(/比較|差異|差別|vs|哪個|哪一個|比一比/)){let ids=h.length>=2?h.slice(0,3):(has(/這些|上面|剛剛/)&&CTX.list?CTX.list:null);
 if(!ids){if(!d)return need();ids=[id,...related(id,3).map(o=>o.id)]}
 CTX.list=ids;return`依實際入手價（含運費與優惠券）比較：${tbl(ids)}最便宜的是「${P[ids.map(D).sort((a,b)=>a.fin-b.fin)[0].id]}」。規格差異不在資料庫中，所以只比較價格與購買時機。`+NOTE}
if(has(/便宜|省錢|替代|其他選擇|平價|划算/)){if(!d)return need();
 const c=related(id,19).map(o=>o.id).filter(x=>CAT[x]==d.cat&&pz(x)<d.fin).slice(0,3),sv=d.rows[d.rows.length-1].fin-d.fin;
 CTX.list=c.length?c:null;return`「${d.n}」目前最便宜的通路是${d.store}，實付 ${M(d.fin)}；選對通路最多可比最貴通路省 ${M(sv)}。<br>`+(c.length?`同分類中價格更低的選擇：${tbl(c)}`:'同分類中沒有比它更便宜的商品了。')+NOTE}
if(has(/值得|該買|要買|入手|買嗎|建議/)){if(!d)return need();
 return`「${d.n}」最低實付 <b>${M(d.fin)}</b>（${d.store}，標價 ${M(d.sub)}）。<br>系統判斷：<span class="tag ${d.rec[1]}">${d.rec[0]}</span> ${d.rec[2]}。<br>近 90 天最低 ${M(d.min)}、平均 ${M(d.avg)}、最高 ${M(d.max)}，目前${vs(d.pct)}。<br><span class="mu">這是依價格規則的判斷，不含使用評價與規格，是否適合你仍需自行確認。</span>`}
if(has(/合理|價格|多少錢|貴|價錢|均價|走勢|價位/)){if(!d)return need();
 return`「${d.n}」各通路實際入手價：<br>${d.rows.map(r=>`${r.s.n}：標價 ${r.sub}＋運費 ${r.ship}−優惠 ${r.disc}＝<b>${r.fin}</b>`).join('<br>')}<br>近 90 天最低 ${M(d.min)}／平均 ${M(d.avg)}／最高 ${M(d.max)}，目前${vs(d.pct)}，判斷為「${d.pct>=5?'價格偏低，合理':d.pct<=-5?'價格偏高':'落在正常區間'}」。`+NOTE}
if(has(/優缺點|優點|缺點|好處|壞處/)){if(!d)return need();
 const cl=ALL.filter(x=>CAT[x]==d.cat).map(pz),pro=[],con=[];
 d.pct>=5&&pro.push(`標價${vs(d.pct)}`);d.sub<=d.min*1.03&&pro.push('接近或達到近 90 天最低價');d.ship==0&&pro.push('最低價通路已達免運');d.disc>0&&pro.push(`可用優惠券折 ${M(d.disc)}`);d.fin==Math.min(...cl)&&pro.push('是同分類中最低實付價');
 d.pct<=-5&&con.push(`標價${vs(d.pct)}`);d.ship>0&&con.push(`需付運費 ${M(d.ship)}`);d.disc==0&&con.push('目前未達優惠券門檻');d.fin==Math.max(...cl)&&con.push('是同分類中價格最高的');(d.max-d.min)/d.min>.2&&con.push('近 90 天價格波動較大');
 return`「${d.n}」依價格資料整理：<br><b>優點</b>：${pro.length?pro.join('、'):'資料中看不出明顯價格優勢'}<br><b>缺點</b>：${con.length?con.join('、'):'資料中看不出明顯價格缺點'}<br><span class="mu">功能、做工與使用評價不在資料庫中，無法評論。</span>`}
if(has(/規格|功能|參數|容量|電池|尺寸|重量|支援|特色|效能/)){if(!d)return need();
 return`很抱歉，資料庫只有「${d.n}」的名稱、分類（${d.cat}）、品牌（${d.br}）、各通路價格、運費與優惠券，<b>沒有詳細規格資料</b>，我不能亂猜。建議查看品牌官網；價格、優惠與購買時機我可以幫你分析。`}
if(has(/優惠|折價|coupon|運費|免運/)){const b=d?`<br>${d.n} 在 ${d.store}：標價 ${M(d.sub)}，運費 ${M(d.ship)}，優惠 −${M(d.disc)}。`:'';
 return'各通路規則：<br>'+ST.map(s=>`${s.n}：運費 $${s.fee}，滿 $${s.th} 免運；${s.c.t=='pct'?s.c.v*100+'% 折扣':'折 $'+s.c.v}（滿 $${s.c.min}，最高折 $${s.c.max}）`).join('<br>')+b}
if(has(/推薦|想買|預算|適合|需要|找|有沒有/)||cn||bud){
 if(cn||bud){let c=ALL.filter(x=>(!cn||CAT[x]==cn)&&(!bud||pz(x)<=bud));
  if(!c.length)return`資料庫中${cn?'「'+cn+'」':''}沒有實付價在 ${M(bud)} 以內的商品。`+(cn?`該分類最低是 ${M(Math.min(...ALL.filter(x=>CAT[x]==cn).map(pz)))}。`:'');
  c=msort(c,x=>-D(x).pct).slice(0,3);CTX.list=c;return`依${cn?'分類「'+cn+'」':''}${bud?' 預算 '+M(bud)+' 以內':''}，並以「相對均價最划算」排序：${tbl(c)}`+NOTE}
 if(d){const c=related(id,3).map(o=>o.id);CTX.list=c;return`與「${d.n}」相關的推薦：${tbl(c)}`+NOTE}
 return'想買什麼類型、預算大約多少？例如「5000 元以內的 3C 商品」。'}
return'我可以回答：商品價格與各通路比較、是否值得買、更便宜的選擇、商品比較、優惠與運費、依預算推薦。資料庫沒有的資訊（如詳細規格）我會直接告訴你。'}
const grounding=()=>{const id=CUR??CTX.last;return JSON.stringify({viewing:id!=null?G(D(id)):null,related:id!=null?related(id,6).map(o=>G(D(o.id))):[],stores:ST.map(s=>({name:s.n,shipping:s.fee,freeShippingOver:s.th,coupon:s.c})),catalog:ALL.map(x=>G(D(x)))})};
async function ask(t){if(AI_ENDPOINT){try{const r=await fetch(AI_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:CTX.hist.slice(-10),context:grounding()})}),j=await r.json();if(j.reply)return esc(j.reply)}catch(e){}}return reply(t)}
function addMsg(r,html){const e=document.createElement('div');e.className='m '+r;e.innerHTML=html;$('#cm').appendChild(e);$('#cm').scrollTop=1e9;return e}
async function ask1(t){toggleChat(true);addMsg('u',esc(t));CTX.hist.push({role:'user',content:t});const w=addMsg('b','…'),h=await ask(t);w.innerHTML=h;CTX.hist.push({role:'assistant',content:h.replace(/<[^>]+>/g,' ')});$('#cm').scrollTop=1e9}
function send(){const v=$('#ci').value.trim();if(v){$('#ci').value='';ask1(v)}return false}
function chip(){$('#cx').textContent=CUR!=null?'目前查看：'+P[CUR]:CTX.last!=null?'最近查看：'+P[CTX.last]:'尚未選擇商品，可先點開商品或直接詢問'}
function toggleChat(on){$('#cw').classList.toggle('on',on);$('#fab').style.display=on?'none':'flex';if(on){chip();if(!$('#cm').children.length)addMsg('b','你好，我是 SmartDeal 購物助理。我會依站內商品資料回答，並知道你正在查看哪一項商品；資料不足時會直接告訴你。')}}
$('#qk').innerHTML=['這款商品值得購買嗎？','有沒有更便宜的選擇？','幫我比較相關商品。','目前價格合理嗎？','這款有什麼優缺點？'].map(q=>`<button type="button" onclick="ask1(this.textContent)">${q}</button>`).join('');chip();
// ===== 技術展示：新增 =====
let TS=101;
const sel=()=>`<div class="row" style="margin-bottom:10px"><span class="mu">基準商品</span><select onchange="TS=+this.value;runRel()" style="padding:6px;border-radius:6px;border:1px solid var(--bd);background:var(--bg);color:var(--tx)">${ALL.map(i=>`<option value="${i}"${i==TS?' selected':''}>${P[i]}</option>`).join('')}</select></div>`;
function runRel(){$('#to').innerHTML=sel()+`<div class="sc"><table><tr><th>排名</th><th>推薦商品</th><th>分類 35%</th><th>品牌 20%</th><th>價格 25%</th><th>替代 20%</th><th>總分</th></tr>${related(TS,6).map((o,k)=>`<tr><td>${k+1}</td><td>${P[o.id]}</td><td>${o.c}</td><td>${o.br}</td><td>${o.pr.toFixed(2)}</td><td>${o.al}</td><td><b>${o.s}</b></td></tr>`).join('')}</table></div><p class="mu">Related Product Recommendation：排除目前商品，計算與其餘 19 項的相似度，以 Merge Sort 由高到低取前 6 名；商品詳細頁使用同一套結果。</p>`}
function runSim(){const g=[101,102,103,104,105,106];$('#to').innerHTML=`<p><b>Product Similarity</b> = 0.35×分類 + 0.20×品牌 + 0.25×價格相近度 + 0.20×替代關係<br><span class="mu">價格相近度 = 1 − |ln(價格A ÷ 價格B)| ÷ ln 4（使用最低實付價）；品牌：相同 1、相近品牌 0.5。</span></p><div class="sc"><table><tr><th></th>${g.map(i=>`<th>${i}</th>`).join('')}</tr>${g.map(a=>`<tr><th>${a}</th>${g.map(b=>`<td>${a==b?'—':simp(a,b).s}</td>`).join('')}</tr>`).join('')}</table></div><p class="mu">${g.map(i=>i+' '+P[i]).join('｜')}</p>`}
function runRule(){$('#to').innerHTML=`<pre>IF 目前價 ≤ 90 天最低價         THEN BUY
IF 目前價 ≤ 90 天最低價 × 1.03  THEN GOOD DEAL
IF 目前價 ＞ 90 天均價 × 1.15    THEN WAIT
IF 價格變動 ＞ 12%              THEN PRICE ALERT
ELSE NORMAL</pre><div class="sc"><table><tr><th>商品</th><th>標價</th><th>90 天最低</th><th>90 天均價</th><th>建議</th><th>理由</th></tr>${ALL.map(id=>{const i=info(id);return`<tr><td>${P[id]}</td><td>${i.b.sub}</td><td>${i.t.min}</td><td>${i.t.avg}</td><td><span class="tag ${i.r[1]}">${i.r[0]}</span></td><td>${i.r[2]}</td></tr>`}).join('')}</table></div><p class="mu">Rule-based Recommendation：AI 助理的「值不值得買」同樣呼叫這組規則。</p>`}
function runAI(){CTX.last??=101;$('#to').innerHTML=`<p><b>AI Shopping Assistant 流程</b>：使用者問題 → 意圖與商品辨識（反轉索引＋目前查看商品＋對話上下文）→ 從商品資料檢索（價格、90 天統計、運費、優惠券、相似商品）→ 依據資料產生回答。</p><ul><li>只引用站內資料；沒有規格資料時會明確說明，不編造價格、規格或優惠。</li><li>預設以瀏覽器內的規則式引擎運作，不需要 API Key，可直接部署在 GitHub Pages。</li><li>設定 <code>AI_ENDPOINT</code> 後，改由你自己的後端串接大型語言模型（API Key 只存在伺服器），並把檢索到的資料當作依據傳入；連線失敗時自動退回站內引擎。</li></ul><div class="row"><button class="btn" onclick="ask1('有沒有更便宜的選擇？')">開啟助理並試問</button></div>`}

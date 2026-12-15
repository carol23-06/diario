// Interfaz del libro del cumpleaños: sobre -> carta -> estantería -> libro del día. (Los textos están en libro.js)
const CSS=`
.lbo{position:fixed;inset:0;z-index:8;overflow:auto;background:radial-gradient(900px 600px at 50% 30%,#4a2430,#1b0f14);color:#3b2a22;display:flex;flex-direction:column;align-items:center;padding:16px 12px 40px}
.lbo *{box-sizing:border-box}
.lbo .x{position:fixed;top:10px;right:12px;z-index:3;background:#0006;color:#fff;border:0;border-radius:20px;padding:6px 14px;cursor:pointer;font:inherit;font-size:14px}
.lbo .sc{width:100%;display:none;flex-direction:column;align-items:center;margin:auto 0;animation:lin0 .8s}.lbo .sc.on{display:flex}@keyframes lin0{from{opacity:0;transform:translateY(14px)}}
.lbo .hint{color:#e8cfa8;font:italic 20px "Cormorant Garamond",Georgia,serif;margin-top:26px;text-align:center;transition:opacity .4s}
.lbtn{background:#e8704a;color:#fff;border:0;border-radius:30px;padding:10px 22px;cursor:pointer;font:inherit;font-size:16px}
.env{position:relative;width:min(84vw,340px);height:min(56vw,226px);cursor:pointer;margin-top:10vh}.env>*{position:absolute;transition:transform 1s ease}
.env .bk0{inset:0;background:#b98f66;border-radius:8px;box-shadow:0 18px 40px #000a}
.env .lt{left:7%;right:7%;top:6%;bottom:8%;background:#fffaf0;border-radius:4px;z-index:1;transition:transform 1s ease .7s}
.env .fr{inset:0;z-index:2;background:#d8b48c;border-radius:8px;clip-path:polygon(0 100%,0 28%,50% 64%,100% 28%,100% 100%)}
.env .fl{left:0;top:0;width:100%;height:64%;background:#c79e73;clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;z-index:3;transition:transform .7s ease,z-index 0s .35s}
.env .sl{left:calc(50% - 22px);top:calc(64% - 30px);font-size:40px;line-height:44px;z-index:4;transition:opacity .4s}
.env.open .fl{transform:rotateX(180deg);z-index:0}.env.open .sl{opacity:0}.env.open .lt{transform:translateY(-62%)}.env.open{animation:envf .5s 2.6s forwards}@keyframes envf{to{opacity:0;transform:scale(.9)}}
.pap{background:#fffaf0;border-radius:6px;box-shadow:0 18px 50px #000a;font-family:"Cormorant Garamond",Georgia,serif;font-size:21px;line-height:1.5;color:#3b2a22}
.pap p{margin:0 0 .85em}.pap h2{font-size:34px;margin:0 0 .5em;color:#9a3b2c;font-weight:600;line-height:1.15}.pap img{width:100%;border-radius:8px;margin:0 0 12px}
.carta{width:min(94vw,620px);padding:28px 26px 10px;margin:34px 0 14px}.carta .lbtn{margin:10px 0 20px}
.stit{font:600 clamp(30px,6vw,44px)/1.1 "Cormorant Garamond",Georgia,serif;color:#e8cb86;margin:30px 0 26px;text-align:center}
.shelf{width:min(96vw,660px);display:flex;flex-direction:column;gap:38px}
.row{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:4px;padding:30px 14px 0;background:linear-gradient(#26140e,#3a2116);border-radius:6px 6px 0 0;box-shadow:inset 0 12px 26px #000a}
.row:after{content:"";position:absolute;left:-8px;right:-8px;bottom:-14px;height:14px;background:linear-gradient(#8a5a33,#5c3a1e);border-radius:3px;box-shadow:0 10px 18px #000a}
.bk{position:relative;flex:1 1 0;min-width:0;max-width:62px;padding:0;border:0;border-radius:3px 3px 0 0;cursor:pointer;color:#f3e3b8;font:600 18px "Cormorant Garamond",Georgia,serif;writing-mode:vertical-rl;display:flex;align-items:center;justify-content:center;transform-origin:bottom center;transition:transform .25s ease,box-shadow .25s,filter .25s;box-shadow:inset -5px 0 7px #0006,inset 3px 0 3px #fff2}
.bk:before,.bk:after{content:"";position:absolute;left:0;right:0;height:5px;background:#e8cb86aa}.bk:before{top:12px}.bk:after{bottom:12px}
.bk:hover,.bk:focus-visible{transform:scale(1.22,1.12) translateY(-6px);z-index:5;filter:brightness(1.2);box-shadow:0 0 0 2px #e8cb86,0 16px 26px #000b;outline:0}
.bk.pick{transform:scale(3,2.2) translateY(-20px);opacity:0;z-index:9;transition:transform .55s ease,opacity .55s ease}
.rdw{width:min(94vw,520px);display:flex;flex-direction:column;align-items:center}
.lpg{width:100%;height:min(72vh,640px);overflow:auto;padding:26px 24px;transform-origin:left center;transition:transform .3s ease,opacity .3s}.lpg.out{transform:perspective(1400px) rotateY(calc(var(--d)*-80deg));opacity:.15}.lpg.in{animation:fin .35s ease}@keyframes fin{from{transform:perspective(1400px) rotateY(calc(var(--d)*80deg));opacity:.15}}
.lpg .sub{color:#9a7a5a;font-size:16px;letter-spacing:.12em;text-transform:uppercase;margin:-6px 0 12px}
.nav{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;margin-top:14px}.nav button{background:#ffffff1a;color:#fff;border:0;border-radius:30px;padding:8px 16px;cursor:pointer;font:inherit;font-size:15px}.nav button:disabled{opacity:.25;cursor:default}
`;
const COL=["#7a2e35","#2f5a4a","#2c4a6e","#8a5a2b","#5a3a6b","#a2453a","#3b5f66"],ALT=[168,192,178,204,186,172,198];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const P=t=>String(t||"").split("\n").filter(x=>x.trim()).map(x=>`<p>${esc(x)}</p>`).join("");
export function abrirLibro(el,LIBRO,onClose){
  if(!document.getElementById("lbcss")){const st=document.createElement("style");st.id="lbcss";st.textContent=CSS;document.head.appendChild(st)}
  const L=LIBRO.carta.split("\n").filter(x=>x.trim()),D=LIBRO.dias,N=D.length,nr=Math.ceil(N/7),per=Math.ceil(N/nr);
  const book=(d,i)=>`<button class="bk" data-i="${i}" title="${esc(d.sub||d.t)}" aria-label="${esc(d.t)}" style="height:${ALT[(i*3)%7]}px;background:${COL[i%7]}">${esc(d.t)}</button>`;
  const rows=[];for(let i=0;i<N;i+=per)rows.push(`<div class="row">${D.slice(i,i+per).map((d,k)=>book(d,i+k)).join("")}</div>`);
  el.innerHTML=`<div class="lbo" id="lib"><button class="x" id="lx">✕ Cerrar</button>
  <div class="sc on" id="s1"><div class="env" id="env"><div class="bk0"></div><div class="lt"></div><div class="fr"></div><div class="fl"></div><div class="sl">❤️</div></div><div class="hint" id="h1">Toca el sobre para abrirlo</div></div>
  <div class="sc" id="s2"><div class="pap carta"><h2>${esc(L[0])}</h2>${P(L.slice(1).join("\n"))}<div style="text-align:center"><button class="lbtn" id="tolib">Ir a la biblioteca 📚</button></div></div></div>
  <div class="sc" id="s3"><div class="stit">${esc(LIBRO.biblioteca||"Tu biblioteca")}</div><div class="shelf">${rows.join("")}</div><div class="hint">Elige un libro</div></div>
  <div class="sc" id="s4"><div class="rdw"><div class="pap lpg" id="pg"></div><div class="nav"><button id="pv"></button><button id="sh">📚 Biblioteca</button><button id="nx"></button></div></div></div></div>`;
  const q=s=>el.querySelector(s),show=id=>{el.querySelectorAll(".sc").forEach(n=>n.classList.toggle("on",n.id===id));q("#lib").scrollTop=0};
  let cur=0,busy=false;
  const draw=()=>{const d=D[cur],pg=q("#pg");
    pg.innerHTML=`<h2>${esc(d.t)}</h2>${d.sub?`<div class="sub">${esc(d.sub)}</div>`:""}${d.img?`<img src="${esc(d.img)}" alt="">`:""}${P(d.txt)}`;pg.scrollTop=0;
    const pv=q("#pv"),nx=q("#nx");pv.disabled=cur===0;nx.disabled=cur===N-1;pv.textContent=cur>0?"← "+D[cur-1].t:"←";nx.textContent=cur<N-1?D[cur+1].t+" →":"→"};
  const go=n=>{if(busy||n<0||n>=N||n===cur)return;busy=true;const pg=q("#pg");pg.style.setProperty("--d",n>cur?1:-1);pg.classList.add("out");
    setTimeout(()=>{cur=n;draw();pg.classList.remove("out");pg.classList.add("in");setTimeout(()=>{pg.classList.remove("in");busy=false},350)},300)};
  q("#env").onclick=()=>{const e=q("#env");if(e.classList.contains("open"))return;e.classList.add("open");q("#h1").style.opacity=0;setTimeout(()=>show("s2"),3100)};
  q("#tolib").onclick=()=>show("s3");
  el.querySelectorAll(".bk").forEach(b=>b.onclick=()=>{b.classList.add("pick");setTimeout(()=>{b.classList.remove("pick");cur=+b.dataset.i;draw();show("s4")},500)});
  q("#sh").onclick=()=>show("s3");q("#pv").onclick=()=>go(cur-1);q("#nx").onclick=()=>go(cur+1);
  let sx=0;const pg=q("#pg");pg.ontouchstart=e=>{sx=e.touches[0].clientX};pg.ontouchend=e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>70)go(cur+(dx<0?1:-1))};
  q("#lx").onclick=()=>onClose&&onClose();
}

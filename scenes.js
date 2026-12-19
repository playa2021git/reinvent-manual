// These examples use local values only. No camera, radio, or USB permission.
const jump = document.querySelector('.jump');
for(const [id,name] of Object.entries({steps:'制作手順',devices:'部品選び',usb:'USB接続',workbench:'動かせる作品例',drawing:'構想図',testing:'実験',help:'Gemを選ぶ',evaluation:'評価',finish:'保存チェック'})){
  const a=document.createElement('a');
  a.href='#'+id;
  a.textContent=name;
  jump.querySelector('div').append(a);
}
document.addEventListener('click',e=>{if(!e.target.closest('.jump summary'))jump.open=false});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&jump.open){jump.open=false;jump.querySelector('summary').focus()}
});

const patterns={
  heart:'0101011111111110111000100',moon:'0011001100011000110100110',
  yes:'0000000001000101010001000',no:'1000101010001000101010001',all:'1'.repeat(25)
};
const board=(x,y)=>`<g transform="translate(${x} ${y}) scale(.43)">
  <image href="assets/board.svg#flat" x="-162" y="-103" width="720" height="530"/>
  <g class="lights">${Array.from({length:25},(_,i)=>`<rect x="${132+i%5*30}" y="${79+Math.floor(i/5)*31}" rx="3" width="16" height="22"/>`).join('')}</g></g>`;
const scenes={
  light:{
    label:'引き出しの中の明るさ',max:100,start:72,
    art:`<path fill="#edaf69" d="M22 62L75 26H230L180 62Z"/><path fill="#b97046" d="M180 62L230 26V153L180 192Z"/>
    <rect x="22" y="62" width="158" height="130" fill="#ffc780" rx="4"/><rect x="32" y="72" width="138" height="64" fill="#683c35"/>
    <path stroke="#9d5d44" stroke-width="3" d="M32 145h138v38H32z" fill="#f2ab60"/>
    <g class="object"><path d="M32 72h138l-38 31H-6Z" fill="#a5633e"/><rect x="-6" y="103" width="138" height="59" rx="5" fill="#ffdf9d"/><path d="M45 131h36" stroke="#513a3a" stroke-linecap="round" stroke-width="8"/></g>
    <circle cx="208" cy="40" r="21" fill="#ffdc51" class="sunlight"/>`,
    update(v,svg){
      svg.querySelector('.object').setAttribute('transform',`translate(${38-v*.38} ${-31+v*.31})`);
      svg.querySelector('.sunlight').style.opacity=v/100;
      return [v+' / 100',v>50?'50を超えた → 点灯':'50以下 → 消灯','heart',Number(v>50)];
    }
  },
  ai:{
    label:'カメラに映る持ち物',max:1,start:1,
    art:`<rect x="27" y="29" width="192" height="160" rx="18" fill="#254663" stroke="#7cbded" stroke-width="4"/>
    <circle cx="123" cy="42" r="5" fill="#5affd8"/><g class="object" transform="rotate(-12 120 105)">
    <rect x="83" y="64" width="81" height="99" rx="5" fill="#fff5dd"/><rect x="78" y="58" width="85" height="99" rx="6" fill="#ffcb49"/>
    <path d="M92 59v96M103 84h46M103 95h32" stroke="#764825" stroke-width="4"/></g>
    <path class="scanner" d="M40 108H206" stroke="#59ffdb" stroke-width="4"/>`,
    update(v,svg){svg.querySelector('.object').style.opacity=v;return [v?'ノートあり':'ノートなし',v?'「あり」→ ✓ を表示':'「なし」→ × を表示',v?'yes':'no',1]}
  },
  scale:{
    label:'風袋引き後の水の重さ',max:300,start:200,
    art:`<rect x="20" y="151" width="211" height="47" rx="14" fill="#ffcf51"/><rect x="12" y="140" width="226" height="18" rx="8" fill="#faf6e8"/>
    <path d="M178 46Q249 47 181 106" stroke="#b3dffb" stroke-width="10" fill="none"/>
    <rect class="object" x="71" width="107" fill="#40c8fe" rx="5"/>
    <rect x="68" y="18" width="113" height="120" rx="9" fill="#91dfff33" stroke="#b6eeff" stroke-width="5"/>
    <path d="M72 46h33M72 75h20M72 104h33" stroke="white" stroke-width="4"/>
    <rect x="74" y="164" width="100" height="28" rx="6" fill="#162641"/><text class="grams" x="124" y="185" text-anchor="middle" fill="#65ffcd" font-size="20"/>`,
    update(v,svg){
      const fill=svg.querySelector('.object');
      fill.setAttribute('height',v/3);fill.setAttribute('y',136-v/3);
      svg.querySelector('.grams').textContent=v+' g';
      return [v+' g',v>=200?'200 g以上 → 月を表示':'200 g未満 → 消灯','moon',Number(v>=200)];
    }
  },
  radio:{
    label:'送信側 A の傾き',max:80,start:30,
    art:`<g class="object">${board(38,38)}</g>`,
    update(v,svg){
      svg.querySelector('.object').setAttribute('transform',`rotate(${v} 124 108)`);
      const level=Math.min(100,Math.round(v*100/60));
      return [v+'°','受信側 B の明るさ '+level+'%','all',level/100];
    }
  }
};
function showDemo(key){
  const host=document.querySelector('.experiment'),spec=scenes[key];
  host.innerHTML=`<svg aria-hidden="true" viewBox="0 -10 540 240">${spec.art}
    <path class="pulse-wire" d="M250 108h76" fill="none" stroke="#5ff6ce" stroke-width="5" stroke-dasharray="10 8"/>
    <path d="M312 94l15 14-15 14" fill="none" stroke="#5ff6ce" stroke-width="5"/>
    <g class="receiver">${board(351,38)}</g></svg>
    <div><b>動かしてみよう　<span>体験用の模型</span></b>
    <label for="sample-input">${spec.label}</label>
    <output for="sample-input"></output>
    <input id="sample-input" type="range" min="0" max="${spec.max}" value="${spec.start}">
    <strong></strong></div>`;
  const input=host.querySelector('input');
  function refresh(){
    const [value,result,pattern,level]=spec.update(+input.value,host);
    host.querySelector('output').textContent=value;
    host.querySelector('strong').textContent=result;
    input.setAttribute('aria-valuetext',value+'、'+result);
    host.querySelectorAll('.receiver rect').forEach((r,i)=>{
      r.style.fill=patterns[pattern][i]==='1'&&level?`rgb(${58+197*level},${64+21*level},84)`:'#3a4054';
      r.style.filter=patterns[pattern][i]==='1'&&level?`drop-shadow(0 0 9px rgba(255,35,45,${level}))`:'';
    });
  }
  input.addEventListener('input',refresh);
  refresh();
}
document.addEventListener('demo',e=>showDemo(e.detail));
showDemo('light');

function progress(){
  const total=checks.length,done=checks.filter(c=>c.checked).length;
  document.querySelector('#finish').classList.toggle('complete',done===total);
  document.querySelector('#done-count').textContent=done===total?'確認完了！':done+' / '+total+' 項目';
  document.querySelector('.check-progress').style.setProperty('--progress',done/total*100+'%');
}
checks.forEach(c=>c.addEventListener('change',progress));
progress();

// A three-frame storyboard for the experiment video. Students control the pace.
const film=document.querySelector('#film-board');
film.innerHTML=board(277,44);
const captions=['① ノートを映す','② 画像を「あり」と判定','③ 基板に ✓ を表示'];
let frame=0;
function drawFrame(){
  document.querySelector('.classify').style.opacity=frame>=1?1:0;
  film.querySelectorAll('rect').forEach((r,i)=>r.style.fill=frame===2&&patterns.yes[i]==='1'?'#ff534e':'#424a60');
  document.querySelector('#caption').textContent=captions[frame];
  document.querySelector('#next-frame').textContent=frame===2?'もう一度見る ↻':'次のコマへ →';
}
document.querySelector('#next-frame').addEventListener('click',()=>{
  frame=(frame+1)%3;
  drawFrame();
});
drawFrame();

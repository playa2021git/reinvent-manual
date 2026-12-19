// Only visitors entering from the public portfolio use the portable AI instructions.
const fromPortfolio = new URLSearchParams(location.search).get('via') === 'lab';
function portfolioLinks(root){
  if(!fromPortfolio)return;
  for(const link of root.querySelectorAll('a[href^="https://playa2021git.github.io/"]')){
    const url = new URL(link.href);
    if(['/reinvent-device-guide/','/block2script-prompt-builder/','/reinvent-manual/'].includes(url.pathname)){
      url.searchParams.set('via','lab');
      link.href=url.href;
    }
  }
}
portfolioLinks(document);
if(fromPortfolio){
  const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walk.nextNode()){
    const node=walk.currentNode;
    if(!node.parentElement.closest('script,style,textarea,code')&&node.data.includes('Gem')){
      node.data=node.data.replace(/専用Gem|Gem(?!ini)/g,'AI');
    }
  }
  const roles=['coach','idea','code','program'];
  document.querySelectorAll('.gem-link').forEach((link,i)=>{
    link.href='https://playa2021git.github.io/tech-education-lab/skills/#'+roles[i];
    link.textContent=link.textContent.replace('を開く','の指示文');
  });
  document.querySelector('.gem-intro').textContent='使いたいAIの指示文をコピーして、スキル作成画面やチャットに貼り付けます。続けて自分の相談内容を入力してください。';
}

function gemLink(index) {
  const link=document.querySelectorAll('.gem-link')[index].cloneNode(true);
  link.removeAttribute('class');
  return link.outerHTML;
}
const steps=[
{title:'困りごとを見つける',goal:'「誰が・いつ・何に困るか」を具体的にする。',tasks:['自分や身近な人の生活から、困る場面を3つ書く。','ひとつ選び、本人に聞いたり様子を観察したりする。自分の困りごとでもOK。','今の解決方法や似た製品を調べ、何が足りないかを考える。'],output:'「○○さんが、○○のとき、○○に困る。今は○○しているが、○○が足りない」というメモ。',help:'思いつかなければ、「忘れる・気づかない・面倒」の場面から。友達や家族にも相談してみよう。<br>'+gemLink(0)},
{title:'製品と部品を考える',goal:'困りごとと、入力・判断・出力を結びつける。',tasks:['「○○を感知したら、○○する」と中心の働きを一文にする。','デバイスガイドから、入力に使うセンサと出力に使う部品を選び、理由を書く。内蔵センサやLEDでもOK。','人・置く場所・大きさ・電源・使い方がわかる図を描く。手描きでもAIでも、実際の案と合っているか確かめる。'],output:'製品の使用場面の図、部品名と数、選んだ理由。',help:'一覧にない機材は用意されません。代わりの方法を先生に確認しよう。図にするときはこちら。<br>'+gemLink(1),link:'https://playa2021git.github.io/reinvent-device-guide/',label:'使えるデバイスを見る'},
{
  title:'つくって、動かす',
  goal:'再発明のプログラムは、主に<a href="https://playa2021git.github.io/block2script-v3/" target="_blank" rel="noopener">Block2Script V3 ↗</a>で開発します。',
  tasks:[
    '<a href="https://playa2021git.github.io/block2script-prompt-builder/" target="_blank" rel="noopener">プロンプトメーカー ↗</a>を開き、「何を作りたい？」から、目的・部品・動作条件を入力する。無線の役割や音の長さは動作条件に書き、「指示文をつくる」→「指示文をコピー」を押す。',
    gemLink(2)+'<br>指示文を貼り、生成されたBlock2Script用のコードをコピーする。',
    '<a href="https://playa2021git.github.io/block2script-v3/" target="_blank" rel="noopener">Block2Script V3 ↗</a> のScript欄にコードだけを貼り、「検証」→「Scratchへ反映」。まず「仮想のみ」で試す。',
    '実機は先生と共通HEX 1.0.3を確認し、PCとmicro:bit V2をUSB接続。「USB 設定」で「実機同期中」を確かめて緑の旗を押す。無線は両方のグループ番号を合わせて両方で開始する。',
    'センサの値、出力する部品の動き、両方をつなぐ条件の順に確かめる。Teachable Machineを使う場合は、Classごとに意図した出力になるか試す。',
    '反映した作品に名前を付け、.sb3で保存する。学習モデルを公開するときは先生に確認し、モデルURLを指定の場所に記録する。'
  ],
  output:'接続した試作品、保存したプログラム、モデルURL（使用した場合）。',
  help:'予想と違うときは、試した条件・予想・結果を先生やコードメーカーV3に伝えよう。未反映のScriptは作品に含まれないので「コードを保存」で別に残そう。',
  link:'https://playa2021git.github.io/reinvent-device-guide/',label:'デバイスガイドを開く'
},
{title:'試して、よくする',goal:'目的に合う動作を確かめ、結果から改善する。',tasks:['「どんな入力で、どう動けば成功か」を先に決める。','実際の使用場面を想定して試し、条件と結果を記録する。明るさや距離などを変えたときも確認する。','うまくいったこと・いかなかったことと原因を考える。必要な改良を加え、もう一度試す。','入力と反応が両方見える動画を撮る。撮影する人には許可を取る。'],output:'動作動画と「条件／予想／結果／考察・改良」の記録。',help:'失敗を無理に作る必要はありません。意図どおりなら、どんな条件で確認したかを書こう。動かない部分も隠さず、できた部分と分けて記録します。'},
{title:'製品の価値を整理する',goal:'何を解決できたか、根拠と限界を説明する。',tasks:['困りごとに対して、試作品がどこまで役立つかを動画や実験結果と結びつける。','部品名・数量を整理する。価格ガイド配布後に単価と合計を記入し、ケース・電源など含めた物を明記する。','今回できた機能と今後の案を分ける。一覧にない部品を使う将来案も、考察として書いてOK。'],output:'うまくいったこと、残る課題、改善案、1台分の部品代の概算。',help:'価格ガイドは後日配布予定です。今は部品名と数量を残しておこう。AIが出した価格は、そのまま確定情報にしないでください。'},
{title:'伝わる発表にする',goal:'聞き手が、製品が役立つ理由を納得できる発表にする。',tasks:['先生のスライドテンプレートに沿って内容を整理する。',gemLink(3)+'<br>完成したコードを渡し、「このプログラムが何を受け取り、どう判断し、何を動かすか」を示す解説図を作る。',
'解説図の条件と動作を自分のコード・実機の結果と照らし合わせ、違うところを直す。発表スライドに図と動作動画を載せ、誰にどう役立つかを説明する。','技術の選定理由、結果の分析、改良と残る課題を説明する。','「なぜその部品？」「うまくいかなかったことと対処は？」に答えられるか確認する。'],output:'指定テンプレートに沿った発表スライド。',help:'話し方の上手さだけで決まりません。図・動画・記録で根拠を伝えよう。テンプレートの詳細項目は原本確認後に反映します。',link:'https://docs.google.com/presentation/d/1FRSO_PMLDYnaBy1WB1jjiMz7o4ItDdiAOTSiTwyecWs/edit',label:'発表テンプレートを開く'}
];
const developmentScreens = [
  {image:'prompt', label:'① 指示文をコピー', caption:'ステップ6で指示文を作り、結果欄の右上にある「指示文をコピー」を押します。'},
  {image:'gem', label:'② Gemに貼り付け', caption:'コードメーカーV3を開き、入力欄に Ctrl + V で貼り付けてから送信します。画像は未ログインのGeminiで貼り付けを再現したものです。'},
  {image:'block2script', label:'③ 検証して実行', caption:'右側のScript欄に生成コードを貼り、「検証」→「Scratchへ反映」。中央上部の緑の旗で実行します。画面はハートと音の例です。'}
];

const dialog = document.querySelector('#step-dialog');
const stepTitle = document.querySelector('#step-title');
if(fromPortfolio){
  developmentScreens[1].label='② AIに貼り付け';
  developmentScreens[1].caption='公開用のコードメーカーV3の指示文を設定してから、作品の指示文を貼り付けます。';
}
const stepContent = document.querySelector('#dialog-content');
const previousStep = document.querySelector('#previous-step');
const nextStep = document.querySelector('#next-step');
let currentStep = 0;

function showStep(index) {
  const step = steps[index];
  currentStep = index;
  document.querySelector('#step-position').textContent = `STEP ${String(index + 1).padStart(2, '0')} / ${steps.length}`;
  stepTitle.textContent = step.title;
  stepContent.innerHTML = `
    <div class="step-instructions"><p class="step-goal">${step.goal}</p>
    <h3>やること</h3>
    <ol>${step.tasks.map(task => `<li>${task}</li>`).join('')}</ol>
    <div class="output"><b>ここまでできたら残すもの</b><p>${step.output}</p></div>
    <h3>困ったときは</h3><p>${step.help}</p>
    ${step.link ? `<a href="${step.link}" target="_blank" rel="noopener">${step.label} ↗</a>` : ''}</div>
  `;
  portfolioLinks(stepContent);
  if (index === 2) {
    stepContent.insertAdjacentHTML('afterbegin', `
      <aside class="development-screens" aria-label="操作画面">
        <div class="screen-buttons" role="group" aria-label="見る画面を選ぶ">
          ${developmentScreens.map(({label}, i) => `<button type="button" data-screen="${i}" aria-pressed="${i === 0}">${label}</button>`).join('')}
        </div>
        ${developmentScreens.map(({image, label, caption}, i) => `
          <figure ${i ? 'hidden' : ''}>
            <a href="assets/guide-${image}.jpg" target="_blank" rel="noopener" aria-label="${label}の画像を拡大（別タブ）">
              <img src="assets/guide-${image}.jpg" width="1366" height="768" alt="${label}の操作画面">
            </a>
            <figcaption>${caption} 画像をクリックすると拡大できます。</figcaption>
          </figure>
        `).join('')}
      </aside>`);
    const screens = stepContent.querySelector('.development-screens');
    const screenButtons = [...screens.querySelectorAll('button')];
    const figures = [...screens.querySelectorAll('figure')];
    screenButtons.forEach((button, selected) => button.addEventListener('click', () => {
      screenButtons.forEach((item, i) => {
        item.setAttribute('aria-pressed', String(i === selected));
        figures[i].hidden = i !== selected;
      });
    }));
  }
  stepContent.classList.toggle('with-screens', index === 2);
  dialog.classList.toggle('with-screens', index === 2);
  previousStep.disabled = index === 0;
  nextStep.textContent = index === steps.length - 1 ? '閉じる' : '次の手順 →';
  if (!dialog.open) dialog.showModal();
  stepContent.scrollTop = 0;
  stepTitle.focus({preventScroll: true});
}

document.querySelectorAll('[data-step]').forEach(button => {
  button.addEventListener('click', () => showStep(Number(button.dataset.step)));
});
previousStep.addEventListener('click', () => showStep(currentStep - 1));
nextStep.addEventListener('click', () => {
  if (currentStep === steps.length - 1) dialog.close();
  else showStep(currentStep + 1);
});
document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
const checks=[...document.querySelectorAll('[data-save]')];checks.forEach(c=>{try{c.checked=localStorage.getItem('reinvent-'+c.dataset.save)==='true'}catch{}c.addEventListener('change',()=>{try{localStorage.setItem('reinvent-'+c.dataset.save,c.checked)}catch{}})});document.querySelector('#reset-checks').addEventListener('click',()=>checks.forEach(c=>{c.checked=false;c.dispatchEvent(new Event('change'))}));
if('IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.step-card,.section-heading,.flow,.eval-grid article').forEach(el=>{el.classList.add('reveal');obs.observe(el)})}

const examples={
scale:{story:'コップに入れた水が200gに達したら、月を光らせたい。',input:['INPUT','容器の重さを引く','重量センサの接続を確かめ、空のコップを置いて風袋引き。水を少しずつ入れる。'],decision:['PROCESS','200g以上？','重さが200g未満かどうかを調べ、その結果を「ではない」で反転する。'],output:['OUTPUT','月を表示する','200g以上なら月を表示。200g未満や未接続のときは消灯する。'],verify:'仮想基板で199gと200gを試そう。水を使う前に先生と相談し、基板がぬれないようにしよう。'},
radio:{story:'手元の基板の傾きで、離れた場所のライトを操作したい。',input:['INPUT','Aの傾きを測る','送信側で前後と左右の角度を読み、大きく傾いた方の角度の絶対値を使う。'],decision:['PROCESS','無線で数値を送る','同じグループのBへ角度を送る。Bでは0°で0%、30°で50%、60°以上で100%に変換する。'],output:['OUTPUT','Bで明るさを変える','受信側で25個のLEDの明るさを調節。通信が途切れたときの消灯も考えよう。'],verify:'実機は2台のPCを使用。傾ける方向を変え、グループが同じ場合と違う場合で結果を比べよう。'},

light:{story:'困りごと：引き出しが開いたことに気づけない。まずは「開いたら知らせる」機能を試す。',input:['☀ INPUT','明るさを調べる','micro:bitのLEDを利用する明るさセンサで、引き出しの中の値を読む。外付けのセンサは不要。'],decision:['▦ PROCESS','値と条件を比べる','実験で決めた明るさを超えたら「開いた」と判断する。模型では50を境にする。'],output:['✦ OUTPUT','LEDで知らせる','開いたときにLEDを表示し、閉じたら消す。'],verify:'動作確認：閉じたときと開いたときで値を比べ、LEDの表示が変わるか試す。暗い部屋ではどうなるかも確かめよう。LEDが見える設置場所や、開閉の検知と侵入防止の違いも考えよう。'},
ai:{story:'困りごと：机の決めた場所に、必要な持ち物があるかを確認したい。画像を見分けて表示を変える。',input:['▧ INPUT','カメラで画像を映す','Teachable Machineで「持ち物あり」「なし」のClassを学習する。'],decision:['▦ PROCESS','Classを判定する','V3にTM2Scratchを追加し、判定結果を受け取り、Classに応じて処理を分ける。'],output:['✦ OUTPUT','表示を変える','「あり」ならmicro:bitに✓、「なし」なら×を表示する。'],verify:'動作確認：指定Classの画像を映すと、それに応じてmicro:bitの表示が変わるか確かめる。画像の判定だけで止めず、実物の出力まで確認しよう。'}
};
const tabs=[...document.querySelectorAll('[data-example]')];
function selectExample(key){const e=examples[key];document.querySelector('#example-panel').setAttribute('aria-labelledby','tab-'+key);document.querySelector('#example-panel').innerHTML=`<div class="example-story"><p>${e.story}</p><div class="experiment"></div><div class="signal-flow">${[e.input,e.decision,e.output].map((node,i)=>`${i?'<span class="signal-arrow" aria-hidden="true">→</span>':''}<div class="signal-node ${i===2?'output-node':''}"><span>${node[0]}</span><h3>${node[1]}</h3><p>${node[2]}</p></div>`).join('')}</div><p class="example-verify"><b>確かめること</b><br>${e.verify}</p></div>`;document.dispatchEvent(new CustomEvent('demo',{detail:key}));tabs.forEach(t=>{const selected=t.dataset.example===key;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1})}
tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>selectExample(tab.dataset.example));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(index+1)%tabs.length;else if(e.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;e.preventDefault();selectExample(tabs[next].dataset.example);tabs[next].focus()})});selectExample('light');

// One render per animation frame, only while the two illustrations are on screen.
const cover = document.querySelector('.cover');
const photo = document.querySelector('.photo');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let scheduled = false;
let pointer = 0;
function drawDepth() {
  scheduled = false;
  if (reduced.matches) {
    cover.removeAttribute('style');
    photo.removeAttribute('style');
    return;
  }
  const rect = cover.getBoundingClientRect();
  if (rect.bottom > 0) {
    const progress = Math.min(1, scrollY / rect.height);
    const distance = Math.min(32, rect.height * .06);
    for (const [key, speed] of [['grid',.45],['far',1],['mid',1.8],['near',2.8]]) {
      cover.style.setProperty('--'+key, (distance * speed * progress)+'px');
      cover.style.setProperty('--'+key+'X', (pointer * (speed-1.5) * 10)+'px');
    }
    cover.style.setProperty('--angle', (progress * 16 + pointer * 2)+'deg');
    cover.style.setProperty('--orbit', (-progress * 26)+'deg');
  }
  const frame = photo.getBoundingClientRect();
  if (frame.bottom > 0 && frame.top < innerHeight) {
    photo.style.setProperty('--shift', (7 - 14 * frame.bottom / (innerHeight + frame.height))+'%');
  }
}
function queueDepth(){
  if (!scheduled) { scheduled=true; requestAnimationFrame(drawDepth); }
}
cover.addEventListener('pointermove', event=>{
  if (event.pointerType !== 'mouse' || reduced.matches) return;
  pointer=event.clientX / innerWidth * 2 - 1;
  queueDepth();
});
cover.addEventListener('pointerleave',()=>{pointer=0;queueDepth();});
window.addEventListener('scroll',queueDepth,{passive:true});
window.addEventListener('resize',queueDepth);
reduced.addEventListener('change',queueDepth);
drawDepth();

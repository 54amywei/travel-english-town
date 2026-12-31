/* Earth Online — original interactive UK discovery map. No assets or network.
 * Inserts a non-destructive exploration surface ahead of the original #mapList.
 * Route buttons delegate to existing data-id handlers; progress mirrors canonical UI only.
 */
(function () {
  'use strict';

  const places = [
    {id:'york', name:'约克', en:'York', x:69, y:15, hint:'在古老城墙、哥特式教堂和小巷中发现故事。', phrase:'Where is the wand shop?', translation:'魔杖店在哪里？',
      routes:[['yorkalley','古街探秘'],['yorkmarket','集市与大教堂'],['shopping','纪念品购物'],['restaurant','小巷点餐'],['christmas','圣诞魔法回忆']]},
    {id:'cambridge', name:'剑桥', en:'Cambridge', x:75, y:39, hint:'沿康河观察桥梁、学院与牛顿的苹果树。', phrase:'A guided tour, please.', translation:'我想参加一次导览。', routes:[['punting','康河撑篙'],['cambridgecollege','学院与牛顿'],['camriver','科学探索']]},
    {id:'windsor', name:'温莎', en:'Windsor', x:22, y:54, hint:'从伦敦西侧出发，看看城堡、圆塔与王室文化。', phrase:'Can I take photographs?', translation:'这里可以拍照吗？', routes:[['windsor','城堡研学']]},
    {id:'heathrow', name:'希思罗', en:'Heathrow', x:22, y:76, hint:'旅程开始：入境、领取行李，再乘铁路前往伦敦。', phrase:'I’m here on holiday.', translation:'我来这里度假。', routes:[['immigration','机场入境'],['baggage','行李海关'],['airporttrain','机场铁路'],['rental','英国自驾准备']]},
    {id:'london', name:'伦敦', en:'London', x:76, y:64, hint:'泰晤士河两岸，课本中的地标与真实生活口语相遇。', phrase:'Could you take a photo for me?', translation:'可以帮我拍张照片吗？', routes:[['landmarks','大本钟'],['towerbridge','伦敦塔桥'],['museum','大英博物馆'],['gallery','国家美术馆']],
      groups:[
        {id:'daily',title:'日常生活与交通',routes:[['hotel','酒店入住'],['transport','地铁出行'],['bakerplatform','贝克街站台'],['directions','街头问路'],['cafe','咖啡点单'],['speedys','Speedy’s 咖啡馆'],['rail','国王十字铁路'],['emergency','求助与药店']]},
        {id:'culture',title:'更多人文艺术',routes:[['readingroom','圆形阅览室'],['theatre','伦敦西区剧场'],['nottinghill','诺丁山漫步'],['magicplatform','9¾ 魔法拍照点'],['artchair','艺术观察室'],['poetscorner','诗人角文学']]}
      ]},
    {id:'coast', name:'七姐妹白崖', en:'Seven Sisters', x:74, y:87, hint:'到英格兰东南海岸看白垩岩，感受英吉利海峡。', phrase:'Is that the English Channel?', translation:'那是英吉利海峡吗？', routes:[['hiking','白崖与海峡']]}
  ];
  const byId = new Map(places.map(p => [p.id,p]));
  const SVG = `<svg class="eo-discovery-art" viewBox="0 0 320 270" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="eo-sea" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d6e6df"/><stop offset="1" stop-color="#a7c7bd"/></linearGradient>
      <linearGradient id="eo-land" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#eadca9"/><stop offset="1" stop-color="#bcc999"/></linearGradient>
      <pattern id="eo-seagrain" width="18" height="12" patternUnits="userSpaceOnUse"><path d="M2 7q4-3 8 0m2 0q2-1 4 0" fill="none" stroke="#699e98" stroke-width=".6" opacity=".3"/></pattern>
      <filter id="eo-paper-shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="1" dy="3" stdDeviation="2" flood-color="#45645d" flood-opacity=".23"/></filter>
    </defs>
    <rect width="320" height="270" rx="13" fill="url(#eo-sea)"/>
    <rect width="320" height="270" rx="13" fill="url(#eo-seagrain)"/>
    <path d="M69 9Q89 3 99 23L107 33 124 36 131 19 149 12 160 26 165 47 173 57 190 74 196 94 213 103 226 110 237 126 238 146 225 157 220 165 243 172 245 188 235 201 214 203 191 213 170 209 146 203 129 209 107 203 96 213 73 224 53 229 39 218 47 208 67 199 76 184 93 186 99 171 83 153 83 136 70 128 65 113 81 95 88 81 93 66 82 48 83 32 70 20Z" fill="url(#eo-land)" stroke="#f6edc9" stroke-width="2.3" stroke-linejoin="round" filter="url(#eo-paper-shadow)"/>
    <path d="M104 61q20-16 38 5t17 24m-57 52q21-36 41-30m-18 66q25-12 49-3m-61 17q30-8 52-2" stroke="#a2b37c" opacity=".55" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M162 169q19 10 30 0t28-1" stroke="#6e9b99" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M177 60Q186 92 196 114L190 162 197 196" stroke="#718f70" stroke-width="2" stroke-dasharray="4 5" stroke-linecap="round" fill="none"/>
    <path d="M190 162Q167 156 162 158L172 165" stroke="#718f70" stroke-width="2" stroke-dasharray="3 4" stroke-linecap="round" fill="none"/>
    <g fill="none" stroke="#547267" stroke-width="1.3" stroke-linecap="round" opacity=".8">
      <path d="M177 60 222 40"/><path d="M196 114 240 105"/><path d="M162 158 115 145 70 145"/><path d="M172 165 117 191 70 205"/><path d="M190 162 243 173"/><path d="M197 196 235 235"/>
    </g>
    <g fill="#fdf8dc" stroke="#426553" stroke-width="2">
      <circle cx="177" cy="60" r="4"/><circle cx="196" cy="114" r="4"/><circle cx="162" cy="158" r="4"/><circle cx="172" cy="165" r="4"/><circle cx="190" cy="162" r="4"/><circle cx="197" cy="196" r="4"/>
    </g>
    <g fill="#456f62" opacity=".8" font-family="Georgia,serif" font-size="10">
      <text x="14" y="26" letter-spacing="1">N</text>
      <path d="M17 33v35m-5-29 5-9 5 9" fill="none" stroke="#456f62" stroke-width="1.2" stroke-linejoin="round"/>
      <text x="18" y="89" font-size="8.5" letter-spacing="1">ENGLAND</text>
      <text x="115" y="255" font-size="9.2" letter-spacing="1.2">ENGLISH CHANNEL</text>
    </g>
    <path d="M197 196q-8 4-17 4" stroke="#fff7db" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`;

  function make(tag, cls, txt) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (txt) el.textContent = txt;
    return el;
  }
  function routeButton(mapList,id){
    return [...mapList.querySelectorAll('button[data-id]')].find(b=>b.dataset.id===id) || null;
  }
  function mount() {
    const mapList=document.getElementById('mapList');
    const panel=document.getElementById('mapPanel');
    if(!mapList||!panel||mapList.querySelector('.eo-discovery')) return false;
    // Route list is produced by learn.js; mount after it, without changing its order.
    if(!routeButton(mapList,'landmarks')||!routeButton(mapList,'immigration')) return false;
    const card=make('section','eo-discovery');
    card.setAttribute('aria-label','探索英国研学地图');
    const top=make('div','eo-discovery-top');
    const label=make('div','eo-discovery-label','探索英国');
    label.append(make('span','','DISCOVER THE UK'));
    const all=make('button','eo-discovery-listlink','完整路线 ↓');
    all.type='button';
    all.setAttribute('aria-label','查看完整研学路线清单');
    all.addEventListener('click',()=>{
      const first=mapList.querySelector('button[data-id]');
      if(first){first.scrollIntoView({block:'nearest',behavior:'instant'});first.focus({preventScroll:true});}
    });
    top.append(label,all);

    const field=make('div','eo-discovery-field');
    field.innerHTML=SVG;
    field.setAttribute('role','group');
    field.setAttribute('aria-label','六个可探索的英国地区');
    const pins=new Map();
    for(const p of places){
      const b=make('button','eo-discovery-pin');
      b.type='button';
      b.style.setProperty('--eo-x',p.x+'%');
      b.style.setProperty('--eo-y',p.y+'%');
      b.dataset.eoRegion=p.id;
      b.append(make('span','eo-pin-cn',p.name),make('span','eo-pin-en',p.en));
      b.setAttribute('aria-label',p.name+' '+p.en+'，查看研学地点');
      b.setAttribute('aria-pressed','false');
      b.addEventListener('click',event=>select(p.id,event.detail>0));
      pins.set(p.id,b);
      field.append(b);
    }
    const note=make('p','eo-discovery-note','纸艺风格区域示意 · 不按比例 · 非实际导航');
    const detail=make('div','eo-discovery-detail');
    detail.setAttribute('aria-live','polite');
    detail.setAttribute('aria-atomic','false');
    const detailHead=make('div','eo-discovery-detailhead');
    const title=make('h4','eo-discovery-title');
    const back=make('button','eo-discovery-backmap','回地图');
    back.type='button';
    back.setAttribute('aria-label','回到已选地区地图标记');
    back.addEventListener('click',()=>{
      const pin=[...pins.values()].find(b=>b.getAttribute('aria-pressed')==='true');
      if(pin){pin.scrollIntoView({block:'nearest',behavior:'instant'});pin.focus({preventScroll:true});}
    });
    detailHead.append(title,back);
    const subtitle=make('p','eo-discovery-hint');
    const progress=make('p','eo-discovery-progress');progress.setAttribute('role','status');progress.setAttribute('aria-atomic','true');
    const next=make('button','eo-discovery-next-route');next.type='button';next.hidden=true;
    next.addEventListener('click',()=>{const target=mapList.querySelector('button[data-id][data-study-state="next"]');if(target)target.click()});
    const quote=make('div','eo-discovery-quote');
    const phrase=make('strong','');
    const translation=make('span','');
    // Reuse the exact prerecorded UK clips, loaded only after a deliberate tap.
    const audioRow=make('div','eo-discovery-audio');
    const play=make('button','eo-discovery-listen','🔊 听这句');
    const slow=make('button','eo-discovery-slow','慢速');
    play.type=slow.type='button';
    const audioStatus=make('p','eo-discovery-audio-status','听一遍，再跟着说。');
    audioStatus.setAttribute('role','status');audioStatus.setAttribute('aria-atomic','true');
    let mapAudioActive=false,selectedPhrase='';
    function stopMapAudio(reset=true){
      if(mapAudioActive){mapAudioActive=false;window.stopAudio?.();}
      play.textContent='🔊 听这句';play.setAttribute('aria-label','听英式范读：'+selectedPhrase);
      if(reset)audioStatus.textContent='听一遍，再跟着说。';
    }
    function mapAudioState(message){
      if(!mapAudioActive||panel.hidden)return;
      audioStatus.textContent=message;
      if(/播放完成|已就绪|未播放|失败|不可用|请检查|没有播放|暂不可用|未就绪|无法/.test(message))stopMapAudio(false);
    }
    function startMapAudio(rate){
      if(panel.hidden||!selectedPhrase)return;
      stopMapAudio(false);
      // No unverified generic speech synthesis: these six phrases have exact embedded clips.
      if(typeof window.listen!=='function'||typeof window.clipPath!=='function'||!window.clipPath(selectedPhrase)){
        audioStatus.textContent='音频暂不可用，可先读英文。';return;
      }
      mapAudioActive=true;play.textContent='停止';play.setAttribute('aria-label','停止地图范读');
      audioStatus.textContent='正在准备英式音频…';
      window.listen(selectedPhrase,rate);
    }
    play.addEventListener('click',()=>{if(mapAudioActive)stopMapAudio();else startMapAudio(.92);});
    slow.addEventListener('click',()=>startMapAudio(.67));
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMapAudio();});
    audioRow.append(play,slow);
    quote.append(phrase,translation,audioRow,audioStatus);
    const links=make('div','eo-discovery-links');
    links.setAttribute('role','group');
    links.setAttribute('aria-label','进入此地区的既有研学场景');
    detail.append(detailHead,subtitle,progress,quote,next,links);
    card.append(top,field,note,detail);
    mapList.prepend(card);
    const heading=panel.querySelector('#mapTitle');
    if(heading)heading.textContent='英国研学探索 · UK study tour';
    const intro=panel.querySelector(':scope > p');
    if(intro)intro.textContent='先发现地点，再进入原有 3D 英语研学。完整路线与印章仍保留。';

    function select(id, user){
      const p=byId.get(id);if(!p)return;
      stopMapAudio();selectedPhrase=p.phrase;
      play.setAttribute('aria-label','听英式范读：'+selectedPhrase);slow.setAttribute('aria-label','慢速英式范读：'+selectedPhrase);
      for(const [key,b] of pins)b.setAttribute('aria-pressed',key===id?'true':'false');
      title.textContent=p.name+' · '+p.en;
      subtitle.textContent=p.hint;
      phrase.textContent=p.phrase;
      translation.textContent=p.translation;
      links.replaceChildren();
      function appendRoutes(list,container){
      for(const [route,title] of list){
        const target=routeButton(mapList,route);
        if(!target)continue;
        const b=make('button','eo-discovery-route');
        b.type='button';
        b.dataset.eoRoute=route;
        b.setAttribute('aria-label','进入'+p.name+'：'+title);
        const routeLabel=make('span','eo-discovery-route-name',title+' ›');
        const status=make('small','eo-discovery-route-status');status.id='eoDiscoveryStatus-'+route;
        b.setAttribute('aria-describedby',status.id);
        b.append(routeLabel,status);
        b.addEventListener('click',()=>{
          // Dispatch through the original route; it already owns goTo and modal focus.
          routeButton(mapList,route)?.click();
        });
        container.append(b);
      }}
      appendRoutes(p.routes,links);
      for(const group of p.groups||[]){
        const disclosure=make('details','eo-discovery-group');
        disclosure.dataset.eoGroup=group.id;
        const summary=make('summary','eo-discovery-group-summary');
        const name=make('span','',group.title);
        const count=make('small','eo-discovery-group-count',group.routes.length+' 个地点');
        summary.append(name,count);
        const grid=make('div','eo-discovery-group-grid');
        appendRoutes(group.routes,grid);
        disclosure.append(summary,grid);
        disclosure.addEventListener('toggle',refresh);
        links.append(disclosure);
      }
      refresh();
      if(user){
        // Do not force-scroll a user away from their active pin on tall screens.
        // Only pointer activation scrolls on short screens; a keyboard selection
        // keeps the focused pin visible and announces the updated text.
        const box=detail.getBoundingClientRect(), scrollbox=mapList.getBoundingClientRect();
        if(box.top>=scrollbox.bottom-5){
          // Preserve focused pin instead of jumping into a new keyboard context.
          detail.scrollIntoView({block:'nearest',behavior:'instant'});
        }
      }
    }
    // Read the canonical route state, which already mirrors the local study record.
    // Update in place on stamp, import, clear, or cross-tab changes; never write or count a chapter here.
    function refresh(){
      let total=0,earned=0,visibleNext=false;
      for(const b of links.querySelectorAll('button[data-eo-route]')){
        const state=routeButton(mapList,b.dataset.eoRoute)?.dataset.studyState;
        const text={earned:'✓ 已盖章',next:'建议下一站',pending:'待研学',bonus:'探索支线 · 不计章'}[state]||'';
        const status=b.querySelector('.eo-discovery-route-status');
        if(status.textContent!==text)status.textContent=text;
        if(b.dataset.eoStatus!==(state||''))b.dataset.eoStatus=state||'';
        if(['earned','next','pending'].includes(state)){total++;if(state==='earned')earned++;if(state==='next'&&(!b.closest('details')||b.closest('details').open))visibleNext=true}
      }
      for(const group of links.querySelectorAll('details[data-eo-group]')){
        const rows=[...group.querySelectorAll('[data-eo-route]')],formal=rows.filter(b=>['earned','next','pending'].includes(b.dataset.eoStatus));
        const earnedCount=formal.filter(b=>b.dataset.eoStatus==='earned').length,hasNext=rows.some(b=>b.dataset.eoStatus==='next');
        const note=group.querySelector('.eo-discovery-group-count');
        const text=rows.length+' 个地点'+(formal.length?' · '+earnedCount+'/'+formal.length+' 已盖章':'')+(hasNext?' · 下一站':'');
        if(note.textContent!==text)note.textContent=text;
      }
      const label=total?'本区域正式站 · '+earned+'/'+total+' 已盖章':'探索支线 · 不计正式印章';
      if(progress.textContent!==label)progress.textContent=label;
      const recommended=mapList.querySelector('button[data-id][data-study-state="next"]');
      const show=Boolean(recommended&&!visibleNext);
      next.hidden=!show;
      if(show){const text='建议下一站 · '+(recommended.dataset.studyLabel||'继续研学')+' →';if(next.textContent!==text)next.textContent=text}
    }
    window.EarthDiscoveryMap=Object.freeze({refresh,stopAudio:stopMapAudio,audioState:mapAudioState,audioActive:()=>mapAudioActive});
    select('london',false);
    return true;
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();

/* Existing Earth Online roleplay, intent-first coaching. Exact source phrases guard all prompts. */
(function(root){
'use strict';
const intents={
 "immigration": [
  [
   "Welcome to London!",
   "听到欢迎广播，试着跟着回应一句问候。"
  ],
  [
   "Certainly. Here you are.",
   "礼貌出示所要求的证件。"
  ],
  [
   "I’m here on holiday.",
   "说明真实的来访目的；本次情境假设是度假。"
  ],
  [
   "About nine days.",
   "按练习情境说明九天的停留时长，实际入境应据实回答。"
  ],
  [
   "At a hotel in central London. Here is my booking confirmation.",
   "用练习情境说明住在市中心的酒店，并出示住宿预订确认；实际据实回答。"
  ],
  [
   "Yes, here it is.",
   "按情境确认你有返程机票并出示；实际按自身情况回答。"
  ]
 ],
 "baggage": [
  [
   "Excuse me, where is baggage reclaim?",
   "刚到行李大厅，礼貌询问去哪里取行李。"
  ],
  [
   "My suitcase hasn’t arrived.",
   "看过转盘却没找到箱子，向工作人员反映问题。"
  ],
  [
   "Here it is. Where is customs?",
   "出示行李标签，然后确认去海关的方向。"
  ]
 ],
 "hotel": [
  [
   "Hi, I have a reservation under the name Taylor.",
   "向前台说明你订了房；示例预订姓氏为 Taylor。"
  ],
  [
   "Certainly. Is breakfast included?",
   "配合出示证件，再确认房费是否包含早餐。"
  ],
  [
   "What time is check-out?",
   "继续了解离店当天的时间要求。"
  ]
 ],
 "transport": [
  [
   "Excuse me, how do I get to Baker Street?",
   "在牛津广场站，询问怎样乘地铁到贝克街。"
  ],
  [
   "Do I need to change trains?",
   "确认这段路中途是否需要换乘。"
  ],
  [
   "Can I use my contactless card?",
   "确认能否用自己的非接触式银行卡进出站。"
  ]
 ],
 "directions": [
  [
   "Excuse me, where is 221B Baker Street?",
   "礼貌向路人询问贝克街 221B 号。"
  ],
  [
   "Which exit should I take?",
   "你还没出站，想确认该走哪个出口。"
  ],
  [
   "Is the museum within walking distance?",
   "确认从车站走到博物馆是否方便。"
  ],
  [
   "Is this the entrance to the Sherlock Holmes Museum?",
   "认出疑似入口，向对方确认它是不是博物馆入口。"
  ]
 ],
 "cafe": [
  [
   "Could I have a flat white, please?",
   "选择一杯澳白，并向咖啡师礼貌下单。"
  ],
  [
   "Oat milk, please.",
   "按个人偏好选择燕麦奶。"
  ],
  [
   "To have here, please. Can I pay by card?",
   "选择在店里喝，再询问能不能刷卡。"
  ]
 ],
 "museum": [
  [
   "Is this the Great Court?",
   "仰望玻璃屋顶，确认自己所在的展区是不是大中庭。"
  ],
  [
   "Where can I see Chinese ceramics?",
   "想去看中国陶瓷，请工作人员指路。"
  ],
  [
   "Where is this vase from?",
   "观察面前的花瓶，向工作人员询问它的来源。"
  ],
  [
   "Can I take photos here?",
   "拍照前先确认这里的参观规定。"
  ]
 ],
 "gallery": [
  [
   "Who painted this?",
   "看见一幅画，向讲解员询问画家是谁。"
  ],
  [
   "I can see a ship and a sunset.",
   "观察画面，指出其中的船与日落。"
  ],
  [
   "The same painting is on the banknote!",
   "看过纸币线索后，表达你发现两处有同一幅画。"
  ],
  [
   "I like the colours and the light.",
   "从颜色或光线出发，说出自己的观画感受。"
  ]
 ],
 "rail": [
  [
   "I’d like a return ticket to York, please.",
   "在售票处，购买练习情境中往返约克的车票。"
  ],
  [
   "Is there a direct train?",
   "在决定出发时刻前，你想先确认是否有直达车。"
  ],
  [
   "Which platform does the train leave from?",
   "随后询问列车从哪个站台出发。"
  ],
  [
   "Is this the right train for Cambridge?",
   "准备去剑桥时，再核对眼前列车的目的地。"
  ]
 ],
 "restaurant": [
  [
   "Hi, a table for one, please.",
   "到达餐厅，告诉店员用餐人数是一位。"
  ],
  [
   "What do you recommend?",
   "看到菜单却不知道选什么，请店员提供建议。"
  ],
  [
   "Could I have the fish and chips, please?",
   "选好炸鱼薯条，礼貌向店员下单。"
  ],
  [
   "Does this contain nuts?",
   "如果担心坚果过敏，向店员确认这道菜是否含坚果。"
  ],
  [
   "Could I have the bill, please?",
   "吃完准备离店，向店员请求结账。"
  ]
 ],
 "punting": [
  [
   "Hello! I’d like to go punting on the River Cam.",
   "在康河码头，说明你想乘坐撑篙船。"
  ],
  [
   "A guided tour, please. How long does it last?",
   "选择有人掌篙的游览，并问预计要多久。"
  ],
  [
   "How much is it per person?",
   "在决定预订前，了解每位游客的费用。"
  ],
  [
   "Are life jackets available?",
   "关注乘船安全，询问是否提供救生衣。"
  ],
  [
   "Could you tell us about the colleges along the river?",
   "游览时对沿岸学院感兴趣，请向导介绍。"
  ]
 ],
 "emergency": [
  [
   "Excuse me, I need help.",
   "礼貌向可信工作人员表明你需要帮助。"
  ],
  [
   "I feel unwell. Where is the nearest pharmacy?",
   "说明身体不舒服，询问附近哪里有药店。"
  ],
  [
   "I’ve lost my passport.",
   "让对方知道你的护照遗失了。"
  ],
  [
   "Could you help me contact the police?",
   "请可信工作人员协助联系警方，实际危险要寻求正式紧急救援。"
  ]
 ],
 "landmarks": [
  [
   "Look! That’s Big Ben, just like in my English textbook.",
   "观察地标，表达你认出课本中的大本钟的惊喜。"
  ],
  [
   "Excuse me, how do I get to Westminster Bridge?",
   "想去威斯敏斯特桥，礼貌向当地人询问怎么走。"
  ],
  [
   "Could you take a photo of me with Big Ben in the background?",
   "邀请同行者帮你拍照，把大本钟留在照片背景中。"
  ],
  [
   "I used to see this in a textbook. Now I’m here!",
   "用一句话表达以前在课本见过、现在来到这里的感受。"
  ]
 ],
 "towerbridge": [
  [
   "Is that Tower Bridge?",
   "望向泰晤士河上有双塔的桥，确认其名称。"
  ],
  [
   "Can we walk across the bridge?",
   "想从这座桥走过去，先确认能否步行通行。"
  ],
  [
   "Could you take a photo for me?",
   "请求同行者帮你拍一张照片。"
  ],
  [
   "It’s just like my English textbook!",
   "把眼前景象和你的英语课本联系起来，说出感受。"
  ]
 ],
 "bakerplatform": [
  [
   "Is this Baker Street?",
   "刚到站台，确认是否真的到了贝克街。"
  ],
  [
   "Which way is the exit?",
   "向工作人员询问出口方向。"
  ],
  [
   "Where is the Sherlock Holmes statue?",
   "走出车站后，再问福尔摩斯雕像在哪里。"
  ]
 ],
 "speedys": [
  [
   "Could I have a sandwich and a cup of tea, please?",
   "到咖啡馆后，选择三明治和一杯茶，礼貌下单。"
  ],
  [
   "Cheese, please.",
   "当店员询问馅料时，选择芝士。"
  ],
  [
   "Eat in, please.",
   "你想坐在店里用餐，明确选择堂食。"
  ]
 ],
 "readingroom": [
  [
   "What a beautiful room!",
   "看到宏大的圆形阅览室，说出你的惊叹。"
  ],
  [
   "Look at the ceiling. It’s amazing!",
   "观察天花板和穹顶，再表达感受。"
  ],
  [
   "Can we go inside?",
   "想进入内部参观，先礼貌确认是否可以进入。"
  ]
 ],
 "theatre": [
  [
   "I’d like a ticket for Les Misérables, please.",
   "到剧院售票处，提出想购买这部音乐剧的票。"
  ],
  [
   "The evening show, please. How much is a ticket?",
   "选择晚场演出，再了解一张门票的价格。"
  ],
  [
   "Could you show me to my seat?",
   "入场后，请工作人员帮你找到自己的座位。"
  ],
  [
   "Is there an interval?",
   "了解演出途中是否有休息时间。"
  ],
  [
   "Could I buy a programme?",
   "演出前想留作纪念，询问能否购买节目册。"
  ]
 ],
 "yorkalley": [
  [
   "Excuse me, where is the wand shop?",
   "走进古巷，礼貌询问魔杖店的位置。"
  ],
  [
   "Is there a restaurant nearby?",
   "问附近有没有餐厅，方便接下来用餐。"
  ],
  [
   "Thank you! I love this street.",
   "感谢指路的人，并表达对这条街的喜爱。"
  ]
 ],
 "shopping": [
  [
   "I’m looking for a wand.",
   "应答店员，说明你想看看魔杖。"
  ],
  [
   "How much is this one?",
   "对选中的这件商品感兴趣，问价格。"
  ],
  [
   "Do you have a cheaper one?",
   "觉得示例报价偏贵，询问有没有更便宜的选择。"
  ],
  [
   "I’ll take this one. Can I pay by card?",
   "决定购买选中的商品，再询问能否刷卡。"
  ],
  [
   "Could I have a receipt, please?",
   "付款后，礼貌请求店员提供小票。"
  ]
 ],
 "cambridgecollege": [
  [
   "Which college is this?",
   "走到学院建筑前，询问这里是哪一所学院。"
  ],
  [
   "Where is Newton’s apple tree?",
   "想去找牛顿苹果树，询问具体位置。"
  ],
  [
   "Newton was a famous scientist.",
   "用简单英语介绍牛顿的科学家身份。"
  ],
  [
   "Can we take a photo of the tree?",
   "想留下树的照片，先询问是否允许拍照。"
  ]
 ],
 "airporttrain": [
  [
   "How do I get to central London?",
   "从希思罗抵达大厅出来，询问怎样去伦敦市区。"
  ],
  [
   "Is there a direct train?",
   "确认去市区是否能乘直达车。"
  ],
  [
   "Which platform do I need?",
   "确认应该在哪个站台候车。"
  ],
  [
   "Can I buy a single ticket, please?",
   "本次只去市区，向工作人员购买一张单程票。"
  ]
 ],
 "christmas": [
  [
   "Excuse me, is there a wand shop near here?",
   "在节日集市附近，询问魔杖店在哪里。"
  ],
  [
   "I’m looking for a Christmas present. Could you gift-wrap this?",
   "准备送出圣诞礼物，询问店员能否包装。"
  ],
  [
   "Could I have a hot chocolate, please?",
   "想喝一杯节日热饮，点一杯热巧克力。"
  ],
  [
   "Yes, please. Merry Christmas!",
   "接受店员提供的棉花糖，再送上节日问候。"
  ]
 ],
 "rental": [
  [
   "I have a booking for a rental car.",
   "到租车柜台，说明自己已经预订车辆。"
  ],
  [
   "Of course. Is it an automatic?",
   "配合出示驾照，再确认车辆是不是自动挡。"
  ],
  [
   "What does the insurance cover?",
   "签订合同前，询问保险具体保障哪些内容。"
  ],
  [
   "Where should I return the car?",
   "准备结束行程，确认应该在哪里还车。"
  ]
 ],
 "hiking": [
  [
   "Where are we now?",
   "到达白崖附近时，请向导确认现在的位置。"
  ],
  [
   "Is that the English Channel?",
   "望向海面，确认是否是英吉利海峡。"
  ],
  [
   "Why are the cliffs white?",
   "观察白色岩壁，并询问它为什么是白色。"
  ],
  [
   "Which way is the safe footpath?",
   "为安全徒步，请向导指出安全步道。"
  ],
  [
   "Is it windy today? Should we check the tide times?",
   "出发前关心风力和潮汐，提出需要核对的两项信息。"
  ]
 ],
 "yorkmarket": [
  [
   "Excuse me, where is the Shambles Market?",
   "到约克老城后，询问 Shambles Market 的位置。"
  ],
  [
   "Could you show me on the map?",
   "还不确定方向，请对方在地图上指出地点。"
  ],
  [
   "What is that tall building?",
   "发现一座高大的建筑，询问它的名字。"
  ],
  [
   "Is it a short walk from here?",
   "确认从目前位置走过去是否很近。"
  ],
  [
   "Could I have a cup of tea, please?",
   "逛完后想休息一会儿，礼貌点一杯茶。"
  ]
 ]
};
const escape=value=>String(value==null?'':value).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
function getHint(id,index,answer){
 const entry=intents[id]?.[index],en=answer?.[1]||'',translation=answer?.[2]||'';
 const designed=entry&&entry[0]===en;
 return {intent:designed?entry[1]:translation,translation,designed:!!designed};
}
function cue(id,index,answer,revealed){
 const hint=getHint(id,index,answer);
 const details=hint.designed&&!revealed?'<details class="eo-role-hint"><summary>看完整中文提示（可选）</summary><p>'+escape(hint.translation)+'</p></details>':'';
 return '<div class="role-cue eo-role-cue"><p>'+ (hint.designed?'情境意图 · 先用自己的英语表达':'表达提示')+'</p><strong>'+escape(hint.intent)+'</strong>'+details+'</div>';
}
function context(turn,lesson){
 const prior=turn?.continuedFrom;
 if(prior&&prior[1])return '<section class="roleplay-card partner eo-role-continue"><small>CONTINUE · 对话接续</small><h3>接着上一个话题开口</h3><div class="eo-role-prior"><small>上一轮参考范句 · 不是你的实际录音</small><b lang="en">'+escape(prior[1])+'</b></div><p>根据下方意图继续这段对话，不用逐字背诵。</p></section>';
 return '<section class="roleplay-card partner eo-role-opening"><small>YOUR TURN · 情境开场</small><h3>你先开启这段对话</h3><p>现在你在「'+escape(lesson?.zh||'旅行研学')+'」情境中。根据下方意图先自己表达。</p></section>';
}
const api={getHint,cue,context};if(typeof module==='object'&&module.exports)module.exports=api;else root.EarthRoleplayCoach=api;
})(typeof window==='undefined'?globalThis:window);

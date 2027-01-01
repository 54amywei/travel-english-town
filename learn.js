"use strict";
const L=(en,zh,emoji,goal,words,demo,quiz,level='基础')=>({en,zh,emoji,goal,words,demo,quiz,level});
const lessons={
immigration:L('Border control','入境检查','🛂','通过入境官问答，清楚说明来访目的、住宿和停留时间。出行信息务必按实际情况回答。',[['passport','护照'],['purpose of your visit','来访目的'],['accommodation','住宿'],['return ticket','返程票']], [['Officer','What is the purpose of your visit?','您来访的目的是什么？'],['You','I’m here on holiday.','我来度假。'],['Officer','How long are you staying?','您打算待多久？'],['You','I’m staying for seven days.','我会待七天。（示例）'],['Officer','Where are you staying?','您住在哪里？'],['You','I’m staying at a hotel in central London.','我住在伦敦市中心的一家酒店。（示例）']], [{q:'What is the purpose of your visit?',zh:'入境官询问来访目的',opts:['I’m here on holiday.','I’d like a flat white.','Where is the lift?'],a:0,note:'诚实说明旅游目的。'}, {q:'How long are you staying?',zh:'入境官询问停留时间',opts:['The room is on the first floor.','I’m staying for seven days.','Can I pay by card?'],a:1,note:'请用自己的实际日期或天数。'},{q:'Where are you staying?',zh:'入境官询问住宿地址',opts:['At a hotel in central London.','At the baggage carousel.','For seven days.'],a:0,note:'可以准备预订确认单，回答真实的地址。'}]),
baggage:L('Airport & baggage','机场与行李','🧳','到达机场、寻找行李转盘，处理行李没有到达的情况。',[['baggage reclaim','行李提取处'],['carousel','行李转盘'],['boarding pass','登机牌'],['lost luggage','遗失的行李']], [['You','Excuse me, where is baggage reclaim?','请问行李提取处在哪里？'],['Staff','Follow the signs to carousel five.','跟着指示牌走到五号转盘。'],['You','My suitcase hasn’t arrived.','我的行李箱还没到。'],['Staff','Could I see your baggage tag, please?','能看一下您的行李标签吗？'],['You','Of course. Here it is.','当然，给您。']], [{q:'Your suitcase is missing. What do you say?',zh:'你的行李没到，怎么说？',opts:['My suitcase hasn’t arrived.','My coffee is cold.','I’d like a single ticket.'],a:0,note:'hasn’t arrived = 还没到。'},{q:'Could I see your baggage tag, please?',zh:'工作人员要看行李标签',opts:['It’s next to the gallery.','Of course. Here it is.','No milk, please.'],a:1,note:'递交标签时可以用 Here it is.。'}]),
transport:L('London Underground','地铁与公交','🚇','购买车票、确认方向、问换乘及站台。',[['Underground','伦敦地铁'],['platform','站台'],['single ticket','单程票'],['change trains','换乘']], [['You','Excuse me, how do I get to the British Museum?','请问怎么去大英博物馆？'],['Staff','Take the Central line to Tottenham Court Road.','坐中央线到托特纳姆宫路站。（情境示例）'],['You','Do I need to change trains?','我需要换乘吗？'],['Staff','No, it’s a direct journey.','不用，这段可以直达。（情境示例）'],['You','Which platform do I need?','我该去哪个站台？']], [{q:'You want to know which platform. Ask the staff.',zh:'你想确认站台',opts:['Which platform do I need?','May I have the bill?','Is breakfast included?'],a:0,note:'Which platform… 是非常实用的表达。'},{q:'You need to know whether to transfer.',zh:'确认是否需要换乘',opts:['Where is baggage reclaim?','Do I need to change trains?','Could I try it on?'],a:1,note:'change trains = 换乘。'}]),
directions:L('Asking for directions','街头问路','🗺️','用简单句问位置、距离，并理解转弯指示。',[['straight ahead','一直向前'],['turn left','左转'],['opposite','在……对面'],['walking distance','步行距离']], [['You','Excuse me, is the British Museum near here?','请问大英博物馆在附近吗？'],['Local','Yes. Go straight ahead and turn left.','是的，一直往前走，然后左转。'],['You','How long does it take to walk there?','走到那里要多久？'],['Local','About ten minutes.','大约十分钟。'],['You','Thank you very much!','非常感谢！']], [{q:'Ask how long the walk takes.',zh:'询问步行多久',opts:['How long does it take to walk there?','Can I check in now?','I have a reservation.'],a:0,note:'How long does it take to…? 询问某事耗时。'},{q:'Go straight ahead, then turn left.',zh:'对方指路，你听懂了吗？',opts:['一直走，再右转','一直走，再左转','原地等待'],a:1,note:'left 左，right 右。'}]),
hotel:L('Hotel check-in','酒店入住','🛎️','办理入住，确认早餐、退房时间和行李寄存。',[['reservation','预订'],['check-in','入住'],['check-out','退房'],['luggage storage','行李寄存']], [['Receptionist','Good afternoon. How can I help you?','下午好，有什么可以帮您？'],['You','Hi, I have a reservation under the name Taylor.','你好，我有一个以 Taylor 为名的预订。'],['Receptionist','Could I see your passport, please?','可以看一下您的护照吗？'],['You','Certainly. Is breakfast included?','当然，包含早餐吗？'],['You','What time is check-out?','几点退房？']], [{q:'How do you say you have booked a room?',zh:'说明你已经订了房间',opts:['I have a reservation under the name Taylor.','I’m just looking, thanks.','Take the Central line.'],a:0,note:'under the name… 表示以某人的名字预订。'},{q:'Ask if breakfast is part of the booking.',zh:'问是否含早餐',opts:['How much is this?','Is breakfast included?','Do I need a ticket?'],a:1,note:'included = 已包含。'}]),
cafe:L('A London café','咖啡店点单','☕','点一杯咖啡，选择牛奶、堂食或外带，完成付款。',[['flat white','澳白 / 馥芮白'],['oat milk','燕麦奶'],['eat in','堂食'],['takeaway','外带']], [['Barista','Hi! What can I get you?','你好，想喝点什么？'],['You','Could I have a flat white, please?','请给我一杯澳白咖啡（馥芮白）。'],['Barista','Would you like regular milk or oat milk?','您要普通牛奶还是燕麦奶？'],['You','Oat milk, please.','燕麦奶，谢谢。'],['Barista','Is that to have here or to take away?','堂食还是外带？'],['You','To have here, please. Can I pay by card?','堂食。可以刷卡吗？']], [{q:'What can I get you?',zh:'咖啡师询问你想点什么',opts:['Could I have a flat white, please?','Where is my suitcase?','I have a reservation.'],a:0,note:'Could I have… please? 礼貌又简单。'},{q:'Regular milk or oat milk?',zh:'普通牛奶还是燕麦奶',opts:['At a hotel.','Oat milk, please.','About five minutes.'],a:1,note:'你也可以说 Regular milk, please.。'},{q:'To have here or to take away?',zh:'你想坐下来喝咖啡',opts:['To have here, please.','One way, please.','Turn left.'],a:0,note:'堂食：to have here / eat in。'}]),
restaurant:L('Restaurant','餐厅点餐','🍽️','询问桌位、点菜、饮食忌口与结账。',[['table for one','一人桌'],['menu','菜单'],['allergy','过敏'],['the bill','账单']], [['You','Hi, a table for one, please.','你好，一位，谢谢。'],['Waiter','Of course. Would you like to see the menu?','当然，要看菜单吗？'],['You','Yes, please. What do you recommend?','好的，请问推荐什么？'],['You','Could I have the fish and chips, please?','请给我一份炸鱼薯条。'],['You','Could I have the bill, please?','可以结账吗？']], [{q:'Ask for a table for yourself.',zh:'你独自进餐厅',opts:['A table for one, please.','A single ticket, please.','Could I check out?'],a:0,note:'两个人可以说 a table for two。'},{q:'You have finished your meal and want to pay.',zh:'吃完了想结账',opts:['Could I have the menu?','Could I have the bill, please?','Where is the nearest station?'],a:1,note:'英式英语通常用 bill。'}]),
museum:L('British Museum','大英博物馆','🏛️','问展厅、参观路线和拍照规定，用简单英语聊展品。',[['gallery','展厅'],['exhibit','展品'],['audio guide','语音导览'],['ceramics','陶瓷']], [['You','Excuse me, where are the Chinese galleries?','请问中国展厅在哪里？'],['Staff','Let me show you on the map.','我在地图上给您指一下。'],['You','Thank you. Is photography allowed here?','谢谢。这里可以拍照吗？'],['Staff','Please check the signs in each gallery.','请查看每个展厅的提示牌。'],['You','I’m especially interested in Chinese ceramics.','我尤其对中国瓷器感兴趣。']], [{q:'Ask where the Chinese galleries are.',zh:'询问中国展厅位置',opts:['Where are the Chinese galleries?','What time is check-out?','Can I pay by card?'],a:0,note:'Chinese galleries = 中国展厅。'},{q:'You want to check whether you can take photos.',zh:'确认能否拍照',opts:['How much is the ticket?','Is photography allowed here?','Could I have a menu?'],a:1,note:'allowed = 被允许。以现场提示为准。'}]),
shopping:L('Market & shops','购物与付款','🛍️','询价、试穿、询问付款与退换。',[['price','价格'],['receipt','收据'],['try on','试穿'],['contactless','非接触式支付']], [['Shopkeeper','Hi there! Can I help you?','你好！有什么可以帮你？'],['You','I’m just looking, thanks.','我先随便看看，谢谢。'],['You','How much is this?','这个多少钱？'],['You','Could I try this on, please?','我可以试穿吗？'],['You','Can I have a receipt, please?','能给我收据吗？']], [{q:'You are browsing, not ready to buy.',zh:'只是随便逛逛',opts:['I’m just looking, thanks.','I’m staying seven days.','Where is the platform?'],a:0,note:'简单礼貌地回应店员。'},{q:'Ask for proof of payment.',zh:'希望拿到收据',opts:['Could I have the bill?','Can I have a receipt, please?','Which way is north?'],a:1,note:'receipt = 收据。'}]),
rental:L('Car hire','租车自驾','🚗','为英国独立出行练习租车交接用语；实际驾照、保险和驾驶规则需另行核实。',[['driving licence','驾驶证'],['insurance','保险'],['automatic','自动挡'],['fuel policy','燃油规则']], [['You','I have a booking for a rental car.','我预订了一辆租车。'],['Staff','May I see your driving licence, please?','可以看一下您的驾照吗？'],['You','Of course. Is it an automatic?','当然。这是自动挡吗？'],['You','What does the insurance cover?','保险涵盖哪些内容？'],['You','Where should I return the car?','我应该在哪里还车？']], [{q:'Ask whether the car has an automatic transmission.',zh:'确认是否自动挡',opts:['Is it an automatic?','Is breakfast included?','Can I pay by card?'],a:0,note:'automatic 自动挡；manual 手动挡。'},{q:'Ask about insurance coverage.',zh:'询问保险保障范围',opts:['How long is the walk?','What does the insurance cover?','Which platform do I need?'],a:1,note:'cover = 涵盖；注意实际合同。'}],'下一站'),
hiking:L('Seven Sisters · English Channel','七姐妹白崖 · 英吉利海峡','🌊','在英格兰南部东萨塞克斯的七姐妹白崖认识海峡、白垩岩与海岸侵蚀，练习徒步问路和安全表达。地图为研学示意，不是导航或天气、潮汐实时记录。',[['white chalk cliffs','白垩岩悬崖'],['English Channel','英吉利海峡'],['coast','海岸'],['coastal erosion','海岸侵蚀'],['footpath','步道'],['cliff edge','悬崖边缘'],['tide','潮汐'],['East Sussex','东萨塞克斯']], [['You','Where are we now?','我们现在在哪里？'],['Guide','We are at the Seven Sisters, on the south coast of England.','我们在英格兰南部海岸的七姐妹白崖。'],['You','Is that the English Channel?','那就是英吉利海峡吗？'],['Guide','Yes. It lies between England and France.','是的，它位于英格兰与法国之间。'],['You','Why are the cliffs white?','为什么悬崖是白色的？'],['Guide','They are made of chalk. Waves slowly wear away the rock.','它们由白垩岩组成。海浪逐渐侵蚀岩石。'],['You','Which way is the safe footpath?','安全步道怎么走？'],['Guide','Stay on the path and keep at least five metres from the cliff edge and base.','留在步道上，距离崖边和崖脚至少5米。'],['You','Is it windy today? Should we check the tide times?','今天风大吗？我们需要查看潮汐时间吗？'],['Guide','Yes. Check the weather and tide times before you go.','是的，出发前查看天气和潮汐。']], [{q:'Where is the English Channel?',zh:'海峡位于哪里？',opts:['Between England and France.','Between London and York.','Between two train stations.'],a:0,note:'English Channel 位于英格兰和法国之间。'},{q:'Why are the Seven Sisters white?',zh:'白崖为什么是白色？',opts:['They are covered in paint.','They are made of chalk.','They are made of ice.'],a:1,note:'chalk = 白垩岩。'},{q:'How do you stay safe near the cliffs?',zh:'在悬崖附近如何安全？',opts:['Walk right to the edge.','Cross the river at high tide.','Stay on the path and keep away from the edge.'],a:2,note:'官方提示：距崖边及崖脚至少5米，并检查天气与潮汐。'}],'自然地理'),
emergency:L('Help & pharmacy','求助与药店','✚','能够清楚说明需要帮助、正在不舒服或丢失重要物品。紧急情况下请向当地正式救援机构求助。',[['I need help','我需要帮助'],['pharmacy','药店'],['I feel unwell','我感觉不舒服'],['lost passport','护照丢失']], [['You','Excuse me, I need help.','对不起，我需要帮助。'],['Staff','What seems to be the problem?','您怎么了？'],['You','I feel unwell. Where is the nearest pharmacy?','我不舒服。最近的药店在哪里？'],['You','I’ve lost my passport.','我弄丢了护照。'],['You','Could you help me contact the police?','能帮我联系警察吗？']], [{q:'You have lost your passport.',zh:'你弄丢了护照',opts:['I’ve lost my passport.','I’d like a takeaway.','I want a room key.'],a:0,note:'I’ve lost… = 我弄丢了……。'},{q:'You need urgent help.',zh:'你需要紧急帮助',opts:['I’m just looking.','I need help. Could you call the emergency services?','Could I have a flat white?'],a:1,note:'需要实际救援时，立即找当地紧急服务。'}])
};
const Q=(q,zh,opts,a,note)=>({q,zh,opts,a,note});
Object.assign(lessons,{
transport:L('Tube to Baker Street','地铁去贝克街','🚇','从 Oxford Circus 出发，乘 Bakerloo line 北行，经 Regent’s Park（摄政公园站），第二站 Baker Street 下车，无需换乘。Sherlock 的第一条线索就在这里。示例路线，出发前查 TfL。',[['Bakerloo line','贝克卢线'],['northbound','北行'],['tap in / tap out','刷卡进站／出站'],['mind the gap','小心站台缝隙'],['get off','下车']], [['You','Excuse me, how do I get to Baker Street?','请问怎么去贝克街？'],['Staff','Take the Bakerloo line northbound.','搭乘贝克卢线北行。'],['You','Do I need to change trains?','需要换乘吗？'],['Staff','No, it’s direct.','不用，可以直达。'],['You','Can I use my contactless card?','我可以用非接触式银行卡吗？'],['Staff','Yes. Tap in and tap out with the same card.','可以，进出站使用同一张卡。']], [Q('Which line do I take from Oxford Circus to Baker Street?','选择正确线路',['The Central line.','The Bakerloo line northbound.','The Bakerloo line southbound.'],1,'北行 Bakerloo：Oxford Circus → Regent’s Park → Baker Street；实际服务以 TfL 为准。'),Q('Do I need to change trains?','这段线路是否直达？',['No, it’s direct.','Yes, at Piccadilly Circus.','Only after leaving the station.'],0,'这是两站直达的练习情境，中途无需换乘。'),Q('What does “tap out” mean?','理解出站指示',['Buy a paper ticket.','Wait for the train.','Touch your card on the reader when leaving.'],2,'进出站用同一张卡或设备。'),Q('Mind the gap.','听懂安全提示',['小心站台与列车之间的缝隙','请到售票亭','北行列车已取消'],0,'Mind the gap 是伦敦地铁常见提示。')]),
directions:L('Sherlock’s Baker Street','贝克街侦探问路','🔎','从地铁站出来，向行人确认 221B Baker Street 的位置和入口。地图与指示为模拟任务，不是导航。',[['exit','出口'],['across the road','马路对面'],['next to','紧挨着'],['entrance','入口'],['221B Baker Street','贝克街 221B']], [['You','Excuse me, where is 221B Baker Street?','请问贝克街221B在哪里？'],['Local','It’s on Baker Street, near the Underground station.','在贝克街，离地铁站不远。'],['You','Which exit should I take?','我应该走哪个出口？'],['Local','Follow the signs for Baker Street.','请跟着贝克街的指示牌走。'],['You','Is the museum within walking distance?','博物馆在步行距离内吗？'],['You','Is this the entrance to the Sherlock Holmes Museum?','这里是福尔摩斯博物馆入口吗？']], [Q('Ask for the right exit.','出地铁前确认出口',['Which exit should I take?','Where is the menu?','May I pay?'],0,'Which exit… 用于车站或建筑出口。'),Q('The entrance is next to the shop.','听懂入口位置',['在店铺对面','在店铺旁边','穿过店铺'],1,'next to = 在旁边。'),Q('Ask if you can walk there.','确认是否能步行抵达',['Is it an automatic?','Do I need to book a table?','Is it within walking distance?'],2,'within walking distance = 在步行可达范围。')]),
museum:L('British Museum · Great Court','大英博物馆漫游','🏛️','从大中庭玻璃穹顶走进中国瓷器展区和古埃及收藏，像探索者一样询问展品与导览，表达自己的感受。场景为示意。',[['Great Court','大中庭'],['Rosetta Stone','罗塞塔石碑'],['Chinese ceramics','中国陶瓷'],['porcelain','瓷器'],['exhibit label','展签'],['gallery','展厅']], [['You','Excuse me, where is the Rosetta Stone?','请问罗塞塔石碑在哪里？'],['Staff','It’s displayed in Room 4. Let me show you on the map.','它在4号展厅展出。我在地图上给您指一下。'],['You','I’m particularly interested in Chinese ceramics.','我尤其对中国瓷器感兴趣。'],['You','Could you tell me where this object comes from?','您能告诉我这件展品来自哪里吗？'],['Staff','You can read about its history on the label.','可以通过展签了解历史。'],['You','Is photography allowed in this gallery?','这个展厅允许拍照吗？'],['You','These objects have travelled across centuries.','这些造物穿越了数个世纪。']], [Q('Where is the Rosetta Stone?','向工作人员询问后确认所在展区',['Room 4.','The café.','The hotel reception.'],0,'博物馆官方导览显示 Room 4；临时调整以现场为准。'),Q('What does “exhibit label” mean?','看懂文物旁的英文标签',['门票','展签','车票'],1,'展签通常提供名称和来源等信息。'),Q('Ask about the origin of an object.','询问展品来自哪里',['How much is the bill?','Is this seat taken?','Where does this object come from?'],2,'come from 用于问来源或产地。')]),
gallery:L('National Gallery','国家美术馆看展','🖼️','在特拉法加广场看画展，询问门票、作品、艺术家、拍照与参观指南。',[['painting','画作'],['portrait','肖像画'],['landscape','风景画'],['admission','入场'],['permanent collection','常设馆藏']], [['You','Do I need to book a ticket in advance?','我需要提前预约门票吗？'],['Staff','General admission is free. You can check availability online.','常规入场免费。可在线查看预约情况。'],['You','Which gallery has the paintings by Van Gogh?','梵高的画作在哪个展厅？'],['Staff','Let’s check the current floor plan.','我们查一下当前的展厅图。'],['You','Who painted this landscape?','这幅风景画是谁画的？'],['You','I love the colours and the light.','我喜欢它的色彩和光线。']], [Q('Ask if an advance booking is necessary.','询问是否要预约',['Can I take this painting home?','Do I need to book in advance?','Could I have a flat white?'],1,'book in advance = 提前预订。'),Q('Who painted this landscape?','你在问什么？',['谁画的这幅风景画','哪里可以买颜料','哪天闭馆'],0,'painted 是 paint 的过去式。'),Q('Compliment the picture.','表达看画的感受',['I’ve lost my passport.','The train is delayed.','I love the colours and the light.'],2,'colours 用英式拼法。')]),
rail:L('King’s Cross → York & Cambridge','铁路出行研学','🚆','从伦敦国王十字站去约克或剑桥，确认目的地、直达车、站台与来回票。站台及车次请查看实时屏。',[['departure board','出发信息屏'],['return ticket','往返票'],['direct train','直达列车'],['platform','站台'],['off-peak','非高峰时段']], [['You','I’d like a return ticket to York, please.','我想买一张往返约克的火车票。'],['Staff','What time would you like to travel?','您想什么时候出发？'],['You','Is there a direct train?','有直达列车吗？'],['You','Which platform does the train leave from?','火车从哪个站台出发？'],['Staff','Please check the departure board.','请查看出发信息屏。'],['You','Is this the right train for Cambridge?','这是去剑桥的车吗？']], [Q('You want to go and come back.','买往返车票',['A single ticket.','An airport transfer.','A return ticket.'],2,'return ticket 是往返票。'),Q('Which platform does the train leave from?','你想核对什么？',['站台','票价','行李大小'],0,'站台以实时屏信息为准。'),Q('Ask whether you need to change trains.','确认是否直达',['Is that to take away?','Is there a direct train?','Can I take photographs?'],1,'direct train = 直达列车。')]),
restaurant:L('A meal in magical York','约克魔法小巷点餐','🍽️','在以 Shambles 为灵感的小巷餐馆点餐，询问推荐、过敏原和结账；把魔法打卡变成真实情境口语。',[['table for one','一人桌'],['menu','菜单'],['fish and chips','炸鱼薯条'],['vegetarian','素食的'],['the bill','账单']], [['You','Hi, a table for one, please.','你好，一位，谢谢。'],['Waiter','Would you like to see the menu?','您要看菜单吗？'],['You','What do you recommend?','您有什么推荐？'],['You','Could I have the fish and chips, please?','请给我一份炸鱼薯条。'],['You','Does this contain nuts?','这里面有坚果吗？'],['You','Could I have the bill, please?','请帮我结账。']], [Q('Ask for the recommended dish.','请店员推荐菜品',['What do you recommend?','Where is the platform?','Can I check in?'],0,'recommend = 推荐。'),Q('Does this contain nuts?','询问什么？',['价格','是否含坚果','是不是热的'],1,'有过敏的访客应主动说明具体过敏原。'),Q('You want to pay.','吃完结账',['Could I see the menu?','Which way is north?','Could I have the bill, please?'],2,'英式英语结账常用 bill。')]),
punting:L('Cambridge · River Cam','剑桥撑篙船','🛶','剑桥大学城研学：在康河预订撑篙船，选有人掌篙的游船，问时长、价格和安全提醒。',[['punt','撑篙船'],['punting','撑篙游船'],['guided tour','有向导的游览'],['life jacket','救生衣'],['college','学院']], [['You','Hello! I’d like to go punting on the River Cam.','你好！我想在康河坐撑篙船。'],['Guide','Would you like a guided tour or a self-hire punt?','您想要向导带领还是自己租船？'],['You','A guided tour, please. How long does it last?','有向导的。请问多长时间？'],['You','How much is it per person?','每人多少钱？'],['You','Are life jackets available?','有救生衣吗？'],['You','Could you tell us about the colleges along the river?','可以介绍沿岸的学院吗？']], [Q('You don’t want to steer the punt yourself.','选择有人掌篙的游览',['A self-hire punt, please.','A guided tour, please.','A single ticket, please.'],1,'guided tour = 有向导的游览。'),Q('Ask how long the punting trip lasts.','询问持续时间',['How long does it last?','Who painted it?','Is breakfast included?'],0,'How long does it last? = 持续多久。'),Q('You want to check safety equipment.','询问安全装备',['Do you sell wands?','Is the café open?','Are life jackets available?'],2,'实际遵循船方安全指导。')]),
christmas:L('A magical Christmas in York','约克圣诞魔法研学','🎄','圣诞特别支线：受哈利·波特和约克魔法小巷启发的圣诞研学任务。完成 3 条线索，获得专属魔法徽章。',[['Christmas market','圣诞集市'],['wand','魔杖'],['gift wrapping','礼品包装'],['hot chocolate','热巧克力'],['souvenir','纪念品'],['clue','线索']], [['You','Excuse me, is there a wand shop near here?','请问附近有魔杖店吗？'],['Shopkeeper','Yes, look for the shop on the left.','有，找左边的店。'],['You','I’m looking for a Christmas present. Could you gift-wrap this?','我在找圣诞礼物。可以帮我包装吗？'],['You','Could I have a hot chocolate, please?','请给我一杯热巧克力。'],['Stallholder','Would you like marshmallows?','加棉花糖吗？'],['You','Yes, please. Merry Christmas!','好的，谢谢。圣诞快乐！']], [Q('Clue 1: ask where the wand shop is.','线索一：寻访魔杖铺',['Where is the wand shop?','Where is the baggage carousel?','What time is check-out?'],0,'🎁 第一份线索：WAND。'),Q('Clue 2: you want the present wrapped.','线索二：礼物包装',['Could you open this?','Could you gift-wrap this?','Could you check my passport?'],1,'🎁 第二份线索：GIFT。'),Q('Clue 3: order a festive drink.','线索三：给自己一杯热饮',['A return ticket, please.','A life jacket, please.','Could I have a hot chocolate, please?'],2,'🎁 第三份线索：HOT CHOCOLATE。圣诞快乐！')],'特别支线')
});
const mission={
immigration:['Heathrow / ARRIVAL','拿到研学手册第一枚章。回答来访目的、停留时间、住宿。'],
baggage:['HEATHROW / BAGGAGE','找到行李转盘，并为行李丢失做好准备。'],
hotel:['BLOOMSBURY / CHECK-IN','办理入住，把行李放好再出发。'],
transport:['OXFORD CIRCUS / TUBE CLUE','任务：北行两站，经 Regent’s Park 抵达 Baker Street。'],
directions:['221B BAKER STREET / DETECTIVE','从站口找到 221B，解锁侦探印章。'],
cafe:['BLOOMSBURY / COFFEE BREAK','点一杯 flat white，坐下来休息。'],
museum:['GREAT COURT / MUSEUM EXPLORER','穹顶、罗塞塔石碑、瓷器与展签。'],
gallery:['TRAFALGAR SQUARE / ART EXPLORER','问一幅画，试着说出自己的感受。'],
rail:['KING’S CROSS / RAIL ADVENTURE','确认目的地、车票、站台。'],
restaurant:['YORK / MAGICAL SHAMBLES','在魔法小巷吃饭，学习点餐和结账。'],
punting:['CAMBRIDGE / RIVER CAM','预订有人撑篙的船，问时长和沿岸学院。'],
emergency:['TRAVEL SAFETY / HELP','学会求助、说明不舒服与证件遗失。'],
christmas:['YORK / FESTIVE QUEST','集齐 WAND · GIFT · HOT CHOCOLATE 三枚线索。']
};
const references={transport:['TfL Bakerloo line','https://tfl.gov.uk/tube/route/bakerloo'],museum:['British Museum 官方导览','https://www.britishmuseum.org/visit'],gallery:['National Gallery 参观指南','https://www.nationalgallery.org.uk/visiting/plan-your-visit/'],rail:['National Rail 约克铁路指南','https://www.nationalrail.co.uk/discover-by-train/great-british-destinations/visit-york-by-train/'],restaurant:['Visit York Magic York','https://visityork.org/media/media-visits/magic-york'],christmas:['Visit York · Magic York','https://visityork.org/media/media-visits/magic-york']};

lessons.landmarks=L('Textbook to the World','课本地标打卡','📖','把课本带到泰晤士河边，抬头认出书封上的大本钟。从课本到 3D 模型，用英语描述地标、询问桥的方向、邀请同行者帮忙拍照。这里是独立研学特别任务，计入全部 26 个场景的结业要求。',[['Big Ben','大本钟（原指塔内报时大钟；日常也指整座钟塔）'],['Elizabeth Tower','伊丽莎白塔'],['Houses of Parliament','英国议会大厦'],['River Thames','泰晤士河'],['Westminster Bridge','威斯敏斯特桥'],['landmark','地标'],['take a photo','拍照']], [['You','Look! That’s Big Ben, just like in my English textbook.','看！那是大本钟，跟我的英语课本上一样。'],['Friend','We’re standing by the River Thames.','我们正站在泰晤士河边。'],['You','Excuse me, how do I get to Westminster Bridge?','请问怎么去威斯敏斯特桥？'],['Local','Follow the signs for Westminster.','跟着威斯敏斯特的指示牌走。'],['You','Could you take a photo of me with Big Ben in the background?','能帮我拍张以大本钟为背景的照片吗？'],['You','I used to see this in a textbook. Now I’m here!','以前我在课本上看到它，现在我就在这里！']], [Q('Which river runs by Westminster?','识别地标：威斯敏斯特旁边这条河叫什么？',['The River Thames.','The River Cam.','The River Ouse.'],0,'River Thames 是泰晤士河；River Cam 在剑桥，River Ouse 流经约克。'),Q('Ask a friend to take your photo with the landmark behind you.','和课本封面打卡，邀请同行者拍照',['Could I have the bill, please?','Could you take a photo of me with Big Ben in the background?','Which platform do I need?'],1,'in the background = 在背景中。'),Q('I used to see this in a textbook. Now I’m here!','表达从课本走向现实',['我正在买一本课本','我忘了带课本','以前在课本上见过，现在亲身来到这里'],2,'used to 表示过去经常或曾经做某事。')],'研学彩蛋');
mission.landmarks=['WESTMINSTER / TEXTBOOK TO THE WORLD','把课本上的大本钟变成真实世界的第一枚地标徽章。'];

Object.assign(lessons,{
immigration:L('London Heathrow Airport (LHR)','伦敦希思罗机场入境','🛂','Welcome to London! 从伦敦希思罗机场抵达开始，先跟读一句欢迎语，再练入境。准备按真实情况回答入境目的、停留时长、住宿和返程。示例旅客不是实际个人信息。',[['Welcome to London!','欢迎来到伦敦！'],['passport control','入境检查'],['purpose of visit','来访目的'],['holiday','度假'],['return ticket','返程票'],['booking confirmation','预订确认单']], [['Announcement','Welcome to London!','欢迎来到伦敦！'],['You','Welcome to London!','跟读欢迎语：欢迎来到伦敦！'],['Officer','Good morning. May I see your passport, please?','早上好，请出示护照。'],['You','Certainly. Here you are.','当然，给您。'],['Officer','What is the purpose of your visit?','您来访的目的是什么？'],['You','I’m here on holiday.','我来度假。'],['Officer','How long will you stay in the UK?','您会在英国停留多久？'],['You','About nine days.','大约九天。（练习示例）'],['Officer','Where are you staying?','您住在哪里？'],['You','At a hotel in central London. Here is my booking confirmation.','伦敦市中心一家酒店，这是我的预订确认单。'],['Officer','Do you have a return ticket?','有返程机票吗？'],['You','Yes, here it is.','有，在这里。（请据实回答）']], [Q('May I see your passport, please?','出示护照时怎么说？',['Certainly. Here you are.','I’d like a sandwich.','Turn left.'],0,'Here you are 是递交东西的礼貌说法。'),Q('What is the purpose of your visit?','假设你确实来观光，怎么回答？',['I’m here on holiday.','It’s on the left.','I have a bag.'],0,'回答真实来访目的。'),Q('How long will you stay?','假设你计划停留九天',['At a hotel.','About nine days.','By card, please.'],1,'时长须与你的实际计划一致。'),Q('Where are you staying?','回答真实住宿信息或出示预订',['At a hotel in central London.','Nine days.','At passport control.'],0,'回答实际旅馆地址，别背不符合实情的答案。')]),
baggage:L('Heathrow Baggage & Customs','希思罗取行李与海关','🧳','过入境检查后寻找转盘、行李服务、海关出口。若有申报物品，遵守实际规则并如实申报。',[['baggage reclaim','行李提取处'],['carousel','行李转盘'],['customs','海关'],['declare','申报'],['way out','出口']], [['You','Excuse me, where is baggage reclaim?','请问行李提取处在哪？'],['Staff','Follow the signs to carousel five.','按指示牌到五号转盘。（模拟）'],['You','My suitcase hasn’t arrived.','我的行李箱还没到。'],['Staff','Could I see your baggage tag, please?','能看一下行李标签吗？'],['You','Here it is. Where is customs?','给您。海关在哪？'],['Staff','Follow the signs. If you need to declare something, ask the customs staff.','跟着指示牌走。如果需要申报，请咨询海关工作人员。']], [Q('Your suitcase is missing.','行李没到怎么说？',['My suitcase hasn’t arrived.','My coffee is cold.','I want the bill.'],0,'suitcase 是行李箱。'),Q('What does “customs” mean?','标示理解',['海关','咖啡店','地铁站'],0,'customs = 海关。'),Q('You need to know where to leave.','询问出口',['Can I book a seat?','Where is the way out?','How much is this?'],1,'way out = 出口。')]),
airporttrain:L('Heathrow to London','希思罗机场铁路进城','🚆','从希思罗机场跟随 TRAINS / UNDERGROUND 指示牌。一般可选择 Heathrow Express、Elizabeth line 或 Piccadilly line；按目的地和实际航站楼选择。节假日、临时停运及票价以官网为准。本场景不固定航站楼。',[['train station','火车站'],['departure board','发车信息屏'],['direct train','直达列车'],['single ticket','单程票'],['platform','站台']], [['You','How do I get to central London?','请问怎么去伦敦市区？'],['Staff','Follow the yellow signs for the way out.','先跟随黄色出口指示牌。'],['You','Is there a direct train?','有没有直达列车？'],['Staff','Yes, check the departure board for the next train.','有，请看发车信息屏。'],['You','Which platform do I need?','我应该去哪个站台？'],['Staff','Please check the departure board.','请查看发车屏。'],['You','Can I buy a single ticket, please?','可以买一张单程票吗？'],['Staff','Certainly. Here you are.','当然，给您。']], [Q('Is there a direct train?','问路与换乘：你在询问什么？',['是否有直达列车','是否可以入住酒店','行李是否丢失'],0,'direct train = 直达列车；实际服务以官网为准。'),Q('You only need to go one way.','购买单程票',['A return ticket.','A table for one.','A single ticket, please.'],2,'single ticket 表示单程票。')],'探索支线'),
museum:L('British Museum','大英博物馆','🏛️','进入大英博物馆，仰望大中庭玻璃与钢结构屋顶，再辨认中央圆形阅览室；问展厅、拍照和展品来源。简单英语即可。',[['museum','博物馆'],['gallery','展厅'],['dome','穹顶（圆形阅览室有独立内穹顶）'],['porcelain','瓷器'],['label','展签']], [['You','Is this the Great Court?','这里是大中庭吗？'],['Staff','Yes. Welcome to the museum.','是的，欢迎来到博物馆。'],['You','Where can I see Chinese ceramics?','在哪里可以看中国陶瓷？'],['Staff','Let me show you on the map.','我在地图上指给您看。'],['You','Where is this vase from?','这个花瓶来自哪里？'],['You','Can I take photos here?','这里可以拍照吗？']], [Q('Where can I see Chinese ceramics?','询问中国瓷器的位置',['Where can I see Chinese ceramics?','Where is my suitcase?','A table for one.'],0,'问展厅即可，不需要背文物学术术语。'),Q('Can I take photos here?','这里可以拍照吗？应该怎么做？',['Always take photos.','Check the signs or ask staff.','Buy a coffee first.'],1,'不同场馆和展区规则可能不同。')]),
gallery:L('National Gallery · Turner & £20','国家美术馆 · 透纳与20英镑','🖼️','从一张20英镑纸币找到一幅名画，用简单英语描述船、日落和颜色。不背长篇艺术史。',[['painting','画作'],['artist','艺术家'],['banknote','纸币'],['twenty pounds','20英镑'],['ship','船'],['sunset','日落']], [['You','Who painted this?','这幅画是谁画的？'],['Guide','J. M. W. Turner, in 1839. It is called The Fighting Temeraire.','透纳于1839年创作，作品名为《被拖去解体的战舰无畏号》。'],['You','I can see a ship and a sunset.','我能看到一艘船和日落。'],['Guide','Look for this painting on the twenty-pound note.','在20英镑纸币上找这幅画的图案。'],['You','The same painting is on the banknote!','纸币上也有这幅画！'],['You','I like the colours and the light.','我喜欢它的色彩和光线。']], [Q('Who painted this?','画家是谁？',['J. M. W. Turner.','Sherlock Holmes.','Isaac Newton.'],0,'Turner 是透纳。'),Q('What can you see in the painting?','描述画中景物',['A train and a hotel.','A ship and a sunset.','A cup of tea.'],1,'A ship and a sunset. 一艘船和日落。'),Q('Which banknote features the painting?','画作图案在哪张英镑纸币上？',['Five pounds.','Ten pounds.','Twenty pounds.'],2,'英格兰银行20英镑纸币背面有透纳与此画图案。')]),
readingroom:L('Round Reading Room','圆形阅览室','📚','仰望金边蓝色穹顶和圆形书架，学习描述建筑和安静空间。',[['dome','圆顶'],['bookshelf','书架'],['reading room','阅览室','This is the Round Reading Room.'],['ceiling','天花板']], [['You','What a beautiful room!','多美的房间！'],['Guide','This is the Round Reading Room.','这是圆形阅览室。'],['You','Look at the ceiling. It’s amazing!','看天花板，太壮观了！'],['You','Can we go inside?','我们可以进去吗？'],['Guide','Please check the visitor information.','请查看参观信息。']], [Q('What does “dome” mean?','识别圆形空间',['书桌','穹顶','窗户'],1,'观察你在 3D 场景里看到的结构。'),Q('How do you express admiration?','表达惊叹',['What a beautiful room!','I want a refund.','My bag is missing.'],0,'What a + 名词，是很自然的感叹句。')],'文化支线'),
bakerplatform:L('Baker Street · Way Out','贝克街站台出站','🚇','到达贝克街站，认出瓷砖站牌和 Way out，走向福尔摩斯相关地点。',[['station','车站'],['way out','出口'],['platform','站台'],['statue','雕像']], [['You','Is this Baker Street?','这是贝克街吗？'],['Staff','Yes. This is Baker Street.','对，这里是贝克街。'],['You','Which way is the exit?','出口怎么走？'],['Staff','Follow the yellow signs for the way out.','跟着黄色出口指示牌。'],['You','Where is the Sherlock Holmes statue?','福尔摩斯雕像在哪？']], [Q('What does “Way out” mean?','读懂黄色指示牌',['进站','行李','出口'],2,'Way out 是英国常见出口标识。'),Q('Ask where the statue is.','询问雕像',['Where is the Sherlock Holmes statue?','What time is breakfast?','Could I have hot chocolate?'],0,'where is… 询问地点。')],'侦探支线'),
speedys:L('Speedy’s Café','神探夏洛克咖啡馆','☕','电视剧相关真实街区咖啡馆的教学模拟场景，与贝克街 221B 博物馆是不同实际位置。点三明治和茶，练习确认堂食还是外带。',[['sandwich','三明治'],['tea','茶'],['ham','火腿'],['takeaway','外带']], [['You','Could I have a sandwich and a cup of tea, please?','请给我一个三明治和一杯茶。'],['Staff','Would you like cheese or ham?','要芝士还是火腿？'],['You','Cheese, please.','芝士，谢谢。'],['Staff','Eat in or takeaway?','堂食还是外带？'],['You','Eat in, please.','堂食，谢谢。']], [Q('How do you order a sandwich?','点一份三明治',['Could I have a sandwich, please?','Is this Baker Street?','I have a return ticket.'],0,'Could I have… please?'),Q('Eat in or takeaway?','你想堂食',['Takeaway.','Eat in, please.','Northbound.'],1,'eat in = 堂食。')],'侦探支线'),
towerbridge:L('Tower Bridge · River Thames','课本伦敦塔桥','🌉','对照英语课本里的塔桥，找双塔和泰晤士河，学习询问过桥及拍照。',[['Tower Bridge','伦敦塔桥'],['tower','塔楼'],['river','河流'],['walkway','步道'],['photo','照片']], [['You','Is that Tower Bridge?','那是伦敦塔桥吗？'],['Guide','Yes. Look at the two towers.','是的，看那两座塔。'],['You','Can we walk across the bridge?','我们可以步行过桥吗？'],['You','Could you take a photo for me?','能帮我拍张照片吗？'],['You','It’s just like my English textbook!','跟我的英语课本一样！']], [Q('What is the famous bridge with two towers?','识别教材地标',['Tower Bridge.','Westminster Bridge.','London Bridge.'],0,'Tower Bridge 与 London Bridge 是不同的桥。'),Q('Could you take a photo for me?','你想请对方帮什么忙？',['帮忙拍照','帮买火车票','帮点餐'],0,'take a photo for me 表示帮我拍照。')],'课本支线'),
cambridgecollege:L('Cambridge · College & Newton','剑桥学院与牛顿苹果树','🍎','从康河叹息桥转到 Trinity College 的 Great Gate，认识学院及牛顿苹果树。剑桥的树与英国林肯郡原树有嫁接关系。',[['college','学院'],['bridge','桥'],['apple tree','苹果树'],['scientist','科学家'],['gravity','重力']], [['You','Which college is this?','这是哪所学院？'],['Guide','This is Trinity College.','这是三一学院。'],['You','Where is Newton’s apple tree?','牛顿苹果树在哪里？'],['Guide','It’s near the Great Gate.','在大门附近。'],['You','Newton was a famous scientist.','牛顿是一位著名的科学家。'],['You','Can we take a photo of the tree?','我们可以给树拍照吗？']], [Q('Where is Newton’s apple tree?','询问地标',['Where is Newton’s apple tree?','Where is the ticket office?','Is this a wand?'],0,'练习询问学院景物，不要求讲物理难题。'),Q('What does “gravity” mean?','牛顿主题基础单词',['光线','重力','风景'],1,'gravity = 重力。')],'剑桥支线'),
yorkalley:L('York · Magical Alley','约克古街探秘','✨','沿狭窄石板街进入魔法小巷，向向导问去魔杖铺、餐厅和老城的路。受 Harry Potter 文化探索启发，独立研学模拟。',[['alley','小巷'],['wand shop','魔杖店'],['turn left','左转'],['straight ahead','直走']], [['You','Excuse me, where is the wand shop?','请问魔杖店在哪里？'],['Guide','Go straight ahead and turn left.','一直走，然后左转。'],['You','Is there a restaurant nearby?','附近有餐厅吗？'],['Guide','Yes, it’s on the right.','有，在右手边。'],['You','Thank you! I love this street.','谢谢！我喜欢这条街。']], [Q('Go straight ahead and turn left.','听懂小巷指路',['向右走','直走然后左转','原地不动'],1,'straight ahead = 一直走。'),Q('Ask about a nearby restaurant.','问附近有没有吃饭的地方',['Is there a restaurant nearby?','Could you show me your passport?','Where is the baggage carousel?'],0,'nearby = 附近。')],'魔法支线'),
shopping:L('The Shop That Must Not Be Named','约克魔杖铺购物','🪄','以约克古街真实魔法主题店铺为灵感的独立研学模拟。选择特色纪念品、询价、比较和刷卡付款。所有价格虚构，仅作练习。',[['wand','魔杖'],['souvenir','纪念品'],['scarf','围巾'],['How much?','多少钱？'],['receipt','小票']], [['Shopkeeper','Hello! Can I help you?','你好！需要帮忙吗？'],['You','I’m looking for a wand.','我想买一根魔杖。'],['You','How much is this one?','这根多少钱？'],['Shopkeeper','It’s twelve pounds.','12英镑。（练习价格）'],['You','Do you have a cheaper one?','有更便宜的吗？'],['You','I’ll take this one. Can I pay by card?','我买这根，可以刷卡吗？'],['You','Could I have a receipt, please?','可以给我小票吗？']], [Q('How much is this wand?','你问的是什么？',['魔杖价格','魔杖的历史','店在哪里'],0,'How much is…? = ……多少钱？'),Q('You want a less expensive souvenir.','想买更便宜的',['Do you have a cheaper one?','I’m here on holiday.','Is this the Great Court?'],0,'cheaper = 更便宜。'),Q('You want to buy it.','决定买下',['Where is the exit?','I’ll take this one.','It’s raining.'],1,'I’ll take this one. 买东西时很实用。')],'魔法购物'),
theatre:L('West End · Les Misérables','伦敦西区悲惨世界','🎭','在 Sondheim Theatre 的剧场外观模拟场景完成音乐剧订票、找座位、询问中场和节目册。表演安排请查官方实时信息。',[['musical','音乐剧'],['box office','售票处'],['seat','座位'],['interval','中场休息'],['programme','节目册']], [['You','I’d like a ticket for Les Misérables, please.','我想买一张《悲惨世界》的票。'],['Staff','Which performance would you like?','想看哪一场？'],['You','The evening show, please. How much is a ticket?','晚场，谢谢。一张票多少钱？'],['You','Could you show me to my seat?','能告诉我座位在哪里吗？'],['You','Is there an interval?','有中场休息吗？'],['You','Could I buy a programme?','可以买一本节目册吗？']], [Q('Ask to buy a musical ticket.','准备买音乐剧门票',['I’d like a ticket for Les Misérables, please.','I’d like a wand.','Where is the nearest pharmacy?'],0,'ticket for + 剧名。'),Q('What is an interval?','识别剧院术语',['机场接驳','中场休息','行李转盘'],1,'英式英语 interval 常指表演中场休息。'),Q('Ask where your seat is.','入场找座位',['Could I have the menu?','Can I pay by card?','Could you show me to my seat?'],2,'show me to my seat = 带我去座位。')],'西区剧场')
});
Object.assign(mission,{immigration:['HEATHROW / ARRIVALS','准备护照，练真实目的、停留时间、酒店与返程说明。'],baggage:['HEATHROW / BAGGAGE & CUSTOMS','找行李转盘、海关出口和铁路进城。'],airporttrain:['HEATHROW / TRAINS & UNDERGROUND','问路、买单程火车票到市区。'],readingroom:['MUSEUM / ROUND READING ROOM','观察金边穹顶，描述空间。'],bakerplatform:['BAKER STREET / WAY OUT','从仿实拍瓷砖站台找到出口。'],speedys:['LONDON / SPEEDY’S CAFE','给侦探旅程加一份三明治。'],towerbridge:['TEXTBOOK / TOWER BRIDGE','找双塔与河流，练过桥拍照。'],cambridgecollege:['CAMBRIDGE / TRINITY COLLEGE','从康河来到学院及牛顿苹果树。'],yorkalley:['YORK / NARROW MAGIC LANE','找到魔杖铺和餐馆。'],shopping:['YORK / MAGIC SHOP','选纪念品、询价和付款。'],theatre:['WEST END / SONDHEIM','买票、找座位、问中场。']});
lessons.yorkmarket=L('Shambles Market & York Minster','约克集市与大教堂','🏰','从约克古街走进露天集市，读懂导向牌，并发现城市天际线的哥特式大教堂。观察集市和教堂地标；出行时请查当地地图和营业时间。',[['market','集市'],['market stall','摊位'],['cathedral','大教堂'],['tower','钟塔 / 塔楼'],['city skyline','城市天际线'],['street map','街区地图']], [['You','Excuse me, where is the Shambles Market?','请问约克集市在哪里？'],['Guide','It is near the Shambles, in the centre of York.','它在约克市中心的古街附近。'],['You','Could you show me on the map?','您能在地图上指给我看吗？'],['You','What is that tall building?','那座高大的建筑是什么？'],['Guide','That is York Minster, a Gothic cathedral.','那是约克大教堂，一座哥特式建筑。'],['You','Is it a short walk from here?','从这里步行近吗？'],['Guide','Yes, follow the signs and check your map.','是的，跟着指示牌走，再查看你的地图。'],['You','Could I have a cup of tea, please?','请给我一杯茶。']], [Q('You cannot find the market.','向路人询问集市',['Excuse me, where is the Shambles Market?','How much is my room?','I have a return ticket.'],0,'用 Excuse me, where is… 礼貌问路。'),Q('What is York Minster?','约克大教堂是什么？',['A train station.','A Gothic cathedral.','A coffee shop.'],1,'cathedral = 大教堂。'),Q('You want help with a map.','请对方在地图上指出位置',['I need a hot chocolate.','It is windy today.','Could you show me on the map?'],2,'用 Could you… 礼貌请求。')],'约克文化研学');
mission.yorkmarket=['YORK / MARKET & MINSTER','读懂集市导向牌，从城市地图找到哥特大教堂。'];
Object.assign(references,{landmarks:['UK Parliament · Big Ben','https://www.parliament.uk/bigben/'],readingroom:['British Museum · Reading Room','https://www.britishmuseum.org/sites/default/files/2019-11/Visit_guide_self_directed_visits_2014.pdf#page=4'],yorkmarket:['Visit York · Shambles Market','https://visityork.org/business-directory/category/shopping/shambles-market'],hiking:['Seven Sisters 官方安全指南','https://www.sevensisters.org.uk/visit/plan-your-visit/cliff-safety/'],immigration:['Heathrow 入境与行李官网','https://www.heathrow.com/arrivals/baggage-reclaim'],airporttrain:['Heathrow 铁路官网','https://www.heathrow.com/transport-and-directions/by-rail-or-train'],cambridgecollege:['Trinity College 花园与苹果树','https://www.trin.cam.ac.uk/about/gardens/'],theatre:['Sondheim Theatre 官网','https://www.sondheimtheatre.co.uk/'],yorkalley:['Visit York 魔法城市','https://visityork.org/media/media-visits/magic-york'],shopping:['Visit York 魔法城市','https://visityork.org/media/media-visits/magic-york']});
const followScenes={immigration:[['baggage','下一步 · 取行李与海关'],['airporttrain','机场火车进城']],baggage:[['airporttrain','下一站 · Heathrow 机场铁路']],airporttrain:[['hotel','下一站 · 酒店入住']],transport:[['bakerplatform','🚇 到站 · 贝克街瓷砖站台']],bakerplatform:[['directions','🔎 去看福尔摩斯雕像'],['speedys','☕ 去 Speedy’s 点餐']],directions:[['bakerplatform','回到地铁站台'],['speedys','去 Speedy’s 咖啡店']],museum:[['readingroom','📚 进入金边圆形阅览室']],readingroom:[['poetscorner','📚 诗人角文学研学'],['museum','返回大中庭']],gallery:[['artchair','🎨 梵高、莫奈艺术观察室'],['theatre','🎭 晚上去西区看音乐剧']],landmarks:[['poetscorner','📚 去威斯敏斯特教堂诗人角'],['towerbridge','🌉 去课本里的伦敦塔桥']],towerbridge:[['landmarks','回大本钟打卡']],rail:[['magicplatform','🚂 9¾ 站台 · 魔法拍照任务'],['yorkalley','✨ 到达约克魔法小巷'],['punting','去剑桥坐船']],restaurant:[['shopping','🪄 去魔杖铺购物'],['yorkalley','寻找古巷']],shopping:[['restaurant','晚餐点单'],['christmas','节日回忆 · 约克寻宝']],yorkalley:[['yorkmarket','🏰 去集市与约克大教堂'],['christmas','节日回忆 · 约克寻宝'],['shopping','魔杖铺'],['restaurant','去餐厅']],punting:[['camriver','🛶 康河实景观察与图灵科学支线'],['cambridgecollege','🍎 去学院看牛顿苹果树'],['hiking','🌊 去南海岸白崖']],cambridgecollege:[['camnewton','🍎 牛顿重力实验 · 科学支线'],['punting','回康河撑篙'],['hiking','下一站 · 七姐妹白崖']],christmas:[['yorkalley','探索约克小巷'],['yorkmarket','🏰 集市与约克大教堂'],['shopping','购买魔法纪念品']],yorkmarket:[['yorkalley','返回魔法古巷'],['restaurant','去集市点餐']]};
function englishNumber(n){
 const basic=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],tens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
 if(n<20)return basic[n];if(n<100)return tens[Math.floor(n/10)]+(n%10?'-'+basic[n%10]:'');
 if(n<1000)return basic[Math.floor(n/100)]+' hundred'+(n%100?' and '+englishNumber(n%100):'');
 return englishNumber(Math.floor(n/1000))+' thousand'+(n%1000?(n%1000<100?' and ':' ')+englishNumber(n%1000):'');
}
function priceEnglish(pence){
 const pounds=Math.floor(pence/100),p=pence%100;
 return (pounds?englishNumber(pounds)+(pounds===1?' pound':' pounds'):'')+(pounds&&p?' and ':'')+(p?englishNumber(p)+(p===1?' penny':' pence'):'')||'zero pounds';
}
// Four original menu illustrations, deliberately illustrative rather than real menu photography.
function tavernDishArt(i){
 const plate='<ellipse cx="77" cy="54" rx="57" ry="36" fill="#c2ad8f" opacity=".35"/><ellipse cx="75" cy="48" rx="57" ry="38" fill="#f7f1de" stroke="#c8b89a" stroke-width="2"/><ellipse cx="75" cy="48" rx="44" ry="28" fill="#eae0c9" stroke="#d6c7aa" stroke-width="1.3"/>';
 const dishes=[
 '<path d="M36 36Q42 27 60 29L83 36Q94 42 87 55L69 63Q50 61 37 51Q29 45 36 36Z" fill="#be7a33" stroke="#98602b" stroke-width="1.4"/><path d="M36 38Q46 25 64 31L82 38Q88 44 82 51L69 58Q48 56 36 47Z" fill="#dfaa58"/><path d="M40 38l7-4m6 4 11-4m-23 11 10-3m7 8 11-5m-6-7 12 2m-24 12 7 1" stroke="#f3c78a" stroke-width="2" stroke-linecap="round"/><g fill="#e9bd66" stroke="#c28f3d" stroke-width="1"><rect x="86" y="28" width="9" height="28" rx="2" transform="rotate(-25 90 40)"/><rect x="94" y="29" width="9" height="31" rx="2" transform="rotate(15 98 44)"/><rect x="106" y="41" width="8" height="25" rx="2" transform="rotate(50 110 53)"/><rect x="94" y="48" width="9" height="24" rx="2" transform="rotate(-33 98 59)"/></g><path d="M34 59Q40 78 59 64L47 53Z" fill="#f0d15d" stroke="#c9ab48"/><path d="m37 61 10-6 9 9" stroke="#fff1a4" fill="none" stroke-width="2"/>',
 '<path d="M44 41L48 62Q73 78 100 61L104 41Z" fill="#9c6336" stroke="#794f32"/><ellipse cx="74" cy="40" rx="32" ry="18" fill="#d5a063" stroke="#9e6a38" stroke-width="2"/><ellipse cx="74" cy="39" rx="28" ry="14" fill="#e5b976"/><path d="M49 40Q74 25 98 41M56 51Q75 42 93 51" stroke="#c48e50" fill="none" stroke-width="2"/><path d="M68 36l7 3 7-3" stroke="#a86f38" fill="none" stroke-width="2"/><path d="M39 60q8-6 14 1l-3 5-11-1zM97 61q5-5 12 0l-2 7-8-1z" fill="#6c8c49"/>',
 '<g stroke="#7b9958" stroke-width="1.6"><path d="M32 46Q33 26 54 32Q56 20 69 31Q87 17 95 38Q117 30 119 49Q111 68 91 64Q85 77 73 64Q52 77 38 59Z" fill="#98a85f"/><path d="M40 42q11-16 23-6l-1 15q-10 11-22-9M81 32q16-8 20 12l-12 8-9-9M50 55q8-16 23-3l-6 11zM88 58q10-15 22-4l-3 11z" fill="#638747"/></g><g fill="#c76643" stroke="#ac5038" stroke-width="1"><ellipse cx="49" cy="43" rx="9" ry="6" transform="rotate(-20 49 43)"/><ellipse cx="90" cy="39" rx="8" ry="7"/><ellipse cx="95" cy="60" rx="9" ry="6"/></g><g fill="#e5e0b1" stroke="#89a271" stroke-width="1"><ellipse cx="72" cy="37" rx="10" ry="6"/><ellipse cx="59" cy="61" rx="9" ry="6"/><ellipse cx="103" cy="48" rx="10" ry="6"/></g>',
 '<ellipse cx="75" cy="61" rx="36" ry="13" fill="#b77b43"/><path d="M43 36L47 61Q65 74 94 58L100 33Z" fill="#8e5633" stroke="#75442b"/><path d="M43 36Q48 26 66 24L98 30Q108 37 95 45L65 49Q47 46 43 36Z" fill="#b57641" stroke="#9d6032"/><path d="M46 38L66 44L94 35M53 56l6 2m11 4 9-2m3-11 10-4" stroke="#c98d57" fill="none" stroke-width="1.8"/><circle cx="102" cy="30" r="13" fill="#fbf0d6" stroke="#d1bd99"/><path d="M98 23Q104 21 109 27M96 32l7 4" stroke="#e4d4ae" fill="none" stroke-width="1.7"/>'
 ];
 return '<svg class="eo-dish-art" aria-hidden="true" viewBox="0 0 150 90"><rect width="150" height="90" rx="8" fill="#e7d9bc"/><path d="M0 78L150 15M0 84L150 21" stroke="#d8c8a9" opacity=".5"/>'+plate+dishes[i]+'</svg>';
}
function interactiveReceipt(id){
 const shop=id==='shopping';if(!shop&&id!=='restaurant')return '';
 const products=shop?[['Wooden wand','木魔杖',12],['Wizard scarf','魔法围巾',8],['Spell notebook','魔法笔记本',5]]:[['Fish & chips','炸鱼薯条',18.95],['Steak & ale pie','牛肉啤酒派',17.45],['Garden salad','蔬菜沙拉',2.50],['Sticky toffee pudding','太妃布丁',6.45]];
 return '<section class="receipt-task"><div class="memory-label">'+(shop?'WAND SHOP · PRACTICE':'YORK TAVERN · PRACTICE MENU')+'</div><h3'+(shop?' id="wandReceiptTitle" tabindex="-1"':' id="tavernMenuTitle" tabindex="-1"')+'>'+(shop?'挑选纪念品，练习询价':'阅读菜单并生成模拟小票')+'</h3><p>纯虚构小票及练习价格，无银行卡、真实交易或支付信息。'+(shop?'':'点一下菜品加一份，原小票同步更新。图为原创菜单示意，不代表实物或成分。')+'</p>'+ (shop?'<div class="shop-mission"><button id="shopBudgetToggle" class="secondary full" aria-pressed="false">£20 纪念品挑战 · 选学</button><div id="shopBudgetPanel" hidden><p><b>Two different souvenirs, within £20.</b><br>选至少两种不同的纪念品，不超过20英镑。</p><div id="shopBudgetStatus" role="status" aria-live="polite"></div></div></div>':'') +'<div class="menu-items'+(shop?'':' eo-tavern-menu')+'">'+products.map(([en,zh,p],i)=>'<button type="button" data-product="'+en+'" data-cost="'+p+'">'+(shop?'':tavernDishArt(i))+'<b>'+en+'</b><small>'+zh+'</small><strong>£'+p.toFixed(2)+'</strong>'+(shop?'':'<span class="eo-menu-count" aria-hidden="true">＋ Add</span>')+'</button>').join('')+'</div><div id="mockReceipt" class="mockreceipt" role="status" aria-atomic="true"><b>TRAINING RECEIPT · DEMO</b><p>请先选择一项。</p></div><div class="receipt-language"><small id="receiptRole">YOUR TURN · 你是顾客</small><p id="receiptTarget">选择商品后，这里显示准确英文句子。</p><p id="receiptModel">固定英式范句可听；实际商品和小票金额请按显示的英文自行练习。</p><p id="receiptAudio" aria-hidden="true" class="audio-status">正在准备内置英式范读…</p><button id="receiptReplay" class="secondary full" disabled>🔊 重播内置范句</button></div><div class="speakrow"><button id="readReceipt" class="secondary">'+(shop?'🔊 询价范读':'🔊 账单范读')+'</button><button id="mockPay" class="primary">Can I pay by card?</button></div><div class="speakrow"><button id="receiptUndo" class="secondary" disabled>撤回一项</button><button id="receiptClear" class="secondary" disabled>清空小票</button></div><small>不进行任何真实付款。动态金额请自己朗读；音频为固定英式范句。</small>'+ (shop?'<div class="shop-recap" id="shopRecap" hidden><small>YOUR SOUVENIRS · 口语回顾</small><p id="shopRecapText"></p><button class="primary full" id="shopPractice">带着购物经验 · 开始原角色扮演 →</button></div>':'<div class="shop-recap" id="tavernRecap" hidden><small>ORDER COMPLETE · 模拟点餐完成</small><p>接下来与服务员进行原版对话，练习点餐和结账。</p><button class="primary full" id="tavernPractice">带着点餐经验 · 开始原角色扮演 →</button></div>')+'</section>'
}
const photoInfo={
 shopping:['assets/shop.jpg','约克魔法主题商店实拍','实拍店面供地点对照；购物课程为独立模拟。'],
 yorkalley:['assets/york.jpg','约克古街实拍','由真实街巷照片启发，增添冬日雪景与彩灯。'],
 christmas:['assets/york.jpg','约克古街实拍','真实古街与圣诞节主题设计。']
};
window.photoInfo=photoInfo;
function photoCard(id){const p=photoInfo[id];return p?'<figure class="reference-card"><img src="'+p[0]+'" loading="lazy" alt="'+p[1]+'"><figcaption>'+p[1]+' · '+p[2]+'</figcaption></figure>':''}
window.openTurnerQuest=()=>{openLesson('gallery');focusLearningPart(lesson,'#turnerQuestTitle',true);};
function turnerQuest(){return '<section class="turner-task"><div class="memory-label">ART DETECTIVE · £20</div><h3 id="turnerQuestTitle" tabindex="-1">一张纸币，一幅画</h3><p>先观察站内透纳画作模型，再看下方线索：英国20英镑纸币背面有透纳肖像和这幅画的图案。</p><p>画中一艘旧帆船由蒸汽拖船牵引，远处是日落。选出英文描述，再听示范。官方原图是选看资料，不打开也能完成练习。</p><div class="compare-card"><div><b>£20</b><span>twenty pounds</span><small>教学示意，非纸币图</small></div><div><b>1839</b><span>The Fighting Temeraire</span><small>J. M. W. Turner</small></div></div><button class="option" data-art="ship">A ship and a sunset.</button><button class="option" data-art="train">A train and a station.</button><div class="art-result" aria-live="polite">Read the clues. 根据画面与线索选一句。</div><button class="secondary full" data-art-speak>🔊 听：The same painting is on the banknote!</button><div class="art-links"><a href="https://www.bankofengland.co.uk/banknotes/polymer-20-pound-note" target="_blank" rel="noopener noreferrer">选看 · 英格兰银行：真实£20</a><a href="https://www.nationalgallery.org.uk/paintings/joseph-mallord-william-turner-the-fighting-temeraire/" target="_blank" rel="noopener noreferrer">选看 · 国家美术馆：原作</a></div></section>'}
const seasonalPhrases={
 immigration:['Merry Christmas!','圣诞快乐！'],baggage:['Is this the way out?','这是出口吗？'],hotel:['Is there a Christmas dinner?','这里有圣诞晚餐吗？'],transport:['Is the Tube running on Christmas Day?','圣诞节当天伦敦地铁运行吗？'],directions:['Where are the Christmas lights?','圣诞彩灯在哪里？'],cafe:['Could I have a hot chocolate, please?','请给我一杯热巧克力。'],museum:['Is the museum open during the Christmas holidays?','圣诞假日期间博物馆开放吗？'],gallery:['I like the colours and the light.','我喜欢它的颜色和光线。'],rail:['Is there a later train?','有更晚的火车吗？'],restaurant:['Could I see the Christmas menu?','我能看一下圣诞菜单吗？'],punting:['Is it cold on the river?','河上冷吗？'],emergency:['I need help, please.','请帮帮我。'],landmarks:['Could you take a Christmas photo for me?','能帮我拍张圣诞照片吗？'],towerbridge:['Happy Christmas!','圣诞快乐！'],bakerplatform:['Which way is the exit?','出口怎么走？'],speedys:['Could I have a cup of tea, please?','请给我一杯茶。'],readingroom:['What a beautiful room!','多美的房间！'],theatre:['Is there a Christmas show?','有圣诞演出吗？'],yorkalley:['Where are the Christmas lights?','圣诞彩灯在哪里？'],shopping:['Could you gift-wrap this?','可以帮我包装成礼物吗？'],cambridgecollege:['Have a lovely Christmas!','祝你圣诞愉快！'],airporttrain:['Welcome to London!','欢迎来到伦敦！'],christmas:['I’m looking for a Christmas present.','我在找圣诞礼物。'],rental:['Is it safe to drive in the snow?','在雪天开车安全吗？'],hiking:['Is it windy today?','今天风大吗？'],yorkmarket:['I’m looking for a Christmas present.','我在找圣诞礼物。']
};
function holidayPhrase(id){const p=seasonalPhrases[id];return p?'<details class="holiday-phrase"><summary>节日回忆 · 口语彩蛋（选学）</summary><h3>'+p[0]+'</h3><p>'+p[1]+' · 节日情景练习，实际营业与交通情况以官方为准。</p><div class="speakrow"><button class="secondary" data-holiday-listen>🔊 听英式表达</button><button class="secondary" data-holiday-try>我已跟读</button></div><div class="holiday-result" aria-live="polite"></div><label class="archive-switch"><input type="checkbox" data-memory-words>在 3D 街区重现圣诞装饰、词语和飘雪</label></details>':''}
let seaContext=null,seaSource=null,seaGain=null,seaTimer=null;
function stopSea(){clearTimeout(seaTimer);if(seaSource){try{seaSource.stop()}catch{}seaSource=null;}if(seaContext){const c=seaContext;seaContext=null;c.close().catch(()=>{})}seaGain=null;let btn=document.querySelector('#seaBreeze');if(btn&&btn.textContent!=='🎧 听一段英吉利海风（模拟环境声）')btn.textContent='🎧 听一段英吉利海风（模拟环境声）'}
async function playSea(){if(seaContext){stopSea();return;}stopAudio();const AC=window.AudioContext||window.webkitAudioContext;if(!AC){notify('当前浏览器不支持模拟环境音');return;}let c=null;try{c=new AC();seaContext=c;await c.resume();if(seaContext!==c)return;if(document.hidden){stopSea();return;}const n=c.sampleRate*12,buffer=c.createBuffer(1,n,c.sampleRate),a=buffer.getChannelData(0);let smooth=0;for(let i=0;i<n;i++){smooth=.93*smooth+.07*(Math.random()*2-1);let t=i/c.sampleRate;a[i]=smooth*(.55+.45*Math.sin(t*1.25)*Math.sin(t*.58))*Math.min(t,1,12-t)}seaSource=c.createBufferSource();seaSource.buffer=buffer;let filter=c.createBiquadFilter();filter.type='lowpass';filter.frequency.value=850;seaGain=c.createGain();seaGain.gain.value=.38;seaSource.connect(filter).connect(seaGain).connect(c.destination);seaSource.start();let btn=document.querySelector('#seaBreeze');if(btn)btn.textContent='■ 关闭海风声';seaTimer=setTimeout(stopSea,12100)}catch(e){if(c&&seaContext!==c)return;stopSea();notify('海风声暂不可用，请尝试英语音频。')}}
new MutationObserver(()=>{if(!document.querySelector('#seaBreeze')||lesson.hidden)stopSea()}).observe(document.querySelector('#lesson'),{attributes:true,childList:true,subtree:true,attributeFilter:['hidden']});
window.addEventListener('pagehide',stopSea);
// Optional original analogue-clock field study. No recording or separate progress storage.
const clockRoman=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
const clockTasks=[
 {tag:'01 · READ',prompt:'Rowan 在河边抬头看见练习钟面。现在几点？',h:3,m:15,choices:['It’s quarter to three.','It’s quarter past three.','It’s half past three.'],a:1,hint:'分针在 III，表示过去十五分钟。',reply:'It’s quarter past three. 三点一刻。'},
 {tag:'02 · READ',prompt:'参观完后，朋友来约下午茶。请读出这张练习钟面。',h:5,m:30,choices:['It’s half past five.','It’s quarter past five.','It’s six o’clock.'],a:0,hint:'分针在 VI，表示过去半小时。',reply:'It’s half past five. 五点半。'},
 {tag:'03 · SET',prompt:'约好八点前一刻再见。转动练习钟面到 quarter to eight，再检查。',reply:'It’s quarter to eight. 七点四十五。'},
 {tag:'04 · DISCOVER',prompt:'Which part is actually called Big Ben? 大本钟这个名称最初指哪一部分？',choices:['The tower. · 钟塔','The Great Bell. · 塔内大钟','The river. · 泰晤士河'],a:1,hint:'听到的报时来自塔内，而钟塔正式名称是 Elizabeth Tower。',reply:'The Great Bell is called Big Ben. 大本钟原指塔内的大钟。'}
];
let clockStep=0,clockCorrect=false,clockDone=false,clockStarted=false,clockMinutes=360;
function clockDrawing(hour,min,interactive=false){
 const h=hour%12,m=min%60,rad=(deg)=>deg*Math.PI/180,position=(deg,length)=>[100+length*Math.sin(rad(deg)),100-length*Math.cos(rad(deg))];
 const hourEnd=position(h*30+m*.5,41),minEnd=position(m*6,62);
 const markers=Array.from({length:12},(_,i)=>{if(interactive&&i%3===0)return '';const [x,y]=position(i*30,77);return '<text x="'+x.toFixed(2)+'" y="'+(y+4).toFixed(2)+'" text-anchor="middle">'+clockRoman[i]+'</text>'}).join('');
 const ticks=Array.from({length:60},(_,i)=>{const [a,b]=position(i*6,i%5===0?87:90),[c,d]=position(i*6,93);return '<line x1="'+a.toFixed(2)+'" y1="'+b.toFixed(2)+'" x2="'+c.toFixed(2)+'" y2="'+d.toFixed(2)+'" stroke-width="'+(i%5===0?1.6:.65)+'"/>'}).join('');
 const hourDescription=m===0?'短针指向 '+clockRoman[h]:'短针在 '+clockRoman[h]+' 和 '+clockRoman[(h+1)%12]+' 之间';
 return '<svg class="clock-dial" viewBox="0 0 200 200" role="img" aria-label="教学钟面：长针指向 '+clockRoman[m/5]+'；'+hourDescription+'"><circle cx="100" cy="100" r="97" fill="#9b8250"/><circle cx="100" cy="100" r="94.5" fill="#f0e5c9" stroke="#29483e" stroke-width="2"/><g stroke="#9a8153">'+ticks+'</g><g fill="#29483e" font-family="Georgia,serif" font-size="11" font-weight="bold">'+markers+'</g><line x1="100" y1="100" x2="'+hourEnd[0].toFixed(2)+'" y2="'+hourEnd[1].toFixed(2)+'" stroke="#274a42" stroke-width="6" stroke-linecap="round"/><line x1="100" y1="100" x2="'+minEnd[0].toFixed(2)+'" y2="'+minEnd[1].toFixed(2)+'" stroke="#9b4d3f" stroke-width="3.6" stroke-linecap="round"/><circle cx="100" cy="100" r="4.4" fill="#a58a53"/></svg>';
}
function clockQuarterKeys(){return '<div class="clock-quarter-keys" role="group" aria-label="点选罗马数字，设置长针">'+[0,15,30,45].map((m,i)=>'<button type="button" class="clock-quarter-key" data-clock-minute="'+m+'" data-quarter="'+i+'" aria-label="将长针设到 '+clockRoman[i*3]+'" aria-pressed="'+(clockMinutes%60===m)+'">'+clockRoman[i*3]+'</button>').join('')+'</div>';}
function clockLabContent(){
 if(clockDone)return '<div class="clock-finish" aria-live="polite"><div class="memory-label">FIELD NOTE COMPLETE · 4/4</div><h3>你是伦敦时间小侦探！</h3><p>你读懂了三种时刻，还分清了 Big Ben 大钟与 Elizabeth Tower 钟塔。</p><ul><li>It’s quarter past three.（3:15）</li><li>It’s half past five.（5:30）</li><li>It’s quarter to eight.（7:45）</li></ul><p><b>家长小任务：</b> 请孩子任选一句读给你听，再在家找一只钟，自己设置一个新时刻，请家人猜时间。这里只记录本页挑战完成，不评定口语水平。</p><button type="button" class="secondary full" id="clockTryAgain">再玩一次</button></div>';
 const t=clockTasks[clockStep],isSet=clockStep===2,isFact=clockStep===3,h=isSet?Math.floor(clockMinutes/60)%12:t.h,m=isSet?clockMinutes%60:t.m;
 return '<div class="clock-header"><small>'+t.tag+'</small><b>'+clockStep+'/4 已完成</b></div><h4>'+t.prompt+'</h4>'+(isSet?'<div class="clock-set-view"><div class="clock-side">':'')+(!isFact?'<div class="clock-visual'+(isSet&&!clockCorrect?' clock-touch':'')+'"><div id="clockDial">'+clockDrawing(h,m,isSet&&!clockCorrect)+'</div>'+(isSet&&!clockCorrect?clockQuarterKeys():'')+'</div><p class="clock-legend"><span>●</span> 短针 = hour hand　<span>●</span> 长针 = minute hand</p><small>原创教学钟面，与伦敦实时钟表无关。</small>':'<div class="clock-fact-icon" aria-hidden="true">🔔</div>')+
 (isSet?'</div><div class="clock-set"><p class="clock-touch-hint">点钟面 XII、III、VI、IX 移动长针；也可用下方按键调节两根针。</p><button type="button" class="secondary" data-clock-adjust="-60" '+(clockCorrect?'disabled':'')+'>小时 −1</button><button type="button" class="secondary" data-clock-adjust="60" '+(clockCorrect?'disabled':'')+'>小时 +1</button><button type="button" class="secondary" data-clock-adjust="15" '+(clockCorrect?'disabled':'')+'>分钟 +15</button><button type="button" class="secondary" data-clock-adjust="-15" '+(clockCorrect?'disabled':'')+'>分钟 −15</button><button type="button" class="primary" id="clockCheck" '+(clockCorrect?'disabled':'')+'>检查时间</button></div></div>':'<div class="clock-options">'+t.choices.map((s,i)=>'<button type="button" class="secondary'+(clockCorrect&&i===t.a?' clock-right':'')+'" data-clock-answer="'+i+'" '+(clockCorrect?'disabled':'')+'>'+s+'</button>').join('')+'</div>')+
 '<div id="clockMessage" role="status" aria-live="polite">'+(clockCorrect?'✓ '+t.reply+'<br>先试着读给家人听。':'先观察，再作答。')+'</div><button type="button" id="clockAdvance" class="primary full" '+(clockCorrect?'':'disabled')+'>'+(clockStep===3?'完成观察手记':'下一项')+'</button>';
}
function clockLab(){
 return '<details class="clock-lab" id="clockLab" '+(clockStarted?'open':'')+'><summary>🕰️ 课本探究 · 大本钟时间小侦探</summary><p>在3D钟塔外观察形状，再利用原创罗马数字钟面，练习约定时间。可随时退出，不额外盖章。</p><button class="secondary full" id="observeClockFromLesson">🔎 在3D模型中观察真实比例钟面</button><p class="resource-note">三维教学模型固定为10:10，并不显示伦敦实时钟表。</p><div id="clockLabBody">'+clockLabContent()+'</div><p class="clock-origin">知识小卡：Elizabeth Tower 的大钟面共有四面；Big Ben 严格来说是塔内的大钟，按整点报时，其余四口小钟按每刻钟报时（正常运行时）。</p><div class="clock-links"><a href="https://www.parliament.uk/about/living-heritage/building/palace/big-ben/facts-figures/great-clock-facts/" target="_blank" rel="noopener noreferrer">英国议会 · 大钟面原理 ↗</a><a href="https://www.parliament.uk/about/living-heritage/building/palace/big-ben/building-clock-tower/constructing-the-most-accurate-clock-in-the-world/" target="_blank" rel="noopener noreferrer">英国议会 · 五口钟如何报时 ↗</a><a href="https://learnenglishkids.britishcouncil.org/how-tell-time" target="_blank" rel="noopener noreferrer">British Council · 读钟练习（选看） ↗</a></div></details>';
}
function bindClockLab(){
 const observe=body.querySelector('#observeClockFromLesson');if(observe){observe.disabled=window.worldDebug?.renderer!=='WebGL (depth-buffered)'||!window.astraBigBenQA;observe.onclick=()=>{if(!observe.isConnected||lesson.hidden||observe.disabled)return;closeLesson();window.openClockObservation?.(true);};}
 const d=body.querySelector('#clockLab'),mount=body.querySelector('#clockLabBody');if(!mount)return;
 const active=(el)=>d.isConnected&&d.open&&!lesson.hidden&&mount.contains(el)&&!el.disabled;
 const say=(msg)=>{const el=mount.querySelector('#clockMessage');if(el)el.textContent=msg};
 function render(){mount.innerHTML=clockLabContent();bind()}
 function showStep(){mount.querySelector('.clock-header,.clock-finish .memory-label')?.scrollIntoView({block:'start',behavior:'auto'})}
 function correct(){clockCorrect=true;render();mount.querySelector('#clockAdvance')?.focus({preventScroll:true})}
 function adjust(delta,minute){
  clockStarted=true;
  clockMinutes=minute===undefined?(clockMinutes+delta+720)%720:Math.floor(clockMinutes/60)*60+minute;
  mount.querySelector('#clockDial').innerHTML=clockDrawing(Math.floor(clockMinutes/60),clockMinutes%60,true);
  mount.querySelectorAll('[data-clock-minute]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.clockMinute)===clockMinutes%60)));
  say('继续观察两根针，再检查。');
 }
 function bind(){
  const reset=mount.querySelector('#clockTryAgain');if(reset){reset.onclick=()=>{if(!active(reset)||!clockDone)return;clockStep=0;clockCorrect=false;clockDone=false;clockMinutes=360;render();showStep();mount.querySelector('[data-clock-answer]')?.focus({preventScroll:true})};return}
  const step=clockStep,t=clockTasks[step],valid=(el)=>active(el)&&clockStep===step&&!clockDone;
  mount.querySelectorAll('[data-clock-answer]').forEach(b=>b.onclick=()=>{if(!valid(b)||clockCorrect)return;clockStarted=true;if(Number(b.dataset.clockAnswer)===t.a)correct();else say('Try again. '+t.hint)});
  mount.querySelectorAll('[data-clock-adjust]').forEach(b=>b.onclick=()=>{if(valid(b)&&!clockCorrect)adjust(Number(b.dataset.clockAdjust))});
  mount.querySelectorAll('[data-clock-minute]').forEach(b=>b.onclick=()=>{if(valid(b)&&!clockCorrect)adjust(0,Number(b.dataset.clockMinute))});
  const check=mount.querySelector('#clockCheck');if(check)check.onclick=()=>{if(!valid(check)||clockCorrect)return;if(clockMinutes===465)correct();else say('Try again. Quarter to eight：八点还差一刻钟。')};
  const advance=mount.querySelector('#clockAdvance');advance?.addEventListener('click',()=>{if(!valid(advance)||!clockCorrect)return;clockCorrect=false;if(++clockStep>=clockTasks.length)clockDone=true;render();showStep();(mount.querySelector('#clockTryAgain')||mount.querySelector('[data-clock-answer]')||mount.querySelector('[data-clock-adjust]'))?.focus({preventScroll:true})});
 }
 d.addEventListener('toggle',()=>{if(d.isConnected&&d.open&&!lesson.hidden)clockStarted=true});bind();
}
function bindExtras(id){if(id==='yorkalley'){body.querySelector('#folkloreSeek')?.addEventListener('click',()=>{closeLesson();window.seekYorkFolklore?.()});body.querySelector('#folkloreRead')?.addEventListener('click',()=>openYorkFolklore(true));}if(id==='landmarks')bindClockLab();if(id==='hotel'){bindBreakfast();body.querySelector('#hotelLobbyEnter')?.addEventListener('click',()=>{closeLesson();window.goTo('hotellobby')});}if(id==='hiking'){body.querySelector('#seaBreeze')?.addEventListener('click',playSea);body.querySelector('#coastWeather')?.addEventListener('click',()=>{stopSea();listen('Is it windy today? Should we check the tide times?',.87)});}

 const memoryToggle=body.querySelector('[data-memory-words]');
 if(memoryToggle){
  const sceneChoice=document.querySelector('#memoryWords');
  memoryToggle.checked=sceneChoice.checked;
  memoryToggle.onchange=()=>{sceneChoice.checked=memoryToggle.checked;sceneChoice.dispatchEvent(new Event('change'))};
 }
 body.querySelector('[data-holiday-listen]')?.addEventListener('click',()=>listen(seasonalPhrases[id][0],.83));body.querySelector('[data-holiday-try]')?.addEventListener('click',()=>{body.querySelector('.holiday-result').textContent='这次节日口语练习完成了。';});
 body.querySelector('[data-checkin]')?.addEventListener('click',e=>makeCheckin(id,e.currentTarget).catch(()=>notify('打卡图片制作失败，请重试')));if(['landmarks','towerbridge'].includes(id))bindPostcard(id);
 body.querySelector('[data-welcome]')?.addEventListener('click',()=>listen('Welcome to London!',.82));
 if(id==='gallery'){body.querySelectorAll('[data-art]').forEach(b=>b.onclick=()=>{const ok=b.dataset.art==='ship';body.querySelector('.art-result').textContent=ok?'Correct! A ship and a sunset.':'Look again. 找一艘船和日落。';if(ok)listen('A ship and a sunset.',.82)});body.querySelector('[data-art-speak]')?.addEventListener('click',()=>listen('The same painting is on the banknote!',.82));}

 body.querySelectorAll('[data-pron]').forEach(b=>b.onclick=()=>openPronunciation(b.dataset.pron));
 body.querySelectorAll('[data-scene-jump]').forEach(b=>b.onclick=()=>{goTo(b.dataset.sceneJump);openLesson(b.dataset.sceneJump);});
 if(id==='emergency'){
  body.querySelector('#helpBoardLook')?.addEventListener('click',()=>{closeLesson();window.lookAtHelpBoard?.()});
  mountHelpBoard();
 }
 if(id==='yorkmarket'){
  body.querySelector('#marketLook')?.addEventListener('click',()=>{closeLesson();window.lookAtMarketGifts?.()});
  const normal=body.querySelector('#marketSpeak'),slow=body.querySelector('#marketSpeakSlow'),status=body.querySelector('#marketGiftAudioState');
  const phrase='How much is this?',file=clipPath(phrase),pack=audioCatalog().packed?.[file];
  const ready=()=>{if(normal?.isConnected&&slow?.isConnected){normal.disabled=false;slow.disabled=false;status.textContent=window.earthAudioData?.[file]?'内置英式范读已就绪':'音频未就绪，请点击重试';}};
  if(normal&&slow){
   normal.onclick=()=>listen(phrase,.92);slow.onclick=()=>listen(phrase,.67);
   if(file&&!window.earthAudioData?.[file]&&pack){normal.disabled=true;slow.disabled=true;status.textContent='正在准备英式范读…';loadAudioPack(pack).then(ready).catch(ready);}else ready();
  }
 }

 let receipt=document.querySelector('#mockReceipt');if(!receipt)return;
 const card=receipt.closest(".receipt-task"),productButtons=[...card.querySelectorAll("[data-product]")];
 const live=b=>!!b?.isConnected&&card.isConnected&&card.contains(b)&&body.contains(card)&&!lesson.hidden&&current===id&&!b.disabled&&!b.closest("[hidden],[inert]")&&b.getClientRects().length>0;
 let selected=[],total=0,paid=false,lastPhrase=null,lastNote="",budgetMode=false;
 const target=document.querySelector('#receiptTarget'),model=document.querySelector('#receiptModel'),replay=document.querySelector('#receiptReplay'),undo=document.querySelector('#receiptUndo'),clear=document.querySelector('#receiptClear');
 // Only prerecorded material, never unverified system voices for dynamic purchase text.
 const phrases=['I’ll take this one.','Could I have the fish and chips, please?','Could I have the bill, please?','How much is this one?','Can I pay by card, please?'];
 const packs=[...new Set(phrases.map(t=>audioCatalog().packed?.[clipPath(t)]).filter(Boolean))];
 Promise.all(packs.map(k=>loadAudioPack(k))).then(()=>{if(receipt.isConnected&&!lesson.hidden&&current===id&&lessonAudio.paused)document.querySelector('#receiptAudio').textContent='内置英式范读已就绪'}).catch(()=>{if(receipt.isConnected&&!lesson.hidden&&current===id)document.querySelector('#receiptAudio').textContent='音频准备失败，点击重播可重试'});
 const speakReceipt=(phrase,rate=.86,note='')=>{
  lastPhrase=phrase;lastNote=note;replay.disabled=false;model.textContent='🔊 内置英式范句'+(note?'（'+note+'）':'')+'：'+phrase;
  listen(phrase,rate);
 };
 const englishTotal=()=> 'Your total is '+priceEnglish(total)+'.';
 const role=body.querySelector('#receiptRole');
 const customer=(line)=>{role.textContent='YOUR TURN · 你是顾客';target.textContent=line};
 const askTotal=()=>id==='restaurant'?'Could I have the bill, please?':selected.length===1?'How much is this one?':'How much is it altogether?';
 const showRemaining=()=>customer(selected.length?orderTarget(selected[selected.length-1][0]):'请先选择商品。');
 const budgetToggle=body.querySelector('#shopBudgetToggle'),budgetPanel=body.querySelector('#shopBudgetPanel'),budgetStatus=body.querySelector('#shopBudgetStatus'),recap=body.querySelector('#shopRecap');
 const tavernRecap=body.querySelector('#tavernRecap');
 const budgetLimit=2000;
 const varieties=()=>new Set(selected.map(x=>x[0])).size;
 const budgetReady=()=>varieties()>=2&&total<=budgetLimit;
 const ownChoices=()=>{const counts=new Map();for(const [name] of selected)counts.set(name,(counts.get(name)||0)+1);const items=[...counts].map(([name,n])=>n===1?'a '+name.toLowerCase():n+' '+(name==='Wizard scarf'?'wizard scarves':name.toLowerCase()+'s'));return items.length>2?items.slice(0,-1).join(', ')+' and '+items.at(-1):items.join(' and ');};
 const budgetMessage=()=>total>budgetLimit?'Over budget · 超出 £'+((total-budgetLimit)/100).toFixed(2)+'。撤回一项，再试一次。':varieties()<2?'Choose another kind · 再挑一种不同的纪念品。':'Within budget · 选购目标已达成，可以练习结账。';
 const updateBudget=()=>{
  if(!budgetToggle)return;
  budgetToggle.setAttribute('aria-pressed',String(budgetMode));
  budgetToggle.textContent=budgetMode?'£20 纪念品挑战 · 已开启（退出）':'£20 纪念品挑战 · 选学';
  budgetPanel.hidden=!budgetMode;
  if(budgetMode){
   const left=budgetLimit-total;
   budgetStatus.textContent=(left>=0?'Remaining 余额 £'+(left/100).toFixed(2):'Over 超预算 £'+(-left/100).toFixed(2))+' · '+varieties()+' 种 · '+budgetMessage();
   budgetStatus.classList.toggle('over',left<0);
  }
  recap.hidden=!(budgetMode&&paid&&budgetReady());
  if(!recap.hidden){
   recap.querySelector('#shopRecapText').textContent='I bought '+ownChoices()+'. I spent '+priceEnglish(total)+'. I had '+priceEnglish(budgetLimit-total)+' left. · 试着用自己的英语介绍这次选购。';
  }else recap.querySelector('#shopRecapText').textContent='';
 };
 budgetToggle?.addEventListener('click',e=>{if(!live(e.currentTarget))return;
  budgetMode=!budgetMode;paid=false;draw();stopAudio();lastPhrase=null;replay.disabled=true;
  model.textContent='选择商品或结账后，听内置英式范句。';
  showRemaining();
 });
 body.querySelector('#shopPractice')?.addEventListener('click',e=>{if(live(e.currentTarget)&&budgetMode&&paid&&budgetReady())startRolePlay()});
 body.querySelector('#tavernPractice')?.addEventListener('click',e=>{if(live(e.currentTarget)&&paid&&selected.length&&current==='restaurant')startRolePlay()});
 const draw=()=>{
  const grouped=new Map();for(const [name,cents] of selected){const r=grouped.get(name)||{qty:0,cents};r.qty++;grouped.set(name,r)}
  total=selected.reduce((acc,row)=>acc+row[1],0);
  if(id==='restaurant')for(const b of productButtons){const n=grouped.get(b.dataset.product)?.qty||0;const badge=b.querySelector('.eo-menu-count');badge.textContent=n?'× '+n+' · Add one':'＋ Add';b.classList.toggle('eo-ordered',n>0);b.setAttribute('aria-label',b.dataset.product+', £'+Number(b.dataset.cost).toFixed(2)+', '+n+' ordered. Add one.');}
  receipt.innerHTML='<b>TRAINING RECEIPT · DEMO</b>'+(selected.length?'<div>'+[...grouped].map(([name,r])=>'<span>'+name+' × '+r.qty+'</span><strong>£'+(r.qty*r.cents/100).toFixed(2)+'</strong>').join('')+'</div><hr><b>TOTAL £'+(total/100).toFixed(2)+'</b><p class="receipt-total-english"><small>'+(id==='shopping'?'SHOPKEEPER · 店员报价':'WAITER · 服务员报价')+'（英文金额自读）</small>'+englishTotal()+'</p>':'<p>请先选择一项。</p>')+(paid?'<p class="paid">✓ Practice complete · 模拟付款练习完成</p>':'');
  undo.disabled=clear.disabled=!selected.length;updateBudget();if(tavernRecap)tavernRecap.hidden=!(paid&&selected.length);
 };
 const orderTarget=(name)=>{
  const en=name.toLowerCase().replace(/ & /g,' and ');
  return id==='shopping'?'I’ll take the '+en+', please.':'Could I have the '+en+', please?';
 };
 productButtons.forEach(b=>b.onclick=()=>{if(!live(b))return;
  if(selected.filter(x=>x[0]===b.dataset.product).length>=99){notify('单项练习最多99件');return;}
  selected.push([b.dataset.product,Math.round(Number(b.dataset.cost)*100)]);paid=false;draw();customer(orderTarget(b.dataset.product));
  // Generic pointing-to-menu phrase avoids pretending the recorded voice spoke a different product.
  speakReceipt(b.dataset.product==='Fish & chips'?'Could I have the fish and chips, please?':'I’ll take this one.',.86,b.dataset.product==='Fish & chips'?'':'指向商品时可用');
 });
 replay.onclick=()=>{if(!live(replay))return;if(lastPhrase)speakReceipt(lastPhrase,.86,lastNote)};
 document.querySelector('#readReceipt').onclick=e=>{if(!live(e.currentTarget))return;if(!selected.length){notify('请先选择商品');return;}customer(askTotal());speakReceipt(id==='shopping'?'How much is this one?':'Could I have the bill, please?',.86,id==='shopping'&&selected.length>1?'单件询价参考，合计问题自行读':'');};
 document.querySelector('#mockPay').onclick=e=>{if(!live(e.currentTarget))return;if(!selected.length){notify('请先选择商品');return;}if(budgetMode&&!budgetReady()){paid=false;draw();role.textContent='SHOPPING GOAL · 选购提示';target.textContent=budgetMessage();stopAudio();lastPhrase=null;replay.disabled=true;model.textContent='先完成选购目标，再练习结账。';focusLearningPart(lesson,'#receiptTarget');return;}customer('Can I pay by card, please?');paid=true;draw();speakReceipt('Can I pay by card, please?');if(budgetMode)focusLearningPart(lesson,'#shopRecapText');else if(tavernRecap)focusLearningPart(lesson,'#tavernPractice');};
 undo.onclick=()=>{if(!live(undo)||!selected.length)return;const removed=selected.pop();paid=false;draw();showRemaining();stopAudio();lastPhrase=null;replay.disabled=true;model.textContent='选择商品或结账后，听内置英式范句。';if(!selected.length)focusLearningPart(lesson,'[data-product='+JSON.stringify(removed[0])+']');};
 clear.onclick=()=>{if(!live(clear))return;selected=[];paid=false;draw();stopAudio();lastPhrase=null;replay.disabled=true;customer('小票已清空；请重新选择商品。');model.textContent='选择商品或结账后，听内置英式范句。';focusLearningPart(lesson,'[data-product]');};
 draw();
}

window.lessons=lessons;
const order=['immigration','baggage','hotel','transport','directions','cafe','museum','gallery','rail','restaurant','punting','emergency'];
const bonus=['landmarks','towerbridge','bakerplatform','speedys','readingroom','theatre','yorkalley','shopping','cambridgecollege','airporttrain','christmas','rental','hiking','yorkmarket'];
const shortNames=Object.fromEntries(Object.entries(lessons).map(([k,v])=>[k,v.en]));Object.assign(shortNames,{yorkmarket:'York Market',hiking:'Seven Sisters',transport:'Tube',directions:'Baker Street',museum:'Museum',gallery:'Art gallery',rail:'King’s Cross',restaurant:'York',punting:'Cambridge',christmas:'Christmas',landmarks:'Big Ben',towerbridge:'Tower Bridge',bakerplatform:'Way Out',speedys:'Speedy’s',readingroom:'Reading Room',theatre:'West End',yorkalley:'Magic Alley',airporttrain:'Heathrow Rail',cambridgecollege:'Trinity',hotel:'Hotel',cafe:'Café',immigration:'Heathrow LHR',baggage:'Baggage',emergency:'Help'});
const category=Object.fromEntries(Object.keys(lessons).map(k=>[k,'探索研学']));Object.assign(category,{immigration:'抵达必备',baggage:'抵达必备',hotel:'抵达必备',transport:'抵达必备',directions:'侦探任务',cafe:'日常口语',museum:'人文研学',gallery:'艺术研学',rail:'城际交通',restaurant:'魔法约克',punting:'剑桥研学',emergency:'安全求助',christmas:'节日回忆 · 正式关卡',landmarks:'课本研学',towerbridge:'课本研学',bakerplatform:'侦探研学',speedys:'侦探研学',readingroom:'博物馆支线',theatre:'西区音乐剧',yorkalley:'魔法研学',airporttrain:'机场进城',cambridgecollege:'剑桥研学',shopping:'魔法购物',rental:'英国交通拓展',hiking:'英国自然地理',yorkmarket:'约克文化研学'});
const allMissions=[...order,...bonus],missionTotal=allMissions.length,passportKey='earth-online-uk-passport-v7-all';
// Preserve the legacy stamp identities, numbering, colours and storage order.
// The suggested sequence is the same as the scene rail; onward rail belongs
// before hotel check-in, not at the end of the optional-route group.
const guidedMissions=['immigration','baggage','airporttrain',...allMissions.filter(id=>!['immigration','baggage','airporttrain'].includes(id))];
let saved={},stampDates={},passportRaw,unsavedStamps={};
function refreshPassportStorage(clearPending=false){
 try{
  const raw=localStorage.getItem(passportKey);
  if(clearPending||raw===null&&passportRaw!==undefined&&passportRaw!==null)unsavedStamps={};
  if(raw===passportRaw&&!clearPending)return false;
  const p=JSON.parse(raw||'{}'),nextSaved={},nextDates={};
  for(const id of allMissions)if(p.saved?.[id]===true){nextSaved[id]=true;const date=p.dates?.[id];nextDates[id]=typeof date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(date)?date:'COMPLETE'}
  for(const [id,date] of Object.entries(unsavedStamps))if(!nextSaved[id]){nextSaved[id]=true;nextDates[id]=date}
  saved=nextSaved;stampDates=nextDates;passportRaw=raw;return true;
 }catch{return false}
}
refreshPassportStorage();
function persistPassport(){try{const raw=JSON.stringify({saved,dates:stampDates});localStorage.setItem(passportKey,raw);passportRaw=raw;unsavedStamps={};return true}catch{return false}}
function addPassportStamps(entries){
 refreshPassportStorage();for(const x of entries)if(allMissions.includes(x.id)&&!saved[x.id]){saved[x.id]=true;stampDates[x.id]=x.date;unsavedStamps[x.id]=x.date}
 return persistPassport();
}

const passCount=()=>allMissions.filter(x=>saved[x]).length;
const lastMissionKey='earth-online-last-mission-v1';
let lastMission=null;try{const id=localStorage.getItem(lastMissionKey);if(allMissions.includes(id))lastMission=id}catch{}
function rememberMission(id){if(!allMissions.includes(id))return;lastMission=id;try{localStorage.setItem(lastMissionKey,id)}catch{}}
function nextUnfinished(){return guidedMissions.find(id=>!saved[id])||null}
function homeTarget(){return lastMission&&!saved[lastMission]?lastMission:nextUnfinished()}
function syncHomeStart(){
 const title=document.querySelector('#homeStartTitle'),sub=document.querySelector('#homeStartSub'),hint=document.querySelector('#homeResumeHint');if(!title||!sub||!hint)return;
 const target=homeTarget(),n=passCount();
 const archive=document.querySelector('#archiveStamp');
 if(archive){
  archive.innerHTML=stampMark('christmas',!!saved.christmas);
  document.querySelector('#christmasStart').textContent=(saved.christmas?'重温':'进入')+'约克圣诞魔法研学';
 }
 if(!target){title.textContent='查看证书';sub.textContent='26/26 · 所有场景已盖章';hint.textContent='';return}
 const resumed=lastMission===target;
 title.textContent=resumed?'接着学':n?'前往下一站':'开始探索';
 sub.textContent=(resumed?'':n?'下一站 · ':'第一站 · ')+lessons[target].zh;
 hint.textContent=resumed?'从本站示范继续，不保留答题进度。':'';
}
function startFromHome(){const target=homeTarget();if(target)launch(target);else showPassport()}

// Journal dates are calendar days in the learner's own device time zone.
function localStudyDate(date=new Date()){const z=n=>String(n).padStart(2,'0');return String(date.getFullYear()).padStart(4,'0')+'-'+z(date.getMonth()+1)+'-'+z(date.getDate())}
function stampMission(id){if(!addPassportStamps([{id,date:localStudyDate()}]))notify('浏览器未能保存进度，请在研学手册中备份。')}
function stampCode(id){const map={immigration:'HEATHROW LHR',baggage:'LHR BAGGAGE',hotel:'HOTEL',transport:'TUBE',directions:'DETECTIVE',cafe:'CAFÉ',museum:'MUSEUM',gallery:'TURNER',rail:'RAIL',restaurant:'TAVERN',punting:'CAMBRIDGE',emergency:'HELP',landmarks:'BIG BEN',towerbridge:'TOWER BRIDGE',bakerplatform:'BAKER ST',speedys:'SPEEDY’S',readingroom:'READING ROOM',theatre:'WEST END',yorkalley:'THE SHAMBLES',shopping:'WAND SHOP',cambridgecollege:'TRINITY',airporttrain:'HEATHROW RAIL',christmas:'CHRISTMAS',rental:'CAR HIRE',hiking:'SEVEN SISTERS',yorkmarket:'YORK MINSTER'};return map[id]||id.toUpperCase()}
function stampMark(id,done){const i=allMissions.indexOf(id);const klass=['ink-green','ink-red','ink-blue','ink-gold'][i%4];const date=stampDates[id]||'COMPLETE';return '<div class="visa-seal '+klass+' '+(done?'impressed':'empty-seal')+'"><span class="seal-top">'+stampCode(id)+'</span><span class="seal-icon">'+lessons[id].emoji+'</span><span class="seal-bottom">'+(done?'★ '+date+' ★':'AWAITING STAMP')+'</span></div>'}

let current=null, phase='demo',stepIndex=0,selected=null,correctCount=0,readCount=0,audioToken=0,recording=null,recStream=null,recURL=null;
const lesson=document.querySelector('#lesson'), body=document.querySelector('#lessonBody'),toast=document.querySelector('#toast');
let sheetInvoker=null,paperJourney=null;
function appendPaperReturn(){
 if(!paperJourney||body.querySelector('#returnPaperBook'))return;
 const button=document.createElement('button');button.type='button';button.id='returnPaperBook';button.className='secondary full eo-paper-return-lesson';button.textContent='← 返回立体旅行书 · 回到原地标';
 button.onclick=()=>{if(paperJourney)showPassport(true)};
 const viewStamp=body.querySelector('#viewStamp');if(viewStamp)viewStamp.before(button);else body.prepend(button);
}
function showLessonSheet(){
 if(lesson.hidden){const active=document.activeElement;sheetInvoker=active?.closest('#mapPanel')?document.querySelector('#map'):active;}
 window.closeRouteMap?.();
 lesson.hidden=false;window.syncModalFocus();
 // On touch and keyboard both, keep the sheet's starting focus on the close control, without scrolling.
 document.querySelector('#closeLesson').focus({preventScroll:true});
}
// When an explicit learning action replaces its own button, move focus to the
// new prompt/result rather than losing it to body or restarting at Close.
function focusLearningPart(scroller,selector,reset=false,label=''){
 const target=scroller.querySelector(selector);if(!target||target.closest('[hidden],[inert]'))return;
 if(reset)scroller.scrollTop=0;
 if(target.tabIndex<0)target.tabIndex=-1;
 if(label)target.setAttribute('aria-label',label);
 target.focus({preventScroll:true});
 const r=target.getBoundingClientRect(),area=scroller.getBoundingClientRect(),head=scroller===lesson?lesson.querySelector('.sheethead'):null;
 const top=Math.max(area.top,head?.getBoundingClientRect().bottom||area.top)+8,bottom=area.bottom-8;
 // Align newly introduced content near the visible top on short screens,
 // not merely its final line at the bottom. Leave ordinary long-screen context intact.
 const align=target.matches('.feedback')&&r.top>top+(bottom-top)*.5||reset&&bottom-top<300&&r.top>top+20;
 if(r.top<top||r.bottom>bottom||align)scroller.scrollTop+=r.top-top;
}
function focusLessonStep(){
 const selector=phase==='demo'?'#rolePlayStart':phase==='repeat'?'.practicecard h3':phase==='quiz'?'.goal':'.complete';
 let label='';
 if(phase==='repeat'){const count=body.querySelector('.practicecard small'),title=body.querySelector(selector);label=(count?.textContent||'')+'：'+(title?.textContent||'');}
 if(phase==='done'){const title=body.querySelector(selector),score=body.querySelector('.goal');label=(title?.textContent||'')+' '+(score?.innerText||'');}
 focusLearningPart(lesson,selector,true,label);
}
function focusRoleStep(){
 const count=body.querySelector('.roleplay-head .memory-label'),prompt=body.querySelector('.roleplay-card.partner h3');
 focusLearningPart(lesson,'.roleplay-card.partner h3',true,(count?.textContent||'')+'：'+(prompt?.textContent||''));
}
let toastTimer=null;
function notify(s){if(toastTimer!==null)clearTimeout(toastTimer);toast.textContent=s;toast.classList.add('show');toastTimer=setTimeout(()=>{toast.classList.remove('show');toastTimer=null},2600)}
function syncRouteMarks(){
 const suggested=nextUnfinished();
 document.querySelectorAll('#mapList button[data-id],.journal-timeline button[data-jump]').forEach(button=>{
  const id=button.dataset.id||button.dataset.jump,formal=allMissions.includes(id);
  button.dataset.studyState=formal?(saved[id]?'earned':id===suggested?'next':'pending'):'bonus';
  if(formal)button.dataset.studyLabel=lessons[id].zh;
  if(!formal)return;
  const label=saved[id]?'✓ 已盖章':id===suggested?'建议下一站':'';
  let mark=button.querySelector('.route-mark');
  if(!label){mark?.remove();return}
  if(!mark){mark=document.createElement('span');mark.className='route-mark';(button.querySelector('b')||button.querySelector('span')||button).append(mark)}
  mark.classList.toggle('earned',!!saved[id]);
  mark.textContent=label;
 });
 window.EarthDiscoveryMap?.refresh();
}
function state(){syncHomeStart();syncRouteMarks();window.EarthPaperJournal?.refresh();document.querySelector('#progress span').textContent=passCount()+'/'+missionTotal;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('done',!!saved[b.dataset.id]));window.syncSceneRail?.()}
// A single HTMLAudioElement plays a bundled British English MP3 directly on the user's tap.
// iOS doesn't need to wait for device TTS voices, and a full-dialogue recording avoids chained autoplay.
const lessonAudio=document.querySelector('#lessonAudio');
let audioMode='ready',audioIndex=-1,lastUtterance=null,audioWatchdog=null,demoCueFrame=0;
const audioCatalog=()=>window.recordedAudio||{clips:{},demos:{}};
const packPromises={};let clipBlob=null;
function loadAudioPack(id){if(!id)return Promise.resolve();if(packPromises[id])return packPromises[id];return packPromises[id]=new Promise((resolve,reject)=>{const tag=document.createElement('script');tag.src='assets/audio-packs/'+id+'.js'+(id==='transport'?'?v=1040':'');tag.onload=()=>resolve();tag.onerror=()=>{delete packPromises[id];tag.remove();reject(Error('audio pack unavailable'))};document.head.append(tag)})}
// Load a small number of existing word packs after the main dialogue pack, not at boot.
const relatedWordPacks={cafe:['restaurant'],speedys:['christmas'],readingroom:['museum'],bakerplatform:['baggage','rail']};
function primeAudio(id){
 if(!audioCatalog().packs?.includes(id))return;
 const token=audioToken;
 audioState('正在准备内置英式音频…');
 loadAudioPack(id).then(()=>{
  if(current===id&&token===audioToken)audioState('内置英式音频已就绪 · 点击播放');
  if(current===id)for(const pack of relatedWordPacks[id]||[])loadAudioPack(pack).catch(()=>{});
 }).catch(()=>{if(current===id&&token===audioToken)audioState('音频加载失败，请重新打开课程或重试')});
}

// A preload is only allowed to update the exact lesson surface and request that started it.
function primeOptionalAudio(packs){
 const token=audioToken,status=body.querySelector('#audioStatus');
 const active=()=>token===audioToken&&status?.isConnected&&!lesson.hidden&&body.querySelector('#audioStatus')===status;
 Promise.all([...new Set(packs.filter(Boolean))].map(loadAudioPack)).then(()=>{
  if(active()&&lessonAudio.paused)audioState('内置英式音频已就绪 · 点击播放');
 }).catch(()=>{if(active())audioState('音频加载失败，请重试')});
}

function audioState(message){audioMode=message;const el=document.querySelector('#audioStatus');if(el)el.textContent=message;const receiptAudio=document.querySelector('#receiptAudio');if(receiptAudio)receiptAudio.textContent=message;const breakfastAudio=document.querySelector('#breakfastAudio');if(breakfastAudio)breakfastAudio.textContent=message;window.onDeviceAudioState?.(message);window.onGuideAudioState?.(message);window.EarthDiscoveryMap?.audioState?.(message);}
function stopClip(){if(demoCueFrame){cancelAnimationFrame(demoCueFrame);demoCueFrame=0;}if(audioWatchdog)clearTimeout(audioWatchdog);audioWatchdog=null;lessonAudio.onended=null;lessonAudio.onerror=null;lessonAudio.ontimeupdate=null;lessonAudio.pause();try{lessonAudio.currentTime=0}catch{}if(clipBlob){lessonAudio.removeAttribute('src');delete lessonAudio.dataset.asset;URL.revokeObjectURL(clipBlob);clipBlob=null;}}
function clipPath(text){const clips=audioCatalog().clips;return clips[text]||clips[text.trim()]||clips[text.trim().replace(/[.!?]$/,'')]}
// When a playback surface has its own live status, avoid a second, stale toast.
function audioNotice(message){if(!document.querySelector('#audioStatus')&&!document.querySelector('#mapPanel:not([hidden]) .eo-discovery-audio-status'))notify(message);}
function playFile(file,rate,onend,onerror,times){
 stopClip();const requestToken=audioToken,encoded=window.earthAudioData?.[file];if(!encoded){
  // A short, explicitly requested playback may survive loading only while the browser grants user activation.
  const tapped=performance.now(),canContinue=navigator.userActivation?.isActive===true&&!document.hidden;
  audioState('正在加载所选音频 · 请稍候');
  const id=audioCatalog().packed?.[file];if(!id){audioState('此句音频暂不可用');audioNotice('此句音频暂不可用');return}
  audioWatchdog=setTimeout(()=>{if(requestToken===audioToken&&!document.hidden)audioState('音频仍在加载 · 就绪后请再次点击播放')},3500);
  loadAudioPack(id).then(()=>{
   if(requestToken!==audioToken)return;
   clearTimeout(audioWatchdog);audioWatchdog=null;
   if(!window.earthAudioData?.[file]){delete packPromises[id];audioState('音频文件未就绪 · 请重试');audioNotice('音频文件未就绪，请重试');return;}
   // Never revive an old request or a hidden/recording surface. No policy override: play() may still reject.
   if(document.hidden||recButton)return;
   if(canContinue&&performance.now()-tapped<=3500&&navigator.userActivation?.isActive===true){playFile(file,rate,onend,onerror,times);return;}
   audioState('内置音频已就绪 · 请点击播放');audioNotice('音频已就绪，请点击播放');
  }).catch(()=>{if(requestToken!==audioToken)return;clearTimeout(audioWatchdog);audioWatchdog=null;audioState('音频加载失败 · 请检查网络并重试');audioNotice('音频加载失败，请重试')});return;
 }const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));clipBlob=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));lessonAudio.src=clipBlob;lessonAudio.dataset.asset=file;lessonAudio.playbackRate=rate;lessonAudio.preservesPitch=true;lessonAudio.webkitPreservesPitch=true;
 let beginDemoCues=null;
 if(times){
  audioIndex=-1;
  const update=()=>{if(requestToken!==audioToken||document.hidden||lessonAudio.paused||lessonAudio.dataset.asset!==file)return;let i=-1;for(let j=0;j<times.length;j++)if(lessonAudio.currentTime>=times[j])i=j;if(i!==audioIndex){audioIndex=i;body.querySelectorAll('.dialogue-line').forEach((e,j)=>e.classList.toggle('playing',j===i));}};
  const tick=()=>{demoCueFrame=0;if(requestToken!==audioToken||document.hidden||lessonAudio.paused||lessonAudio.ended||lessonAudio.dataset.asset!==file)return;update();demoCueFrame=requestAnimationFrame(tick)};
  beginDemoCues=()=>{if(demoCueFrame)cancelAnimationFrame(demoCueFrame);tick()};
  // Media-time events are a fallback; sample the same media clock per
  // visible playback frame instead of advancing a separate wall-clock timer.
  lessonAudio.ontimeupdate=update;
 }
 let token=audioToken,settled=false;const fail=()=>{if(settled||token!==audioToken)return;settled=true;clearTimeout(audioWatchdog);stopClip();body.querySelectorAll('.playing').forEach(x=>x.classList.remove('playing'));audioState('音频未播放 · 请再次点击播放，检查媒体音量或 Safari。');onerror?.();};
 lessonAudio.onerror=()=>{if(lessonAudio.error)fail();};
 lessonAudio.onended=()=>{if(settled||token!==audioToken||!lessonAudio.ended)return;settled=true;if(demoCueFrame){cancelAnimationFrame(demoCueFrame);demoCueFrame=0;}clearTimeout(audioWatchdog);audioState('播放完成 · 内置英式音频');onend?.();};
 const promise=lessonAudio.play();if(promise?.then)promise.then(()=>{if(token===audioToken&&!settled){audioState('正在播放 · 内置英式音频');clearTimeout(audioWatchdog);beginDemoCues?.();}}).catch(fail);
 audioWatchdog=setTimeout(()=>{if(lessonAudio.paused&&lessonAudio.currentTime===0)fail()},4500);
}
function speak(text,rate=.92,onend){
 const file=clipPath(text);
 if(file){playFile(file,rate,onend,()=>notify('音频没有播放，请重新点一次或检查媒体音量。'));return}
 if(!('speechSynthesis'in window)){audioState('此句暂无内置录音；系统朗读不可用。');notify('此句暂无内置录音，请在系统浏览器打开。');return}
 let u=new SpeechSynthesisUtterance(text),token=audioToken;
 const zh=/[㐀-鿿]/.test(text);u.lang=zh?'zh-CN':'en-GB';
 const voices=speechSynthesis.getVoices();const voice=voices.find(v=>v.lang==='en-GB'&&/Daniel|Kate|Serena|Martha|Google UK/i.test(v.name))||voices.find(v=>v.lang==='en-GB');
 if(voice&&!zh)u.voice=voice;u.rate=rate;u.pitch=1;lastUtterance=u;let started=false;
 const fail=()=>{if(token!==audioToken)return;clearTimeout(audioWatchdog);audioState('系统语音未播放，此句暂无预制音频。');notify('系统语音未播放 · 请点击已配音的句子或使用 Safari。');};
 u.onstart=()=>{if(token!==audioToken)return;started=true;clearTimeout(audioWatchdog);audioState('正在播放 · 设备系统语音')};
 u.onend=()=>{if(token!==audioToken)return;clearTimeout(audioWatchdog);audioState('播放完成 · 系统语音');onend?.()};
 u.onerror=fail;speechSynthesis.resume();speechSynthesis.speak(u);audioWatchdog=setTimeout(()=>{if(!started)fail()},3500)
}
function stopAudio(){audioToken++;stopSea();stopClip();body.querySelectorAll('.playing').forEach(x=>x.classList.remove('playing'));if('speechSynthesis'in window)speechSynthesis.cancel();lastUtterance=null;}
function listen(text,rate=.92){if(recButton){notify('请先结束或取消录音，再听范读。');return}document.querySelector('#recorded')?.pause();stopSea();stopAudio();speak(text,rate)}
function playDemo(rate){stopSea();stopAudio();const demo=audioCatalog().demos[current];if(demo){playFile(demo.file,rate,()=>document.querySelectorAll('.playing').forEach(x=>x.classList.remove('playing')),()=>notify('整段音频未播放，请重新点播放。'),demo.times);return}
 let token=audioToken,lines=lessons[current].demo,i=0;function next(){if(token!==audioToken||i>=lines.length)return;let el=document.querySelector('#line'+i);document.querySelectorAll('.dialogue-line').forEach(x=>x.classList.remove('playing'));el?.classList.add('playing');let line=lines[i++];speak(line[1],rate,()=>{setTimeout(next,300)})}next()
}
let recEpoch=0,recButton=null;
function clearRecord(){
 recEpoch++;const btn=recButton;recButton=null;
 if(btn){btn.dataset.pending='false';btn.disabled=false;btn.textContent=btn.dataset.recordLabel||'开始录音'}
 const r=recording;recording=null;try{if(r?.state==='recording')r.stop()}catch{}
 recStream?.getTracks().forEach(t=>t.stop());recStream=null;
 const node=body.querySelector('#recorded');if(node){node.pause();node.removeAttribute('src');node.hidden=true}
 if(recURL)URL.revokeObjectURL(recURL);recURL=null;
}
function recordFeedback(msg){audioState(msg);notify(msg)}
async function recordPractice(btn){
 if(btn!==recButton&&recButton)return;
 if(btn.dataset.pending==='true'){clearRecord();recordFeedback('已取消本次录音，可重新开始。');return}
 if(recording?.state==='recording'){btn.disabled=true;btn.textContent='正在完成录音…';try{recording.stop()}catch(e){clearRecord();recordFeedback('未能结束录音，请重试。')}return}
 if(recButton)return;
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){recordFeedback('这台设备不支持录音，可以直接跟读。');return}
 clearRecord();stopSea();stopAudio();btn.dataset.recordLabel=btn.textContent;
 const epoch=++recEpoch;recButton=btn;btn.dataset.pending='true';btn.textContent='等待授权 · 点击取消';recordFeedback('等待系统麦克风授权…');
 const active=()=>epoch===recEpoch&&recButton===btn&&btn.isConnected&&!lesson.hidden&&!document.hidden;
 let stream=null;
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true}});
  if(!active()){stream.getTracks().forEach(t=>t.stop());if(epoch===recEpoch)clearRecord();return}
  recStream=stream;btn.dataset.pending='false';
  const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>typeof MediaRecorder.isTypeSupported==='function'&&MediaRecorder.isTypeSupported(t));
  const r=new MediaRecorder(stream,mime?{mimeType:mime}:undefined),chunks=[];recording=r;
  r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  r.onerror=e=>{if(active()){clearRecord();recordFeedback('录音中断（'+(e.error?.name||'未知错误')+'），可重试。')}};
  r.onstop=()=>{
   stream.getTracks().forEach(t=>t.stop());if(!active())return;
   recStream=null;recording=null;recButton=null;btn.disabled=false;
   const blob=new Blob(chunks,{type:r.mimeType||chunks[0]?.type||mime||'audio/mp4'});
   if(!blob.size){btn.textContent=btn.dataset.recordLabel;recordFeedback('未收到录音数据，可检查权限后重试。');return}
   recURL=URL.createObjectURL(blob);const node=body.querySelector('#recorded');
   if(node){node.src=recURL;node.hidden=false;node.onplay=()=>stopAudio()}
   btn.textContent='重新录音';recordFeedback('录音已完成 · 点击播放器回听。');
  };
  r.start();btn.textContent='停止并回听';recordFeedback('录音中… 请大声说出英文。');
 }catch(e){
  stream?.getTracks().forEach(t=>t.stop());if(!active())return;
  clearRecord();recordFeedback('麦克风暂不可用（'+e.name+'），可以重试或直接跟读。');
 }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAudio();body.querySelector('#recorded')?.pause();if(recButton){clearRecord();recordFeedback('录音已中断，返回后可重新开始。')}else audioState('已暂停 · 返回后点击播放');}});
function openLesson(id){if(paperJourney&&id!==paperJourney)paperJourney=null;if(id==='studylibrary'){openStudyLibrary();return;}if(id==='pronunciation'){openPronunciation();return;}if(['camriver','camturing','camnewton'].includes(id)){openCamWalk(id);return;}if(['poetscorner','poetsausten','poetsshakespeare'].includes(id)){openPoetsWalk(id);return;}if(['artchair','artsun','artmonet'].includes(id)){openArtWalk(id);return;}if(id==='magicplatform'){openMagicPlatform();return;}if(id==='windsor'){openWindsor();return;}if(id==='nottingbook'){openNottingBook();return;}if(id==='nottinghill'){openNottingHill();return;}if(id==='airport')id='immigration';if(!lessons[id])return;rememberMission(id);stopAudio();clearRecord();current=id;phase='demo';stepIndex=0;correctCount=0;selected=null;readCount=0;showLessonSheet();document.querySelector('#lessonTag').textContent=category[id]+' · TRAVEL ENGLISH';document.querySelector('#lessonTitle').textContent=lessons[id].emoji+' '+lessons[id].en+' · '+lessons[id].zh;renderLesson();primeAudio(id);state();lesson.scrollTop=0}
window.openLesson=openLesson;
window.openAirportRoutePractice=()=>{openLesson('airporttrain');focusLearningPart(lesson,'#airportRouteTitle');const target=body.querySelector('#airportRouteTitle'),header=lesson.querySelector('.sheethead');if(target&&header){const top=Math.max(lesson.getBoundingClientRect().top,header.getBoundingClientRect().bottom)+12;lesson.scrollTop+=target.getBoundingClientRect().top-top;}};

window.openMarketGift=id=>{
 const items={'gift-bowl':['Wooden bowl','木碗','I like this wooden bowl.'],'gift-candle':['Candle','蜡烛','I like this candle.'],'gift-card':['Greeting card','贺卡','I like this greeting card.']};
 const item=items[id];if(!item)return;
 openLesson('yorkmarket');
 const card=body.querySelector('#marketGiftPicked');if(!card)return;
 card.hidden=false;card.querySelector('b').textContent=item[0]+' · '+item[1];card.querySelector('span').textContent=item[2];
 focusLearningPart(lesson,'#marketGiftPicked');
 const top=Math.max(lesson.getBoundingClientRect().top,lesson.querySelector('.sheethead').getBoundingClientRect().bottom)+12;
 lesson.scrollTop+=card.getBoundingClientRect().top-top;
};
window.openHelpBoardPractice=()=>{openLesson('emergency');focusLearningPart(lesson,'#helpBoardQuestion');const target=body.querySelector('#helpBoardQuestion'),header=lesson.querySelector('.sheethead');if(target&&header){const top=Math.max(lesson.getBoundingClientRect().top,header.getBoundingClientRect().bottom)+16;lesson.scrollTop+=target.getBoundingClientRect().top-top;}};
// Original paper relief: one iron object, then the same silhouette at an
// imagined timber doorway. The historic reference concerns a practice, not
// a claim about a specific York building or power attributed to the object.
function folkloreSketch(door=false){
 const shoe='<path d="M60 37 C27 104 67 157 120 157 C173 157 213 104 180 37 L158 49 C180 105 153 133 120 133 C87 133 60 105 82 49 Z" fill="url(#folkIron)" stroke="#303b3e" stroke-width="3"/><path d="M69 48C48 104 75 147 120 147S192 104 171 48" fill="none" stroke="#acb1a1" stroke-width="2" opacity=".58"/>'+[[56,76],[64,104],[87,132],[146,132],[169,104],[177,76]].map(([x,y])=>'<rect x="'+x+'" y="'+y+'" width="7" height="10" rx="1" fill="#bcaa8d" stroke="#303b3e" stroke-width=".8"/>').join('');
 const defs='<defs><linearGradient id="folkIron" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#899695"/><stop offset=".43" stop-color="#40494b"/><stop offset="1" stop-color="#766859"/></linearGradient><linearGradient id="folkOak" x2="0" y2="1"><stop stop-color="#956d4c"/><stop offset="1" stop-color="#593f32"/></linearGradient><pattern id="folkWoodgrain" width="24" height="44" patternUnits="userSpaceOnUse"><path d="M4 0q3 15 0 33t0 20M16 0q-3 20 0 37" fill="none" stroke="#e3b68a" opacity=".25"/></pattern></defs>';
 if(!door)return '<svg class="folklore-sketch" viewBox="0 0 240 190" role="img" aria-label="U形深灰金属器，有六颗小钉孔">'+defs+'<rect x="18" y="12" width="204" height="166" rx="12" fill="#cfb58b"/><rect x="18" y="12" width="204" height="166" rx="12" fill="url(#folkWoodgrain)"/><g transform="translate(2 3)" opacity=".2"><ellipse cx="120" cy="155" rx="72" ry="8" fill="#533c2b"/></g>'+shoe+'</svg>';
 return '<svg class="folklore-sketch folklore-door" viewBox="0 0 300 174" role="img" aria-label="原创木梁门洞示意，同一形状的马蹄铁挂在木门上方">'+defs+'<rect x="2" y="2" width="296" height="170" rx="10" fill="#e7d7b7"/><path d="M10 20H290V30H10ZM28 24H45V165H28ZM255 24H272V165H255ZM33 35L105 2H137L44 54ZM260 50L166 3H197L270 34Z" fill="#62483a"/><rect x="91" y="16" width="118" height="149" rx="5" fill="#442f2a"/><path d="M102 166V73Q105 40 150 38Q195 40 198 73V166Z" fill="url(#folkOak)"/><path d="M102 166V73Q105 40 150 38Q195 40 198 73V166Z" fill="url(#folkWoodgrain)"/><path d="M127 61V165M151 45V165M174 61V165M103 102H197M103 137H197" stroke="#49372d" stroke-width="2" opacity=".9"/><rect x="86" y="12" width="128" height="32" rx="2" fill="#775539"/><rect x="86" y="12" width="128" height="32" fill="url(#folkWoodgrain)"/><g transform="translate(119 4) scale(.25)">'+shoe+'</g><circle cx="185" cy="123" r="5" fill="#c0a268" stroke="#4c392c"/><path d="M151 28H223" stroke="#47665b" stroke-width="1.5" stroke-dasharray="3 3"/><circle cx="151" cy="28" r="20" fill="none" stroke="#42665b" stroke-width="1.6"/><rect x="221" y="15" width="66" height="28" rx="6" fill="#f8f3e4" stroke="#9aa89a"/><text x="254" y="27" text-anchor="middle" font-size="9" font-weight="700" fill="#233e38">ABOVE</text><text x="254" y="37" text-anchor="middle" font-size="9" fill="#233e38">THE DOOR</text></svg>';
}
function openYorkFolklore(accessible=false){
 stopAudio();clearRecord();current=null;showLessonSheet();
 document.querySelector('#lessonTag').textContent='YORK · FOLKLORE FIELD NOTE';
 document.querySelector('#lessonTitle').textContent='A lucky find · 古街文化彩蛋';
 let stage=0,revision=0;
 const src='https://www.english-heritage.org.uk/visit/inspire-me/historical-ways-to-protect-against-evil-spirits';
 const question=(heading,prompt,art,opts)=>'<h3 tabindex="-1" id="folkloreQuestion">'+heading+'</h3><p>'+prompt+'</p>'+art+'<div class="folklore-options">'+opts.map(([a,b],i)=>'<button type="button" class="secondary full" data-folk-answer="'+i+'"><b>'+a+'</b><small>'+b+'</small></button>').join('')+'</div><p id="folkloreFeedback" class="resource-note" tabindex="-1" role="status" aria-live="polite">先观察，再选择。</p>';
 function render(focus=false){
  const now=++revision;
  const base='<section class="folklore-note"><div class="memory-label">OPTIONAL DISCOVERY · '+(stage===2?'COMPLETE':stage===1?'02 / 02':'01 / 02')+'</div>';
  const note='<p class="resource-note">原创研学道具，非真实约克某门店文物。文化观察题不会改变正式印章，也不会预测运气。</p>';
  const read='<button type="button" class="secondary full" data-folk-audio="It’s a horseshoe. Some people once hung horseshoes above doors for good luck.">🔊 设备朗读 · 英语例句</button><p class="audio-status" id="audioStatus" role="status">可点击设备朗读；也可直接朗读文字。</p>';
  if(stage===0){body.innerHTML=base+'<p>'+(accessible?'观察这个 U 形教学道具。':'你发现了贴在木架上的历史小物件！')+'</p>'+question('What is it?','看形状与钉孔，说出它是什么。','<figure class="folk-observation">'+folkloreSketch()+'<figcaption>Look at the shape and nail holes. · 观察轮廓与钉孔</figcaption></figure>',[['A key','一把钥匙'],['A horseshoe','一枚马蹄铁'],['A bell','一口钟']])+note+'</section>';}
  else if(stage===1){body.innerHTML=base+'<p class="folklore-win">✓ It’s a horseshoe. 马蹄铁原本用于保护马蹄。</p>'+question('Which is a tradition?','在历史上的英格兰，有些人把马蹄铁挂在门上，寄托好运愿望。观察画中的位置，再选出表达民俗的英文。','<figure class="folk-observation">'+folkloreSketch(true)+'<figcaption>Above the door · 门的上方</figcaption></figure>',[['It always makes people rich.','它总能让人发财。'],['Some people hung it above doors for good luck.','有些人曾把它挂在门上祈求好运。'],['It can tell the future.','它可以预知未来。']])+note+'</section>';}
  else{body.innerHTML=base+'<h3 tabindex="-1" id="folkloreQuestion">发现完成！ Folk belief, not a prediction.</h3><p>英国历史中的马蹄铁常被视作保护与好运的象征。它是历史民俗，不是改变命运的证据。</p><div class="bubble"><b>It’s a horseshoe.</b><p>Some people once hung horseshoes above doors for good luck.</p><small>这是马蹄铁。有些人曾把它挂在门上，寄托好运愿望。</small></div>'+read+'<a class="secondary full folklore-source" href="'+src+'" target="_blank" rel="noopener noreferrer">English Heritage · 英国遗产委员会资料 ↗</a>'+note+'<button type="button" class="primary full" id="folkloreDone">返回约克古街</button><button type="button" class="secondary full" id="folkloreRestart">再玩一次</button></section>';}
  const panel=body.querySelector('.folklore-note');
  const live=b=>now===revision&&!lesson.hidden&&panel.isConnected&&body.contains(panel)&&panel.contains(b)&&b.isConnected&&!b.disabled&&!b.closest('[hidden],[inert]')&&b.getClientRects().length>0;
  body.querySelectorAll('[data-folk-answer]').forEach(btn=>btn.onclick=()=>{
   if(!live(btn))return;
   if(Number(btn.dataset.folkAnswer)!==1){body.querySelector('#folkloreFeedback').textContent=stage===0?'再看形状：它有 U 形弧线和钉孔。Try again.':'再想想：民俗是人们过去的做法，而不是必然发生的结果。';focusLearningPart(lesson,'#folkloreFeedback');return;}
   stage++;render(true);
  });
  body.querySelector('[data-folk-audio]')?.addEventListener('click',e=>{if(live(e.currentTarget))listen(e.currentTarget.dataset.folkAudio,.83)});
  body.querySelector('#folkloreDone')?.addEventListener('click',e=>{if(live(e.currentTarget))closeLesson()});
  body.querySelector('#folkloreRestart')?.addEventListener('click',e=>{if(!live(e.currentTarget))return;stage=0;stopAudio();render(true)});
  if(focus)focusLearningPart(lesson,'#folkloreQuestion',true);
 }
 render(true);
}
window.openWord=(p)=>{
 if(p.id==='folklore-horseshoe'){openYorkFolklore(false);return;}
 stopAudio();clearRecord();current=null;showLessonSheet();
 // Existing scene markers stay unchanged. Where our recorded vocabulary is
 // a core word or a contextual question, show the recording's exact spoken
 // words and translation as the heading; retain the original marker visibly.
 const paired={
  'tap|tap in':['tap in / tap out','刷卡进站／出站',''],
  'christmas|a magic wand':['wand','魔杖','核心词'],
  'tower-bridge|high-level walkway':['walkway','步道、走道','核心词'],
  'camera|camera':['Could you take a photo for me?','可以帮我拍张照片吗？','实用问句'],
  'photo|photo':['Could you take a photo for me?','可以帮我拍张照片吗？','实用问句'],
  'statue|detective statue':['Where is the Sherlock Holmes statue?','请问福尔摩斯雕像在哪里？','实用问句'],
  'menu|sandwich menu':['Could I see the menu?','请问我可以看看菜单吗？','实用问句'],
  'carousel|baggage carousel':['Where is the baggage carousel?','请问行李转盘在哪里？','实用问句'],
  'chalk|chalk cliffs':['white chalk cliffs','白色白垩岩悬崖','完整词组']
 };
 const candidate=paired[p.id+'|'+p.english],variant=candidate&&clipPath(candidate[0])?candidate:null;
 const displayText=variant?variant[0]:p.english,displayZh=variant?variant[1]:p.zh;
 const lower=displayText.toLowerCase(),audioText=clipPath(displayText)?displayText:clipPath(lower)?lower:displayText;
 const file=clipPath(audioText),pack=audioCatalog().packed?.[file],hasRecorded=Boolean(file);
 document.querySelector('#lessonTag').textContent='街区词汇 · STREET WORD';document.querySelector('#lessonTitle').textContent=displayText;
 const spokenLabel=variant&&variant[2]?'🔊 听所示词句':'🔊 听英式发音';
 body.innerHTML='<div class="bubble">'+displayZh+'</div>'+(variant&&variant[2]?'<p class="muted" id="wordContext"></p>':'')+'<div class="speakrow"><button class="primary" id="wordAudio">'+(hasRecorded?spokenLabel:'🔊 设备朗读')+'</button><button class="secondary" id="wordSlow">慢速听</button></div><p id="audioStatus" class="audio-status" role="status" aria-live="polite"></p><p class="muted">'+(hasRecorded?'内置英式音频。跟读上方所示词句，再回到场景中探索。':'此词暂无内置录音。可点击设备朗读（发音取决于本机语音），或直接阅读和跟读。')+'</p><button class="primary" id="wordClose">继续漫游</button>';
 if(variant&&variant[2])body.querySelector('#wordContext').textContent='场景词：'+p.english+' · '+p.zh+'。本页范读：'+variant[2]+'（标题所示）。';
 const normal=body.querySelector('#wordAudio'),slow=body.querySelector('#wordSlow'),status=body.querySelector('#audioStatus');
 const active=()=>normal.isConnected&&slow.isConnected&&!lesson.hidden&&body.contains(status)&&!normal.closest('[hidden],[inert]');
 const wordLive=b=>active()&&b.isConnected&&body.contains(b)&&!b.disabled&&!b.closest('[hidden],[inert]')&&b.getClientRects().length>0;
 function ready(){if(active()){normal.disabled=false;slow.disabled=false;normal.textContent=spokenLabel;audioState('内置英式音频已就绪 · 点击播放');}}
 function retry(){if(!active())return;normal.disabled=false;slow.disabled=true;normal.textContent='重试加载';audioState('音频暂未就绪 · 可重试或继续漫游');}
 function prepare(){
  if(!active())return;
  if(window.earthAudioData?.[file]){ready();return;}
  if(!pack){retry();return;}
  normal.disabled=true;slow.disabled=true;normal.textContent='正在加载…';audioState('正在准备内置英式音频…');
  loadAudioPack(pack).then(()=>{if(!active())return;if(window.earthAudioData?.[file])ready();else{delete packPromises[pack];retry();}}).catch(retry);
 }
 normal.onclick=()=>{if(!wordLive(normal))return;if(hasRecorded&&!window.earthAudioData?.[file])prepare();else listen(audioText)};
 slow.onclick=()=>{if(wordLive(slow))listen(audioText,.67)};
 if(p.id==='tap'){
  const panel=document.createElement('section');panel.className='memory-card tube-tap-practice';
  panel.innerHTML='<small>TUBE · TOUCH IN / TOUCH OUT</small><p>认准黄色读卡区。地铁按实际规则使用同一张卡或同一设备进、出站；不是实际扣费。</p><div class="eo-tube-route" aria-label="北行两站教学路线"><div class="eo-tube-route-head"><b>BAKERLOO · NORTHBOUND</b><small>2 stops · No change</small></div><ol id="tapRoute"><li data-tap-station="0"><i aria-hidden="true"></i><strong>Oxford Circus</strong><span>Touch in</span></li><li data-tap-station="via"><i aria-hidden="true"></i><strong>Regent’s Park</strong><span>Via · 不刷卡</span></li><li data-tap-station="1"><i aria-hidden="true"></i><strong>Baker Street</strong><span>Touch out</span></li></ol><small>教学路线示意 · 实际出发请核对 TfL</small></div><div class="tube-tap-demo"><button type="button" class="tube-reader" id="tapReader" aria-label="用示例卡触碰黄色读卡器 · Touch in"><i aria-hidden="true"></i><span aria-hidden="true">TAP</span></button><div><b id="tapStage">Oxford Circus · 入站</b><p id="tapHint" role="status">点黄色读卡区，或使用下方示例卡。</p></div></div><button class="secondary full" id="tapCard">示例卡 · Touch in</button><button class="secondary full" id="tapPhone" hidden>另一台示例设备</button><button class="primary full" id="tapRole" hidden>继续原版地铁问路 →</button><button class="secondary full" id="tapReset" hidden>再练一次</button><a class="video-resource-link" href="https://tfl.gov.uk/fares/touching-in-and-out" target="_blank" rel="noopener noreferrer">TfL 官方进出站规则 ↗</a>';
  body.querySelector('#wordClose').before(panel);const card=panel.querySelector('#tapCard'),phone=panel.querySelector('#tapPhone'),reset=panel.querySelector('#tapReset'),stage=panel.querySelector('#tapStage'),hint=panel.querySelector('#tapHint'),reader=panel.querySelector('#tapReader');let step=0,lastTap=-Infinity;const role=panel.querySelector('#tapRole'),route=panel.querySelector('#tapRoute');
  const live=b=>wordLive(b)&&panel.isConnected&&panel.contains(b);
  function renderReader(){reader.dataset.step=String(step);reader.disabled=step===2;reader.setAttribute('aria-label',step===0?'用示例卡触碰黄色读卡器 · Touch in':step===1?'用同一张示例卡触碰黄色读卡器 · Touch out':'Journey complete · 已完成');reader.querySelector('span').textContent=step===2?'✓':step===1?'OUT':'IN';
   const first=route.querySelector('[data-tap-station="0"]'),last=route.querySelector('[data-tap-station="1"]'),via=route.querySelector('[data-tap-station="via"]');route.dataset.step=String(step);
   for(const n of [first,last,via]){n.classList.remove('here','done');n.removeAttribute('aria-current')}
   first.querySelector('span').textContent=step===0?'Touch in':'✓ Touched in';last.querySelector('span').textContent=step===2?'✓ Touched out':'Touch out';
   if(step>0)first.classList.add('done');if(step===2)last.classList.add('done');
   if(step<2){const here=step===0?first:last;here.classList.add('here');here.setAttribute('aria-current','step')}
   role.hidden=step!==2;
  }
  function tap(e){if(!live(e.currentTarget)||step===2||e?.detail>1||performance.now()-lastTap<450)return;lastTap=performance.now();if(step===0){step=1;stage.textContent='Baker Street · 出站';hint.textContent='✓ Touched in. 到站后请用同一张示例卡。';card.textContent='同一张示例卡 · Touch out';phone.hidden=false;}else{step=2;stage.textContent='✓ Journey complete';hint.textContent='进出站使用同一张卡。换另一设备可能造成两段未完成行程。';card.disabled=true;phone.hidden=true;reset.hidden=false;}renderReader();if(step===2)focusLearningPart(lesson,'#tapRole');}
  reader.onclick=tap;card.onclick=tap;
  phone.onclick=()=>{if(live(phone)&&step===1)hint.textContent='Try again. 应使用进站时相同的卡或设备。';};
  reset.onclick=()=>{if(!live(reset))return;stopAudio();step=0;lastTap=-Infinity;stage.textContent='Oxford Circus · 入站';hint.textContent='点黄色读卡区，或使用下方示例卡。';card.textContent='示例卡 · Touch in';card.disabled=false;phone.hidden=true;reset.hidden=true;renderReader();focusLearningPart(lesson,'#tapReader');};
  role.onclick=()=>{if(!live(role)||step!==2)return;stopAudio();openLesson('transport');startRolePlay()};
  renderReader();
 }
 if(p.id==='statue'&&p.english==='detective statue'){
  // Original spatial clue board: discover the statue, then distinguish two
  // directions before entering the existing formal Baker Street dialogue.
  // Not a real street map or location claim.
  const card=document.createElement('section');card.className='memory-card eo-baker-clue';
  card.innerHTML='<div class="memory-label">BAKER STREET · DETECTIVE NOTES</div><p>帮 Rowan 读懂行人的英语线索，点击示意街区中正确的字母。两条线索是不同的教学情境。</p><div id="bakerClueTask"></div><p id="bakerClueFeedback" role="status" aria-live="polite"></p><button type="button" class="secondary full" id="bakerClueReset" hidden>再练一次</button><small>原创教学示意，不是伦敦实际地图或路线，不额外盖章。</small>';
  body.querySelector('#wordClose').before(card);
  const task=card.querySelector('#bakerClueTask'),feedback=card.querySelector('#bakerClueFeedback'),reset=card.querySelector('#bakerClueReset');
  const tasks=[
   {en:'The entrance is next to the shop.',hint:'入口在店铺的哪个位置？',correct:'A',good:'✓ Next to · 紧挨着店铺。',retry:'再看与店铺相邻、同一侧的门。'},
   {en:'across the road',hint:'另一条线索：目的地在马路的哪边？以店铺为参照。',correct:'C',good:'✓ Across the road · 在马路对面。实际过街请走安全通道。',retry:'找在道路另一侧、正对店铺的门。'}
  ];
  let step=0,advancedAt=-Infinity,owns=false;
  const live=b=>wordLive(b)&&card.isConnected&&card.contains(b);
  // Original mini diagrams for the two separately completed clue relationships.
  // They summarise the fictional training map, never a real Baker Street crossing.
  const nextTo='<svg viewBox="0 0 124 76" role="img" aria-label="A 门和店铺紧邻，同一侧"><rect x="2" y="2" width="120" height="72" rx="7" fill="#e8e0ca"/><rect x="10" y="9" width="40" height="38" rx="3" fill="#3d6e54"/><rect x="53" y="9" width="61" height="38" rx="3" fill="#c7a77a"/><path d="M2 55H122V72H2Z" fill="#737e79"/><path d="M9 63H115" stroke="#f7edc6" stroke-dasharray="7 6"/><text x="30" y="32" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold">A</text><text x="83" y="32" text-anchor="middle" fill="#413d31" font-size="13" font-weight="bold">SHOP</text><path d="M48 18v17M54 18v17" stroke="#f5e9b5" stroke-width="2"/></svg>';
  const across='<svg viewBox="0 0 124 76" role="img" aria-label="C 门在店铺对面的另一侧"><rect x="2" y="2" width="120" height="72" rx="7" fill="#e8e0ca"/><rect x="31" y="6" width="62" height="22" rx="3" fill="#c7a77a"/><path d="M2 31H122V45H2Z" fill="#737e79"/><path d="M10 38H114" stroke="#f7edc6" stroke-dasharray="7 6"/><rect x="31" y="48" width="62" height="22" rx="3" fill="#3d6e54"/><text x="62" y="21" text-anchor="middle" fill="#413d31" font-size="12" font-weight="bold">SHOP</text><text x="62" y="64" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold">C</text></svg>';
  const clueSummary='<div class="eo-baker-confirmed"><div>'+nextTo+'<p><b>✓ A · Next to</b><small>紧挨着店铺，同一侧</small></p></div><div>'+across+'<p><b>✓ C · Across the road</b><small>马路另一侧，实际过街请走安全通道</small></p></div></div>';
  function stopOwn(){if(owns){owns=false;stopAudio()}}
  function draw(focus=false){
   if(step===tasks.length){
    task.innerHTML='<div class="eo-baker-result"><b>✓ Clues found!</b>'+clueSummary+'<p>Excuse me, where is 221B Baker Street?</p><small>接下来向行人开口询问，完成原有研学任务才盖章。</small><button type="button" class="primary full" id="bakerClueRole">继续原版侦探问路 →</button></div>';reset.hidden=false;
    const role=task.querySelector('#bakerClueRole');role.onclick=()=>{if(!live(role)||step!==tasks.length)return;stopOwn();openLesson('directions');startRolePlay()};
    if(focus)focusLearningPart(lesson,'#bakerClueRole');return;
   }
   const q=tasks[step];
   task.innerHTML='<div class="eo-baker-step"><small>CLUE '+(step+1)+' / 2</small><h3 id="bakerClueTitle" tabindex="-1" lang="en">'+q.en+'</h3>'+(step===1?'<p class="eo-baker-first-done">✓ Clue 1: A · Next to the shop</p>':'')+'<p>'+q.hint+'</p><div class="speakrow"><button type="button" class="secondary" data-baker-rate="0.92">🔊 听线索</button><button type="button" class="secondary" data-baker-rate="0.67">慢速跟读</button></div><small class="eo-baker-audio" role="status">准备英式范读…</small></div><div class="eo-baker-plan" role="group" aria-label="原创研学示意街区：上排 A 门紧邻店铺，B 门与店铺之间隔着小巷；下排 C 门位于店铺对面的马路另一侧"><div class="eo-baker-block"><button type="button" data-baker-door="A"><span class="eo-baker-arch" aria-hidden="true"></span><b>A</b><small>Door</small></button><div class="eo-baker-shop"><span aria-hidden="true">◈ ◈</span><b>SHOP</b><small>店铺</small></div><span class="eo-baker-alley" aria-label="小巷">ALLEY</span><button type="button" data-baker-door="B"><span class="eo-baker-round" aria-hidden="true"></span><b>B</b><small>Door</small></button></div><div class="eo-baker-road"><span>←</span><b>ROAD · 马路</b><span>→</span></div><div class="eo-baker-block eo-baker-south"><span></span><button type="button" data-baker-door="C"><span class="eo-baker-arch" aria-hidden="true"></span><b>C</b><small>Door</small></button><span></span><span></span></div><small>STUDY MAP · NOT TO SCALE</small></div>';
   const buttons=[...task.querySelectorAll('[data-baker-rate]')],status=task.querySelector('.eo-baker-audio'),file=clipPath(q.en),pack=audioCatalog().packed?.[file];
   const ready=()=>{if(active()&&card.isConnected&&task.contains(status)&&status.isConnected){buttons.forEach(b=>b.disabled=false);status.textContent=window.earthAudioData?.[file]?'英式范读已就绪':'音频未就绪，请点击重试';}};
   buttons.forEach(b=>b.onclick=()=>{if(!live(b))return;owns=true;listen(q.en,Number(b.dataset.bakerRate))});
   if(file&&!window.earthAudioData?.[file]&&pack){buttons.forEach(b=>b.disabled=true);loadAudioPack(pack).then(ready).catch(ready)}else ready();
   task.querySelectorAll('[data-baker-door]').forEach(b=>b.onclick=e=>{if(!live(b)||e.detail>1||performance.now()-advancedAt<300)return;stopOwn();if(b.dataset.bakerDoor!==q.correct){feedback.textContent='Try again. '+q.retry;return;}feedback.textContent=q.good;advancedAt=performance.now();step++;draw(true)});
   if(focus)focusLearningPart(lesson,'#bakerClueTitle');
  }
  reset.onclick=()=>{if(!live(reset))return;stopOwn();step=0;advancedAt=-Infinity;feedback.textContent='';reset.hidden=true;draw(true)};
  draw();
 }
 if(p.id==='exit'&&p.english==='Way out'){
  // Read the original station sign, then practise the existing station-staff dialogue.
  const card=document.createElement('section');card.className='memory-card eo-way-out';
  card.innerHTML='<div class="memory-label">BAKER STREET · FOLLOW THE SIGN</div><div class="eo-way-sign" lang="en">WAY OUT <span aria-hidden="true">→</span><span class="sr-only">right arrow</span></div><p>Rowan 要去街上的雕像。看这块研学场景里的指示牌，应该朝哪边找出口？</p><div class="eo-way-choices"><button type="button" class="secondary" data-way-dir="left">← Left · 左</button><button type="button" class="secondary" data-way-dir="right">Right · 右 →</button></div><p id="wayFeedback" role="status" aria-live="polite"></p><div id="wayNext" hidden><div class="eo-way-confirm" role="img" aria-label="教学示意：从站台沿右向箭头去出口"><span>PLATFORM<br><small>站台</small></span><i aria-hidden="true">→</i><span>WAY OUT<br><small>出口</small></span></div><strong lang="en">Follow the yellow signs for the way out.</strong><p>跟着黄色出口指示牌。</p><div class="speakrow"><button type="button" class="secondary" data-way-rate="0.92">🔊 听工作人员</button><button type="button" class="secondary" data-way-rate="0.67">慢速跟读</button></div><small id="wayAudio" role="status"></small><button type="button" class="primary full" id="wayRole">向工作人员问路 →</button><button type="button" class="secondary full" id="wayReset">再读一次指示牌</button></div><small>仅示意场景；实际出站跟随现场指示牌和工作人员指导。</small>';
  body.querySelector('#wordClose').before(card);
  const feedback=card.querySelector('#wayFeedback'),next=card.querySelector('#wayNext'),choices=[...card.querySelectorAll('[data-way-dir]')],rates=[...card.querySelectorAll('[data-way-rate]')],state=card.querySelector('#wayAudio'),phrase='Follow the yellow signs for the way out.';
  let done=false,token=0;const role=card.querySelector('#wayRole'),reset=card.querySelector('#wayReset');
  const live=b=>wordLive(b)&&card.isConnected&&card.contains(b);
  function prepareWay(){
   const seq=++token,file=clipPath(phrase),pack=audioCatalog().packed?.[file];
   rates.forEach(b=>b.disabled=true);state.textContent='正在准备英式范读…';
   const ready=()=>{if(seq!==token||!active()||!card.isConnected||!done)return;const ok=Boolean(window.earthAudioData?.[file]);rates.forEach(b=>b.disabled=!ok);state.textContent=ok?'可点击听范句':'录音暂未就绪；仍可阅读并继续问路。';};
   if(window.earthAudioData?.[file])ready();else if(pack)loadAudioPack(pack).then(ready,ready);else ready();
  }
  choices.forEach(b=>b.onclick=()=>{if(!live(b)||done)return;if(b.dataset.wayDir!=='right'){feedback.textContent='Try again · 看箭头指向哪里。';return;}done=true;stopAudio();choices.forEach(x=>x.disabled=true);b.classList.add('correct');feedback.textContent='✓ Right! 向右找出口。';next.hidden=false;prepareWay();focusLearningPart(lesson,'#wayFeedback');});
  rates.forEach(b=>b.onclick=()=>{if(live(b)&&done)listen(phrase,+b.dataset.wayRate)});
  reset.onclick=()=>{if(!live(reset)||!done)return;++token;done=false;stopAudio();choices.forEach(b=>{b.disabled=false;b.classList.remove('correct')});next.hidden=true;feedback.textContent='';focusLearningPart(lesson,'[data-way-dir="left"]');};
  role.onclick=()=>{if(!live(role)||!done)return;stopAudio();openLesson('bakerplatform');startRolePlay();};
 }
 if(p.id==='menu'&&p.english==='sandwich menu'){
  // Continue the existing café order from the scene menu rather than ending at a word card.
  const card=document.createElement('section');card.className='memory-card';
  card.innerHTML='<div class="memory-label">SPEEDY’S · CAFÉ COUNTER</div><div class="eo-speedys-menu-board" aria-label="教学示例菜单"><div class="eo-speedys-menu-head" lang="en">SANDWICHES <span>· TEA</span></div><div class="eo-speedys-menu-options"><span><i class="eo-speedys-mini cheese" aria-hidden="true"></i><b lang="en">Cheese</b><small>芝士</small></span><span><i class="eo-speedys-mini ham" aria-hidden="true"></i><b lang="en">Ham</b><small>火腿</small></span></div><div class="eo-speedys-menu-foot"><span lang="en">Eat in</span><span> / </span><span lang="en">Takeaway</span></div></div><p>给 Rowan 点三明治和茶，再练习堂食或外带。<small> · 原创教学菜单</small></p><button class="secondary full" id="speedysOrderLink">☕ 开始点餐练习</button>';
  body.querySelector('#wordClose').before(card);
  const link=card.querySelector('#speedysOrderLink');link.onclick=()=>{if(!wordLive(link))return;openLesson('speedys');const lab=body.querySelector('#speedysTrayLab');if(lab){lab.open=true;focusLearningPart(lesson,'#speedysTitle');}};
 }
 if((p.id==='punt'&&p.english==='punt')||(p.id==='pole'&&p.english==='pole')){
  // Connect the existing boat vocabulary to the already implemented ticket board.
  // This is a rehearsal only: no booking, payment, extra progression or new scene.
  const card=document.createElement('section');card.className='memory-card';
  card.innerHTML='<div class="memory-label">CAMBRIDGE · RIVER CAM</div><p>认出撑篙船和长篙之后，试着为 Rowan 选有向导的游船，问价格、时长和救生衣。</p><button class="secondary full" id="puntBookingLink">🛶 去购票亭 · 练习预订</button><small>教学样票，不是真实预订。</small>';
  body.querySelector('#wordClose').before(card);
  card.querySelector('#puntBookingLink').onclick=()=>{openLesson('punting');const lab=body.querySelector('#puntBookingLab');if(lab){lab.open=true;focusLearningPart(lesson,'#puntTitle');}};
 }
 if(p.id==='carousel'&&p.english==='baggage carousel'){
  // Discover the belt, then enter the original baggage-reclaim rehearsal in place.
  const card=document.createElement('section');card.className='memory-card';
  card.innerHTML='<div class="memory-label">HEATHROW · BAGGAGE RECLAIM</div><div class="eo-bag-flow" aria-label="先核对航班，再核对转盘，最后核对行李牌"><span><b lang="en">FLIGHT</b><small>航班</small></span><i aria-hidden="true">→</i><span><b lang="en">BELT</b><small>转盘</small></span><i aria-hidden="true">→</i><span><b lang="en">TAG</b><small>行李牌</small></span></div><p>依次核对航班、转盘与行李牌。如行李未到，离开大厅前向航空公司求助。</p><button type="button" class="secondary full" id="carouselPractice">🧳 去取行李 · 实战练习</button><small>教学示例，不是真实航班。</small>';
  body.querySelector('#wordClose').before(card);
  const link=card.querySelector('#carouselPractice');link.onclick=()=>{
   if(!wordLive(link))return;openLesson('baggage');const lab=body.querySelector('#baggageLab');if(!lab)return;
   lab.addEventListener('toggle',()=>{if(lab.open&&!lesson.hidden&&lab.isConnected&&body.contains(lab))focusLearningPart(lesson,'#bagTitle',true);},{once:true});
   lab.open=true;
  };
 }
 if(p.id==='boxoffice'){
  // One contextual bridge into the existing two-ticket exercise; no new ticket, payment,
  // seat map or stamp. Keep the current 3D position when the learner closes it.
  const card=document.createElement('section');card.className='memory-card';
  card.innerHTML='<div class="memory-label">WEST END · BOX OFFICE</div><p>从售票窗口领取教学样票，读懂楼层、排号和座号，再向引导员开口。</p><button class="secondary full" id="boxofficeSeat">🎟 领取练习票 · 找座位</button><small>仅研学练习，不是真实门票。</small>';
  body.querySelector('#wordClose').before(card);
  card.querySelector('#boxofficeSeat').onclick=()=>{openLesson('theatre');const lab=body.querySelector('#theatreSeatLab');if(lab){lab.open=true;focusLearningPart(lesson,'#theatreTicketTitle');}};
 }
 if(p.id==='bookshelf'||p.id==='dome'){
  // Connect the original Reading Room vocabulary to Rowan's existing optional
  // reading corner, preserving camera and explicit start/stop of local timer.
  const card=document.createElement('section');card.className='memory-card';
  card.innerHTML='<div class="memory-label">ROUND READING ROOM · ROWAN’S READING CORNER</div><p>认识'+(p.id==='bookshelf'?'圆形书架':'蓝色穹顶')+'后，挑一页英文书，或复习本场景词汇。和 Rowan 安静读一会儿。</p><button type="button" class="secondary full" id="readingCornerEntry">📖 去阅读角 · 自选十分钟</button><small>仅打开阅读角，不自动开始计时或额外盖章。</small>';
  body.querySelector('#wordClose').before(card);
  card.querySelector('#readingCornerEntry').onclick=()=>{
   openLesson('readingroom');const lab=body.querySelector('.rowan-focus');if(!lab)return;
   lab.addEventListener('toggle',()=>{
    if(!lab.open||lesson.hidden||!lab.isConnected)return;
    focusLearningPart(lesson,'.rowan-focus summary',true);
    const title=lab.querySelector('summary'),head=lesson.querySelector('.sheethead');
    if(title&&head){const visibleTop=Math.max(lesson.getBoundingClientRect().top,head.getBoundingClientRect().bottom);lesson.scrollTop+=title.getBoundingClientRect().top-visibleTop-8;}
   },{once:true});
   lab.open=true;
  };
 }
 if(p.id==='hotel-luggage'&&p.english==='luggage storage'){
  // Original contextual role rehearsal at the existing luggage alcove; no
  // actual custody, personal information, booking, fee or new chapter.
  const card=document.createElement('section');card.className='memory-card eo-storage-practice';
  card.innerHTML='<div class="memory-label">HOTEL · LEFT LUGGAGE</div><p>已退房，下午还想去博物馆。先询问酒店是否可以寄存，再核对工作人员给的教学示例记录。</p><div id="storageTask"></div><p id="storageFeedback" role="status" aria-live="polite"></p><button type="button" id="storageReset" class="secondary full" hidden>重新练习</button><p class="muted">是否能寄存、保管时间和费用以酒店现场为准；本卡仅供英语文字练习，不生成真实寄存凭证。</p>';
  body.querySelector('#wordClose').before(card);
  const task=card.querySelector('#storageTask'),feedback=card.querySelector('#storageFeedback'),reset=card.querySelector('#storageReset');let step=0,advancedAt=-Infinity;
  const questions=[
   {title:'Ask at reception',zh:'离开之前，你会先怎样礼貌询问？',choices:['Where is the breakfast room?','I’d like a return ticket.','Could you store my luggage until four this afternoon?'],answer:2,good:'✓ 可以先确认是否提供寄存服务，以及是否有费用。'},
   {title:'Check the collection time',zh:'工作人员提供了以下教学样例。最迟应该几点回来？',choices:['10:00 · 早上十点','16:00 · 下午四点','18:00 · 傍晚六点'],answer:1,good:'✓ 16:00 即下午四点。可说：I’ll collect my luggage by four.'}
  ];
  function draw(focus=false){
   if(step===2){task.innerHTML='<div class="eo-storage-done"><b>✓ Ready to explore</b><p>I’ll collect my luggage by four.<br>我会在四点前取回行李。</p><small>先确认实际寄存安排，再放心出发。不额外盖章。</small></div>';reset.hidden=false;if(focus)reset.focus({preventScroll:true});return}
   const q=questions[step];task.innerHTML='<div class="eo-storage-kicker">STEP '+(step+1)+'/2</div><h3 id="storageTitle" tabindex="-1">'+q.title+'</h3><p>'+q.zh+'</p>'+(step===1?'<div class="eo-storage-ticket" aria-label="教学示例寄存记录，一件行李，下午四点前领取"><small>STORAGE SLIP · SAMPLE</small><strong>1 bag</strong><span>COLLECT BY</span><b>16:00</b><em>教学样例 · No real booking</em></div>':'')+'<div class="eo-storage-choices">'+q.choices.map((t,i)=>'<button class="option" type="button" data-storage-choice="'+i+'">'+t+'</button>').join('')+'</div>';
   task.querySelectorAll('[data-storage-choice]').forEach(btn=>btn.onclick=e=>{if(!btn.isConnected||e.detail>1||performance.now()-advancedAt<300)return;if(+btn.dataset.storageChoice!==q.answer){feedback.textContent='Try again. '+(step===0?'先问前台是否可以寄存。':'请看 COLLECT BY 的时间。');return}feedback.textContent=q.good;advancedAt=performance.now();step++;draw(true)});
   if(focus)focusLearningPart(lesson,'#storageTitle');
  }
  reset.onclick=()=>{step=0;advancedAt=-Infinity;feedback.textContent='';reset.hidden=true;draw(true)};
  draw();
 }
 if(p.id==='timetable'&&p.english==='departure board'&&Array.isArray(window.earthRailStudyBoard)){
  const rows=window.earthRailStudyBoard;const card=document.createElement('section');card.className='memory-card eo-departure-practice';
  card.innerHTML='<div class="memory-label">KING’S CROSS · STUDY DEPARTURES</div><p>看刚才的车站显示屏，核对目的地、发车时间与站台。以下都是教学样例，不是实时班次或实际预订。</p><div id="departureTask"></div><p id="departureFeedback" role="status" aria-live="polite"></p><div class="speakrow"><button class="secondary" type="button" id="departurePhrase">🔊 听问站台</button><button class="secondary" type="button" id="departureSlow">慢速跟读</button></div><button type="button" id="departureReset" class="secondary full" hidden>再练一次</button><a class="video-resource-link" href="https://www.nationalrail.co.uk/help-and-assistance/how-to-use-live-departures-and-arrivals/" target="_blank" rel="noopener noreferrer">National Rail · 如何查看实时发车信息 ↗</a>';
  body.querySelector('#wordClose').before(card);
  const task=card.querySelector('#departureTask'),feedback=card.querySelector('#departureFeedback'),reset=card.querySelector('#departureReset');let step=0,advancedAt=-Infinity;const selected=[];
  const live=b=>wordLive(b)&&card.isConnected&&card.contains(b);
  const targets=['Cambridge','York'];
  function draw(focus=false){
   if(step===targets.length){task.innerHTML='<div class="eo-departure-done"><b>✓ Ready for the train!</b><div class="eo-departure-results" aria-label="已确认的教学车次">'+selected.map(r=>'<div><strong>'+r.destination+'</strong><span>'+r.time+'</span><b>Platform '+r.platform+'</b></div>').join('')+'</div><p>Which platform does the train leave from?<br>火车从哪个站台出发？</p><small>实际出行请再次核对实时显示屏与工作人员。本练习不增加研学章。</small><button type="button" class="primary full" id="departureRole">继续原版车站问路 →</button></div>';reset.hidden=false;const role=task.querySelector('#departureRole');role.onclick=()=>{if(!live(role))return;stopAudio();openLesson('rail');startRolePlay()};if(focus)focusLearningPart(lesson,'#departureRole');return;}
   const destination=targets[step];
   task.innerHTML='<div class="eo-departure-title" id="departureTitle" tabindex="-1"><small>STEP '+(step+1)+'/2</small><b>Find the train to '+destination+'.</b><span>选择开往'+(destination==='York'?'约克':'剑桥')+'的教学车次。</span></div><div class="eo-departure-board" role="group" aria-label="教学发车信息屏"><div class="eo-departure-head"><span>TIME</span><span>DESTINATION</span><span>PLAT.</span></div>'+rows.map((r,i)=>'<button type="button" data-departure-row="'+i+'" aria-label="'+r.time+' to '+r.destination+', platform '+r.platform+'"><span>'+r.time+'</span><strong>'+r.destination+'</strong><b>'+r.platform+'</b></button>').join('')+'<small>STUDY BOARD · NOT LIVE</small></div>';
   task.querySelectorAll('[data-departure-row]').forEach(btn=>btn.onclick=e=>{if(!live(btn)||e.detail>1||performance.now()-advancedAt<300)return;const r=rows[Number(btn.dataset.departureRow)];if(!r||r.destination!==destination){feedback.textContent='Try again. 先核对 DESTINATION（目的地）。';return}feedback.textContent='✓ '+r.destination+' · '+r.time+' · Platform '+r.platform+'（教学站台）';selected.push(r);advancedAt=performance.now();step++;draw(true)});
   if(focus)focusLearningPart(lesson,'#departureTitle');
  }
  const phrase=card.querySelector('#departurePhrase'),slow=card.querySelector('#departureSlow');
  phrase.onclick=()=>{if(live(phrase))listen('Which platform does the train leave from?',.92)};
  slow.onclick=()=>{if(live(slow))listen('Which platform does the train leave from?',.67)};
  reset.onclick=()=>{if(!live(reset))return;stopAudio();selected.length=0;step=0;advancedAt=-Infinity;feedback.textContent='';reset.hidden=true;draw(true)};draw();
 }
 if(p.id==='path'&&p.english==='footpath'){
  // Existing two-step safety vocabulary: original field-guide illustrations,
  // not a measured map, route recommendation, weather or tide forecast.
  const card=document.createElement('section');card.className='memory-card eo-coast-practice';
  card.innerHTML='<div class="memory-label">SEVEN SISTERS · COAST SAFETY</div><p>看过 3D 场景里的步道及安全牌后，帮 Rowan 选择安全的观景路线。</p><div id="coastTask"></div><p id="coastFeedback" role="status" aria-live="polite"></p><div class="speakrow"><button class="secondary" type="button" id="coastAsk">🔊 听问路</button><button class="secondary" type="button" id="coastReply">🔊 听安全提示</button></div><button type="button" id="coastReset" class="secondary full" hidden>再练一次</button><a class="video-resource-link" href="https://www.sevensisters.org.uk/visit/plan-your-visit/cliff-safety/" target="_blank" rel="noopener noreferrer">Seven Sisters Country Park · 官方悬崖安全提醒 ↗</a>';
  body.querySelector('#wordClose').before(card);
  const task=card.querySelector('#coastTask'),feedback=card.querySelector('#coastFeedback'),reset=card.querySelector('#coastReset');let step=0,revision=0,advancedAt=-Infinity;
  const live=b=>!!b?.isConnected&&card.isConnected&&card.contains(b)&&body.contains(card)&&!lesson.hidden&&!b.disabled&&!b.closest('[hidden],[inert]')&&b.getClientRects().length>0;
  const diagram='<svg viewBox="0 0 340 160" role="img" aria-label="非比例研学示意：上方英吉利海峡、悬崖边缘危险区，内陆步道位于下方"><rect width="340" height="160" rx="12" fill="#a5b686"/><path d="M0 0H340V33Q275 25 225 43T115 40T0 43Z" fill="#83aeba"/><g stroke="#c6e1e2" stroke-width="1.4" fill="none" opacity=".75"><path d="M12 27q22-5 45 0T103 27M223 13q22-5 45 0T314 13M141 28q24-4 49 0"/></g><path d="M0 43Q55 31 115 40T225 43T340 33L340 55Q275 49 225 62T115 59T0 64Z" fill="#f1ebd7"/><path d="M0 64Q55 50 115 59T225 62T340 55L340 74Q275 66 225 81T115 79T0 84Z" fill="#be754c" opacity=".46"/><path d="M1 64Q55 50 115 59T225 62T339 55" stroke="#8e3f2c" stroke-width="2.4" stroke-dasharray="5 3" fill="none"/><g fill="#839c6c" opacity=".7"><circle cx="18" cy="98" r="4"/><circle cx="293" cy="99" r="5"/><circle cx="245" cy="145" r="3"/><circle cx="90" cy="149" r="4"/></g><path d="M-10 133Q68 105 136 126T350 119" stroke="#7a9167" stroke-width="25" stroke-linecap="round" fill="none"/><path d="M-10 133Q68 105 136 126T350 119" stroke="#d5c6a3" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M15 126Q68 111 136 127T315 123" stroke="#315747" stroke-width="2" stroke-dasharray="4 5" fill="none"/><g font-family="system-ui,sans-serif" font-weight="700" text-anchor="middle"><text x="170" y="17" font-size="11.5" fill="#194455">ENGLISH CHANNEL</text><rect x="88" y="68" width="158" height="22" rx="11" fill="#f9ecdc"/><text x="167" y="83" font-size="11.5" fill="#7c392a">CLIFF EDGE · KEEP BACK</text><rect x="91" y="101" width="158" height="21" rx="10" fill="#f9f5df"/><text x="170" y="115.5" font-size="11.5" fill="#325a42">INLAND FOOTPATH</text></g><g transform="translate(30 123)"><circle r="11" fill="#faf2d9" stroke="#315747" stroke-width="1.1"/><path d="M-7 -5L-1 -2L6 -5L5 2L0 7L-5 2Z" fill="#bd813f" stroke="#7b5936" stroke-width=".6"/><path d="M-3 2L0 6L3 2Z" fill="#fbefd6"/><circle cx="-2.5" cy=".3" r=".8" fill="#313b30"/><circle cx="2.5" cy=".3" r=".8" fill="#313b30"/></g></svg>';
  const section='<svg class="eo-coast-section" viewBox="0 0 340 178" role="img" aria-label="非比例侧剖面：白垩岩崖顶边缘和崖脚都要远离，距二者至少五米仍须遵守现场警示"><rect width="340" height="178" rx="12" fill="#dce9e8"/><path d="M0 53Q42 37 95 45L150 50L167 48L171 61L165 76L177 102L170 120L176 139L181 153H0Z" fill="#ede9db" stroke="#b8b4a6"/><path d="M0 53Q42 37 95 45L150 50L167 48L168 59Q80 49 0 65Z" fill="#829b6b"/><path d="M0 84Q87 77 170 86M0 107Q82 101 174 109M0 132Q92 119 175 130" stroke="#c6c1b0" stroke-width="2" fill="none"/><g fill="#a6a69a"><path d="M26 90l6-2 8 2-6 4zM106 110l8-2 6 2-6 4zM80 134l8-3 6 4-5 3zM147 122l7-3 6 5-7 2z"/></g><path d="M170 151L340 143V178H164Z" fill="#cfc4a8"/><path d="M270 146Q292 137 312 146L340 141V178H270Z" fill="#7eabb7"/><path d="M267 151Q295 144 340 148M289 161q25-5 51 0" stroke="#d9efed" stroke-width="1.8" fill="none"/><path d="M120 45L167 48L168 59L120 55Z" fill="#b76b4c"/><path d="M176 145L237 145L237 158L178 158Z" fill="#b76b4c" opacity=".85"/><g stroke="#853e2d" stroke-width="1.5" fill="none" stroke-linecap="round"><path d="M118 37H168M118 33V41M168 33V41M178 136H239M178 132V140M239 132V140"/></g><g font-family="system-ui,sans-serif" fill="#713b2d" font-weight="700" font-size="11" text-anchor="middle"><text x="143" y="29">≥ 5 m</text><text x="208" y="128">≥ 5 m</text></g><g fill="#244b42" font-family="system-ui,sans-serif" font-size="11.5" font-weight="700"><text x="17" y="38">FOOTPATH</text><text x="12" y="76">CHALK CLIFF</text><text x="12" y="91" font-size="10" font-weight="500">白垩岩 · 易崩落</text><text x="184" y="58">CLIFF EDGE</text><text x="184" y="72" font-size="10">崖边</text><path d="M184 61L168 51" stroke="#244b42" fill="none"/><text x="192" y="101">CLIFF BASE</text><text x="192" y="114" font-size="10">崖脚</text><path d="M191 116L178 143" stroke="#244b42" fill="none"/><text x="288" y="173" font-size="10">SEA</text></g></svg>';
  const cutaway='<div class="eo-coast-cutaway">'+section+'<small>原创教学剖面 · 非比例。崖边、崖脚都危险，海滩也可能被涨潮切断。</small></div>';
  function draw(focus=false){
   const r=++revision;
   if(step===2){task.innerHTML='<div class="eo-coast-done"><b>✓ Walk safely with Rowan</b><p>Which way is the safe footpath?<br>安全步道怎么走？</p>'+cutaway+'<small>沿标示步道行走，远离崖边及崖脚，遵守现场警示；出发前确认天气和潮汐。练习不额外盖章。</small></div>';reset.hidden=false;if(focus)focusLearningPart(lesson,'#coastReset');return}
   const choices=step===0?['Cliff edge · 悬崖边','Inland footpath · 内陆步道']:['At least 5 metres · 至少 5 米','1 metre · 1 米'];
   task.innerHTML='<div class="eo-coast-kicker">STEP '+(step+1)+'/2</div><h3 id="coastTitle" tabindex="-1">'+(step===0?'Which way is the safe footpath?':'Read the safety sign')+'</h3><p>'+(step===0?'选择远离崖边的路线。':'安全牌提示与崖边及崖脚至少保持多远？')+'</p>'+(step===0?'<div class="eo-coast-map">'+diagram+'<small>原创教学示意 · 非比例地图，不是实地路线</small></div>':'<div class="eo-coast-selected">✓ Inland footpath · 已选内陆步道</div><div class="eo-coast-sign"><b>CLIFF SAFETY</b><strong>KEEP TO THE PATH</strong><strong>AT LEAST 5 m</strong><span>FROM EDGE &amp; BASE</span></div>'+cutaway)+'<div class="eo-coast-options">'+choices.map((c,i)=>'<button type="button" class="secondary full" data-coast-choice="'+i+'">'+c+'</button>').join('')+'</div>';
   task.querySelectorAll('[data-coast-choice]').forEach(btn=>btn.onclick=e=>{if(r!==revision||!live(btn)||e.detail>1||performance.now()-advancedAt<300)return;if(+btn.dataset.coastChoice!==(step===0?1:0)){feedback.textContent='Try again. '+(step===0?'请沿远离崖边的步道走。':'请读安全牌上的 AT LEAST 5 m。');return}feedback.textContent=step===0?'✓ Stay on the footpath. 留在步道上。':'✓ At least five metres. 至少五米仍须遵守现场警示。';advancedAt=performance.now();step++;draw(true)});
   if(focus)focusLearningPart(lesson,'#coastTitle');
  }
  const ask=card.querySelector('#coastAsk'),reply=card.querySelector('#coastReply');
  ask.onclick=()=>{if(live(ask))listen('Which way is the safe footpath?',.92)};
  reply.onclick=()=>{if(live(reply))listen('Stay on the path and keep at least five metres from the cliff edge and base.',.67)};
  reset.onclick=()=>{if(!live(reset))return;step=0;advancedAt=-Infinity;feedback.textContent='';reset.hidden=true;draw(true)};draw();
 }
 if(p.id==='hire-terms'&&p.english==='fuel policy'){
  // Read an original sample rental summary before collecting keys.
  const card=document.createElement('section');card.className='memory-card eo-hire-practice';
  card.innerHTML='<div class="memory-label">CAR HIRE · CHECK THE AGREEMENT</div><p>在前台取车前，先核对教学示例的车辆与燃油条款，再向工作人员询问保险。</p><div class="eo-hire-summary"><small>STUDY SAMPLE · NOT A CONTRACT</small><div><span>TRANSMISSION</span><b>AUTOMATIC</b></div><div><span>FUEL POLICY</span><b>FULL TO FULL</b></div><div><span>INSURANCE</span><b>ASK STAFF</b></div></div><div id="hireTask"></div><p id="hireFeedback" role="status" aria-live="polite"></p><div class="speakrow"><button type="button" class="secondary" id="hireAuto">🔊 听确认挡位</button><button type="button" class="secondary" id="hireInsurance">🔊 听询问保险</button></div><button type="button" class="secondary full" id="hireReset" hidden>再练一次</button><a class="video-resource-link" href="https://www.bvrla.co.uk/home/consumer-advice/rental-top-tips" target="_blank" rel="noopener noreferrer">BVRLA · 租车前官方行业协会建议 ↗</a>';
  body.querySelector('#wordClose').before(card);
  const task=card.querySelector('#hireTask'),feedback=card.querySelector('#hireFeedback'),reset=card.querySelector('#hireReset');let step=0,advancedAt=-Infinity;
  const live=b=>wordLive(b)&&card.isConnected&&card.contains(b);
  const questions=[
   {title:'Which transmission?',zh:'这辆教学样例车是什么挡位？',choices:['Manual · 手动挡','Automatic · 自动挡'],answer:1,good:'✓ Automatic. 可问：Is it an automatic?'},
   {title:'What does full to full mean?',zh:'样例协议里 FULL TO FULL 是什么意思？',choices:['Collect full and return full. · 满油取车，满油还车','Return empty. · 空油还车'],answer:0,good:'✓ 满油取车、满油归还；实际按合同。'},
   {title:'Ask about insurance',zh:'保险只写 ASK STAFF。取钥匙之前怎么问？',choices:['Where is the breakfast room?','What does the insurance cover?'],answer:1,good:'✓ 先询问保障范围和可能的额外责任，再核对实际条款。'}
  ];
  function draw(focus=false){
   if(step===questions.length){task.innerHTML='<div class="eo-hire-done"><b>✓ Ready to ask at the desk</b><p>What does the insurance cover?<br>保险涵盖哪些内容？</p><small>这里仅为英语研学示例，不是真实租车、保险或签约。驾照、费用、还车地点和其他条件均应以实际合同及工作人员说明为准。不额外盖章。</small></div>';reset.hidden=false;if(focus)focusLearningPart(lesson,'#hireReset');return}
   const q=questions[step];task.innerHTML='<div class="eo-hire-kicker">STEP '+(step+1)+'/3</div><h3 id="hireTitle" tabindex="-1">'+q.title+'</h3><p>'+q.zh+'</p><div class="eo-hire-options">'+q.choices.map((c,i)=>'<button type="button" class="secondary full" data-hire-choice="'+i+'">'+c+'</button>').join('')+'</div>';
   task.querySelectorAll('[data-hire-choice]').forEach(btn=>btn.onclick=e=>{if(!live(btn)||e.detail>1||performance.now()-advancedAt<300)return;if(+btn.dataset.hireChoice!==q.answer){feedback.textContent='Try again. '+(step===0?'读 TRANSMISSION。':step===1?'读 FUEL POLICY。':'询问保险涵盖哪些内容。');return}feedback.textContent=q.good;advancedAt=performance.now();step++;draw(true)});
   if(focus)focusLearningPart(lesson,'#hireTitle');
  }
  const auto=card.querySelector('#hireAuto'),insurance=card.querySelector('#hireInsurance');
  auto.onclick=()=>{if(live(auto))listen('Is it an automatic?',.92)};
  insurance.onclick=()=>{if(live(insurance))listen('What does the insurance cover?',.67)};
  reset.onclick=()=>{if(!live(reset))return;stopAudio();step=0;advancedAt=-Infinity;feedback.textContent='';reset.hidden=true;draw(true)};draw();
 }
 if(p.id==='fountain')mountFountainDiscovery();
 const wordClose=body.querySelector('#wordClose');wordClose.onclick=()=>{if(wordLive(wordClose))closeLesson()};lesson.scrollTop=0;
 if(hasRecorded&&!window.earthAudioData?.[file])prepare();
 else if(hasRecorded){audioState('内置英式音频已就绪 · 点击播放');listen(audioText);}
 else{
  // Avoid automatically raising a system-voice failure when a learner only
  // wants to read the word. Explicit normal/slow buttons remain available.
  audioState('此词暂无内置录音 · 可点击设备朗读');
  if(!('speechSynthesis'in window)){normal.disabled=true;slow.disabled=true;audioState('此词暂无内置录音 · 本机朗读不可用，可直接阅读');}
 }
}

// Optional creative quest only for the existing fountain word hotspot. Does not change
// formal stamps, the two textbook check-ins, progress storage, backups, or uploads.
function mountFountainDiscovery(){
 const card=document.createElement('section');card.className='checkin-card postcard-studio';card.id='fountainDiscovery';
 card.innerHTML='<small class="memory-label">FREE EXPLORE · DISCOVERY 01</small><h3>发现广场喷泉 · 我的探索明信片</h3><p>先观察水池、喷水和周围的环境，用自己的一句话描述。</p><div class="bubble"><b>I can see a fountain in the square.</b><p>我能看到广场上有一座喷泉。</p></div><button type="button" class="secondary full" id="fountainPhrase">🔊 '+(clipPath('I can see a fountain in the square.')?'听完整句':'设备朗读完整句')+'</button><button type="button" class="primary full" id="fountainSpoken" aria-controls="fountainStudio" aria-expanded="false">我已开口 · 开始创作 →</button><section id="fountainStudio" hidden><div class="postcard-writing"><label for="fountainMessage" id="fountainWriteTitle" tabindex="-1">用自己的英语写明信片</label><p id="fountainHint" class="muted">观察提示：water（水）、basin（水池）、trees（树木）。任选一个细节写进你的句子。</p><textarea id="fountainMessage" maxlength="100" rows="3" spellcheck="true" aria-describedby="fountainHint" placeholder="I can see …"></textarea><details id="fountainExamples" style="margin:8px 0"><summary>需要一点英语灵感？</summary><p>句子开头：I can see … / The water … / There are …</p><p>参考：The water falls into the basin.（水流入池中。）试着换成自己观察到的细节。</p></details><small>不写真实姓名、地址或联系方式。只在本页生成；成品暂存在本次作品册，刷新清空，不上传。</small></div><button type="button" class="primary full" id="fountainGenerate">预览我的发现明信片</button><div id="fountainOutput" aria-live="polite"></div><button type="button" class="secondary full" id="fountainReturn">返回广场 · 继续发现</button></section><p class="muted">自由探索彩蛋；自评开口，不是自动发音评分，不计英国正式印章或原地标打卡。</p>';
 // Leave the original continue control visible before this extra section.
 body.append(card);
 const studio=card.querySelector('#fountainStudio'),spoken=card.querySelector('#fountainSpoken'),field=card.querySelector('#fountainMessage'),generate=card.querySelector('#fountainGenerate'),out=card.querySelector('#fountainOutput');
 const phrase=card.querySelector('#fountainPhrase'),back=card.querySelector('#fountainReturn');
 const live=node=>postcardControlLive(node)&&card.isConnected&&body.contains(card)&&card.contains(node)&&!node.disabled&&node.getClientRects().length>0;
 phrase.onclick=()=>{if(live(phrase))listen('I can see a fountain in the square.',.83)};
 back.onclick=()=>{if(live(back))closeLesson()};
 spoken.onclick=()=>{if(!live(spoken))return;studio.hidden=false;spoken.setAttribute('aria-expanded','true');spoken.textContent='✓ 已尝试开口 · 可以继续创作';focusLearningPart(lesson,'#fountainWriteTitle');};
 field.addEventListener('input',()=>{if(!live(field))return;if(out.querySelector('img')){out.replaceChildren();out.textContent='寄语已修改，请重新生成。';}});
 generate.onclick=()=>{
  if(!live(generate)||studio.hidden)return;
  const message=field.value.trim().slice(0,100);if(!message){out.textContent='先写一句自己的英文寄语。';field.focus();return;}
  generate.disabled=true;
  try{
   // Current virtual camera view, not a photograph; reuse the proven compositing
   // technique from the existing two-card studio. No identity is placed on the card.
   window.worldDebug.render();const sc=document.querySelector('#scene'),gpu=document.querySelector('.gpu-scene'),cap=document.createElement('canvas');cap.width=sc.width;cap.height=sc.height;const cg=cap.getContext('2d');
   const sky=cg.createLinearGradient(0,0,0,cap.height);sky.addColorStop(0,'#80b4d2');sky.addColorStop(1,'#e7e4d3');cg.fillStyle=sky;cg.fillRect(0,0,cap.width,cap.height);if(gpu)cg.drawImage(gpu,0,0,cap.width,cap.height);cg.drawImage(sc,0,0,cap.width,cap.height);
   const c=document.createElement('canvas'),portrait=cap.height>cap.width;c.width=portrait?900:1200;c.height=portrait?1200:800;const g=c.getContext('2d'),cw=c.width,ch=c.height;
   g.fillStyle='#fdf7e9';g.fillRect(0,0,cw,ch);g.strokeStyle='#d4b989';g.lineWidth=3;g.strokeRect(19,19,cw-38,ch-38);
   const x=45,top=portrait?140:44,iw=cw-90,ih=portrait?716:430;
   // Preserve the entire captured view at its native aspect ratio. The portrait
   // souvenir has its own editorial layout rather than shrinking it into a dark strip.
   const scale=Math.min(iw/cap.width,ih/cap.height),pw=cap.width*scale,ph=cap.height*scale,px=x+(iw-pw)/2,py=top+(ih-ph)/2;
   // Cream journal mount follows the image aspect, not a crowded crop or flat beige slab.
   g.fillStyle='#f5edda';g.fillRect(x,top,iw,ih);
   g.strokeStyle='#d2b98d';g.lineWidth=1.5;g.strokeRect(x+8,top+8,iw-16,ih-16);
   g.fillStyle='#e4d7bf';g.fillRect(px-5,py-5,pw+10,ph+10);
   g.drawImage(cap,px,py,pw,ph);g.strokeStyle='#938264';g.lineWidth=2;g.strokeRect(px,py,pw,ph);
   if(portrait){g.fillStyle='#234942';g.font='bold 40px Georgia';g.fillText('My London discovery',57,83,cw-114);g.fillStyle='#9a6d38';g.font='bold 18px system-ui';g.fillText('EARTH ONLINE  /  DISCOVERY 01',60,112,cw-120);
    // Original, non-postal study-journal seal; no real dates or postage.
    g.save();g.translate(cw-103,79);g.strokeStyle='#9b7846';g.lineWidth=2.5;g.beginPath();g.arc(0,0,38,0,Math.PI*2);g.stroke();g.beginPath();g.arc(0,0,32,0,Math.PI*2);g.stroke();g.fillStyle='#234942';g.textAlign='center';g.font='bold 24px Georgia';g.fillText('EO',0,-2);g.font='bold 11px system-ui';g.fillText('STUDY 01',0,15);g.restore();}
   g.fillStyle='#234942';g.font=portrait?'bold 36px Georgia':'bold 49px Georgia';g.fillText(portrait?'A fountain in the square':'A little discovery in London',57,portrait?911:540,cw-114);
   g.fillStyle='#9a6d38';g.font='bold 19px system-ui';g.fillText('BLOOMSBURY SQUARE  /  DISCOVERY 01',60,portrait?947:575,cw-120);
   g.fillStyle='#304d55';g.font=portrait?'26px Georgia':'27px Georgia';let y=portrait?995:626;const lines=wrapPostcard(g,message,cw-120),footer=ch-70;
   if(lines.length>Math.floor((footer-18-y)/35)+1){out.replaceChildren();out.textContent='寄语换行太多，请减少换行或缩短句子，确保完整显示。';field.focus();return;}
   for(const line of lines){g.fillText(line,60,y,cw-120);y+=35;}
   g.strokeStyle='#c9b8a2';g.lineWidth=2;g.beginPath();g.moveTo(60,footer);g.lineTo(cw-60,footer);g.stroke();g.fillStyle='#65776e';g.font='18px system-ui';g.fillText('EARTH ONLINE · Original 3D study scene · Personal souvenir',60,ch-41,cw-120);
   const src=c.toDataURL('image/png');if(!src.startsWith('data:image/png;base64,'))throw Error('export');
   const img=document.createElement('img');img.src=src;img.alt='广场喷泉发现明信片，含你写的英文寄语';img.width=cw;img.height=ch;img.style.width='100%';img.style.height='auto';img.style.borderRadius='12px';const a=document.createElement('a');a.href=src;a.download='Earth-Online-Bloomsbury-Discovery.png';a.className='certificate-download';a.textContent='保存发现明信片 PNG';const note=document.createElement('p');note.className='muted';note.textContent='已生成当前视角的3D纪念卡。先看喷泉和文字是否完整；满意再保存。若想换角度，请先复制寄语，再返回广场重新取景。手机也可尝试长按图片保存。未写入正式学习进度。';const heading=document.createElement('h4');heading.id='fountainPreviewTitle';heading.tabIndex=-1;heading.textContent='我的发现明信片 · 预览';heading.style.margin='12px 0 8px';const checkDownload=e=>{if(!live(a)||!out.contains(a))e.preventDefault()};a.addEventListener('click',checkDownload);a.addEventListener('auxclick',checkDownload);out.replaceChildren(heading,img,a,note);
   if(window.EarthCreatorAlbum)window.EarthCreatorAlbum.appendReturn(out,window.EarthCreatorAlbum.register('fountain',[src]),()=>{if(live(out)&&out.contains(a))openCreatedWorks()});
   if(live(heading)){
    focusLearningPart(lesson,'#fountainPreviewTitle');
    // Show the result, not only its heading at the foot of a short screen.
    const rect=heading.getBoundingClientRect(),head=lesson.querySelector('.sheethead')?.getBoundingClientRect(),top=Math.max(lesson.getBoundingClientRect().top,head?.bottom||0)+8;
    if(rect.top>top+16)lesson.scrollTop+=rect.top-top;
   }
  }catch(e){out.textContent='此设备暂未能生成明信片，请重试或继续漫游。';}finally{generate.disabled=false;}
 };
}
function closeLesson(){
 invalidateStudyExports();paperJourney=null;audioState('准备播放');stopAudio();clearRecord();lesson.hidden=true;window.syncModalFocus();current=null;state();
 const selected=window.syncSceneRail?.(true),invoker=sheetInvoker;sheetInvoker=null;
 // Header/home controls retain focus; scene journeys use the visible current destination.
 const returnTo=invoker?.isConnected&&invoker.getClientRects().length&&getComputedStyle(invoker).visibility!=='hidden'&&!invoker.closest('#mapPanel,#lesson,#places,#labels')&&invoker.matches('button,summary,a')?invoker:selected;
 returnTo?.focus({preventScroll:true});
}
document.querySelector('#closeLesson').onclick=closeLesson;
function phaseTabs(){return '<div class="phases">'+[['demo','1 示范'],['repeat','2 跟读'],['quiz','3 互动'],['done','4 通关']].map(([k,s])=>'<span class="'+(phase===k?'on':'')+'"'+(phase===k?' aria-current="step"':'')+'>'+s+'</span>').join('')+'</div>'}
function quizAudio(q){const a=q.opts[q.a];return /[㐀-鿿]/.test(a)&&!clipPath(a)?q.q:a}
// Contextual role-play: prompt — speak independently — reveal and compare — formal quiz.
// All sample speech uses the same verified British English MP3 catalog; nothing is scored or uploaded.
let roleTurn=0,roleRevealed=false;
function roleTurns(id){const result=[];const demo=lessons[id]?.demo||[];let previous=null,priorLearner=null;for(const line of demo){if(line[0]==='You'){result.push({prompt:previous,answer:line,continuedFrom:previous?null:priorLearner});priorLearner=line;previous=null;}else{previous=line;}}return result;}
// Bind actions to the exact rendered formal step. An already replaced button can
// still have a queued handler; it must not advance or score another screen.
function guardFormalControls(selectors){
 const mission=current,shownPhase=phase,shownStep=stepIndex,shownRole=roleTurn,shownRevealed=roleRevealed,shownSelection=selected;
 for(const control of body.querySelectorAll(selectors)){
  const action=control.onclick;if(typeof action!=='function')continue;
  control.onclick=function(event){
   if(lesson.hidden||!control.isConnected||!body.contains(control)||control.disabled||current!==mission||phase!==shownPhase)return;
   if((shownPhase==='repeat'||shownPhase==='quiz')&&stepIndex!==shownStep)return;
   if(shownPhase==='quiz'&&selected!==shownSelection)return;
   if(shownPhase==='roleplay'&&(roleTurn!==shownRole||roleRevealed!==shownRevealed))return;
   return action.call(control,event);
  };
 }
}
function startRolePlay(){if(lesson.hidden||!current||!['demo','repeat'].includes(phase)||!roleTurns(current).length)return;stopAudio();clearRecord();roleTurn=0;roleRevealed=false;phase='roleplay';renderRolePlay();focusRoleStep();}
function renderRolePlay(){const id=current,turns=roleTurns(id),t=turns[roleTurn];if(!t){phase='quiz';stepIndex=0;correctCount=0;selected=null;renderLesson();focusLessonStep();return;}
const [role,en,zh]=t.answer,p=t.prompt,coach=window.EarthRoleplayCoach;
let h='<div class="phases"><span>1 示范</span><span class="on">2 角色扮演</span><span>3 互动</span><span>4 通关</span></div><section class="roleplay-head"><div class="memory-label">REAL-LIFE ROLE PLAY · '+(roleTurn+1)+' / '+turns.length+'</div><h3>现在，轮到你开口。</h3><p>先理解情境，说出自己的答案，再对照范句。不必逐字相同；以听懂和表达为目标。</p><div class="role-steps">'+turns.map((_,i)=>'<span class="'+(i<roleTurn?'passed':i===roleTurn?'active':'')+'">'+(i<roleTurn?'✓':i+1)+'</span>').join('')+'</div></section>';
if(p){h+='<section class="roleplay-card partner"><small>THE OTHER PERSON · '+p[0]+'</small><h3>'+p[1]+'</h3><p>'+p[2]+'</p><div class="speakrow"><button class="primary" id="rolePartner">🔊 听对方说</button><button class="secondary" id="rolePartnerSlow">慢速听</button></div></section>';}else{h+=coach?.context(t,lessons[id])||'<section class="roleplay-card partner"><small>YOUR TURN · TRAVEL SITUATION</small><h3>请主动开口</h3><p>你正在「'+lessons[id].zh+'」的情境中，尝试先说一句英语。</p></section>';}
h+='<section class="roleplay-card learner"><small>YOU · 先试着自己说</small>'+(coach?.cue(id,roleTurn,t.answer,roleRevealed)||'<div class="role-cue"><p>表达提示</p><strong>'+zh+'</strong></div>')+'<div class="speakrow"><button class="secondary" id="roleRecord">🎙️ 录音对照（可选）</button></div><audio id="recorded" controls hidden></audio><p class="muted">录音仅在本页面回听，不上传；不自动给发音评分。</p>';
if(roleRevealed){h+='<div class="role-model"><small>EXAMPLE · 英式参考回答</small><h3>'+en+'</h3><p>'+zh+'</p><div class="speakrow"><button class="primary" id="roleModel">🔊 听参考回答</button><button class="secondary" id="roleModelSlow">🐢 慢速跟读</button></div></div><button class="primary full role-next" id="roleNext">'+(roleTurn===turns.length-1?'完成口语挑战 · 开始情境互动':'我练完了 · 下一轮')+'</button>';}else{h+='<button class="primary full role-next" id="roleReveal">我试着说过了 · 查看参考答案</button>';}
h+='</section><p class="audio-status" id="audioStatus" role="status">内置英式示范 · 点击播放</p><button class="secondary full" id="roleBack">返回示范与词汇</button>';
body.innerHTML=h;if(recURL){const recorded=body.querySelector('#recorded');recorded.src=recURL;recorded.hidden=false;recorded.onplay=()=>stopAudio();body.querySelector('#roleRecord').textContent='重新录音'}if(p){body.querySelector('#rolePartner').onclick=()=>listen(p[1],.92);body.querySelector('#rolePartnerSlow').onclick=()=>listen(p[1],.67);}body.querySelector('#roleRecord').onclick=e=>recordPractice(e.currentTarget);if(roleRevealed){body.querySelector('#roleModel').onclick=()=>listen(en,.92);body.querySelector('#roleModelSlow').onclick=()=>listen(en,.67);body.querySelector('#roleNext').onclick=()=>{stopAudio();clearRecord();roleRevealed=false;roleTurn++;renderRolePlay();if(phase==='roleplay')focusRoleStep()};}else{body.querySelector('#roleReveal').onclick=()=>{if(recButton){notify('请先结束录音，再查看范句');return;}stopAudio();roleRevealed=true;renderRolePlay();focusLearningPart(lesson,'.role-model h3');};}body.querySelector('#roleBack').onclick=()=>{stopAudio();clearRecord();phase='demo';renderLesson();focusLessonStep();};appendPaperReturn();guardFormalControls('#rolePartner,#rolePartnerSlow,#roleRecord,#roleModel,#roleModelSlow,#roleReveal,#roleNext,#roleBack,#returnPaperBook');}
// Original pedagogical route board, not an actual station map or live timetable.
function mountAirportRoute(){
 const lab=body.querySelector('#airportRoute');if(!lab)return;
 const m=lab.querySelector('.airport-route-body');lab.querySelector('#airportRouteLook')?.addEventListener('click',()=>{closeLesson();window.lookAtAirportDirectory?.();});
 const routes=[
 {name:'Heathrow Express',code:'EXPRESS',stations:['Heathrow','Paddington'],color:'#795060',desc:'通常最快直达 Paddington；并不是所有航站楼都直达。'},
 {name:'Elizabeth line',code:'ELIZABETH',stations:['Heathrow','Paddington','Bond Street'],color:'#7655a1',desc:'通常直达多处市中心车站，包括 Bond Street。'},
 {name:'Piccadilly line',code:'UNDERGROUND',stations:['Heathrow','South Kensington'],color:'#355d91',desc:'伦敦地铁蓝色线路；普通运行时可直达 South Kensington。'}
 ];
 const tasks=[
 {en:'I need the fastest train to Paddington.',zh:'我想通常最快抵达帕丁顿站。',a:0,reply:'常规运行时，机场快线直接前往 Paddington，通常是最快的铁路选择。',phrase:'How do I get to central London?',phraseZh:'请问怎么去伦敦市区？'},
 {en:'I want to go straight to Bond Street.',zh:'我想直达邦德街站，不换乘。',a:1,reply:'Elizabeth line 常规服务可前往 Bond Street，途中经过 Paddington。',phrase:'Is there a direct train?',phraseZh:'有没有直达列车？'},
 {en:'I want to take the Underground to South Kensington.',zh:'我想坐伦敦地铁去南肯辛顿站。',a:2,reply:'Piccadilly line 普通运行时直达 South Kensington。实际站台请查发车屏。',phrase:'Which platform do I need?',phraseZh:'我应该去哪个站台？'}
 ];
 let step=0,choice=-1,done=false,ownAudio=false;
 const stopOwn=()=>{if(ownAudio){ownAudio=false;stopAudio()}};
 function draw(){
  if(done){m.innerHTML='<div class="airport-route-result"><strong>✓ Ready for the train!</strong><p>你完成三个选线情境。接下来试着开口问路、问站台、买单程票。此练习不增加正式研学章。</p><button type="button" class="primary full" id="airportRouteRole">进入原版情景对话 →</button><button type="button" class="secondary full" id="airportRouteReset">重新选线</button></div>';m.querySelector('#airportRouteRole').onclick=()=>{stopOwn();startRolePlay()};m.querySelector('#airportRouteReset').onclick=()=>{stopOwn();step=0;choice=-1;done=false;draw();focusLearningPart(lesson,'#airportRouteTitle')};return}
  const t=tasks[step],solved=choice===t.a;
  m.innerHTML='<div class="airport-route-task"><small>TRAVELLER '+(step+1)+' / 3</small><strong id="airportRouteTitle" tabindex="-1" lang="en">'+t.en+'</strong><span>'+t.zh+'</span></div><div class="airport-route-board" role="group" aria-label="选择符合要求的铁路线路">'+routes.map((r,i)=>'<button type="button" class="airport-route-line '+(choice===i?(solved?'route-right':'route-retry'):'')+'" style="--line:'+r.color+'" data-airport-route="'+i+'" '+(solved?'disabled':'')+' aria-label="'+r.name+'：'+r.stations.join('，')+'"><span class="airport-line-name">'+r.name+'</span><span class="airport-line-code">'+r.code+'</span><span class="airport-line-stops">'+r.stations.map(st=>'<span><i aria-hidden="true"></i><small>'+st+'</small></span>').join('')+'</span></button>').join('')+'</div><p id="airportRouteFeedback" role="status" aria-live="polite">'+(solved?'✓ '+t.reply:choice>=0?'你的选择：'+routes[choice].name+'。'+routes[choice].desc+' 再核对旅客需求。':'点击与旅客需求相符的线路。')+'</p>'+(solved?'<div class="airport-route-phrase"><strong lang="en">'+t.phrase+'</strong><small>'+t.phraseZh+'</small><div class="speakrow"><button type="button" class="secondary" data-airport-rate="0.92">🔊 英式范读</button><button type="button" class="secondary" data-airport-rate="0.67">慢速跟读</button></div><small class="airport-phrase-status" role="status">正在准备英式范读…</small></div>':'')+'<button type="button" class="primary full" id="airportRouteNext" '+(solved?'':'disabled')+'>'+(step===2?'完成选线':'下一位旅客 →')+'</button>';
  m.querySelectorAll('[data-airport-route]').forEach(b=>b.onclick=()=>{if(solved)return;stopOwn();choice=Number(b.dataset.airportRoute);draw();focusLearningPart(lesson,'#airportRouteFeedback',false,m.querySelector('#airportRouteFeedback').textContent)});
  const phraseButtons=[...m.querySelectorAll('[data-airport-rate]')],phraseStatus=m.querySelector('.airport-phrase-status');
  if(phraseButtons.length){const file=clipPath(t.phrase),pack=audioCatalog().packed?.[file],ready=()=>{if(phraseStatus?.isConnected){phraseButtons.forEach(b=>b.disabled=false);phraseStatus.textContent=window.earthAudioData?.[file]?'内置英式范读已就绪':'音频未就绪，请点击重试';}};
   phraseButtons.forEach(b=>b.onclick=()=>{ownAudio=true;listen(t.phrase,Number(b.dataset.airportRate))});
   if(file&&!window.earthAudioData?.[file]&&pack){phraseButtons.forEach(b=>b.disabled=true);loadAudioPack(pack).then(ready).catch(ready);}else ready();
  }
  m.querySelector('#airportRouteNext').onclick=()=>{if(!solved)return;stopOwn();if(step===2)done=true;else{step++;choice=-1}draw();focusLearningPart(lesson,done?'#airportRouteRole':'#airportRouteTitle')};
 }
 draw();
}

// Read the help notice in an original classroom rehearsal; no live calls or medical evaluation.
function mountHelpBoard(){
 const m=body.querySelector('#helpBoardPractice');if(!m)return;
 const situations=[
 {en:'Someone is in a life-threatening emergency.',zh:'有人遇到危及生命的紧急状况。',answer:0,feedback:'真实危及生命的紧急情况：拨打 999 求救。请直接求助，不要等待本练习。',phrase:'I need help. Could you call the emergency services?',phraseZh:'我需要帮助。能帮我呼叫紧急救援吗？'},
 {en:'I need urgent medical advice, but it is not life-threatening.',zh:'我需要尽快得到医疗建议，但不是危及生命的紧急情况。',answer:1,feedback:'英格兰 NHS 111 可提供紧急医疗建议和指引。若遇危及生命的情况，应立即拨打 999。',phrase:'Excuse me, I need help.',phraseZh:'不好意思，我需要帮助。'}
 ];
 let n=0,choice=-1,done=false,own=false;
 function stopOwn(){if(own){own=false;stopAudio()}}
 function draw(){
  if(done){m.innerHTML='<div class="help-card-result"><strong>✓ Know where to ask for help.</strong><p>两种练习情况已完成。接下来进入原有求助英语情景对话，不额外增加正式研学章。</p><button type="button" class="primary full" id="helpBoardRole">继续原版情景对话 →</button><button type="button" class="secondary full" id="helpBoardReset">重新练习</button></div>';m.querySelector('#helpBoardRole').onclick=()=>{stopOwn();startRolePlay()};m.querySelector('#helpBoardReset').onclick=()=>{stopOwn();n=0;choice=-1;done=false;draw();focusLearningPart(lesson,'#helpBoardQuestion')};return}
  const t=situations[n],ok=choice===t.answer;
  m.innerHTML='<div class="help-card-situation"><small>SITUATION '+(n+1)+'/2</small><strong id="helpBoardQuestion" tabindex="-1" lang="en">'+t.en+'</strong><span>'+t.zh+'</span></div><div class="help-card-numbers" role="group" aria-label="选择英语求助场景中的正确号码"><button type="button" data-help-number="0" class="'+(choice===0?(ok?'right':'retry'):'')+'" '+(ok?'disabled':'')+'><strong>999</strong><span>Emergency · 紧急救援</span></button><button type="button" data-help-number="1" class="'+(choice===1?(ok?'right':'retry'):'')+'" '+(ok?'disabled':'')+'><strong>111</strong><span>Urgent advice · 紧急医疗建议</span></button></div><p id="helpBoardFeedback" role="status" aria-live="polite">'+(ok?'✓ '+t.feedback:choice>=0?'再看情境中的 life-threatening（危及生命）与 urgent advice（紧急建议）。'+(t.answer===0?'危及生命时立即拨打 999。':''):'只选择模拟号码，本页不会拨号。')+'</p>'+(ok?'<div class="help-card-phrase"><strong lang="en">'+t.phrase+'</strong><small>'+t.phraseZh+'</small><div class="speakrow"><button type="button" class="secondary" data-help-rate="0.92">🔊 英式范读</button><button type="button" class="secondary" data-help-rate="0.67">慢速跟读</button></div></div>':'')+'<button type="button" class="primary full" id="helpBoardNext" '+(ok?'':'disabled')+'>'+(n===1?'完成求助练习':'下一种情境 →')+'</button>';
  m.querySelectorAll('[data-help-number]').forEach(b=>b.onclick=()=>{if(ok)return;stopOwn();choice=Number(b.dataset.helpNumber);draw();focusLearningPart(lesson,'#helpBoardFeedback',false,m.querySelector('#helpBoardFeedback').textContent)});
  m.querySelectorAll('[data-help-rate]').forEach(b=>b.onclick=()=>{own=true;listen(t.phrase,Number(b.dataset.helpRate))});
  m.querySelector('#helpBoardNext').onclick=()=>{if(!ok)return;stopOwn();if(n===1)done=true;else{n++;choice=-1}draw();focusLearningPart(lesson,done?'#helpBoardRole':'#helpBoardQuestion')};
 }
 draw();
}
// Original sandwich counter: work through two pretend orders with a visual tray.
// All speech is from the existing lesson's recorded clips; no actual restaurant order.
function mountSpeedysTrayLab(after){
 const lab=document.createElement('details');lab.id='speedysTrayLab';lab.className='eo-speedys-lab';after.after(lab);
 lab.innerHTML='<summary><span class="eo-speedys-mark" aria-hidden="true">☕</span><span><b>侦探咖啡馆 · 给 Rowan 点午餐</b><small>听店员问话 · 选三明治馅料 · 堂食或外带</small></span></summary><div class="eo-speedys-body"><div class="memory-label">CAFÉ COUNTER · BUILD YOUR ORDER</div><div class="eo-speedys-content"></div><p class="eo-speedys-note">原创教学菜单及餐盘，不代表实际店铺的商品、食品成分或价格；不产生真实订单。词义参考 <a href="https://dictionary.cambridge.org/dictionary/english/sandwich" target="_blank" rel="noopener noreferrer">sandwich</a> · <a href="https://dictionary.cambridge.org/dictionary/english/takeaway" target="_blank" rel="noopener noreferrer">takeaway</a>。</p></div>';
 const m=lab.querySelector('.eo-speedys-content');
 const live=b=>lab.isConnected&&lab.open&&!lesson.hidden&&body.contains(lab)&&b.isConnected&&m.contains(b)&&!b.disabled&&!b.closest('[hidden],[inert]')&&b.getClientRects().length>0;
 const orders=[{f:'cheese',s:'eat',who:'ROWAN · ORDER 01',note:'Cheese sandwich + tea · Eat in',zh:'Rowan 想在店里坐一会儿，吃芝士三明治，喝一杯茶。'},
 {f:'ham',s:'take',who:'TRAVELLER · ORDER 02',note:'Ham sandwich + tea · Takeaway',zh:'同行朋友要赶车，想带走火腿三明治和茶。'}];
 const phrases={ask:'Could I have a sandwich and a cup of tea, please?',filling:'Would you like cheese or ham?',service:'Eat in or takeaway?',cheese:'Cheese, please.',ham:'ham',eat:'Eat in, please.',take:'Takeaway.'};
 let step=0,filling='',service='',checked=false,done=false,own=false;
 const stopOwn=()=>{if(own){own=false;stopAudio()}};
 const listenButton=(key,rate,label)=>'<button type="button" class="secondary" data-speedys-audio="'+key+'" data-speedys-rate="'+rate+'">'+label+'</button>';
 const voice=(key)=>'<div class="speakrow">'+listenButton(key,.92,'🔊 英式范读')+listenButton(key,.67,'慢速跟读')+'</div>';
 // All objects are original vector shapes, not stock imagery.
 function tray(){
  const food=filling==='cheese'?'#edc050':'#cb8f82',ink=filling==='cheese'?'#d5a83d':'#a9635a';
  const plate=!service?'<rect x="36" y="43" width="194" height="138" rx="12" stroke="#9a8061" stroke-dasharray="5 5" fill="#dfc5a2"/>':service==='take'?'<rect x="43" y="47" width="184" height="132" rx="10" fill="#cfb082" stroke="#806142" stroke-width="2"/><path d="M52 58l35 23 155-5-23-25M50 168l31-19h113l25 18" fill="none" stroke="#ab8658" stroke-width="3"/><path d="M43 47l24 19h135l25-19" fill="#dec59f"/><path d="M58 70l17 10m135-12-18 12" stroke="#b9986c" stroke-width="2"/>':'<ellipse cx="133" cy="117" rx="97" ry="65" fill="#e9e3d4" stroke="#b6a588" stroke-width="2"/><ellipse cx="133" cy="117" rx="81" ry="52" fill="#f9f3e4" stroke="#c8b99d" stroke-width="2"/>';
  const meal=filling?'<g transform="translate(77 74)"><path d="M0 56L50 0 106 57l-8 15H6z" fill="#906440"/><path d="M3 52L50 2 104 52l-7 13H8z" fill="'+ink+'"/><path d="M6 47l44-47 52 49-8 12H9z" fill="'+food+'"/><path d="M4 40L50 -9 104 40l-10 13H11z" fill="#ae7845" stroke="#795539" stroke-width="1.5"/><path d="M14 39L50 0 94 40l-7 7H18z" fill="#f0ce91"/><path d="M30 25l5 1m9-13 5 1m21 15 5 1m-37 10 4 1m22-2 4 1" stroke="#c7a46d" stroke-width="2" stroke-linecap="round"/></g><g transform="translate(119 97) scale(.86)"><path d="M0 56L50 0 106 57l-8 15H6z" fill="#906440"/><path d="M4 48L50 0 104 48l-9 14H9z" fill="'+food+'"/><path d="M4 40L50 -9 104 40l-10 13H11z" fill="#ae7845" stroke="#795539" stroke-width="1.5"/><path d="M14 39L50 0 94 40l-7 7H18z" fill="#f0ce91"/><path d="M30 25l4 1m22 5 4 1m9 8 5 1" stroke="#c7a46d" stroke-width="2"/></g>':'<text x="135" y="116" text-anchor="middle" font-size="12" fill="#736a56">CHOOSE A FILLING</text>';
  const drink=!service?'<g transform="translate(267 109)"><circle r="40" stroke="#9a8061" stroke-dasharray="5 5" fill="#dfc5a2"/><text y="4" text-anchor="middle" font-size="13" fill="#695940">TEA</text></g>':service==='take'?'<g transform="translate(266 61)"><path d="M-29 18h60l-7 89h-43z" fill="#e1c59f" stroke="#8d6849" stroke-width="2"/><path d="M-33 18V9Q0 -2 35 9v9z" fill="#fbebc9" stroke="#8b7659" stroke-width="2"/><path d="M-25 42H27L24 78h-47z" fill="#876449"/><path d="M-12 51Q4 44 15 54l-2 15H-10Z" fill="#d9bd8f"/></g>':'<g transform="translate(267 117)"><ellipse rx="54" ry="40" fill="#e7e1d0" stroke="#b6a588" stroke-width="2"/><ellipse rx="42" ry="30" fill="#f8efde"/><ellipse cx="37" cy="0" rx="21" ry="18" fill="#f0e1c9" stroke="#a08e71" stroke-width="2"/><ellipse cx="39" cy="0" rx="11" ry="10" fill="#b79a70"/><path d="M-33 -5v19q4 23 31 23h2q29-2 32-25V-5" fill="#e5d8bc" stroke="#a9916b" stroke-width="2"/><ellipse cy="-5" rx="34" ry="27" fill="#f9f0da" stroke="#af9875" stroke-width="2"/><ellipse cy="-5" rx="28" ry="21" fill="#97643c"/><path d="M-16 -9Q0 -20 16 -8" fill="none" stroke="#c89463" stroke-width="2" stroke-linecap="round"/></g>';
  return '<svg viewBox="0 0 360 217" class="eo-speedys-tray" role="img" aria-label="'+(filling?filling+' sandwich':'未选馅料')+' · tea · '+(service==='take'?'外带纸盒与杯':service==='eat'?'堂食瓷盘与杯':'请选择堂食方式')+'"><defs><linearGradient id="eoTrayWood" x2="1" y2="1"><stop stop-color="#a47c50"/><stop offset="1" stop-color="#705038"/></linearGradient></defs><rect x="12" y="21" width="336" height="181" rx="17" fill="#45352d"/><rect x="12" y="14" width="336" height="181" rx="17" fill="url(#eoTrayWood)" stroke="#6b4e37" stroke-width="3"/><rect x="23" y="25" width="314" height="159" rx="12" fill="#cda97a" stroke="#e5c5a0" stroke-width="2"/><path d="M30 48H332M30 157H332" stroke="#ae865d" stroke-width="1" opacity=".7"/>'+plate+meal+drink+'<text x="267" y="177" fill="#654e38" text-anchor="middle" font-size="10">TEA</text></svg>';
 }
 function draw(){
  if(done){m.innerHTML='<div class="eo-speedys-success"><h3>✓ Both orders are ready!</h3><p>你已完成两种英式咖啡馆点单。先独立说出自己的订单，再进入已有的真实情景对话。本练习不另计章。</p><button type="button" class="primary full" id="speedysRole">继续原版情景对话 →</button><button type="button" class="secondary full" id="speedysReset">再练一次</button></div>';const role=m.querySelector('#speedysRole'),reset=m.querySelector('#speedysReset');role.onclick=()=>{if(!live(role))return;stopOwn();startRolePlay()};reset.onclick=()=>{if(!live(reset))return;stopOwn();step=0;filling=service='';checked=done=false;draw();focusLearningPart(lesson,'#speedysTitle')};return}
  const t=orders[step],ok=checked&&filling===t.f&&service===t.s,issues=[];
  if(filling!==t.f)issues.push('再核对三明治馅料');
  if(service!==t.s)issues.push('再核对堂食或外带');
  const result=ok?'✓ Order ready! '+t.note:checked?issues.join('；')+'。你可以修改选择再试一次。':'先听店员的问题，再按客人的要求组装这份餐。';
  m.innerHTML='<div class="eo-speedys-order"><small>'+t.who+' · 0'+(step+1)+'/02</small><h3 id="speedysTitle" tabindex="-1" lang="en">'+t.note+'</h3><p>'+t.zh+'</p></div><div class="eo-speedys-counter">'+tray()+'<div class="eo-speedys-caption"><span>'+(filling?filling.toUpperCase()+' SANDWICH':'SANDWICH · —')+'</span><span>'+(service==='take'?'TAKEAWAY':service==='eat'?'EAT IN':'SERVICE · —')+'</span></div></div><div class="eo-speedys-choices"><div class="eo-speedys-prompt"><b lang="en">'+phrases.filling+'</b>'+voice('filling')+'</div><div class="eo-speedys-picks" role="group" aria-label="选择三明治馅料"><button type="button" data-speedys-fill="cheese" aria-pressed="'+(filling==='cheese')+'" '+(ok?'disabled':'')+'><i class="eo-speedys-cheese" aria-hidden="true"></i><b>Cheese</b><small>芝士</small></button><button type="button" data-speedys-fill="ham" aria-pressed="'+(filling==='ham')+'" '+(ok?'disabled':'')+'><i class="eo-speedys-ham" aria-hidden="true"></i><b>Ham</b><small>火腿</small></button></div><div class="eo-speedys-prompt"><b lang="en">'+phrases.service+'</b>'+voice('service')+'</div><div class="eo-speedys-picks" role="group" aria-label="选择堂食或外带"><button type="button" data-speedys-service="eat" aria-pressed="'+(service==='eat')+'" '+(ok?'disabled':'')+'><i class="eo-speedys-plate" aria-hidden="true"></i><b>Eat in</b><small>堂食</small></button><button type="button" data-speedys-service="take" aria-pressed="'+(service==='take')+'" '+(ok?'disabled':'')+'><i class="eo-speedys-box" aria-hidden="true"></i><b>Takeaway</b><small>外带</small></button></div></div><p id="speedysFeedback" role="status" aria-live="polite">'+result+'</p>'+(ok?'<div class="eo-speedys-say"><strong lang="en">'+phrases.ask+'</strong>'+voice('ask')+'<strong lang="en">'+(t.f==='cheese'?'Cheese, please.':'Ham, please. (自读)')+'</strong>'+voice(t.f==='cheese'?'cheese':'ham')+(t.f==='ham'?'<small>现有录音为单词 ham；完整句 Ham, please. 请自行练读。</small>':'')+'<strong lang="en">'+(t.s==='eat'?'Eat in, please.':'Takeaway.')+'</strong>'+voice(t.s)+'</div><button type="button" class="primary full" id="speedysNext">'+(step===0?'下一份 · 外带 →':'完成两份餐')+'</button>':'<button type="button" class="primary full" id="speedysCheck" '+(filling&&service?'':'disabled')+'>核对这份餐 · Check order</button>');
  const select=(key,value)=>{stopOwn();if(key==='f')filling=value;else service=value;checked=false;draw();m.querySelector(key==='f'?'[data-speedys-fill="'+value+'"]':'[data-speedys-service="'+value+'"]').focus({preventScroll:true})};
  m.querySelectorAll('[data-speedys-fill]').forEach(b=>b.onclick=()=>{if(live(b))select('f',b.dataset.speedysFill)});
  m.querySelectorAll('[data-speedys-service]').forEach(b=>b.onclick=()=>{if(live(b))select('s',b.dataset.speedysService)});
  m.querySelectorAll('[data-speedys-audio]').forEach(b=>b.onclick=()=>{if(!live(b))return;own=true;listen(phrases[b.dataset.speedysAudio],Number(b.dataset.speedysRate))});
  const check=m.querySelector('#speedysCheck'),next=m.querySelector('#speedysNext');
  if(check)check.onclick=()=>{if(!live(check))return;stopOwn();if(!filling||!service)return;checked=true;draw();focusLearningPart(lesson,'#speedysFeedback',false,m.querySelector('#speedysFeedback').textContent)};
  if(next)next.onclick=()=>{if(!live(next))return;stopOwn();if(step===1)done=true;else{step++;filling=service='';checked=false}draw();focusLearningPart(lesson,done?'#speedysRole':'#speedysTitle')};
 }
 lab.addEventListener('toggle',()=>{if(!lab.open&&lab.isConnected&&!lesson.hidden&&body.contains(lab))stopOwn()});draw();
}

// Original hotel lift rehearsal: teaching example only. No actual hotel or access card.
// Original practice-only booking board; all times, availability and charges are invented.
function mountPuntBookingLab(after){
 const lab=document.createElement('details');lab.id='puntBookingLab';lab.className='eo-punt-lab';after.after(lab);
 lab.innerHTML='<summary><span class="eo-punt-mark" aria-hidden="true">🛶</span><span><b>康河购票亭 · 选一趟撑篙船</b><small>看班次、票价、人数与预算 · 模拟预订</small></span></summary><div class="eo-punt-body"><div class="memory-label">RIVER CAM · PRACTICE TICKET OFFICE</div><div class="eo-punt-content"></div><p class="eo-punt-note">所有班次、时间、票价及可用名额均为教学示例，不是实时信息，不生成真实订单或付款。实际乘船遵守船方安全指引。<a href="https://www.visitcambridge.org/place/scudamores-punting-company-2/" target="_blank" rel="noopener noreferrer">Visit Cambridge · 了解实际撑篙船类型</a>。</p></div>';
 const m=lab.querySelector('.eo-punt-content');
 const plans=[{name:'Shared guided tour',zh:'拼船 · 有向导',time:'10:30',end:'11:15',minutes:45,price:18,unit:'per person',mode:'shared',cap:4},{name:'Private guided tour',zh:'包船 · 有向导',time:'11:00',end:'11:45',minutes:45,price:65,unit:'per boat',mode:'private',cap:4},{name:'Self-hire punt',zh:'自行租船 · 自己撑篙',time:'10:00',end:'11:00',minutes:60,price:40,unit:'per boat',mode:'self',cap:4}];
 const tasks=[{title:'Two people · £40 budget',zh:'你与 Rowan 两人，不会撑篙；希望 11:30 前返回，预算 £40。',people:2,budget:40,latest:'11:30',mode:'guided'},{title:'Three friends · £70 budget',zh:'三位朋友想独享一条有人掌篙的船，12:00 前返回，预算 £70。',people:3,budget:70,latest:'12:00',mode:'private'}];
 const phrases=[['A guided tour, please. How long does it last?','想要有向导的游览，请问多长时间？'],['How much is it per person?','每人多少钱？'],['Are life jackets available?','有救生衣吗？']];
 let step=0,choice=-1,people=0,checked=false,done=false,owns=false,revision=0;
 const live=(b,r)=>r===revision&&current==='punting'&&!lesson.hidden&&lab.isConnected&&lab.open&&m.contains(b)&&b.isConnected&&!b.disabled&&!b.closest('[hidden],[inert]')&&b.getClientRects().length;
 const minute=clock=>{const [h,m]=clock.split(':').map(Number);return (h-10)*60+m};
 const timeline=(plan,t)=>{const start=minute(plan.time),end=minute(plan.end),limit=minute(t.latest);return '<span class="eo-punt-time" aria-hidden="true"><i class="eo-punt-timebar" style="left:'+(start/1.2)+'%;width:'+((end-start)/1.2)+'%"></i><i class="eo-punt-cutoff" style="left:'+(limit/1.2)+'%"></i></span>'};
 function boatView(p,n){
  if(!p)return '';
  const exclusive=p.mode==='private',guided=p.mode!=='self',empty=exclusive?'包船未使用位置':p.mode==='shared'?'其他位置（不表示实时余位）':'教学示意空位';
  const seats=[[103,32],[103,60],[181,32],[181,60]].map(([x,y],i)=>'<g class="eo-punt-seat" data-reserved="'+(i<n)+'"><rect x="'+(x-12)+'" y="'+(y-10)+'" width="24" height="20" rx="5" fill="'+(i<n?'#c6dcac':'#ae9878')+'" stroke="#6c634c"/>'+(i<n?'<circle cx="'+x+'" cy="'+y+'" r="5" fill="#315c4a"/><path d="M'+(x-5)+' '+(y+7)+'q5-6 10 0" fill="none" stroke="#315c4a" stroke-width="2"/>':'')+'</g>').join('');
  const crew=guided?'<circle cx="259" cy="40" r="7" fill="#466d66"/><path d="M259 49v13m-15-10 30-7M271 59l17-45" stroke="#466d66" stroke-width="3" stroke-linecap="round"/>':'<path d="M269 57l19-43" stroke="#886641" stroke-width="4" stroke-linecap="round"/>';
  return '<figure class="eo-punt-boat" data-mode="'+p.mode+'" data-people="'+n+'"><svg viewBox="0 0 310 94" role="img" aria-label="'+p.name+'；同行人数 '+n+'；'+(guided?'有向导':'自行撑篙')+'；四个教学位置示意，不表示真实船型或容量"><rect width="310" height="94" rx="10" fill="#d0e4de"/><path d="M6 17h87m110 2h99M6 78h77m140 3h81" stroke="#91b7b1" stroke-width="2" stroke-linecap="round"/><path d="M25 14H283L300 46 283 80H25L10 46Z" fill="#7e5a3f" stroke="#60432b" stroke-width="2"/><path d="M33 23H273L287 46 273 71H33L23 46Z" fill="#d2b48a" stroke="#9a7452"/><path d="M32 28h241M32 66h241M58 23v48M143 23v48M224 23v48" stroke="#a48262" stroke-width="2"/>'+seats+crew+'</svg><figcaption><b>'+p.name+'</b><span>同行 '+n+' 人 · '+(guided?'Guide · 有向导':'Self-hire · 自行撑篙')+'</span><small>浅绿标记为同行人数；'+empty+'。不代表真实座位或容量。</small></figcaption></figure>';
 }
 
 const stopOwn=()=>{if(owns){owns=false;stopAudio()}};
 const voice=i=>'<div class="eo-punt-phrase"><b lang="en">'+phrases[i][0]+'</b><small>'+phrases[i][1]+'</small><div class="speakrow"><button type="button" class="secondary" data-punt-audio="'+i+'" data-rate=".92">🔊 英式范读</button><button type="button" class="secondary" data-punt-audio="'+i+'" data-rate=".67">慢速跟读</button></div></div>';
 function draw(){
  const r=++revision;
  if(done){m.innerHTML='<div class="eo-punt-success"><h3>✓ Both trips planned!</h3><p>你已比较每人票价与整船价格。出发前再独立询问救生衣，真实旅行以船方安排为准。此练习不另计章。</p>'+voice(2)+'<button id="puntRole" class="primary full" type="button">继续原撑篙船情景对话 →</button><button id="puntReset" class="secondary full" type="button">再练一次</button></div>';m.querySelector('#puntRole').onclick=e=>{if(!live(e.currentTarget,r))return;stopOwn();startRolePlay()};m.querySelector('#puntReset').onclick=e=>{if(!live(e.currentTarget,r))return;stopOwn();step=0;choice=-1;people=0;checked=done=false;draw();focusLearningPart(lesson,'#puntTitle')};wireAudio(r);return}
  const t=tasks[step],p=plans[choice],total=p&&people?(p.unit==='per person'?p.price*people:p.price):null,issues=[];
  if(people!==t.people)issues.push('核对同行人数');
  if(p){if(t.mode==='private'?p.mode!=='private':p.mode==='self')issues.push('核对是否需要向导及包船');if(p.end>t.latest)issues.push('核对返程时间');if(total!==null&&total>t.budget)issues.push('检查总价是否超出预算')}
  const ok=checked&&!!p&&issues.length===0;
  m.innerHTML='<div class="eo-punt-task"><small>MISSION '+(step+1)+'/2</small><h3 id="puntTitle" tabindex="-1" lang="en">'+t.title+'</h3><p>'+t.zh+'</p></div><div class="eo-punt-scenery" aria-hidden="true"><svg viewBox="0 0 350 82"><rect width="350" height="82" fill="#d2dfce"/><path d="M0 48H350V82H0z" fill="#729b9e"/><path d="M0 48h350M5 62h90m60 6h180m-309 8h132" stroke="#b4d0c8" stroke-width="2"/><path d="M0 47V10h100v38M12 47V19h15v28M37 47V19h15v28M63 47V19h15v28M242 47V8h108v39M254 47V18h17v29M283 47V18h17v29M312 47V18h17v29" fill="#c6ad80" stroke="#8c7e61" stroke-width="2"/><path d="M6 8h100l-15-6H21zM238 8h112" stroke="#596b57" stroke-width="4"/><path d="M108 50V38Q175 0 242 38v12h-15V44Q175 15 123 44v6" fill="#b2a68a" stroke="#806f54" stroke-width="2"/><path d="M115 63h126l-14 12h-96z" fill="#77543b" stroke="#493b2b" stroke-width="2"/><path d="M143 61h25v6h-25m31-6h25v6h-25" stroke="#e4c5a1" stroke-width="3"/><path d="M221 61l10-51" stroke="#65533d" stroke-width="3"/><circle cx="220" cy="37" r="5" fill="#635443"/><path d="M220 42v18m0-13 11-10" stroke="#405c4f" stroke-width="5"/></svg></div>'+voice(0)+'<div class="eo-punt-clock-legend"><span>10:00</span><b>最晚返回 '+t.latest+'</b><span>12:00</span></div><div class="eo-punt-board" role="group" aria-label="选择教学船班">'+plans.map((q,i)=>'<button type="button" data-punt-plan="'+i+'" aria-pressed="'+(choice===i)+'" '+(ok?'disabled':'')+'><span><b lang="en">'+q.name+'</b><small>'+q.zh+'</small><span>'+q.time+' → '+q.end+' · '+q.minutes+' min</span>'+timeline(q,t)+'</span><span><strong>£'+q.price+'</strong><small>'+q.unit+'</small></span></button>').join('')+'</div>'+voice(1)+'<p class="eo-punt-label">PASSENGERS · 选择人数</p><div class="eo-punt-people" role="group" aria-label="选择乘客人数">'+[1,2,3,4].map(n=>'<button type="button" data-punt-people="'+n+'" aria-pressed="'+(people===n)+'" '+(ok?'disabled':'')+'>'+n+'</button>').join('')+'</div>'+boatView(p,people)+'<div class="eo-punt-total"><span>TOTAL · 模拟总价</span><strong>'+ (total===null?'—':'£'+total)+'</strong><small>'+(p&&people?(p.unit==='per person'?people+' × £'+p.price:'£'+p.price+' / boat'):'选船与人数后计算')+'</small></div><p id="puntFeedback" role="status" aria-live="polite">'+(ok?'✓ Trip planned! '+p.time+'–'+p.end+' · '+people+' people · £'+total:checked?issues.join('；')+'。请修改后再试。':'读班次与票价，选择适合同行人的方案。')+'</p>'+(ok?'<div class="eo-punt-say"><b lang="en">'+(step===0?'Two seats on a guided punt, please.':'A private guided tour for three, please.')+'</b><small>自主开口练习（完整句无对应内置录音）。</small></div><button type="button" id="puntNext" class="primary full">'+(step===0?'下一组 · 三位朋友 →':'完成两次模拟预订')+'</button>':'<button type="button" id="puntCheck" class="primary full" '+(p&&people?'':'disabled')+'>核对行程 · Check booking</button>');
  m.querySelectorAll('[data-punt-plan]').forEach(b=>b.onclick=()=>{if(!live(b,r))return;stopOwn();choice=Number(b.dataset.puntPlan);checked=false;draw();focusLearningPart(lesson,'[data-punt-plan="'+choice+'"]')});
  m.querySelectorAll('[data-punt-people]').forEach(b=>b.onclick=()=>{if(!live(b,r))return;stopOwn();people=Number(b.dataset.puntPeople);checked=false;draw();focusLearningPart(lesson,'[data-punt-people="'+people+'"]')});
  m.querySelector('#puntCheck')?.addEventListener('click',e=>{if(!live(e.currentTarget,r))return;stopOwn();checked=true;draw();focusLearningPart(lesson,'#puntFeedback',false,m.querySelector('#puntFeedback').textContent)});
  m.querySelector('#puntNext')?.addEventListener('click',e=>{if(!live(e.currentTarget,r))return;stopOwn();if(step===1)done=true;else{step++;choice=-1;people=0;checked=false}draw();focusLearningPart(lesson,done?'#puntRole':'#puntTitle')});wireAudio(r);
 }
 function wireAudio(r){m.querySelectorAll('[data-punt-audio]').forEach(b=>b.onclick=()=>{if(!live(b,r))return;owns=true;listen(phrases[Number(b.dataset.puntAudio)][0],Number(b.dataset.rate))})}
 lab.addEventListener('toggle',()=>{if(!lab.open){if(lab.isConnected&&current==='punting'&&!lesson.hidden)stopOwn();else owns=false;}});draw();
}

// Directly operate the existing lift lab from the original lobby door.
window.openHotelLift=()=>{
 openLesson('hotel');const lab=body.querySelector('#hotelLiftLab');if(!lab)return;
 lab.open=true;
 // The native details toggle is asynchronous. Align immediately so a quick
 // subsequent floor tap cannot be displaced by a late toggle callback.
 focusLearningPart(lesson,'#hotelLiftTitle',true);
 const title=lab.querySelector('#hotelLiftTitle'),head=lesson.querySelector('.sheethead');
 if(title&&head)lesson.scrollTop+=title.getBoundingClientRect().top-Math.max(lesson.getBoundingClientRect().top,head.getBoundingClientRect().bottom)-8;
};
function mountHotelLiftLab(after){
 const lab=document.createElement('details');lab.id='hotelLiftLab';lab.className='eo-lift-lab';after.after(lab);
 lab.innerHTML='<summary><span class="eo-lift-mark" aria-hidden="true">↕</span><span><b>酒店电梯 · 找房间和早餐厅</b><small>读房卡 · 选择 G / 1 / 2 · 练习英式表达</small></span></summary><div class="eo-lift-body"><div class="memory-label">HOTEL · TAKE THE LIFT</div><div class="eo-lift-content"></div><p class="eo-lift-note">在英国，ground floor 是与街面齐平的一层，first floor 通常是其上一层；美国英文楼层叫法不同。真实酒店请核对现场标牌。<a href="https://dictionary.cambridge.org/dictionary/english/ground-floor" target="_blank" rel="noopener noreferrer">Cambridge Dictionary</a> · <a href="https://dictionary.cambridge.org/dictionary/english/lift" target="_blank" rel="noopener noreferrer">lift / elevator</a></p></div>';
 const m=lab.querySelector('.eo-lift-content'),floors=[['G','Ground floor','街面层'],['1','First floor','上面一层'],['2','Second floor','再上一层']];
 const tasks=[
  {title:'Find your room',zh:'办理入住后，读示例房卡的 FLOOR（楼层），选择电梯按钮。',kind:'card',key:'ROOM 104',line:'FIRST FLOOR',answer:1,phrase:'Can I check in?',phraseZh:'我可以办理入住吗？（前台问句）',reply:'First floor · 英式 1 层在地面层的上方。'},
  {title:'Go to breakfast',zh:'次日下楼用餐。读早餐厅招牌，选择电梯楼层。',kind:'notice',key:'BREAKFAST',line:'GROUND FLOOR',answer:0,phrase:'What time is breakfast?',phraseZh:'早餐是几点？',reply:'Ground floor · 地面层。示例早餐时间为 07:00 – 10:00。'}
 ];
 let step=0,choice=-1,done=false,owns=false;
 const stopOwn=()=>{if(owns){owns=false;stopAudio()}};
 function draw(){
  if(done){
   m.innerHTML='<div class="eo-lift-success"><strong>✓ You found both floors!</strong><p>你已找到示例房间与早餐厅。现在继续原酒店入住英语练习，完成后按原规则盖章。本练习不额外计章。</p><button class="primary full" type="button" id="hotelLiftRole">继续原入住对话 →</button><button class="secondary full" type="button" id="hotelLiftReset">再练一次</button></div>';
   m.querySelector('#hotelLiftRole').onclick=()=>{stopOwn();startRolePlay()};m.querySelector('#hotelLiftReset').onclick=()=>{stopOwn();step=0;choice=-1;done=false;draw();focusLearningPart(lesson,'#hotelLiftTitle')};return;
  }
  const t=tasks[step],ok=choice===t.answer,level=choice<0?'—':floors[choice][0];
  const evidence=t.kind==='card'?'<div class="eo-lift-key" aria-label="虚构练习房卡"><span>EARTH ONLINE · STUDY KEY</span><strong>'+t.key+'</strong><small>FLOOR · '+t.line+'</small><span class="eo-lift-fake">SAMPLE · 不具备开门功能</span></div>':'<div class="eo-lift-breakfast-sign" aria-label="虚构酒店早餐牌"><span>HOTEL BREAKFAST</span><strong>07:00 – 10:00</strong><small>'+t.line+' · 教学示例</small></div>';
  const shaft='<div class="eo-lift-shaft" aria-label="英式楼层剖面示意"><span class="eo-lift-roof" aria-hidden="true">HOTEL</span>'+floors.slice().reverse().map((f,i)=>'<div class="eo-lift-storey '+(choice===2-i?'eo-lift-active':'')+'"><b>'+f[0]+'</b><span>'+f[1]+'</span><i aria-hidden="true"></i></div>').join('')+'<div class="eo-lift-street">STREET LEVEL · 街面</div></div>';
  const controls='<div class="eo-lift-cabin" aria-label="模拟电梯操作面板"><div class="eo-lift-display" aria-live="polite">'+level+'</div><div class="eo-lift-doors '+(ok?'eo-lift-doors-open':'')+'" aria-hidden="true"><i></i><i></i></div><div class="eo-lift-keys" role="group" aria-label="选择电梯楼层">'+[2,1,0].map(i=>'<button class="'+(choice===i?(ok?'eo-lift-correct':'eo-lift-wrong'):'')+'" type="button" data-hotel-floor="'+i+'" aria-pressed="'+(choice===i)+'" aria-label="'+floors[i][1]+' '+floors[i][0]+'" '+(ok?'disabled':'')+'>'+floors[i][0]+'</button>').join('')+'</div></div>';
  let result=ok?'✓ '+t.reply:choice>=0?'你选择了 '+floors[choice][1]+'。再核对示例 '+(t.kind==='card'?'房卡':'早餐牌')+' 上的楼层。':'核对英文楼层，再按对应的电梯按钮。';
  m.innerHTML='<div class="eo-lift-step"><small>STEP '+(step+1)+'/2</small><h3 id="hotelLiftTitle" tabindex="-1" lang="en">'+t.title+'</h3><p>'+t.zh+'</p></div>'+evidence+'<div class="eo-lift-interaction">'+shaft+controls+'</div><p id="hotelLiftFeedback" role="status" aria-live="polite">'+result+'</p>'+(ok?'<div class="eo-lift-phrase"><strong lang="en">'+t.phrase+'</strong><small>'+t.phraseZh+'</small><div class="speakrow"><button type="button" class="secondary" data-hotel-lift-rate="0.92">🔊 英式范读</button><button type="button" class="secondary" data-hotel-lift-rate="0.67">慢速跟读</button></div><small class="eo-lift-audio-status" role="status">正在准备英式范读…</small></div>':'')+'<button class="primary full" type="button" id="hotelLiftNext" '+(ok?'':'disabled')+'>'+(step===1?'完成找楼层':'次日 · 去早餐厅 →')+'</button>';
  m.querySelectorAll('[data-hotel-floor]').forEach(b=>b.onclick=()=>{if(ok)return;stopOwn();choice=Number(b.dataset.hotelFloor);draw();focusLearningPart(lesson,'#hotelLiftFeedback',false,m.querySelector('#hotelLiftFeedback').textContent)});
  const phraseButtons=[...m.querySelectorAll('[data-hotel-lift-rate]')],phraseStatus=m.querySelector('.eo-lift-audio-status');
  if(phraseButtons.length){const file=clipPath(t.phrase),pack=audioCatalog().packed?.[file],ready=()=>{if(phraseStatus?.isConnected){phraseButtons.forEach(b=>b.disabled=false);phraseStatus.textContent=window.earthAudioData?.[file]?'内置英式范读已就绪':'音频未就绪，请点击重试';}};
   phraseButtons.forEach(b=>b.onclick=()=>{owns=true;listen(t.phrase,Number(b.dataset.hotelLiftRate))});
   if(file&&!window.earthAudioData?.[file]&&pack){phraseButtons.forEach(b=>b.disabled=true);loadAudioPack(pack).then(ready).catch(ready);}else ready();
  }
  m.querySelector('#hotelLiftNext').onclick=()=>{if(!ok)return;stopOwn();if(step===1)done=true;else{step++;choice=-1}draw();focusLearningPart(lesson,done?'#hotelLiftRole':'#hotelLiftTitle')};
 }
 lab.addEventListener('toggle',()=>{if(!lab.open)stopOwn()});draw();
}

// Original simplified theatre seating exercise. No actual tickets, actual seat availability or venue plan.
function mountTheatreSeatLab(after){
 const lab=document.createElement('details');lab.id='theatreSeatLab';lab.className='eo-theatre-lab';after.after(lab);
 lab.innerHTML='<summary><span aria-hidden="true" class="theatre-mark">◇</span><span><b>西区剧场 · 凭票找座</b><small>看懂楼层、排号和座号，再向引导员开口</small></span></summary><div class="theatre-lab-body"><div class="memory-label">WEST END · FIND YOUR SEAT</div><div class="theatre-seat-content"></div><p class="theatre-lab-note">原创教学座位图、练习票，无真实演出日期、票价或入场效力。剧院实际座位和无障碍通道请查 <a href="https://www.delfontmackintosh.co.uk/theatres/sondheim-theatre" target="_blank" rel="noopener noreferrer">Sondheim Theatre 官方信息</a>。</p></div>';
 const m=lab.querySelector('.theatre-seat-content'),areas=[['Stalls','池座 · 靠近舞台楼层'],['Dress Circle','第一层楼座'],['Grand Circle','更高层楼座']];
 const tasks=[{area:1,row:'B',seat:3,phrase:'Could you show me to my seat?',zh:'能告诉我座位在哪里吗？'},{area:0,row:'A',seat:2,phrase:'Is there an interval?',zh:'有中场休息吗？'}];
 let step=0,area=-1,picked='',solved=false,done=false,own=false;
 const live=b=>!!b?.isConnected&&!b.disabled&&!lesson.hidden&&lab.open&&m.contains(b)&&!b.closest('[hidden],[inert]');
 const stopOwn=()=>{if(own){own=false;stopAudio()}};
 const resetStep=()=>{area=-1;picked='';solved=false};
 function draw(){
  if(done){m.innerHTML='<div class="theatre-seat-success"><strong>✓ Enjoy the show!</strong><p>两张练习票都已找到对应座位。接下来尝试购票、问座位及中场休息的原情景对话。本练习不增加正式研学章。</p><button type="button" class="primary full" id="theatreSeatRole">继续原版情景对话 →</button><button type="button" class="secondary full" id="theatreSeatReset">重新练习</button></div>';m.querySelector('#theatreSeatRole').onclick=e=>{if(!live(e.currentTarget))return;stopOwn();startRolePlay()};m.querySelector('#theatreSeatReset').onclick=e=>{if(!live(e.currentTarget))return;stopOwn();step=0;done=false;resetStep();draw();focusLearningPart(lesson,'#theatreTicketTitle')};return}
  const t=tasks[step];
  const ticket='<div class="theatre-practice-ticket" aria-label="练习票"><div class="theatre-ticket-head"><span>THEATRE STUDY TICKET</span><span>样票 / '+(step+1)+' OF 2</span></div><strong id="theatreTicketTitle" tabindex="-1" lang="en">'+areas[t.area][0]+'</strong><div class="theatre-ticket-fields"><span>ROW <b>'+t.row+'</b><small>排</small></span><span>SEAT <b>'+t.seat+'</b><small>座</small></span></div><div class="theatre-ticket-foot">Study only · NOT VALID FOR ENTRY</div></div>';
  // Original side section, not a plan of actual seats or sightlines. Each tier matches its button.
  const section='<svg class="theatre-section-art" viewBox="0 0 116 168" aria-hidden="true" focusable="false"><defs><linearGradient id="theatreVelvet" x2="0" y2="1"><stop stop-color="#7a374b"/><stop offset="1" stop-color="#3d2231"/></linearGradient></defs><rect x="2" y="3" width="112" height="162" rx="10" fill="#3c2936"/><path d="M7 154V23Q7 9 25 9V154Z" fill="url(#theatreVelvet)"/><path d="M11 151V42M16 151V28M21 151V20" stroke="#c48369" opacity=".45"/><path d="M4 154H39L45 160H4Z" fill="#b58d58"/><text x="19" y="144" text-anchor="middle" fill="#ffedc2" font-size="8" transform="rotate(-90 19 144)">STAGE</text>'+[2,1,0].map((i,k)=>{const y=28+49*k,on=area===i,fill=on?'#a5cfad':'#e4be87',seat=on?'#326a53':'#9a5162';return '<g data-theatre-tier="'+i+'" class="'+(on?'selected':'')+'"><path d="M38 '+(y+15)+'H108V'+(y+24)+'H42Z" fill="'+fill+'"/><path d="M50 '+(y+14)+'L108 '+(y+14)+'L108 '+(y-8)+'" stroke="'+fill+'" stroke-width="1.5" fill="none" opacity=".65"/>'+[0,1,2].map(n=>'<g transform="translate('+(53+n*18)+' '+(y+3-n*4)+')"><rect x="0" y="-8" width="9" height="11" rx="2" fill="'+seat+'"/><path d="M-3 3H10V7H0Z" fill="'+seat+'" stroke="'+fill+'" stroke-width="1"/><path d="M2 7V12M8 7V12" stroke="'+fill+'" stroke-width="1.4"/></g>').join('')+'<circle cx="35" cy="'+(y+17)+'" r="3.8" fill="'+fill+'"/></g>'}).join('')+'</svg>';
  const levels='<div class="theatre-section"><div class="theatre-section-label">THE AUDITORIUM · 剧场楼层（示意）</div><div class="theatre-section-grid">'+section+'<div class="theatre-levels" role="group" aria-label="从高到低选择剧场楼层">'+[2,1,0].map(i=>'<button type="button" data-theatre-level="'+i+'" aria-pressed="'+(area===i)+'" '+(solved?'disabled':'')+'><b>'+areas[i][0]+'</b><small>'+areas[i][1]+'</small></button>').join('')+'</div></div></div>';
  const plan=area<0?'':'<div class="theatre-seat-plan" aria-label="'+areas[area][0]+' 教学座位图"><div class="theatre-ticket-reminder">样票 · '+areas[t.area][0]+' / Row '+t.row+' / Seat '+t.seat+'</div><div class="theatre-stage">STAGE · 舞台</div><div class="theatre-seat-heading" id="theatreSeatHeading" tabindex="-1">'+areas[area][0]+' · 找到 Row / Seat</div>'+['A','B'].map(r=>'<div class="theatre-row"><span class="theatre-row-number" aria-hidden="true">'+r+'</span>'+[1,2,3,4].map(n=>'<button type="button" class="theatre-chair '+(picked===r+n?(solved?'is-correct':'is-incorrect'):'')+'" data-theatre-chair="'+r+n+'" aria-label="'+areas[area][0]+' Row '+r+' Seat '+n+'" aria-pressed="'+(picked===r+n)+'" '+(solved?'disabled':'')+'><span aria-hidden="true">'+n+'</span></button>').join('')+'</div>').join('')+'<small>简化平面示意 · 并非实际座位分布</small></div>';
  let feedback=area<0?'先核对票上的楼层，再找排号与座号。':solved?'✓ '+areas[t.area][0]+' · Row '+t.row+' · Seat '+t.seat+'，找对了！':area!==t.area?'你在 '+areas[area][0]+'，请先核对票上的楼层。':picked?'排号或座号不匹配，再看样票。':'楼层正确。点击与练习票排号和座号都相同的座位。';
  m.innerHTML=ticket+levels+plan+'<p id="theatreSeatFeedback" role="status" aria-live="polite">'+feedback+'</p>'+(solved?'<div class="theatre-seat-phrase"><strong id="theatreSeatPhrase" tabindex="-1" lang="en">'+t.phrase+'</strong><small>'+t.zh+'</small><div class="speakrow"><button type="button" class="secondary" data-theatre-rate="0.92">🔊 英式范读</button><button type="button" class="secondary" data-theatre-rate="0.67">慢速跟读</button></div></div>':'')+'<button type="button" id="theatreSeatNext" class="primary full" '+(solved?'':'disabled')+'>'+(step===tasks.length-1?'完成找座':'下一张练习票 →')+'</button>';
  m.querySelectorAll('[data-theatre-level]').forEach(b=>b.onclick=()=>{if(!live(b)||solved)return;stopOwn();area=Number(b.dataset.theatreLevel);picked='';draw();focusLearningPart(lesson,area===t.area?'#theatreSeatHeading':'#theatreSeatFeedback',false,m.querySelector('#theatreSeatFeedback').textContent)});
  m.querySelectorAll('[data-theatre-chair]').forEach(b=>b.onclick=()=>{if(!live(b)||solved)return;stopOwn();picked=b.dataset.theatreChair;solved=area===t.area&&picked===t.row+t.seat;draw();focusLearningPart(lesson,solved?'#theatreSeatPhrase':'#theatreSeatFeedback',false,m.querySelector('#theatreSeatFeedback').textContent+(solved?' '+t.phrase:''))});
  m.querySelectorAll('[data-theatre-rate]').forEach(b=>b.onclick=()=>{if(!live(b))return;own=true;listen(t.phrase,Number(b.dataset.theatreRate))});
  m.querySelector('#theatreSeatNext').onclick=e=>{if(!live(e.currentTarget)||!solved)return;stopOwn();if(step===tasks.length-1)done=true;else{step++;resetStep()}draw();focusLearningPart(lesson,done?'#theatreSeatRole':'#theatreTicketTitle')};
 }
 lab.addEventListener('toggle',()=>{if(lab.isConnected&&!lesson.hidden&&!lab.open)stopOwn()});draw();
}
// Optional hands-on baggage reclaim rehearsal. Fictional tags only; no real flight or data.
function mountBaggageLab(after){
 const lab=document.createElement('details');lab.className='baggage-lab';lab.id='baggageLab';
 lab.innerHTML='<summary><b>🧳 行李提取实战</b><small>读屏幕 · 核对行李牌 · 开口求助</small></summary><div class="baggage-lab-body"></div>';
 after.after(lab);const mount=lab.querySelector('.baggage-lab-body');
 const currentLab=()=>lab.isConnected&&!lesson.hidden&&body.contains(lab),live=b=>currentLab()&&lab.open&&b.isConnected&&mount.contains(b)&&!b.disabled&&!b.closest('[hidden],[inert]')&&b.getClientRects().length>0;
 const tasks=[
 {title:'Find your belt · 找转盘',prompt:'你的教学航班是 STUDY A。先读到达屏，再选对应的转盘。',visual:'<div class="bag-arrivals"><b>ARRIVALS · BAGGAGE</b><small>FLIGHT / BELT · 示例</small><div><span>STUDY B</span><strong>2</strong></div><div><span>STUDY A</span><strong>5</strong></div><div><span>STUDY C</span><strong>8</strong></div></div>',choices:['Belt 2','Belt 5','Belt 8'],a:1,reply:'你找到了五号转盘。真实机场以当时到达屏为准。',phrase:'Follow the signs to carousel five.'},
 {title:'Check the tag · 核对行李牌',prompt:'你的示例行李牌是 EO-52。不要只凭颜色拿行李，核对牌号。',visual:'<div class="bag-claim"><span>BAGGAGE CLAIM TAG · 示例</span><div class="eo-claim-main"><b>EO-52</b><span>STUDY A<br><small>FLIGHT</small></span></div><div class="eo-claim-stub" aria-hidden="true"><i></i><span>KEEP THIS TAG</span></div></div>',choices:['Blue suitcase · EO-25','Red suitcase · EO-82','Blue suitcase · EO-52'],a:2,reply:'牌号一致。实际提取行李还要确认属于你。'},
 {title:'Ask for help · 行李没到',prompt:'另一件托运行李没有出现。离开提取大厅前，找航空公司服务人员。你该怎么说？',visual:'<div class="bag-desk"><span aria-hidden="true">i</span><div><b>BAGGAGE ENQUIRIES</b><small>航空公司行李服务台 · 示例</small></div></div>',choices:['My coffee is cold.','My suitcase hasn’t arrived.','Where is the museum?'],a:1,reply:'做得好！工作人员可能要求查看行李牌；保留凭证，向航空公司报告。',phrase:'My suitcase hasn’t arrived.'}
 ];let step=0,selected=null,done=false,activated=false,own=false;
 const stopOwn=()=>{if(own){own=false;stopAudio()}};
 const bagIcon=(color)=>'<svg viewBox="0 0 52 58" aria-hidden="true" width="39" height="44"><path d="M19 10V5Q26 1 33 5V10" fill="none" stroke="#263d45" stroke-width="4"/><rect x="5" y="10" width="42" height="43" rx="6" fill="'+color+'" stroke="#34464c" stroke-width="2"/><path d="M17 16v30M26 16v30M35 16v30" stroke="#e9e5cb" stroke-opacity=".6" stroke-width="2"/><rect x="32" y="17" width="12" height="9" rx="1" fill="#f2dfac"/><circle cx="13" cy="54" r="3" fill="#293a3e"/><circle cx="39" cy="54" r="3" fill="#293a3e"/></svg>';
 function render(){
  const t=tasks[step],solved=selected===t.a;
  if(done){mount.innerHTML='<div class="bag-lab-complete"><b>✓ Ready to reclaim your bags!</b><p>你完成了读屏、验签、问工作人员三项实战。此练习不另计正式印章。真实航班信息、行李与申报由本人或家长按现场指示确认。</p><a class="video-resource-link" href="https://www.heathrow.com/arrivals/baggage-reclaim" target="_blank" rel="noopener noreferrer">Heathrow 官方行李提取指南 ↗</a><button type="button" class="primary full" id="bagRole">进入本课情景对话</button><button type="button" class="secondary full" id="bagRestart">重新练习</button></div>';const role=mount.querySelector('#bagRole'),restart=mount.querySelector('#bagRestart');role.onclick=()=>{if(!live(role))return;stopOwn();startRolePlay()};restart.onclick=()=>{if(!live(restart))return;stopOwn();step=0;selected=null;done=false;render();focusLearningPart(lesson,'#bagTitle')};return}
  mount.innerHTML='<div class="bag-step">实战 '+(step+1)+'/3 · 不计正式印章</div><h3 id="bagTitle" tabindex="-1">'+t.title+'</h3><p>'+t.prompt+'</p>'+t.visual+'<div class="bag-options">'+t.choices.map((c,i)=>'<button class="option bag-choice '+(selected===i?(solved?'bag-correct':'bag-wrong'):'')+'" type="button" data-bag-answer="'+i+'" '+(solved?'disabled':'')+'>'+(step===1?bagIcon(i===1?'#9d5147':'#3e7380'):'')+'<span>'+c+'</span></button>').join('')+'</div><p id="bagFeedback" role="status">'+(solved?'✓ '+t.reply:selected!==null?'再核对一下提示和英文。':'请选择。')+'</p>'+(solved&&t.phrase?'<div class="bag-listen"><button class="secondary" id="bagNormal">🔊 正常范读</button><button class="secondary" id="bagSlow">慢速跟读</button></div><p class="bag-phrase">'+t.phrase+'</p>':'')+'<button type="button" class="primary full" id="bagNext" '+(solved?'':'disabled')+'>'+(step===2?'完成实战':'下一步')+'</button>';
  mount.querySelectorAll('[data-bag-answer]').forEach(b=>b.onclick=()=>{if(!live(b)||solved)return;stopOwn();selected=+b.dataset.bagAnswer;render();focusLearningPart(lesson,'#bagFeedback');});
  for(const [sel,rate] of [['#bagNormal',.92],['#bagSlow',.67]]){const b=mount.querySelector(sel);if(b)b.onclick=()=>{if(!live(b)||!solved)return;own=true;listen(t.phrase,rate)}}
  const next=mount.querySelector('#bagNext');next.onclick=()=>{if(!live(next)||!solved)return;stopOwn();if(step===2)done=true;else{step++;selected=null}render();focusLearningPart(lesson,done?'#bagRole':'#bagTitle')};
 }
 lab.addEventListener('toggle',()=>{if(!currentLab())return;if(!lab.open){stopOwn();return}if(!activated){activated=true;render()}});
}
// A local, illustrative bascule model: no controls for the actual bridge.
function mountBasculeLab(after){
 const lab=document.createElement('details');lab.className='eo-bascule-lab';lab.id='basculeLab';
 const tower=(x)=>'<g transform="translate('+x+' 0)"><path d="M-28 178H28L43 164V87L28 78H-28Z" fill="#998d77" stroke="#d2c5a4" stroke-width="1.7"/><path d="M-28 178V78H28V178Z" fill="url(#eoTowerStone)" stroke="#e4d5b4" stroke-width="1.5"/><path d="M-29 154h58v9h-58zM-29 112h58v5h-58z" fill="#b1a081" stroke="#e2d0a8" stroke-width="1"/><path d="M-18 178v-31q18-28 36 0v31" fill="#536f75" stroke="#a9987a" stroke-width="3"/>'+[-17,0,17].map(i=>'<path d="M'+(i-4)+' 100V85q4 -7 8 0v15z" fill="#57808c" stroke="#daccac" stroke-width="1.5"/>').join('')+'<path d="M-34 78h68v12h-68z" fill="#c2b394" stroke="#e2d0af" stroke-width="2"/><path d="M-31 77 0 39 31 77Z" fill="#4d6870" stroke="#9eada5" stroke-width="1.5"/><path d="M0 42V26M-24 79V50l6-10 6 10v29M12 79V50l6-10 6 10v29" fill="#ac9b7c" stroke="#e1cb9d" stroke-width="3"/><path d="M-14 64l14-17 14 17" stroke="#b6c3b7" fill="none" stroke-width="1.5"/><path d="M-36 178h72l9-10v18H-36Z" fill="#817e73" stroke="#b9b7a2" stroke-width="1.5"/>'+[123,135,146,169].map(y=>'<path d="M-26 '+y+'H26M-8 '+(y-9)+'v9M13 '+y+'v8" fill="none" stroke="#a59377" opacity=".68" stroke-width="1"/>').join('')+'</g>';
 const leaf=(x,sign)=>'<g class="eo-bridge-leaf" data-side="'+sign+'" transform="translate('+x+' 175)"><g data-pivot="'+sign+'"><path d="M0 0H'+(sign*84)+'L'+(sign*100)+' -9H'+(sign*16)+'Z" fill="#82939a" stroke="#314b52" stroke-width="1.5"/><path d="M0 0H'+(sign*84)+'V7H0Z" fill="#65757a" stroke="#344c55" stroke-width="1.2"/><path d="M0 -6H'+(sign*84)+'" stroke="#f2deac" stroke-dasharray="8 6" stroke-width="2"/><path d="M0 -11H'+(sign*84)+'M0 -11V-1'+[21,42,63,84].map(d=>'M'+(d*sign)+' -11v10').join('')+'" stroke="#2e667e" stroke-width="2.3" fill="none" stroke-linecap="round"/><path d="M0 7l'+(sign*35)+' 12 '+(sign*25)+' -12" fill="#426a79" stroke="#9cb1b8" stroke-width="1"/></g></g>';
 lab.innerHTML='<summary><span class="eo-bascule-icon" aria-hidden="true">↗</span><span><b>伦敦塔桥 · 开桥实验</b><small>升起桥面、让船通行，再开口问路</small></span></summary><div class="eo-bascule-body"><div class="eo-bascule-kicker">TOWER BRIDGE · ENGINEERING / ENGLISH</div><h3>Why does the bridge open?</h3><p>两扇桥面像跷跷板一样绕支点抬起，让船只从中间通过。试试这个原创简化模型。</p><figure class="eo-bascule-stage" data-phase="0"><div class="eo-bascule-visual"><svg viewBox="0 0 420 300" role="img" aria-label="伦敦塔桥模型，两座塔楼、上层步道、双扇开启桥面和泰晤士河上的小船"><defs><linearGradient id="eoBridgeSky" x2="0" y2="1"><stop stop-color="#9fb9b8"/><stop offset="1" stop-color="#e6dbc2"/></linearGradient><linearGradient id="eoBridgeWater" x2=".1" y2="1"><stop stop-color="#779ba0"/><stop offset="1" stop-color="#3f717e"/></linearGradient><linearGradient id="eoTowerStone"><stop stop-color="#c4b497"/><stop offset=".60" stop-color="#e7d6b5"/><stop offset="1" stop-color="#a99a81"/></linearGradient></defs><rect width="420" height="300" rx="12" fill="url(#eoBridgeSky)"/><g fill="#eef0d9" opacity=".75"><ellipse cx="76" cy="42" rx="39" ry="10"/><ellipse cx="99" cy="40" rx="21" ry="12"/><ellipse cx="318" cy="30" rx="42" ry="10"/></g><path d="M0 133L54 130 77 160 0 191Z" fill="#889885"/><path d="M420 132L363 131 344 158 420 190Z" fill="#889885"/><path d="M178 125H242L354 166 420 212V300H0v-88l66-46Z" fill="url(#eoBridgeWater)"/><g stroke="#acc9c0" opacity=".42" fill="none" stroke-width="2"><path d="M13 226q32 -4 62 0t67 0M270 220q43 -5 73 1t66 0M42 274q54 -6 105 1M276 278q63 -8 105 0M135 244q12 -3 24 0m83 4q14 -3 30 0"/></g><path d="M0 175H120l16-9H16Z M300 175H420L404 166H316Z" fill="#778d93" stroke="#344c55" stroke-width="1.5"/><path d="M0 175H126v8H0zM294 175h126v8H294z" fill="#5e7679" stroke="#344c55" stroke-width="1.5"/><g stroke="#3b7188" stroke-width="4" fill="none"><path d="M0 176Q52 166 84 95M420 176Q368 166 336 95"/><path d="M24 169v-5m27 0v-17m25 9v-39M396 169v-5m-27 0v-17m-25 9v-39" stroke-width="2"/></g><path d="M93 98h234v21H93z" fill="#438198" stroke="#365966" stroke-width="2"/><path d="M105 102H315V115H105Z" fill="#bdd3cd" stroke="#356e85" stroke-width="2"/>'+Array.from({length:12},(_,i)=>'<path d="M'+(105+i*17.5)+' 102l17.5 13m0 -13l-17.5 13" stroke="#4c8192" stroke-width="1.4"/>').join('')+'<g data-boat="true" transform="translate(210 241)"><ellipse cy="16" rx="39" ry="8" fill="#233f42" opacity=".25"/><path d="M-34 1H34L19 18H-19Z" fill="#94634f" stroke="#e2ccb0" stroke-width="2"/><path d="M-22 1V-13H20V1Z" fill="#e1d7bb" stroke="#786c56" stroke-width="1.5"/><path d="M-14 -10h10v8H-14zM3 -10h10v8H3z" fill="#577d85"/><path d="M0 -13V-28m0 0 12 7H0" stroke="#f0dcad" fill="#b6654c" stroke-width="2"/></g>'+leaf(126,1)+leaf(294,-1)+tower(86)+tower(334)+'<g fill="#f3d79d" stroke="#315c66" stroke-width="2"><circle cx="126" cy="175" r="5"/><circle cx="294" cy="175" r="5"/></g></svg><button type="button" class="eo-bascule-touch" data-bridge-touch aria-label="抬起桥面 · Raise">↑</button></div><figcaption><span data-bridge-touch-hint>点桥面上的箭头 · Raise</span><br>示意模型 · 两个支点 / 双扇开启 · 非真实调度</figcaption></figure><div class="eo-bascule-status" role="status" aria-live="polite"><small></small><strong lang="en"></strong><p></p></div><div class="eo-bascule-actions" role="group" aria-label="桥梁原理操作"><button type="button" data-bridge-action="raise">1 · Raise 抬起</button><button type="button" data-bridge-action="pass">2 · Pass 通船</button><button type="button" data-bridge-action="lower">3 · Lower 放下</button></div><div class="eo-bascule-reading" hidden><h4>Can we walk across the bridge?</h4><p>现在桥面已放下，试着向工作人员询问是否可以过桥。实际以现场交通指示为准。</p><div class="speakrow"><button class="secondary" type="button" data-bridge-listen="0.92">🔊 英式范读</button><button class="secondary" type="button" data-bridge-listen="0.67">慢速跟读</button></div><button type="button" class="primary full" data-bridge-role>进入原版塔桥对话 →</button></div><button type="button" class="secondary full" data-bridge-reset>重新观察</button><p class="eo-bascule-note">学习桥梁原理，不增加正式研学章。<a href="https://www.towerbridge.org.uk/stories/how-does-tower-bridge-work" target="_blank" rel="noopener noreferrer">Tower Bridge 官方原理介绍 ↗</a></p></div>';
 after.after(lab);
 let step=0,ownAudio=false,busy=false,transitionToken=0,lessonPhrase='Can we walk across the bridge?';
 const $=s=>lab.querySelector(s),stage=$('.eo-bascule-stage'),status=$('.eo-bascule-status'),buttons=[...lab.querySelectorAll('[data-bridge-action]')],reading=$('.eo-bascule-reading'),boat=$('[data-boat]'),touch=$('[data-bridge-touch]'),touchHint=$('[data-bridge-touch-hint]');
 const states=[
 ['01 / 04 · APPROACH','A boat is approaching.','船来了。观察桥面中央的接缝和两侧支点。'],
 ['02 / 04 · LIFTED','The two bascules are raised.','两个桥面沿各自支点抬起，中央出现通行空间。'],
 ['03 / 04 · PASSED','The boat has passed through.','船已通过。观察上层步道仍然保持不动。'],
 ['04 / 04 · CLOSED','The bascules are lowered again.','桥面复位，连成道路。可以练习询问是否允许过桥。']
 ];

 function stopOwn(){if(ownAudio){ownAudio=false;stopAudio()}}
 function draw(){
  let raised=step===1||step===2;
  stage.dataset.phase=String(step);stage.setAttribute('aria-busy',String(busy));for(const x of stage.querySelectorAll('[data-pivot]')){const sign=Number(x.dataset.pivot);x.style.transform='rotate('+(raised?(-sign*68):0)+'deg)';}
  boat.style.transform=step>=2?'translate(210px,150px) scale(.66)':'translate(210px,241px) scale(1)';
  status.querySelector('small').textContent=states[step][0];status.querySelector('strong').textContent=states[step][1];status.querySelector('p').textContent=states[step][2];
  buttons.forEach((b,i)=>{b.disabled=busy||i!==step;b.classList.toggle('is-complete',i<step);b.setAttribute('aria-label',b.textContent+(i<step?' · 已完成':''))});
  reading.hidden=step!==3||busy;
  const prompts=[['↑','抬起桥面 · Raise','点桥面上的箭头 · Raise'],['→','让船通行 · Pass','点小船旁的箭头 · Pass'],['↓','放下桥面 · Lower','点抬起桥面旁的箭头 · Lower'],['','已完成','✓ 桥面复位 · Bridge closed']];
  touch.hidden=step===3;touch.disabled=busy||step===3;touch.textContent=prompts[step][0];touch.setAttribute('aria-label',prompts[step][1]);touchHint.textContent=busy?'观察模型移动…':prompts[step][2];
 }
 function advance(i,fromVisual=false){if(busy||step!==i||i>=3)return;const originFocus=document.activeElement;stopOwn();step++;const token=++transitionToken;busy=!matchMedia('(prefers-reduced-motion: reduce)').matches;draw();
 const settle=()=>{if(token!==transitionToken||!lab.isConnected)return;busy=false;draw();if(lab.open&&!lesson.hidden&&(!document.activeElement||document.activeElement===document.body||lab.contains(document.activeElement)||(fromVisual&&document.activeElement===originFocus))){const dest=(fromVisual&&step<3?touch:buttons[step])||$('[data-bridge-listen]');if(fromVisual&&step<3&&dest===touch){focusLearningPart(lesson,'#basculeLab [data-bridge-touch]')}else dest?.focus({preventScroll:true})}};
 if(busy)setTimeout(settle,850);else settle();}
 buttons.forEach((b,i)=>b.onclick=()=>advance(i));touch.onclick=()=>advance(step,true);
 $('[data-bridge-reset]').onclick=()=>{stopOwn();transitionToken++;busy=false;step=0;draw();buttons[0].focus({preventScroll:true})};
 lab.querySelectorAll('[data-bridge-listen]').forEach(b=>b.onclick=()=>{if(step===3){ownAudio=true;listen(lessonPhrase,Number(b.dataset.bridgeListen));}});
 $('[data-bridge-role]').onclick=()=>{if(step===3&&current==='towerbridge'&&phase==='demo'){stopOwn();startRolePlay()}};
 lab.addEventListener('toggle',()=>{if(!lab.open)stopOwn()});draw();
}

function renderLesson(){const l=lessons[current];if(!l)return;let h=phaseTabs();
if(phase==='demo'){
h+=(mission[current]?'<div class="mission"><small>'+mission[current][0]+'</small><b>'+mission[current][1]+'</b></div>':'')+officialMemory(current)+contextVideos(current)+hotelBreakfastCard(current)+ (current==='rental'?'<section class="memory-card"><small>BRITISH ENGLISH · 英式用词</small><p>英国常用 <b>hire car</b>（租来的车）与 <b>car hire</b>（租车服务）。rental car 同样能被理解；本课已有范读使用 rental car。试着自读英式表达：I’ve booked a hire car.（文字拓展，暂未配音）</p></section>':'')+pronunciationEntry(current)+(['landmarks','towerbridge'].includes(current)?checkinPanel(current):'')+interactiveReceipt(current)+(followScenes[current]?'<div class="scene-links"><small>继续进入关联微场景</small>'+followScenes[current].map(([id,txt])=>'<button class="secondary" data-scene-jump="'+id+'">'+txt+'</button>').join('')+'</div>':'')+'<p class="goal">'+l.goal+'</p><div class="sectionlabel">核心词汇 · tap to listen</div>'+l.words.map((w,i)=>'<div class="vocab"><button class="speak" data-v="'+i+'" aria-label="'+(w[2]?'听例句：'+w[2]:'听词汇：'+w[0])+'">🔊</button><div><b>'+w[0]+'</b><span class="muted">'+w[1]+'</span>'+(w[2]?'<br><span class="muted">例句：'+w[2]+'</span>':'')+'</div></div>').join('')+'<div class="sectionlabel">完整对话示范 · British English</div><p id="audioStatus" role="status" class="audio-status">内置英式 MP3 · 无需依赖手机朗读</p><div class="speakrow"><button id="demoPlay" class="primary">▶ 播放整段对话</button><button id="demoSlow" class="secondary">慢速播放</button><button id="stop" class="secondary">停止</button></div>'+l.demo.map((line,i)=>'<div class="dialogue-line '+(line[0]==='You'?'you':'')+'" id="line'+i+'"><div class="role">'+line[0]+'</div><div><strong>'+line[1]+'</strong><small>'+line[2]+'</small></div><button class="speak" data-d="'+i+'">🔊</button></div>').join('')+'<button class="primary bottom" id="next">开始跟读</button>'+holidayPhrase(current);
body.innerHTML=h;bindExtras(current);if(current==='airporttrain')mountAirportRoute();if(current==='readingroom')window.EarthReadingFocus?.mount(body,lesson,stopAudio);const explore=document.createElement('button');explore.className='secondary full';explore.textContent='先在 3D 场景中漫游';explore.onclick=closeLesson;body.prepend(explore);const rp=document.createElement('button');rp.className='primary full roleplay-entry';rp.id='rolePlayStart';rp.innerHTML='<b>🎭 情景对话 · 轮到你开口</b><small>先说自己的答案，再听英式范句 · '+roleTurns(current).length+'轮</small>';rp.onclick=startRolePlay;body.prepend(rp);
const quick=document.createElement('button');
quick.id='quickRepeat';quick.className='secondary full';quick.textContent='开始跟读 · 逐句练习';
quick.onclick=()=>body.querySelector('#next').click();
rp.after(quick);if(current==='towerbridge')mountBasculeLab(quick);if(current==='baggage')mountBaggageLab(quick);if(current==='theatre')mountTheatreSeatLab(quick);if(current==='hotel')mountHotelLiftLab(quick);if(current==='speedys')mountSpeedysTrayLab(quick);if(current==='punting')mountPuntBookingLab(quick);if(current==='museum'){window.EarthMuseumObject?.mount(body,()=>{if(current==='museum'&&phase==='demo')startRolePlay()});const lab=body.querySelector('[data-eo-museum-lab]');if(lab)quick.after(lab);}if(current==='rail'){const coach=window.EarthRailCoach?.mount(body,()=>{if(current==='rail'&&phase==='demo')startRolePlay()});if(coach)quick.after(coach);}if(references[current]){const a=document.createElement('a');a.href=references[current][1];a.target='_blank';a.rel='noopener noreferrer';a.className='ref';a.textContent='官方参照：'+references[current][0];body.append(a)}body.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>listen(l.words[+b.dataset.v][2]||l.words[+b.dataset.v][0]));body.querySelectorAll('[data-d]').forEach(b=>{const line=l.demo[+b.dataset.d][1];b.setAttribute('aria-label','听对话：'+line);b.onclick=()=>listen(line)});document.querySelector('#demoPlay').onclick=()=>playDemo(.92);document.querySelector('#demoSlow').onclick=()=>playDemo(.68);document.querySelector('#stop').onclick=()=>{stopAudio();audioState('已停止 · 点击播放')};document.querySelector('#next').onclick=()=>{stopAudio();phase='repeat';stepIndex=0;renderLesson();focusLessonStep()};
}else if(phase==='repeat'){
let lines=l.demo.filter(line=>line[0]==='You'),line=lines[stepIndex];h+='<p class="goal">先听，再大声跟着说。慢一点也没关系，不评分发音。</p><div class="step">'+lines.map((x,i)=>'<i class="'+(i<=stepIndex?'current':'')+'"></i>').join('')+'</div><div class="practicecard"><small>第 '+(stepIndex+1)+' / '+lines.length+' 句</small><h3>'+line[1]+'</h3><p>'+line[2]+'</p></div><p id="audioStatus" role="status" class="audio-status">选择正常或慢速播放 · 录音仅供自我回听</p><div class="speakrow"><button id="normal" class="secondary">🔊 正常速度</button><button id="slow" class="secondary">🐢 慢速跟读</button><button id="record" class="secondary">● 开始录音</button></div><audio controls id="recorded" hidden></audio><p class="muted">先听标准范读，再录音并回放对照。录音保留在本次页面内，不上传；当前不自动检测、评分或纠正发音。</p><button class="primary bottom" id="next">'+(stepIndex===lines.length-1?'我读完了，开始情境互动':'我读完了，下一句')+'</button><button id="back" class="secondary full">返回完整示范</button><button id="roleSwitch" class="secondary full">切换到情景对话挑战</button>';
body.innerHTML=h;document.querySelector('#normal').onclick=()=>listen(line[1]);document.querySelector('#slow').onclick=()=>listen(line[1],.66);document.querySelector('#record').onclick=e=>recordPractice(e.currentTarget);const switchRole=body.querySelector('#roleSwitch');
switchRole.onclick=startRolePlay;
body.querySelector('.phases').after(switchRole);document.querySelector('#back').onclick=()=>{clearRecord();stopAudio();phase='demo';renderLesson();focusLessonStep()};document.querySelector('#next').onclick=()=>{clearRecord();stopAudio();if(++stepIndex>=lines.length){stepIndex=0;phase='quiz';selected=null;}renderLesson();focusLessonStep()};
}else if(phase==='quiz'){
let q=l.quiz[stepIndex];h+='<div class="step">'+l.quiz.map((x,i)=>'<i class="'+(i<=stepIndex?'current':'')+'"></i>').join('')+'</div><p class="goal">情境 '+(stepIndex+1)+' / '+l.quiz.length+'：'+q.zh+'</p><div class="bubble">'+q.q+' <button id="sayQ" class="speak" aria-label="听英文题目">🔊</button></div><div class="sectionlabel">你会怎么回答？先说出口，再选择</div>'+q.opts.map((x,i)=>'<button class="option '+(selected!==null?(i===q.a?'correct':i===selected?'incorrect':''):'')+'" data-opt="'+i+'" '+(selected!==null?'disabled':'')+'>'+x+'</button>').join('');if(selected!==null){h+='<div class="feedback" role="group" tabindex="-1">'+(selected===q.a?'✅ 很好！':'再练一下，正确回答是：')+'<b>'+q.opts[q.a]+'</b><br>'+q.note+'</div><button class="secondary" id="sayAnswer">'+(quizAudio(q)===q.q?'🔊 听英文题目':'🔊 听正确回答')+'</button><button class="primary bottom" id="next">'+(stepIndex===l.quiz.length-1?'完成任务':'下一题')+'</button>'}
body.innerHTML=h;document.querySelector('#sayQ').onclick=()=>listen(q.q);body.querySelectorAll('[data-opt]').forEach(b=>b.onclick=()=>{if(selected!==null)return;selected=Number(b.dataset.opt);if(selected===q.a)correctCount++;renderLesson();focusLearningPart(lesson,'.feedback',false,body.querySelector('.feedback')?.innerText||'');listen(quizAudio(q))});if(selected!==null){document.querySelector('#sayAnswer').onclick=()=>listen(quizAudio(q));document.querySelector('#next').onclick=()=>{if(selected===null)return;stopAudio();selected=null;if(++stepIndex>=l.quiz.length){phase='done';if(correctCount===l.quiz.length){stampMission(current);state()}}renderLesson();focusLessonStep()}}
}else{const next=nextUnfinished();let pass=correctCount===l.quiz.length;h+='<div class="stamp-result">'+(pass?stampMark(current,true):'<div class="stamp">↻</div>')+'</div><h3 class="complete">'+(pass?(current==='christmas'?'Magic badge unlocked!':current==='landmarks'?'Textbook badge unlocked!':'Study stamp unlocked!'):'Try once more!')+'</h3><p class="goal center">'+(pass?'你获得了「'+l.zh+'」印章。':'全部答对即可获得「'+l.zh+'」印章。')+'<br>答对 '+correctCount+'/'+l.quiz.length+' 道情境题。<br>真实情境中能自己说出来，比拿满分更重要。</p><button class="secondary full" id="viewStamp">查看我的研学手册</button><button class="primary bottom" id="next">'+(pass?(passCount()===missionTotal?'领取研学证书':next?'下一站 · '+lessons[next].zh:'查看研学手册'):'重做情境题（第 3 步）')+'</button><button class="secondary full" id="again">回看示范（第 1 步）</button>';body.innerHTML=h;document.querySelector('#viewStamp').onclick=showPassport;document.querySelector('#next').onclick=()=>{if(!pass){stopAudio();clearRecord();stepIndex=0;correctCount=0;selected=null;phase='quiz';renderLesson();focusLessonStep()}else if(passCount()===missionTotal){showPassport()}else if(next){goTo(next);openLesson(next)}else showPassport()};document.querySelector('#again').onclick=()=>openLesson(current)}
appendPaperReturn();if(phase==='done'&&paperJourney===current&&['landmarks','towerbridge','hiking'].includes(current)&&correctCount===l.quiz.length&&window.EarthPaperSouvenir){const create=document.createElement('button');create.type='button';create.className='secondary full eo-paper-complete-create';create.id='paperCompleteCreate';create.textContent='✂ 创作本地标的纸艺明信片';create.onclick=()=>openPaperWorkshop(current);body.querySelector('#returnPaperBook')?.after(create)}guardFormalControls('#rolePlayStart,#quickRepeat,#next,#back,#roleSwitch,#normal,#slow,#record,#sayQ,#sayAnswer,[data-opt],[data-v],[data-d],#demoPlay,#demoSlow,#stop,#viewStamp,#again,#returnPaperBook,#paperCompleteCreate');window.syncSceneRail?.()
}

// Original literature trail: contextual language, verified facts, fixed embedded audio.
// Optional Cambridge field study: real place references, original visual models and English practice.
// None of these three activities affects the 26 official stamps or local learner profile.
// Original pronunciation practice, based on common English rhythm and weak forms.
// Uses only the site's existing recordings, not BBC recordings or transcripts.
// Curated external study links; do not embed, preload, mirror or copy any video.
// Titles/uploader names were checked at the public Bilibili pages. Authorisation from original owners is not asserted.
const studyVideos={
 hotel:{title:'酒店英语：跟 Jay 学入住到早餐',publisher:'NativeFlow',url:'https://www.bilibili.com/video/BV1LyySzaEVn/',focus:'观察入住、房卡、电梯与自助早餐的表达。视频拍摄于上海酒店，相关英式表达同样适合在英国使用。',practice:'先听地点和时间表达；回到本站练 Is breakfast included? 与 What time is breakfast?。'},
 pronunciation:{title:'BBC 音标主题 · 92 集 B站汇编',publisher:'TED官方英语（B站第三方账号，并非 BBC 官方发布）',url:'https://www.bilibili.com/video/BV1gFtKzREa3/',focus:'从合集中第11个分P认识 /ə/，再练本站弱读与重音。该汇编页面标注 YouTube 来源，原权利人授权未核实。',practice:'听一个音，不要求一次看完整个合集。回来比较 Can I pay by card? 的轻重节奏。'},
 dining:{title:'如何用英语点餐 · English on Simmer / 英语慢煮',publisher:'恰恰英语猫',url:'https://www.bilibili.com/video/BV1wLzpYzEy1/',focus:'听听餐厅情境中如何开口、选择食物、询价与结账。站外页面明确禁止未经授权转载。',practice:'回来在站内用自己的话选一道菜，练 Could I have the fish and chips, please? 与 Could I have the bill, please?。'}
};
function studyVideoCard(k){const t=studyVideos[k];if(!t)return '';return `<article class="video-card" data-video-card="${k}"><div class="memory-label">OPTIONAL · 外链选学</div><h3>${t.title}</h3><p class="video-source">B站发布者：${t.publisher}</p><p>${t.focus}</p><p><b>回站内练：</b>${t.practice}</p><a class="video-link" data-video-link="${k}" href="${t.url}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">▶ 打开 B站原页面 ↗</a>${k==='pronunciation'?'<p><a class="video-resource-link" href="https://www.bilibili.com/video/BV1gFtKzREa3/?p=11" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">建议从第11集 /ə/ 开始</a></p><p><a class="video-resource-link" href="https://downloads.bbc.co.uk/learningenglish/towardsadvanced/unit_6/bbc_tims_pron_wkshp_schwa.pdf" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">BBC 官方 /ə/ 发音学习资料（原站）</a></p>':''}<small>站外推荐，本站仅提供链接，不转载、不嵌入；视频为选学，未成年人建议家长选择，无需购买付费资料。</small></article>`;}
function contextVideos(id){const key=id==='hotel'?'hotel':['restaurant','cafe','speedys'].includes(id)?'dining':null;return key?`<details class="video-details"><summary>🎬 站外视频拓展 · ${key==='hotel'?'入住与早餐':'餐厅点餐'}</summary>${studyVideoCard(key)}</details>`:''}
// Official links are freely accessible at the source; no material copied or sold.
const officialStudy={
 cambridgeTour:{title:'剑桥大学 · 360° 校园与学院',source:'University of Cambridge',url:'https://www.virtualtour.study.cam.ac.uk/',focus:'浏览学院、住宿、学科和校园设施。选一个庭院或图书馆观察，不必看完整站。',practice:'用英文介绍你最想去的学院：I would like to visit this college because …',scene:'cambridgecollege',button:'进入剑桥学院英语练习'},
 cambridgeEnglish:{title:'剑桥英语 · 分级口语与听读练习',source:'Cambridge English',url:'https://www.cambridgeenglish.org/learning-english/activities-for-learners/',focus:'官方练习依据英语能力、技能和时间筛选。初学可选 A1–A2，进阶可选 B1–B2；挑选适合自己的5分钟任务。',practice:'完成一项适合自己的口语或发音任务，再回站内跟读。',scene:'pronunciation',button:'进入英式发音练习'},
 parliament:{title:'伦敦大本钟 · 历史、建筑与导览',source:'UK Parliament',url:'https://www.parliament.uk/bigben/',focus:'从英国议会官网认识时钟、塔楼的历史、修复与参观信息。留意 Big Ben 与 Elizabeth Tower 的不同称呼。',practice:'用两句英文介绍伦敦地标：This is … It is famous for …',scene:'landmarks',button:'进入课本地标打卡'},
 travelPrep:{title:'英国旅游出发前 · 官方签证信息导航',source:'GOV.UK',url:'https://www.gov.uk/check-uk-visa',extra:'https://www.gov.uk/standard-visitor',focus:'自行通过英国政府检查器了解需要查阅的入境类别，并阅读官方出发准备信息。具体要求、费用、材料及时间以最新官方页面为准；复杂个案请咨询受监管的专业人士。',practice:'完成行前准备后，在本站练习回答访问目的和停留时间。课程不是签证申请或审批依据。',scene:'immigration',button:'进入希思罗入境英语练习',skill:'skills/uk-visitor-diy-v1.zip',skillTitle:'免费下载 · 英国签证 DIY 官方信息导航 Skill V1.0'},
 summerSchool:{title:'伦敦与剑桥 · 访校 / 夏校准备工具箱',source:'University of Cambridge / Downing College / Imperial / Oxford Saïd / UCL',url:'https://www.cam.ac.uk/about-the-university/visiting-the-university',focus:'自主校园参访与正式暑期课程是两件事。以下用虚构年龄示例练习查年龄、主办方、英语与学术要求、全程费用和真实年份。低龄孩子也能先学英语、看地标，完全不必报昂贵夏校。',extraLinks:[['Cambridge PACE 成人夏校','https://www.pace.cam.ac.uk/course-type/international-summer-programme'],['UCL 官方夏校','https://www.ucl.ac.uk/study/prospective-students/summer-school'],['Imperial 青少年 Global Summer School','https://www.imperial.ac.uk/lifelong-learning/for-individuals/global-summer-experiences/global-summer-school/'],['UCL 自主访校','https://www.ucl.ac.uk/about/campuses-and-facilities/tours-and-visits']],practice:'用英文介绍自己想研究的学科，练习礼貌询问参访开放与报名要求。',scene:'cambridgecollege',button:'进入剑桥学院英语练习',skill:'skills/uk-study-trip-planner-v1.zip',skillTitle:'免费下载 · 伦敦剑桥访校与夏校 Skill V1.0'}
};
// Family information exercise, not an eligibility checker. Examples are not saved, sent or personal inputs.
const summerExamples={
 child:{title:'12岁示例 · 校园探索',intro:'不必等到能报夏校。先和家长看校园、博物馆和真实地标，也可免费先做线上观察。下面三项青少年住宿课程的年龄门槛不适用于这个示例。',programs:['visit']},
 teen15:{title:'15岁示例 · 先看主办方与学科',intro:'以下两个青少年项目可作为资料查询起点；仍须核实际年龄日期、英语和个人资格，不能只看年龄就认为录取。',programs:['downing','oxford']},
 teen17:{title:'16–17岁示例 · 对比三种学术方向',intro:'比较学院探索、STEM 与商业领导力。三例均须符合各项目独立要求；请家长判断是否值得投入，并核所有额外费用。',programs:['downing','imperial','oxford']},
 adult:{title:'18岁及以上示例 · 成人课程',intro:'成人可查剑桥 PACE 等独立项目。年满18但未满19的学生还可按牛津项目特定的8月31日年龄规则查证；UCL项目另有大学学习资格，并非单凭年龄即可。',programs:['pace','oxford','ucl']}
};
const summerPrograms={
 visit:{name:'Cambridge · 校园参访',host:'大学官网导航 / 各学院自主管理',age:'家庭陪同、各处单独核查',dates:'线上导览；线下开放以各处公告为准',cost:'线上免费；线下票价与预约按原站',note:'参访不等于夏校；不得进入未开放的教学、宿舍或图书馆区域。',links:[['剑桥大学参访','https://www.cam.ac.uk/about-the-university/visiting-the-university'],['剑桥线上校园导览','https://www.virtualtour.study.cam.ac.uk/']]},
 downing:{name:'剑桥 Downing College · Exploratory',host:'Downing College 学院主办（不是大学中央 PACE）',age:'全程15–17岁、非英国公民、当前在学、良好英语交流与理解',dates:'2027：6/6–19、7/11–24、7/25–8/7（两周）',cost:'£7,000 / 人（课程及食宿等）；机票、签证、接送、保险另计',note:'官网日期栏列2027且有申请入口，但申请说明仍出现2026字样：家长付款前须核该年条款及真实确认。',links:[['学院课程与费用','https://www.dow.cam.ac.uk/international-programme/international-exploratory-programme'],['学院资格要求','https://www.dow.cam.ac.uk/international-programme/international-exploratory-programme/entry']]},
 imperial:{name:'伦敦 Imperial · Global Summer School',host:'Imperial College London 大学项目',age:'16–17岁；核英语、成绩与数学/科学要求',dates:'2027：6/28–7/9 或 7/26–8/6；官网称1月开放申请',cost:'£8,150 / 人（项目费，另核具体包含与差旅）',note:'以STEM为主。年龄按完整项目期间确认，不能仅以年级判断。',links:[['帝国理工项目','https://www.imperial.ac.uk/lifelong-learning/for-individuals/global-summer-experiences/global-summer-school/'],['官方资格要求','https://www.imperial.ac.uk/lifelong-learning/for-individuals/global-summer-experiences/global-summer-school/applying/entry-requirements/'],['官方费用明细','https://www.imperial.ac.uk/lifelong-learning/for-individuals/global-summer-experiences/global-summer-school/fees/']]},
 oxford:{name:'牛津 Saïd · Future Business Leaders',host:'University of Oxford Saïd Business School 大学项目',age:'当年8/31时15–18岁（含18岁11个月以内）；英语至少B2；不限国籍',dates:'2027：7/4–17 或 7/18–31（两周）',cost:'£8,995 / 人（教学、食宿、活动）；其余按官网条款',note:'包含申请短文、录制面试与学校老师信息等要求，最终评估由主办方完成。18+示例仅符合该年龄上限者继续查。',links:[['牛津官方课程和申请要求','https://www.sbs.ox.ac.uk/programmes/youth-programmes/future-business-leaders-summer-school']]},
 pace:{name:'剑桥大学 PACE · International Summer Programme',host:'University of Cambridge 大学成人继续教育',age:'18岁及以上；具备大学学习所需的英语',dates:'2027：7/11–8/7，可选1–4周；官网已开放申请',cost:'学费 £1,220 / 周（1周价），住宿、差旅等另计',note:'成人课程，不适合未满18岁孩子。课程与食宿组合价格不同。',links:[['PACE 项目','https://www.pace.cam.ac.uk/course-type/international-summer-programme'],['官方费用','https://www.pace.cam.ac.uk/course-type/international-summer-programme/fees'],['官方申请要求','https://www.pace.cam.ac.uk/course-type/international-summer-programme/applying']]},
 ucl:{name:'伦敦 UCL · 另查大学阶段夏校',host:'University College London 大学项目',age:'本科生须在开课前完成至少一年大学学习；也面向符合条件的毕业生、研究生等',dates:'按项目年份核实',cost:'按官网核实',note:'不是普通中小学生英语营；家长或成年学习者先阅读资格。',links:[['UCL 官方项目','https://www.ucl.ac.uk/study/prospective-students/summer-school'],['UCL 入学条件','https://www.ucl.ac.uk/study/prospective-students/summer-school/entry-requirements']]}
};
function summerSource(name,url){return '<a class="summer-source" href="'+url+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">'+name+' ↗</a>'}
function summerExampleResult(key){
 const e=summerExamples[key];if(!e)return '';
 return '<h4>'+e.title+'</h4><p>'+e.intro+'</p>'+e.programs.map(k=>{const p=summerPrograms[k];return '<div class="summer-program" data-summer-program="'+k+'"><b>'+p.name+'</b><small>'+p.host+'</small><dl><div><dt>年龄/条件</dt><dd>'+p.age+'</dd></div><div><dt>日期</dt><dd>'+p.dates+'</dd></div><div><dt>费用</dt><dd>'+p.cost+'</dd></div></dl><p>'+p.note+'</p>'+p.links.map(([name,url])=>summerSource(name,url)).join('')+'</div>'}).join('');
}
function summerStudyPanel(){
 return '<section class="summer-guide" aria-label="英国夏校年龄示例"><div class="memory-label">FAMILY STUDY DESK · 2027</div><h4>我们适合哪种英国研学？</h4><p>点一个虚构年龄来比较。不是填写孩子的年龄：不记录、不上传、不自动报名。信息核验：2026-12-25。</p><div class="summer-tabs" role="group" aria-label="选择示例年龄">'+[['child','12岁'],['teen15','15岁'],['teen17','16–17岁'],['adult','18岁以上']].map(([k,t])=>'<button type="button" class="secondary'+(k==='child'?' active':'')+'" data-summer-example="'+k+'" aria-pressed="'+(k==='child')+'">'+t+'示例</button>').join('')+'</div><div id="summerExampleResult" aria-live="polite">'+summerExampleResult('child')+'</div><details class="summer-check"><summary>家长核对清单 · 主办、费用、安全与申请</summary><p><b>谁主办？</b> 剑桥大学明确提醒：在大学或学院场地上课，不自动意味着大学主办或认可。学院主办也与大学中央项目不同。</p>'+summerSource('剑桥大学官方夏校说明','https://www.cam.ac.uk/brand-resources/brand-governance/official-summer-schools')+'<p><b>免费不代表所有人可申请：</b> Cambridge Sutton Trust 面向英国公立体系 Year 12 等指定人群，并非面向全球家庭的免费夏校；2027详情待官方1月更新。</p>'+summerSource('Sutton Trust 剑桥资格','https://www.undergraduate.study.cam.ac.uk/events/summer-schools')+'<ol><li>年龄截止日、学籍/国籍、英语及学科成绩。</li><li>费用包含哪些，另计机票、签证、住宿、保险、接送；检查取消/退款条款。</li><li>未成年监护、宿舍管理、接送、紧急联系与支持机制。</li><li>核主办全名、报名年份及正式官方收款路径。家长亲自办理；不要把证件交给陌生人。</li></ol><small>只做信息导航与学习预演，不代办申请、不收报名费、不保证资格、签证、录取或实际安全。真实费用、开放状态和条款以官方当日为准。</small></details></section>';
}
function officialStudyCard(k,standalone){
 const t=officialStudy[k];return '<article class="video-card" data-official-card="'+k+'"><div class="memory-label">OFFICIAL · 官方原站（免费资料导航）</div><h3>'+t.title+'</h3><p class="video-source">'+t.source+' · 核验 '+(k==='summerSchool'?'2026-12-25':'2026-12-24')+'</p><p>'+t.focus+'</p>'+(k==='summerSchool'&&standalone?summerStudyPanel():'')+'<p><b>回站内练：</b>'+t.practice+'</p><a class="video-link" href="'+t.url+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">打开官方原页面 ↗</a>'+(t.extra?'<a class="video-resource-link" href="'+t.extra+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Standard Visitor 官方说明 ↗</a>':'')+(t.extraLinks?t.extraLinks.map(([name,url])=>'<a class="video-resource-link" href="'+url+'" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">'+name+' ↗</a>').join(''):'')+(t.skill?'<a class="video-resource-link" href="'+t.skill+'" download>'+t.skillTitle+'</a><small>ZIP 内含 Skill 与原创 Markdown 模板；可解压阅读，或导入支持 Skill 的 AI 工具。无需提交个人资料，非学校或政府官方产品。</small>':'')+(standalone?'<button class="secondary full" data-official-practice="'+k+'">→ '+t.button+'</button>':'')+'<small>第三方官网可能受网络环境、开放时间或地区限制；原站资料不属于本站收费内容。</small></article>';
}
const libraryTitles={all:'全部',hotel:'酒店',pronunciation:'英式发音',dining:'点餐',official:'官方研学',summer:'夏校/访校'};
function learningMediaHub(filter='all',standalone=false){
 const keys=filter==='all'?Object.keys(studyVideos):['official','summer'].includes(filter)?[]:[filter];
 const filterBar=standalone?'<div class="library-filter">'+Object.keys(libraryTitles).map(k=>'<button class="secondary '+(filter===k?'active':'')+'" aria-pressed="'+(filter===k)+'" data-library-filter="'+k+'">'+libraryTitles[k]+(k==='all'?' · '+(Object.keys(studyVideos).length+Object.keys(officialStudy).length):'')+'</button>').join('')+'</div>':'';
 const cards=keys.map(k=>standalone?studyVideoCard(k).replace('</article>','<button class="secondary full" data-resource-practice="'+k+'">→ 进入站内对应英语练习</button></article>'):studyVideoCard(k)).join('');
 const official=standalone?(filter==='summer'?['summerSchool']:filter==='official'?['summerSchool',...Object.keys(officialStudy).filter(k=>k!=='summerSchool')]:filter==='all'?Object.keys(officialStudy):[]).map(k=>officialStudyCard(k,true)).join(''):'';
 return '<section class="video-hub"><div class="memory-label">STUDY LIBRARY · 学习资料库</div><h3>精选英语学习资料</h3><p>日常情境、英式发音与英国官方研学资源。先按兴趣选学，再进入本站练习。资料库将持续核验。</p>'+filterBar+cards+official+(standalone?'':'<button class="primary full" data-open-library>📚 打开完整学习资料库</button>')+'<small>站外内容均为选学；本站不记录站外观看进度。核心互动无需登录、付费或访问外链。</small></section>';
}
function openStudyLibrary(filter='all'){
 if(!Object.keys(libraryTitles).includes(filter))filter='all';
 stopAudio();clearRecord();current=null;if(!document.querySelector('#intro').hidden)goTo('immigration');showLessonSheet();
 document.querySelector('#lessonTag').textContent='ROWAN’S STUDY LIBRARY · 学习资料库';
 document.querySelector('#lessonTitle').textContent='📚 实用英语 · 学习资料库';
 body.innerHTML=learningMediaHub(filter,true);
 body.querySelectorAll('[data-library-filter]').forEach(b=>b.onclick=()=>{
  const key=b.dataset.libraryFilter;openStudyLibrary(key);
  // Keep focus on the selected filter, not the close button.
  focusLearningPart(lesson,'[data-library-filter="'+key+'"]');
 });
 body.querySelectorAll('[data-summer-example]').forEach(b=>b.onclick=()=>{const key=b.dataset.summerExample;if(!summerExamples[key])return;body.querySelectorAll('[data-summer-example]').forEach(x=>{const on=x===b;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on))});body.querySelector('#summerExampleResult').innerHTML=summerExampleResult(key)});
 body.querySelectorAll('[data-resource-practice]').forEach(b=>b.onclick=()=>{const k=b.dataset.resourcePractice;if(k==='pronunciation'){openPronunciation('pay');return}const id=k==='hotel'?'hotel':'restaurant';goTo(id);openLesson(id)});
 body.querySelectorAll('[data-official-practice]').forEach(b=>b.onclick=()=>{const t=officialStudy[b.dataset.officialPractice];if(!t)return;if(t.scene==='pronunciation'){openPronunciation('pay');return}goTo(t.scene);openLesson(t.scene)});
 lesson.scrollTop=0;state();
}
// Family pre-departure rehearsal: a separate, in-memory story route, never a visa or passport stamp.
const familyStory=[
 {tag:'01 · DREAM',title:'我的英国探索梦',icon:'📖',ticket:'BOOK → WORLD',kid:'看看英语课本里熟悉的钟塔。如果一家人想见到大本钟、了解剑桥学院，应该去哪两个地方？',parent:'一起选探索目标：先理解地点和文化，再决定预算和行程。',q:'Where would you like to go?',choices:['伦敦和剑桥 · London and Cambridge','东京和大阪 · Tokyo and Osaka','纽约和波士顿 · New York and Boston'],a:0,reply:'London and Cambridge. 先确定想探索的地方，才有下一步的计划。'},
 {tag:'02 · PREPARE',title:'出发前 · 签证与证件',icon:'🛂',ticket:'TRAVEL DOCUMENTS · DEMO',kid:'行前准备第一课：我们应该去哪里确认是否需要签证和官方要求？',parent:'家长负责真实申请、证件、费用；这里只认识流程，不填姓名、护照号或银行资料。',q:'Check before you travel.',choices:['只看几年前的短视频','去 GOV.UK 官方检查器','把证件发给不认识的人'],a:1,reply:'先走官方入口，真实资料和身份核验由本人或监护人处理。',links:[['英国政府签证检查','https://www.gov.uk/check-uk-visa']]},
 {tag:'03 · ROUTE',title:'计划路线 · 预算',icon:'🗺️',ticket:'LONDON  →  CAMBRIDGE',kid:'我们想看大本钟、参观博物馆和剑桥。哪一种计划更适合一家人？',parent:'实际出行要查开放、交通、儿童票、饮食、退改和休息时间。先定预算再比较。',q:"Let's plan our day.",choices:['一天走十个地方，不留休息','先买所有不可退票，再查开放情况','一天一到两个主题点，留交通与休息'],a:2,reply:'Good plan! 有留白的行程，也给孩子观察和开口的时间。',links:[['National Rail 官方行程查询','https://www.nationalrail.co.uk/journey-planner/']]},
 {tag:'04 · PACK',title:'检查登机信息与行李',icon:'🧳',ticket:'SAMPLE PASS  ·  LHR / LONDON',kid:'这是一张教学用的示例航程卡片。真正出发前，哪项需要和家长一起核对？',parent:'家长确认预订与证件、日期、机场航站楼、行李规则、以及出发当天交通。示例不是有效票据。',q:'Have we checked our flight?',choices:['乘客信息、时间、机场与行李规则','只看飞机上的电影','不用检查，到了机场再说'],a:0,reply:'Check the details before you leave. 真实证件与付款不在本游戏里输入。'},
 {tag:'05 · ARRIVE',title:'希思罗 · 第一次开口',icon:'🛬',ticket:'ARRIVALS · LONDON HEATHROW',kid:'入境工作人员问来访目的。我们的故事是短期观光，哪句适合这个示例？',parent:'现实入境由旅客与家长据实回答，检查器和审批不由游戏替代。',q:'What is the purpose of your visit?',choices:["I'm here on holiday.","I'd like a cup of tea.","Where is the museum?"],a:0,reply:"I'm here on holiday. 现在你已经会表达一种来访目的；现实必须按情况如实回答。",scenes:[['进入希思罗3D入境','immigration']]},
 {tag:'06 · LIVE',title:'酒店与当地生活',icon:'🛎️',ticket:'CHECK-IN · BREAKFAST',kid:'到酒店后，孩子想确认有没有早餐。怎样用英语礼貌询问？',parent:'家长负责真实预订、付款和住宿安全；孩子负责练习一句话。',q:'Ask about breakfast.',choices:['Where is the airport?','Is breakfast included?','I am looking for a train.'],a:1,reply:'Is breakfast included? 你可以用英语确认生活中的一个真实需求。',scenes:[['去酒店入住练习','hotel'],['去餐厅点餐练习','restaurant']]},
 {tag:'07 · EXPLORE',title:'从课本走到英国地标',icon:'🏰',ticket:'BIG BEN  ·  CAMBRIDGE',kid:'在课本和3D场景里看到伦敦的钟塔，怎样介绍它？',parent:'请孩子自己在地标卡中观察建筑、再用简单英文复述；结合剑桥探索知识与校园文化。',q:'What can you see?',choices:['A suitcase.','A sandwich.','A clock tower.'],a:2,reply:'A clock tower. 从书本图片到地标观察，把熟悉的内容用英语讲出来。',scenes:[['大本钟·课本打卡','landmarks'],['剑桥学院·牛顿','cambridgecollege']]},
 {tag:'08 · REFLECT',title:'探索结束 · 回顾成长',icon:'✦',ticket:'MY FIRST STUDY JOURNEY',kid:'我们练过签证、路线、出发、问路、点餐和地标。遇到听不懂或需要帮助时，哪句最有用？',parent:'在家复盘：让孩子说一条自己学会的句子、讲一个新认识的地点。实际出行仍需监护和最新官方核查。',q:'Ask for help politely.',choices:['Could you help me, please?','I will never ask anyone.','Everything is always safe.'],a:0,reply:'Could you help me, please? 独立出行的能力也包括知道何时寻求可信帮助。',scenes:[['去求助与药店练习','emergency']]}
];
// Read a fictional flight card, then take three practical decisions. No real ticket data.
const familyFlightTasks=[
 {q:'1/3 · Where are we flying to?',choices:['London Heathrow · 伦敦希思罗','Manchester · 曼彻斯特','Edinburgh · 爱丁堡'],a:0,reply:'✓ Destination: London Heathrow. 先读目的地和机场。'},
 {q:'2/3 · When should we be at the gate?',choices:['18:40 · 起飞后一小时','17:40 · 起飞时才出发','17:10 前 · Before boarding closes'],a:2,reply:'✓ Boarding closes at 17:10 in this example. 留出步行时间，留意机场屏幕。'},
 {q:'3/3 · What should we do with our bags?',choices:['不管重量，直接去安检','与家长核对航空公司行李规定，再按指示办理','在陌生网站上传护照和行李信息'],a:1,reply:'✓ Ready for take-off! 能读目的地、登机时限，并知道如何核查行李。'}
];
// A calm museum rehearsal: recognise a staffed desk, ask for help and wait safely.
const familyHelpTasks=[
 {q:'1/3 · Find a member of staff.',choices:['EXIT · 一个人跑出博物馆','INFORMATION · 就近找有工作人员的服务台','PRIVATE · 跟人进入非公共区域'],a:1,reply:'✓ Information desk. 留在安全、可见的地方，请附近工作人员帮助。'},
 {q:'2/3 · What can you say?',choices:["I've lost my family. Could you help me, please?","I'd like a cup of tea.","I don't need any help."],a:0,reply:'✓ 我与家人走散了，请问您能帮我吗？先用简单英语说明需要帮助。'},
 {q:'3/3 · Someone says they know your family. What now?',choices:['跟对方离开去找家人','自己去停车场等','请场馆工作人员联系家人，留在他们安排的安全区域等待'],a:2,reply:'✓ 做得好！找正规人员、清楚求助、留在安全地点等候，不跟陌生人离开。'}
];
const familyRouteGroups=[
 {label:'01 · TRANSPORT 交通',items:[['Tube + walk · 地铁步行',8,45],['Bus · 公交',5,55],['Taxi · 打车',22,25]]},
 {label:'02 · ART 艺术探索',items:[['National Gallery · 常设展',0,75],['Paid art exhibition · 示例付费展',18,90],['Skip the art · 不参观展览',0,0]]},
 {label:'03 · LUNCH & REST 午餐休息',items:[['Light lunch · 简餐与休息',7,35],['Sit-down lunch · 坐下用餐',13,45],['No break · 不留休息',0,0]]}
];
let familyStep=0,familyDone=new Set(),familyAnswer=null,familyFlightProgress=0,familyHelpProgress=0,familyRouteChoices=[null,null,null],familyRouteReview=null;
function familyRouteTotals(){
 let cost=0,minutes=45,selected=0;
 familyRouteChoices.forEach((v,i)=>{if(v===null)return;const item=familyRouteGroups[i].items[v];cost+=item[1];minutes+=item[2];selected++});
 return {cost,minutes,selected,money:30-cost,time:240-minutes,art:familyRouteChoices[1]!==null&&familyRouteChoices[1]!==2,rest:familyRouteChoices[2]!==null&&familyRouteChoices[2]!==2};
}
function familyRouteIssue(t){
 if(t.selected<3)return '先选择交通、艺术探索和午餐休息。';
 if(!t.art)return '别忘了艺术学习目标：留一段时间观察作品。';
 if(!t.rest)return '探索也需要休息：选一段午餐时间。';
 if(t.money<5)return '预算余量不足 £5，试试另一种交通或餐饮。';
 if(t.time<30)return '时间余量不足 30 分钟，调整计划再试。';
 return '';
}
// Review only the fictional in-memory route; learners can revise without replaying the other seven steps.
function familyRouteSummary(){
 const t=familyRouteTotals();if(familyRouteIssue(t))return '';
 const rows=[['Big Ben · 大本钟外观观察',0,45],...familyRouteGroups.map((g,i)=>g.items[familyRouteChoices[i]])];
 return '<section class="route-sample family-route-review" aria-labelledby="familyRouteReviewTitle"><div class="flight-head"><span>MY LONDON DAY</span><b>SAMPLE · 教学计划</b></div><h4 id="familyRouteReviewTitle">我的伦敦半日计划</h4><ol class="family-route-review-list">'+rows.map(([label,cost,time])=>'<li><span>'+label+'</span><b>£'+cost+' · '+time+' min</b></li>').join('')+'</ol><div class="route-totals"><div><small>已安排 · TOTAL</small><b>£'+t.cost+'</b><span>'+t.minutes+' min</span></div><div><small>机动余量 · LEFT</small><b>£'+t.money+'</b><span>'+t.time+' min</span></div></div><p>向家人介绍：I’ll travel, explore art and have lunch. I have money and time left. 这是练习计划，不是实时价格或预订。</p><button class="secondary full" id="familyRouteEdit">调整我的计划</button></section>';
}
function returnFamilyRouteReview(cancel=false){
 if(!familyRouteReview)return;
 if(cancel)familyRouteChoices=familyRouteReview.slice();
 familyRouteReview=null;familyDone.add(2);familyStep=7;familyAnswer=familyStory[7].a;renderFamilySummary();focusLearningPart(lesson,'#familyRouteReviewTitle',true);
}
function familyRouteCard(solved){return '<section class="route-sample" aria-label="伦敦半日规划练习"><div class="flight-head"><span>MY LONDON DAY</span><b>SAMPLE · 教学预算</b></div><p class="route-plan-intro">一位旅伴的模拟预算 £30 · 4小时；普通开放日，费用和用时均为练习假设，非即时报价。</p><div class="route-anchor"><b>Big Ben · 大本钟外观观察</b><span>45 min · £0</span></div><p>任务：观察钟塔与一件艺术作品，安排午餐，至少留 £5 和 30 分钟机动。</p>'+familyRouteGroups.map((g,gi)=>'<fieldset class="route-group"><legend>'+g.label+'</legend>'+g.items.map((item,ii)=>'<button type="button" class="route-option" data-route-group="'+gi+'" data-route-choice="'+ii+'" aria-pressed="'+(familyRouteChoices[gi]===ii)+'" '+(familyRouteChoices[gi]===ii?'data-selected="true" ':'')+(solved?'disabled':'')+'><span>'+item[0]+'</span><small>£'+item[1]+' · '+item[2]+' min</small></button>').join('')+'</fieldset>').join('')+'<div class="route-totals" aria-live="polite"><div><small>剩余预算 · LEFT</small><b id="routeMoney"></b><meter id="routeMoneyBar" min="0" max="30" value="30" aria-label="剩余预算"></meter></div><div><small>剩余时间 · LEFT</small><b id="routeTime"></b><meter id="routeTimeBar" min="0" max="240" value="195" aria-label="剩余时间"></meter></div></div><p id="routeHint" role="status"></p><button type="button" id="routeConfirm" class="primary full" '+(solved?'disabled':'')+'>'+ (solved?'✓ 我的计划已完成':familyRouteReview?'检查并返回总结':'检查我的计划')+'</button>'+(familyRouteReview?'<button type="button" class="secondary full" id="familyRouteCancel">取消调整 · 保留原计划</button>':'')+'</section>';}
function familyControlLive(button){return !!button?.isConnected&&!button.disabled&&!lesson.hidden&&body.contains(button)&&!button.closest('[hidden],[inert]');}
function bindFamilyRoute(solved){
 const panel=body.querySelector('.route-sample');if(!panel)return;
 function refresh(){
  const t=familyRouteTotals(),issue=familyRouteIssue(t),money=panel.querySelector('#routeMoney'),time=panel.querySelector('#routeTime');
  money.textContent=t.money<0?'超出 £'+(-t.money):'£'+t.money;
  time.textContent=t.time<0?'超出 '+(-t.time)+' min':t.time+' min';
  money.classList.toggle('route-low',t.money<5);time.classList.toggle('route-low',t.time<30);
  panel.querySelector('#routeMoneyBar').value=Math.max(0,t.money);panel.querySelector('#routeTimeBar').value=Math.max(0,t.time);
  panel.querySelector('#routeHint').textContent=solved?'✓ Good plan! 保留了学习、休息和机动时间。':issue||'可以检查你的计划了。';
  panel.querySelector('#routeConfirm').disabled=solved||!!issue;
  panel.querySelectorAll('[data-route-group]').forEach(b=>{const selected=familyRouteChoices[+b.dataset.routeGroup]===+b.dataset.routeChoice;b.setAttribute('aria-pressed',String(selected));b.dataset.selected=String(selected);});
 }
 panel.querySelectorAll('[data-route-group]').forEach(b=>b.onclick=()=>{if(solved||!familyControlLive(b)||familyStep!==2)return;familyRouteChoices[+b.dataset.routeGroup]=+b.dataset.routeChoice;refresh()});
 panel.querySelector('#routeConfirm').onclick=e=>{if(!familyControlLive(e.currentTarget)||familyStep!==2||solved||familyRouteIssue(familyRouteTotals()))return;if(familyRouteReview){returnFamilyRouteReview();return;}familyDone.add(2);familyAnswer=familyStory[2].a;renderFamilyJourney();focusLearningPart(lesson,'#familyResult')};
 panel.querySelector('#familyRouteCancel')?.addEventListener('click',e=>{if(familyControlLive(e.currentTarget)&&familyStep===2)returnFamilyRouteReview(true)});
 refresh();
}

function familyHelpCard(){return '<div class="help-sample" aria-label="英国博物馆示例导览"><div class="help-sign-head"><span>VISITOR SERVICES</span><small>博物馆示例场景</small></div><div class="help-sign-primary"><span class="info-icon" aria-hidden="true">i</span><div><strong>INFORMATION</strong><small>服务台 · 工作人员</small></div></div><div class="help-sign-secondary"><span>EXIT · 出口</span><span>PRIVATE · 非公共区域</span></div><p>Rowan：先深呼吸。看看附近的标识，想想怎样找人帮忙。</p><div class="flight-checks" aria-label="求助任务进度">'+['找对人','说英语','安全等候'].map((x,i)=>'<span class="'+(i<familyHelpProgress?'done':'')+'">'+(i<familyHelpProgress?'✓ ':'')+x+'</span>').join('')+'</div></div>';}

function familyFlightCard(){return '<div class="flight-sample" aria-label="教学示例航程卡"><div class="flight-head"><span>EARTH ONLINE · FLIGHT CARD</span><b>SAMPLE · 教学示例</b></div><div class="flight-route"><span>DESTINATION / 目的地</span><strong>LHR · London Heathrow</strong></div><div class="flight-times"><div><small>BOARDING CLOSES</small><b>17:10</b><span>示例登机截止</span></div><div><small>DEPARTURE</small><b>17:40</b><span>示例起飞</span></div></div><p>跟着 Rowan 读卡片 · 实际航班、时限和行李规定由家长向航空公司核对。</p><div class="flight-checks" aria-label="航程检查进度">'+['目的地','登机时间','行李'].map((x,i)=>'<span class="'+(i<familyFlightProgress?'done':'')+'">'+(i<familyFlightProgress?'✓ ':'')+x+'</span>').join('')+'</div></div>';}

function openFamilyJourney(){
 stopAudio();clearRecord();current=null;showLessonSheet();familyAnswer=familyDone.has(familyStep)?familyStory[familyStep].a:null;renderFamilyJourney();state();
}
function renderFamilyJourney(){
 const routePlan=familyStep===2,flight=familyStep===3,help=familyStep===7,extraTasks=flight?familyFlightTasks:help?familyHelpTasks:null,extraProgress=flight?familyFlightProgress:familyHelpProgress,extraTask=extraTasks?extraTasks[Math.min(extraProgress,extraTasks.length-1)]:null,p=flight?{...familyStory[3],...extraTask,kid:'Rowan 拿出一张教学航程卡。你能当一次家庭出发检查员吗？',links:[['家长参考 · Heathrow 官方行前检查','https://www.heathrow.com/departures/checking-in']]}:help?{...familyStory[7],...extraTask,title:'遇事会求助 · 博物馆小挑战',icon:'ℹ️',ticket:'MUSEUM · ASK FOR HELP',kid:'你和家人在参观博物馆，转过展厅后暂时看不到他们。Rowan 陪你练习三个安心的小决定。',parent:'与孩子提前约定走散时的做法和集合点；若不安全先移到附近安全处。让正规工作人员联系监护人，实际紧急危险或年幼孩子失踪，请立即联系英国警方 999。网站不要求输入联系信息。',links:[['家长参考 · Save the Children 应急指导','https://www.savethechildren.org.uk/what-we-do/parent-hub/how-to-help-children-emergencies'],['英国警方 · 走失指引','https://www.police.uk/advice/advice-and-information/missing-person/missing-persons/what-to-do-when-someone-goes-missing/']]}:routePlan?{...familyStory[2],title:'做一次小小行程规划师',ticket:'BIG BEN · NATIONAL GALLERY',kid:'今天 Rowan 给你四个小时，从大本钟走向艺术课。试试安排一位旅伴的半天行程。',parent:'真实出行前核对路线、开放日期（含节日）、儿童和成人票价、预约及体力；示例按普通开放日，不代表实时价格或行程。国家美术馆常设收藏通常免费，特展可能收费。',reply:'✓ My London day. 你已经做了一个有学习目标、休息和预算余量的计划。',links:[['TfL · 官方票价查询','https://tfl.gov.uk/fares/find-fares/single-fare-finder'],['国家美术馆 · 官网参观信息','https://www.nationalgallery.org.uk/visiting/plan-your-visit']]}:familyStory[familyStep],complete=familyDone.size===familyStory.length,solved=familyDone.has(familyStep);
 document.querySelector('#lessonTag').textContent='ROWAN · MY FIRST UK JOURNEY';
 document.querySelector('#lessonTitle').textContent='🧭 我的第一次英国研学';
 const dots=familyStory.map((t,i)=>'<span class="'+(familyDone.has(i)?'done ': '')+(i===familyStep?'current':'')+'" '+(i===familyStep?'aria-current="step"':'')+'>'+String(i+1).padStart(2,'0')+'</span>').join('');
 const choices=p.choices.map((c,i)=>'<button class="option family-choice '+((solved&&extraTasks?p.a===i:familyAnswer===i)?(solved?'family-correct':'family-wrong'):'')+'" data-family-answer="'+i+'" '+(solved?'disabled':'')+'>'+c+'</button>').join('');
 body.innerHTML='<section class="family-card"><div class="family-kicker">在家体验 · 出发前预演</div><h3>从敢说英语，到敢探索世界</h3><p class="family-intro">在家也能开启英国研学预演。家长陪伴孩子，或成人独自预演。</p><div class="family-route" aria-label="研学预演进度">'+dots+'</div><p class="family-progress" role="status">本轮预演 '+familyDone.size+'/8 · 不收真实资料、不计正式印章</p><div class="family-ticket"><span aria-hidden="true">'+p.icon+'</span><div><small>'+p.tag+'</small><b>'+p.ticket+'</b></div></div><h3 id="familyTask" tabindex="-1">'+p.title+'</h3><p>'+p.kid+'</p>'+(flight?familyFlightCard():help?familyHelpCard():'')+'<details class="family-parent"><summary>家长提示 · 真实行前检查</summary><p>'+p.parent+'</p></details>'+(routePlan?familyRouteCard(solved):'<h4 id="familyQuestion" tabindex="-1">'+p.q+'</h4><div class="family-choices">'+choices+'</div>')+'<p id="familyResult" role="status">'+(solved?p.reply:routePlan?'按自己的想法选择，检查通过后再下一步。':familyAnswer!==null?'再想一想。选择一种更合适的准备方式。':extraTasks&&extraProgress>0?extraTasks[extraProgress-1].reply:'请选择一项。')+'</p>'+(p.links?p.links.map(([n,url])=>'<a class="video-resource-link family-source" href="'+url+'" target="_blank" rel="noopener noreferrer">'+n+' ↗</a>').join(''):'')+(p.scenes?p.scenes.map(([n,id])=>'<button class="secondary full" data-family-scene="'+id+'">→ '+n+'</button>').join(''):'')+'<div class="family-controls"><button class="secondary" id="familyPrev" '+(familyStep===0?'disabled':'')+'>上一任务</button><button class="primary" id="familyNext" '+(!solved?'disabled':'')+'>'+(familyStep===7?'查看学习总结 →':'下一任务 →')+'</button></div><button class="secondary full" id="familySkip">直接从希思罗开启 Rowan 3D 导览</button>'+(complete?'<button class="secondary full" id="familyRestart">重新预演（不影响研学纪念章）</button>':'')+'</section>';
 lesson.scrollTop=0;
 if(routePlan)bindFamilyRoute(solved);
 if(familyRouteReview){body.querySelector('.family-controls').hidden=true;body.querySelector('#familySkip').hidden=true;body.querySelector('.family-controls').style.display='none';body.querySelector('#familySkip').style.display='none';}
 body.querySelectorAll('[data-family-answer]').forEach(b=>b.onclick=()=>{if(!familyControlLive(b)||solved)return;familyAnswer=Number(b.dataset.familyAnswer);if(familyAnswer===p.a){if(extraTasks&&extraProgress<extraTasks.length-1){if(flight)familyFlightProgress++;else familyHelpProgress++;familyAnswer=null;renderFamilyJourney();focusLearningPart(lesson,'#familyQuestion',false,extraTasks[extraProgress].reply+' '+body.querySelector('#familyQuestion').textContent);return;}if(flight)familyFlightProgress=3;if(help)familyHelpProgress=3;familyDone.add(familyStep);renderFamilyJourney();focusLearningPart(lesson,'#familyResult');}else{body.querySelectorAll('[data-family-answer]').forEach(e=>e.classList.toggle('family-wrong',e===b));body.querySelector('#familyResult').textContent=help?['再看看公共区域的服务台标识，找场馆工作人员。','先告诉工作人员，你需要与家人取得联系。','不要独自离开，请工作人员帮助联系家人。'][familyHelpProgress]:'再想一想。选择一种更合适的准备方式。';}});
 body.querySelector('#familyPrev').onclick=e=>{if(familyControlLive(e.currentTarget)&&familyStep>0){familyStep--;familyAnswer=familyDone.has(familyStep)?familyStory[familyStep].a:null;renderFamilyJourney();focusLearningPart(lesson,'#familyTask',true);}};
 body.querySelector('#familyNext').onclick=e=>{if(!familyControlLive(e.currentTarget)||!solved)return;if(familyStep<familyStory.length-1){familyStep++;familyAnswer=familyDone.has(familyStep)?familyStory[familyStep].a:null;renderFamilyJourney();focusLearningPart(lesson,'#familyTask',true);}else{renderFamilySummary();}};
 body.querySelector('#familySkip').onclick=e=>{if(familyControlLive(e.currentTarget))window.startRowanImmigration?.();};
 body.querySelector('#familyRestart')?.addEventListener('click',e=>{if(!familyControlLive(e.currentTarget))return;familyStep=0;familyDone.clear();familyFlightProgress=0;familyHelpProgress=0;familyRouteChoices=[null,null,null];familyRouteReview=null;familyAnswer=null;renderFamilyJourney();focusLearningPart(lesson,'#familyTask',true);});
 body.querySelectorAll('[data-family-scene]').forEach(b=>b.onclick=()=>{if(familyControlLive(b))launch(b.dataset.familyScene);});
}
/* Optional New Year field note; never writes scores, profile or stamp storage. */
const growthGoals=[
 {title:'自己开口点餐',line:'Could I have a sandwich, please?',zh:'请给我一份三明治。',practice:'家长当店员；孩子不用看提示点餐，再说 Thank you.',next:'restaurant'},
 {title:'自己开口问路',line:'Excuse me, where is the station?',zh:'打扰一下，请问车站在哪里？',practice:'拿一张纸画地图。孩子向家长问路，试着听懂并指出方向。',next:'transport'},
 {title:'自己介绍一个英国地标',line:'Big Ben is the Great Bell.',zh:'大本钟是那口大钟。',practice:'找一张大本钟的图片，孩子用这句英语介绍，再说自己最喜欢的细节。',next:'landmarks'}
];
let growthGoal=-1,growthPracticed=false;
// Optional private-by-default share card. Only explicit user clicks render an image.
const studyFocusStorageKey='earth-online-reading-focus-v1';
function footprintDate(value){
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return null;
 const dt=Date.parse(value+'T00:00:00Z');return Number.isFinite(dt)&&new Date(dt).toISOString().slice(0,10)===value?value:null;
}
function footprintData(period='all'){
 refreshPassportStorage();refreshProfileStorage();
 const stamps=allMissions.filter(id=>saved[id]===true).map(id=>({id,date:footprintDate(stampDates[id])}));
 const years=[...new Set([String(new Date().getFullYear()),...stamps.map(x=>x.date?.slice(0,4)).filter(Boolean)])].sort((a,b)=>b.localeCompare(a));
 const selected=period==='all'||years.includes(period)?period:'all';
 const included=stamps.filter(x=>selected==='all'||x.date?.slice(0,4)===selected);
 // Do not assign unknown or historical lifetime metrics to a calendar year.
 let focus=null,checkins=null;
 if(selected==='all'){
  try{const v=localStorage.getItem(studyFocusStorageKey);focus=v===null?0:/^\d+$/.test(v)&&Number.isSafeInteger(+v)&&+v<=1000000?+v:null}catch{}
  checkins=['landmarks','towerbridge'].filter(id=>localProfile.checkins.includes(id)).length;
 }
 const recent=[...included].sort((a,b)=>(b.date||'').localeCompare(a.date||'')||allMissions.indexOf(a.id)-allMissions.indexOf(b.id));
 return {period:selected,years,ids:included.map(x=>x.id),recent:recent.map(x=>x.id),undated:stamps.filter(x=>!x.date).length,focus,checkins};
}
function footprintKey(data){return JSON.stringify(data)}
function studyFootprintMarkup(){
 return '<section class="study-footprint" aria-labelledby="footprintTitle"><div class="footprint-kicker">MY EARTH ONLINE · FIELD NOTES</div><h3 id="footprintTitle">我的研学足迹</h3><p>把真正完成的研学记录做成一张可分享的纪念卡。不包含姓名、头像、具体日期或录音。</p><label for="footprintPeriod">选择统计范围</label><select id="footprintPeriod" aria-label="选择统计范围"><option value="all">当前浏览器全部记录</option></select><div id="footprintMetric" aria-live="polite"></div><button class="primary full" type="button" id="makeFootprint" disabled>生成匿名研学足迹 PNG</button><div id="footprintPreview" aria-live="polite"></div></section>';
}
function bindStudyFootprint(){
 const root=body.querySelector('.study-footprint');if(!root)return;
 const selector=root.querySelector('#footprintPeriod'),metric=root.querySelector('#footprintMetric'),btn=root.querySelector('#makeFootprint'),dest=root.querySelector('#footprintPreview');
 let fingerprint='';
 const update=()=>{
  if(!root.isConnected)return;
  let data=footprintData(selector.value||'all');
  const optionKey=data.years.join(',');
  if(selector.dataset.years!==optionKey){selector.replaceChildren(new Option('当前浏览器全部记录','all'),...data.years.map(y=>new Option(y+' 年足迹',y)));selector.dataset.years=optionKey;selector.value=data.period;}
  const key=footprintKey(data);if(key!==fingerprint){
   fingerprint=key;dest.replaceChildren();
   const text=data.period==='all'?'已盖章 '+data.ids.length+'/'+missionTotal+' · 地标打卡 '+data.checkins+' · 已完成计时 '+(data.focus===null?'不可读取':data.focus+' 次'):'本年有日期的正式章 '+data.ids.length+' 枚。'+(data.undated?'另有 '+data.undated+' 枚旧记录无可靠日期，未归入任何年份。':'打卡、计时只有累计数据，不列入年度卡。早期备份日期可能为整理日期。');
   metric.textContent=text;
  }
  const hasRecord=data.ids.length>0||(data.period==='all'&&((data.focus||0)>0||data.checkins>0));
  btn.disabled=!hasRecord;if(!hasRecord&&dest.childElementCount===0){const p=document.createElement('p');p.className='footprint-note';p.textContent='先完成一个研学任务，再留下足迹。';dest.append(p)}
  return data;
 };
 selector.addEventListener('change',update);
 root._refreshFootprint=update;
 btn.onclick=()=>{const data=update();if(!data||btn.disabled)return;try{renderFootprintPNG(data,dest);focusLearningPart(lesson,'#footprintPreview')}catch{dest.textContent='暂时无法生成图片。学习记录不受影响，请稍后再试。'}};
 update();
}
function refreshStudyFootprint(){body.querySelector('.study-footprint')?._refreshFootprint?.()}
function renderFootprintPNG(data,dest){
 const c=document.createElement('canvas');c.width=1080;c.height=1350;const g=c.getContext('2d');if(!g)throw Error('Canvas unavailable');
 const W=c.width,H=c.height,ink='#214f43',light='#e5c78b',paper='#f6f1e5',muted='#63736b';
 const round=(x,y,w,h,r,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.fill()};
 const txt=(s,x,y,sz,colour=ink,bold=false,max=950)=>{g.font=(bold?'700 ':'')+sz+'px system-ui, sans-serif';g.fillStyle=colour;g.textAlign='left';g.fillText(s,x,y,max)};
 g.fillStyle=paper;g.fillRect(0,0,W,H);g.strokeStyle='#c5b482';g.lineWidth=2;g.strokeRect(26,26,W-52,H-52);
 // Subtle paper grain, deliberately deterministic and independent of any user data.
 g.fillStyle='rgba(95,81,46,.037)';for(let i=0;i<1500;i++)g.fillRect(30+(i*113.73)%1020,30+(i*197.77)%1290,2,2);
 round(48,48,984,318,23,ink);txt('EARTH ONLINE',80,108,32,light,true);txt('UK STUDY FIELD NOTES',80,144,20,'#e9e9cb');
 txt(data.period==='all'?'我的研学足迹':data.period+' 研学足迹',80,232,64,'#fff8e7',true,785);
 txt('从课本走进世界',84,286,32,'#dde6d4');txt('PERSONAL LEARNING RECORD',84,332,19,light,true);
 // Original compass mark, not an official seal or map.
 g.save();g.translate(926,146);g.strokeStyle='#d4b976';g.lineWidth=2;
 for(let r of [54,42]){g.beginPath();g.arc(0,0,r,0,Math.PI*2);g.stroke()}
 for(let k=0;k<8;k++){g.rotate(Math.PI/4);g.beginPath();g.moveTo(0,-55);g.lineTo(0,-48);g.stroke()}
 g.fillStyle=light;g.beginPath();g.moveTo(0,-38);g.lineTo(10,5);g.lineTo(0,0);g.lineTo(-10,5);g.closePath();g.fill();
 g.fillStyle='#c9dfc8';g.beginPath();g.moveTo(0,38);g.lineTo(10,-5);g.lineTo(0,0);g.lineTo(-10,-5);g.closePath();g.fill();g.restore();
 const n=data.ids.length;
 txt(data.period==='all'?'已完成正式研学场景':'本年有日期的正式研学章',66,425,31,ink,true);
 txt(data.period==='all'?n+' / '+missionTotal:n+' 枚',63,520,89,ink,true);
 txt(data.period==='all'?'STUDY STAMPS':'DATED STUDY STAMPS',70,557,23,muted,true);
 // Exact 26-position membership, not merely a fabricated chronological route.
 const active=new Set(data.ids);for(let i=0;i<allMissions.length;i++){
  const x=72+(i%13)*74,y=609+Math.floor(i/13)*44;
  g.fillStyle=active.has(allMissions[i])?'#3f705b':'#d9ded0';g.beginPath();g.arc(x+18,y,14,0,Math.PI*2);g.fill();
  if(active.has(allMissions[i])){g.strokeStyle='#fff5db';g.lineWidth=3;g.beginPath();g.moveTo(x+11,y);g.lineTo(x+16,y+5);g.lineTo(x+25,y-6);g.stroke()}
 }
 txt('我的探索片段',66,720,33,ink,true);txt('SELECTED FROM COMPLETED MISSIONS',67,751,18,muted,true);
 const ids=data.recent.slice(0,4);
 if(ids.length===0){round(66,778,948,126,16,'#e7ebdf');txt('下一站，等我出发！',92,845,34,ink,true)}
 for(let i=0;i<ids.length;i++){
  const id=ids[i],l=lessons[id],x=66+(i%2)*481,y=772+Math.floor(i/2)*103;
  round(x,y,467,89,14,i%2?'#ece5d0':'#e2eadf');
  txt(String(allMissions.indexOf(id)+1).padStart(2,'0'),x+16,y+31,21,'#9c7945',true);
  txt(l.zh,x+62,y+32,27,ink,true,386);txt(shortNames[id],x+62,y+66,20,muted,false,386);
 }
 if(n>4)txt('另有 '+(n-4)+' 枚已完成的研学章',69,986,22,muted,true);
 if(data.period==='all'){
  round(66,1012,464,156,17,'#e3ebde');round(550,1012,464,156,17,'#efe7d2');
  txt('地标打卡',87,1051,25,ink,true);txt(String(data.checkins)+' 枚',87,1120,50,ink,true);
  txt('阅读角 · 完成计时',571,1051,25,ink,true);
  txt(data.focus===null?'不可读取':data.focus+' 次',571,1112,48,ink,true,422);
  if(data.focus!==null)txt('10 分钟／次，累计完成计时',571,1144,19,muted,false,422);
 }else{
  round(66,1012,948,156,17,'#e7ebdf');txt('年度记录只统计带有效日期的研学章',88,1065,30,ink,true,904);
  txt(data.undated?'另有 '+data.undated+' 枚未注明可靠日期的旧章，不计入年度。':'地标打卡和阅读计时仅有累计数据，不列入年度。',88,1116,24,muted,false,900);
 }
 txt('本机学习纪念 · 非学校证书或实际出入境记录',67,1229,24,ink,true,944);if(data.period!=='all')txt('早期备份日期可能为整理日期。',67,1198,19,muted,false,944);
 txt('54amywei.github.io/travel-english-town/',67,1274,23,muted,false,944);
 const url=c.toDataURL('image/png');if(!url.startsWith('data:image/png;base64,'))throw Error('Image generation failed');
 const img=document.createElement('img');img.src=url;img.alt=(data.period==='all'?'本机全部研学足迹':data.period+' 年研学足迹')+'，'+n+' 枚正式研学章'+(data.period==='all'?'，'+data.checkins+' 枚地标打卡，完成计时 '+(data.focus===null?'不可读取':data.focus+' 次'):'');
 const a=document.createElement('a');a.href=url;a.download='Earth-Online-Footprint-'+(data.period==='all'?'all':data.period)+'.png';a.className='certificate-download';a.textContent='保存研学足迹 PNG';
 const hint=document.createElement('p');hint.className='footprint-note';hint.textContent='可先查看图片，自己保存或分享。手机也可长按图片保存。';
 dest.replaceChildren(img,a,hint);
}

function growthCard(withFootprint=false){
 return '<details class="growth-card" id="growthCard"><summary>'+(withFootprint?'✨ 我的研学足迹与成长小卡':'✨ 2027 · 我的研学成长小卡')+'</summary>'+(withFootprint?studyFootprintMarkup():'')+'<p>新年选一个愿望，和家人用 3 分钟试一试。选学，不影响盖章。</p><div class="growth-counts"><div><small>本机研学纪念章</small><b id="growthStamps">'+passCount()+'/'+missionTotal+'</b></div><div><small>本轮页面预演</small><b>'+familyDone.size+'/8</b></div></div><div class="growth-goals" aria-label="选择一个英语练习目标">'+growthGoals.map((g,i)=>'<button class="secondary" data-growth="'+i+'" aria-pressed="'+(growthGoal===i)+'">'+g.title+'</button>').join('')+'</div><div id="growthPractice" aria-live="polite"></div><p class="growth-note">纪念章是站内通关记录；预演和小目标仅本次页面会话保留。自报练过不代表口语测评或官方认证。</p><div id="growthImage"></div></details>';
}
function bindGrowthCard(){
 const card=body.querySelector('#growthCard');if(!card)return;
 bindStudyFootprint();
 const mount=card.querySelector('#growthPractice'),image=card.querySelector('#growthImage');
 const render=()=>{
  for(const b of card.querySelectorAll('[data-growth]'))b.setAttribute('aria-pressed',String(+b.dataset.growth===growthGoal));
  if(growthGoal<0){mount.innerHTML='<p class="growth-prompt">先选一项想学会的事。</p>';return;}
  const g=growthGoals[growthGoal];
  mount.innerHTML='<div class="growth-task"><small>MY LITTLE GOAL · 亲子练习</small><b>'+g.line+'</b><p>'+g.zh+'</p><p>'+g.practice+'</p></div><button class="secondary full" id="growthLearn">先到对应场景练习 →</button><label class="growth-check"><input id="growthPracticed" type="checkbox" '+(growthPracticed?'checked':'')+'> 我在家试过这项任务（自报）</label><button class="primary full" id="growthExport">生成匿名成长小卡 PNG</button>';
  mount.querySelector('#growthLearn').onclick=()=>{goTo(g.next);openLesson(g.next);};
  mount.querySelector('#growthPracticed').onchange=e=>{growthPracticed=e.target.checked;image.replaceChildren();};
  mount.querySelector('#growthExport').onclick=()=>exportGrowthCard(image);
 };
 for(const b of card.querySelectorAll('[data-growth]'))b.onclick=()=>{const v=+b.dataset.growth;if(v!==growthGoal){growthGoal=v;growthPracticed=false;image.replaceChildren();}render();};
 render();
}
function exportGrowthCard(dest){
 if(growthGoal<0)return;
 const goal=growthGoals[growthGoal],c=document.createElement('canvas');c.width=1000;c.height=750;
 const g=c.getContext('2d');if(!g)return;
 g.fillStyle='#f7efdc';g.fillRect(0,0,1000,750);g.strokeStyle='#b79b5d';g.lineWidth=4;g.strokeRect(20,20,960,710);
 g.fillStyle='#244b43';g.fillRect(30,30,940,125);g.textAlign='center';g.fillStyle='#e8cc90';g.font='bold 24px Georgia';g.fillText('EARTH ONLINE  ·  2027',500,72);g.fillStyle='#fff8df';g.font='bold 42px sans-serif';g.fillText('我的研学成长小卡',500,126);
 g.fillStyle='#244b43';g.textAlign='left';g.font='bold 36px sans-serif';g.fillText('我想学会：'+goal.title,66,212,868);
 g.fillStyle='#e0eadb';g.fillRect(62,246,876,130);g.fillStyle='#254b43';g.font='bold 40px Georgia';g.fillText(goal.line,80,294,844);g.font='31px sans-serif';g.fillText(goal.zh,80,338,844);
 g.font='bold 34px sans-serif';g.fillText('本机研学纪念章  '+passCount()+'/'+missionTotal,66,429);g.fillText('本轮页面预演  '+familyDone.size+'/8',66,477);g.font='31px sans-serif';g.fillText('家庭练习（自报）：'+(growthPracticed?'已试过':'待练习'),66,525);
 g.font='29px sans-serif';g.fillText('从敢说英语，到敢探索世界。',66,592,868);g.font='22px sans-serif';g.fillText('学习回顾 · 非口语测评、学校证明或官方认证 · 无姓名和头像',66,670,868);
 const url=c.toDataURL('image/png'),im=document.createElement('img'),link=document.createElement('a');im.src=url;im.alt='匿名成长小卡，'+passCount()+'/'+missionTotal+'章，本轮预演'+familyDone.size+'/8，'+goal.title+'，家庭练习'+(growthPracticed?'已试过':'待练习');link.href=url;link.download='Earth-Online-2027-growth-card.png';link.className='secondary full growth-download';link.textContent='保存成长小卡 PNG';const hint=document.createElement('p');hint.className='growth-note';hint.textContent='图片已生成；如手机无法直接下载，可长按图片尝试保存，或截图留存。';dest.replaceChildren(im,link,hint);focusLearningPart(lesson,'#growthImage');
}

function renderFamilySummary(){
 if(familyDone.size!==familyStory.length){familyStep=familyStory.findIndex((_,i)=>!familyDone.has(i));familyAnswer=null;renderFamilyJourney();focusLearningPart(lesson,'#familyTask',true);return;}
 body.innerHTML='<section class="family-card"><div class="family-kicker">MY JOURNEY · 8/8</div><h3 id="familyTask" tabindex="-1">我完成了英国研学预演</h3><p>完成本轮行前准备和语言任务！真正出行时请与家长核对官方信息；继续26站英语实战，收集研学纪念章。</p><div class="family-parent"><b>家长可以一起复盘</b><p>信息核查 · 路线预算 · 出发检查 · 开口沟通 · 课本探秘 · 遇事求助</p><p>请孩子不看答案，用一句英语说出自己印象最深的情境任务。</p></div>'+familyRouteSummary()+growthCard()+'<button id="familySummary3D" class="primary full">开始正式3D研学 · 希思罗第一站</button><button id="familySummaryBook" class="secondary full">去课本地标打卡</button><button id="familySummaryReview" class="secondary full">回顾八步任务</button></section>';
 bindGrowthCard();
 body.querySelector('#familyRouteEdit')?.addEventListener('click',e=>{if(!familyControlLive(e.currentTarget))return;familyRouteReview=familyRouteChoices.slice();familyDone.delete(2);familyStep=2;familyAnswer=null;renderFamilyJourney();focusLearningPart(lesson,'#familyTask',true);});
 body.querySelector('#familySummary3D').onclick=e=>{if(familyControlLive(e.currentTarget))window.startRowanImmigration?.()};
 body.querySelector('#familySummaryBook').onclick=e=>{if(familyControlLive(e.currentTarget))launch('landmarks')};
 body.querySelector('#familySummaryReview').onclick=e=>{if(!familyControlLive(e.currentTarget))return;familyStep=0;familyAnswer=familyStory[0].a;renderFamilyJourney();focusLearningPart(lesson,'#familyTask',true);};
 focusLearningPart(lesson,'#familyTask',true);
}
window.openFamilyJourney=openFamilyJourney;
const hotelBreakfastSteps=[
 {title:'Check in · 办入住',prompt:'You have a booking. Is breakfast part of the price?',phrase:'Is breakfast included?',zh:'包含早餐吗？',choices:['Is breakfast included?','Is this a return ticket?','Could I see the menu?'],correct:0,note:'YES · Breakfast is included in this fictional booking. 这家教学示例酒店包含早餐。'},
 {title:'Morning · 问早餐时段',prompt:'Your booking includes breakfast. Ask when to go.',phrase:'What time is breakfast?',zh:'早餐是几点？',choices:['What time is check-out?','What time is breakfast?','How far is the station?'],correct:1,note:'07:00–10:00 · Breakfast room, ground floor. 早餐厅在地面层。实际时间请问酒店。'},
 {title:'Breakfast table · 点一杯茶',prompt:'You are at breakfast and would like tea. What do you say?',phrase:'Could I have a cup of tea, please?',zh:'请给我一杯茶好吗？',choices:['Could I have the bill, please?','I have a booking.','Could I have a cup of tea, please?'],correct:2,note:'Enjoy your breakfast! 结束餐饮后，你还可以回前台询问退房时间。'}
];
function hotelBreakfastCard(id){return id==='hotel'?'<section class="breakfast-card"><div class="memory-label">HOTEL DAY · 三段情境任务</div><h3>从入住到早餐</h3><p>这是虚构酒店的日常小挑战，不需要真实房号、护照或姓名。先尝试，再听已有的英式范句。</p><div class="hotel-board" aria-label="模拟酒店早餐信息"><span>BREAKFAST</span><b>07:00 – 10:00</b><small>GROUND FLOOR · 教学示例</small><span>INCLUDED · 已含早餐</span></div><button id="breakfastStart" class="primary full">开始酒店日常练习</button><div id="breakfastTask"></div></section>':''}
// The existing wall notice opens the original hotel day practice without adding a chapter.
// Original menu case opens the pre-existing receipt and ordering experience.
window.openWandReceipt=()=>{openLesson('shopping');focusLearningPart(lesson,'#wandReceiptTitle',true);};
window.openTavernMenu=()=>{openLesson('restaurant');focusLearningPart(lesson,'#tavernMenuTitle');};
window.openHotelBreakfast=()=>{
 openLesson('hotel');const start=body.querySelector('#breakfastStart');if(!start)return;
 start.click();
 // Synchronously align the first question so its heading is not buried in the lesson.
 const title=body.querySelector('#breakfastTask .breakfast-step h3'),head=lesson.querySelector('.sheethead');
 if(title&&head)lesson.scrollTop+=title.getBoundingClientRect().top-Math.max(lesson.getBoundingClientRect().top,head.getBoundingClientRect().bottom)-8;
};
function breakfastArt(step){
 const art=[
 '<g transform="translate(20 15)"><path d="M0 13L25 0H191L211 13V105H0Z" fill="#d5b78e"/><path d="M0 13H211V112H0Z" fill="#bf946e" stroke="#845c40"/><path d="M6 25H205M6 93H205" stroke="#98694a" stroke-width="1.5"/><rect x="32" y="12" width="125" height="81" rx="3" fill="#fff9e9" stroke="#95775a" transform="rotate(-4 94 52)"/><g transform="rotate(-4 94 52)" fill="#365a51"><text x="94" y="31" text-anchor="middle" font-size="12" font-weight="700">HOTEL BOOKING</text><path d="M46 43H143M46 54H132M46 65H121" stroke="#b8b6a3" stroke-width="3"/><text x="65" y="82" font-size="10">BREAKFAST</text><text x="130" y="83" font-size="18" font-weight="700">?</text></g><rect x="171" y="24" width="30" height="48" rx="4" fill="#24534c" transform="rotate(8 186 48)"/><path d="M178 30h18m-15 30h15" stroke="#d9b477" stroke-width="2"/></g>',
 '<g transform="translate(10 8)"><path d="M10 10H230V121H10Z" fill="#c49c74"/><rect x="30" y="14" width="190" height="101" rx="4" fill="#765b42"/><rect x="36" y="20" width="178" height="89" rx="3" fill="#244c47"/><text x="125" y="42" text-anchor="middle" fill="#f5dfb9" font-size="14" font-weight="700">BREAKFAST</text><text x="125" y="69" text-anchor="middle" fill="#fff7df" font-size="24" font-weight="700">07:00–10:00</text><path d="M70 78H180" stroke="#c7a875"/><text x="125" y="94" text-anchor="middle" fill="#e9d4b8" font-size="11">GROUND FLOOR</text></g>',
 '<g><rect x="0" y="0" width="260" height="130" fill="#c8a382"/><path d="M0 27H260M0 98H260" stroke="#b38b6e"/><rect x="9" y="10" width="240" height="110" rx="8" fill="#f3e2b9" transform="rotate(-3 130 65)"/><ellipse cx="88" cy="71" rx="55" ry="39" fill="#fdfbf1" stroke="#8d9f8b" stroke-width="2"/><ellipse cx="88" cy="71" rx="41" ry="29" fill="#f4f0db" stroke="#d6d9c7"/><path d="M58 48Q66 37 79 47L103 53L102 91L55 83Z" fill="#b77836" stroke="#8a572c" stroke-width="2"/><path d="M62 51L98 57L97 85L60 80Z" fill="#e8bf77"/><circle cx="105" cy="67" r="15" fill="#fdf8e5"/><circle cx="105" cy="67" r="8" fill="#edb042"/><ellipse cx="192" cy="76" rx="40" ry="24" fill="#fbf7e8" stroke="#98a58b"/><path d="M215 54Q242 48 238 70Q235 81 217 77" fill="none" stroke="#faf4dd" stroke-width="8"/><path d="M166 50Q164 82 192 87Q220 82 218 50Z" fill="#e5efe6" stroke="#8b9b86" stroke-width="2"/><ellipse cx="192" cy="50" rx="26" ry="9" fill="#f9faf0" stroke="#8b9b86"/><ellipse class="breakfast-tea" cx="192" cy="51" rx="21" ry="6" fill="#a86036"/><path d="M189 32q-14-8 0-14m12 14q14-8 0-14" class="breakfast-tea" stroke="#fff9e9" stroke-width="2" fill="none"/><path d="M27 43V96m-4-53v13m8-13v13M143 43v53" stroke="#8d9891" fill="none" stroke-width="2.5"/></g>'
 ];
 const labels=['预订卡与房卡 · Booking','早餐时间牌 · Breakfast hours','早餐餐桌与茶杯 · A cup of tea'];
 return '<figure class="breakfast-art" data-breakfast-art="'+step+'"><svg viewBox="0 0 260 130" role="img" aria-label="'+labels[step]+'"><rect width="260" height="130" rx="5" fill="#efe4ce"/>'+art[step]+'</svg><figcaption>'+labels[step]+'</figcaption><span class="breakfast-art-check" hidden>✓</span></figure>';
}
function bindBreakfast(){
 const start=body.querySelector('#breakfastStart'),task=body.querySelector('#breakfastTask');if(!start||!task)return;
 let idx=0,done=0;
 const live=(el)=>!!el&&el.isConnected&&body.contains(task)&&current==='hotel'&&phase==='demo'&&!lesson.hidden&&!el.disabled&&!el.closest('[hidden]');
 function render(){
  const step=hotelBreakfastSteps[idx];
  if(!step){task.innerHTML='<div class="breakfast-done" role="status">✓ Hotel day · '+done+'/3 完成！这是一项可选训练，不增加正式研学纪念章。<br>继续原酒店入住任务即可盖章。</div><button class="primary full" id="breakfastRole">继续原酒店入住对话 →</button><button class="secondary full" id="breakfastAgain">再练一次</button>';task.querySelector('#breakfastRole').onclick=e=>{if(!live(e.currentTarget))return;stopAudio();startRolePlay()};task.querySelector('#breakfastAgain').onclick=e=>{if(!live(e.currentTarget))return;idx=0;done=0;stopAudio();render()};focusLearningPart(lesson,'#breakfastTask .breakfast-done');return;}
  task.innerHTML=`<div class="breakfast-step"><small>STEP ${idx+1}/3</small><h3>${step.title}</h3><p>${step.prompt}</p>${breakfastArt(idx)}<div class="speakrow"><button id="breakfastListen" class="secondary" disabled>🔊 听英式范句</button><button id="breakfastSlow" class="secondary" disabled>慢速跟读</button></div><p id="breakfastAudio" class="audio-status" role="status">正在准备音频…</p><button id="breakfastRetry" class="secondary full" hidden>重新准备音频</button>${step.choices.map((a,i)=>`<button class="option" data-breakfast-choice="${i}">${a}</button>`).join('')}<p id="breakfastFeedback" role="status"></p><div id="breakfastResult" hidden><p><b>${step.phrase}</b><br>${step.zh}</p><p>${step.note}</p><button class="primary full" id="breakfastNext">${idx===2?'完成酒店日常':'下一段'}</button></div></div>`;
  const btn=task.querySelector('#breakfastListen'),slow=task.querySelector('#breakfastSlow'),status=task.querySelector('#breakfastAudio'),retry=task.querySelector('#breakfastRetry'),result=task.querySelector('#breakfastResult');let passed=false;
  async function ready(){retry.hidden=true;status.textContent='正在准备音频…';try{const f=clipPath(step.phrase);if(!f)throw Error('clip');if(!window.earthAudioData?.[f]){const p=audioCatalog().packed?.[f];if(!p)throw Error('pack');await loadAudioPack(p);}if(!window.earthAudioData?.[f])throw Error('asset');if(!btn.isConnected||lesson.hidden||current!=='hotel'||phase!=='demo')return;btn.disabled=false;slow.disabled=false;status.textContent='内置英式音频已就绪 · 点击播放'}catch{if(btn.isConnected&&!lesson.hidden&&current==='hotel'&&phase==='demo'){status.textContent='音频加载失败，可以先阅读练习或重试。';retry.hidden=false}}}
  ready();retry.onclick=e=>{if(live(e.currentTarget))ready()};btn.onclick=e=>{if(live(e.currentTarget))listen(step.phrase,.92)};slow.onclick=e=>{if(live(e.currentTarget))listen(step.phrase,.67)};
  task.querySelectorAll('[data-breakfast-choice]').forEach(b=>b.onclick=()=>{
   if(passed||!live(b))return;
   if(+b.dataset.breakfastChoice!==step.correct){task.querySelector('#breakfastFeedback').textContent='Try again. 看看情境提示，再选择。';return}
   done++;passed=true;task.querySelector('.breakfast-art').classList.add('is-confirmed');task.querySelector('.breakfast-art-check').hidden=false;task.querySelector('#breakfastFeedback').textContent='✓ Well done!';result.hidden=false;
   b.classList.add('correct');task.querySelectorAll('[data-breakfast-choice]').forEach(choice=>choice.disabled=true);
   focusLearningPart(lesson,'#breakfastFeedback',false,'✓ Well done! '+step.phrase);
  });
  task.querySelector('#breakfastNext').onclick=e=>{if(!passed||!live(e.currentTarget))return;e.currentTarget.disabled=true;passed=false;idx++;stopAudio();render()};
  focusLearningPart(lesson,'#breakfastTask .breakfast-step h3',false,'STEP '+(idx+1)+'/3 · '+step.title);
 }
 start.onclick=e=>{if(!live(e.currentTarget))return;stopAudio();start.hidden=true;render()};
}

const pronCases={
 pay:{scene:'shopping',label:'付款',place:'YORK · WAND SHOP',phrase:'Can I pay by card?',zh:'我能刷卡付款吗？',chunks:[['Can','weak'],['I',''],['pay','stress'],['by',''],['card?','stress']],tip:'can 在不强调能力或许可时常轻读 /kən/；强调 can 时常读 /kæn/。试着突出 PAY、CARD，强调具体支付方式。重音会随语境改变。',question:'What does the customer want to do?',answers:['Pay by card.','Pay in cash.','Find a railway station.'],answer:0,check:'When can is not stressed, which sound is common?',options:['/kæn/（强读）','/kən/（弱读）'],correct:1,explain:'/kən/ 的 /ə/ 是短、轻的中央元音（schwa）。不要把所有英语口音或每个语境都限制为一种读法。'},
 food:{scene:'restaurant',label:'点餐',place:'YORK · TAVERN',phrase:'Could I have the fish and chips, please?',zh:'请给我一份炸鱼薯条。',chunks:[['Could I have the',''],['fish','stress'],['and','weak'],['chips,','stress'],['please?','']],tip:'在自然语流中，连接词 and 常弱化为 /ən/，甚至 /n/；需要对比、强调时可用强读 /ænd/。让 FISH 和 CHIPS 更清楚即可，不要求刻意吞音。',question:'What is the customer ordering?',answers:['A sandwich.','Fish and chips.','A cup of coffee.'],answer:1,check:'Which words tell the waiter what food you want?',options:['fish · chips','and · the'],correct:0,explain:'fish 与 chips 传递主要信息；and 往往更轻、更短。清楚与自然比模仿某一种口音更重要。'},
 train:{scene:'rail',label:'买票',place:'KING’S CROSS · RAIL',phrase:'I’d like a return ticket to York, please.',zh:'我想买一张去约克的往返票，谢谢。',chunks:[['I’d like',''],['a','weak'],['return','stress'],['ticket','stress'],['to','weak'],['York,','stress'],['please.','']],tip:'a 通常读 /ə/；to 在辅音前且不强调时常读 /tə/。return 的词重音在第二音节（re-TURN），ticket 在第一音节（TICK-et）。地名 York 常是句子的关键信息。',question:'Where does the passenger want to go?',answers:['Cambridge.','London.','York.'],answer:2,check:'Which syllable is stressed in return?',options:['RE-turn','re-TURN'],correct:1,explain:'return 的第二音节更突出，a 与 to 可以更轻。听辨时先抓地点和票种。'},
 photo:{scene:'landmarks',label:'拍照',place:'WESTMINSTER · BIG BEN',phrase:'Could you take a photo for me?',zh:'可以帮我拍张照吗？',chunks:[['Could you',''],['take','stress'],['a','weak'],['photo','stress'],['for','weak'],['me?','']],tip:'photo 的词重音在第一音节 PHO-to。for 不强调且在辅音前时，在常见非卷舌英式发音中可读 /fə/；a 通常为 /ə/。也可根据句意强调 ME。',question:'What is the traveller asking for?',answers:['Directions to a hotel.','A photo.','A train ticket.'],answer:1,check:'Which syllable is stressed in photo?',options:['PHO-to','pho-TO'],correct:0,explain:'PHO-to 的第一个音节突出。尝试平缓地连读短语，在句中让关键信息更清楚。'},
 hotel:{scene:'hotel',label:'早餐',place:'HOTEL · BREAKFAST',phrase:'What time is breakfast?',zh:'早餐是几点？',chunks:[['What',''],['time','stress'],['is',''],['breakfast?','stress']],tip:'breakfast 在常见英式发音中是 /ˈbrek.fəst/，第一音节 BREAK 更响亮、清晰；后一个音节通常较轻。问时间时可以突出 TIME，语境不同也可以强调 BREAKFAST。',question:'What information does the guest need?',answers:['The breakfast time.','The room price.','The railway platform.'],answer:0,check:'Which syllable is stressed in breakfast?',options:['break-FAST','BREAK-fast'],correct:1,explain:'BREAK-fast：第一音节重读，第二音节的 /ə/ 轻而短。先分两拍，再用自然速度说整句。',contrast:'breakfast',sceneLabel:'酒店入住'},
 punt:{scene:'punting',label:'撑篙船',place:'CAMBRIDGE · RIVER CAM',phrase:'Would you like a guided tour or a self-hire punt?',zh:'您想要有向导的游览，还是自行租船？',chunks:[['Would you','linked'],['like',''],['a','weak'],['guided tour','stress'],['or a',''],['self-hire punt?','stress']],tip:'would 的末尾 /d/ 紧邻 you 开头的 /j/ 时，日常语流中有时形成 /dʒ/，如 /wʊdʒə/。清楚地分开说 /wʊd juː/ 也可以。不要强迫自己吞音；把两种船的区别说清楚最重要。',question:'What does the guide want you to choose?',answers:['An adult or child ticket.','A guided tour or a self-hire punt.','A bus or a train.'],answer:1,check:'When /d/ and /j/ meet in natural speech, what may you hear?',options:['/dʒ/（像 job 开头的音）','/s/（像 see 开头的音）'],correct:0,explain:'/d/ 和 /j/ 有时融合为 /dʒ/。这是可选的自然语流变化，并非每位说话者或每个语境都一样。',contrast:'would-you',sceneLabel:'剑桥撑篙船'}
};
const pronDone=new Set(),pronScene={shopping:'pay',restaurant:'food',rail:'train',landmarks:'photo',hotel:'hotel',punting:'punt'};
function pronunciationEntry(id){const k=pronScene[id];return k?'<section class="pron-entry"><span class="memory-label">60-SECOND SPEAKING LAB</span><b>像当地人一样自然表达</b><p>先盲听，再看弱读、重音与连读提示。可慢读和本机录音对照，不影响正式通关。</p><button type="button" class="secondary full" data-pron="'+k+'">🎧 英式自然口语 · '+pronCases[k].label+'</button></section>':''}
function openPronunciation(key='pay'){
 const t=pronCases[key]||pronCases.pay;key=pronCases[key]?key:'pay';
 stopAudio();clearRecord();current=null;goTo(t.scene);showLessonSheet();
 document.querySelector('#lessonTag').textContent='BRITISH ENGLISH · SPEAKING LAB';
 document.querySelector('#lessonTitle').textContent='🎧 自然口语 · '+t.label;
 const keys=Object.keys(pronCases),seen=pronDone.has(key);
 let understood=seen,conceptDone=seen;
 body.innerHTML=`<section class="pron-panel"><div class="memory-label">${t.place} · OPTIONAL STUDY</div><div class="pron-tabs">${keys.map((k,i)=>`<button type="button" class="secondary ${k===key?'active':''}" aria-pressed="${k===key}" data-pron-tab="${k}">${pronDone.has(k)?'✓ ':''}${i+1} · ${pronCases[k].label}</button>`).join('')}</div><div class="pron-header"><div><small>01 · LISTEN FIRST</small><h3>先听，抓住关键信息</h3><p>暂时不看字幕；听一两遍，再选择你听到的意思。听力不便时也可直接显示文字。</p></div><div class="pron-count" id="pronCount">${pronDone.size}/${keys.length}</div></div>
 <div class="speakrow"><button class="primary" id="pronPlay" disabled>▶ 正常范读</button><button class="secondary" id="pronSlow" disabled>🐢 慢速</button><button class="secondary" id="pronStop">停止</button></div><p id="audioStatus" role="status" class="audio-status">正在准备内置英式 MP3…</p><button class="secondary full" id="pronRetry" hidden>重新准备音频</button><button class="secondary full" id="pronReveal" aria-expanded="${seen?'true':'false'}">${seen?'隐藏英文字幕':'显示英文字幕与中文'}</button>
 <div id="pronTranscript" ${seen?'':'hidden'}><p><strong>${t.phrase}</strong></p><p>${t.zh}</p></div><h3>${t.question}</h3>${t.answers.map((a,i)=>`<button class="option" data-pron-answer="${i}">${a}</button>`).join('')}<p id="pronFeedback" role="status">${seen?'✓ 已完成听辨。':''}</p></section>
 <section class="pron-panel" id="pronRhythm" ${seen?'':'hidden'}><div class="memory-label">02 · NOTICE THE RHYTHM</div><h3>找出重点，轻读其余</h3><div class="pron-beat-cue"><small>先拍重点 · 再连成一句</small><div aria-label="建议强调的词语">${t.chunks.filter(([,c])=>c==='stress').map(([w])=>'<span>'+w+'</span>').join('')}</div><p>先轻拍桌面并读这些词，再按自然速度补全整句。仅是节奏提示，不对应录音时间。</p></div><div class="pron-phrase" aria-label="${t.phrase}">${t.chunks.map(([w,c])=>`<span class="pron-token ${c}">${w}</span>`).join(' ')}</div><div class="pron-legend"><span><i class="strong"></i> 建议强调</span><span><i class="weak"></i> 可弱读</span>${t.contrast==='would-you'?'<span><i class="linked"></i> 可相邻音融合</span>':''}</div><p>${t.tip}</p>${t.contrast==='breakfast'?'<div class="pron-contrast" role="group" aria-label="早餐词重音示意"><span class="pron-beat"><b>BREAK</b><small>/brek/ · 重读</small></span><span class="pron-beat quiet"><b>fast</b><small>/fəst/ · 轻读</small></span><small>两拍示意，不是音频波形；读出完整词 breakfast。</small></div>':t.contrast==='would-you'?'<div class="pron-contrast pron-merge" role="group" aria-label="would you 相邻音融合示意"><div><b>WOULD</b><b>YOU</b><small>/d/ + /j/</small></div><span aria-hidden="true">↓</span><div><b>WOULD‿YOU</b><small>/wʊdʒə/ · 日常语流中的一种可能</small></div><small>发音示意，不是对本站录音的逐音分析。分开说也正确。</small></div>':''}<p class="muted">这是教学建议，不是逐字分析录音或实时纠音。重点依语境和说话人变化。</p><h3>${t.check}</h3>${t.options.map((a,i)=>`<button class="option" data-pron-concept="${i}">${a}</button>`).join('')}<p id="pronConceptResult" role="status">${seen?'✓ '+t.explain:''}</p></section>
 <section class="pron-panel" id="pronPractice" ${seen?'':'hidden'}><div class="memory-label">03 · SHADOW & SPEAK</div><h3>跟读三遍，再自己说</h3><ol class="pron-steps"><li>听一遍完整范句。</li><li>慢速跟读，注意重点词。</li><li>关掉范读，独立说一遍；可以录音回听对照。</li></ol><div class="speakrow"><button id="pronAgain" class="secondary">🔊 再听</button><button id="pronPracticeSlow" class="secondary">🐢 慢读</button></div><button id="pronRecord" class="primary full">🎙️ 本机录音 / 回听（可选）</button><p class="muted">录音最长8秒，留在当前页面，不上传、不保存身份；由自己对照听，不是 AI 纠音评分。</p><button id="pronNext" class="primary full">${key===keys[keys.length-1]?'完成口语练习 · 返回场景':'下一句 · '+pronCases[keys[keys.indexOf(key)+1]].label}</button></section>
 <section class="pron-panel"><button id="pronScene" class="secondary full">← 返回 ${t.sceneLabel||t.label}正式研学 · 盖章</button><p class="muted">${keys.length} 个可选练习，进度仅本次打开页面记录，不增加研学纪念章。</p><details class="video-details"><summary>🎬 B站英式音标资源（选学）</summary>${studyVideoCard('pronunciation')}</details><details><summary>学习方法参考（选学）</summary><p><a href="https://downloads.bbc.co.uk/learningenglish/towardsadvanced/unit_16/bbc_tims_pron_wkshp_can.pdf" target="_blank" rel="noopener noreferrer">BBC Learning English · can 弱读</a></p><p><a href="https://downloads.bbc.co.uk/learningenglish/towardsadvanced/unit_12/bbc_tims_pron_wkshp_and.pdf" target="_blank" rel="noopener noreferrer">BBC Learning English · and 弱读</a></p><p><a href="https://learnenglish.britishcouncil.org/level/improve-your-english-level/how-can-i-improve-my-english-pronunciation" target="_blank" rel="noopener noreferrer">British Council · 听与录音对照</a></p><p><a href="https://dictionary.cambridge.org/pronunciation/english/breakfast" target="_blank" rel="noopener noreferrer">Cambridge Dictionary · breakfast 词重音</a></p><p><a href="https://africa.teachingenglish.org.uk/classroom/pronunciation/assimilation-d-and-j" target="_blank" rel="noopener noreferrer">British Council · /d/ 与 /j/ 相邻音融合</a></p><small>以上为独立外链；课程范读使用本站已有英式音频，不是 BBC 原声或合作课程。</small></details></section>`;
 const panel=body.querySelector('#pronCount'),status=body.querySelector('#audioStatus'),retry=body.querySelector('#pronRetry'),play=body.querySelector('#pronPlay'),slow=body.querySelector('#pronSlow'),again=body.querySelector('#pronAgain'),practiceSlow=body.querySelector('#pronPracticeSlow'),record=body.querySelector('#pronRecord');
 const live=node=>!!node?.isConnected&&!node.disabled&&!lesson.hidden&&body.contains(node)&&!node.closest('[hidden],[inert]');
 const currentPanel=()=>panel.isConnected&&!lesson.hidden&&body.contains(panel)&&!panel.closest('[hidden],[inert]');
 const modelBtns=[play,slow,again,practiceSlow,record];modelBtns.forEach(b=>b.disabled=true);
 async function prepare(){if(!currentPanel())return;retry.hidden=true;status.textContent='正在准备内置英式 MP3…';try{const file=clipPath(t.phrase);if(!file)throw Error('missing clip');if(!window.earthAudioData?.[file]){const p=audioCatalog().packed?.[file];if(!p)throw Error('missing pack');await loadAudioPack(p);}if(!window.earthAudioData?.[file])throw Error('missing audio');if(!currentPanel())return;status.textContent='内置英式音频已就绪 · 点击播放';modelBtns.forEach(b=>b.disabled=false)}catch(e){if(!currentPanel())return;status.textContent='音频准备失败，请重新准备或先看文字练习。';retry.hidden=false}}
 prepare();retry.onclick=()=>{if(live(retry))prepare()};const hear=(btn,rate)=>{if(live(btn))listen(t.phrase,rate)};play.onclick=()=>hear(play,.92);slow.onclick=()=>hear(slow,.67);again.onclick=()=>hear(again,.92);practiceSlow.onclick=()=>hear(practiceSlow,.67);const stop=body.querySelector('#pronStop');stop.onclick=()=>{if(!live(stop))return;stopAudio();status.textContent='已停止，可以重听。'};
 const transcript=body.querySelector('#pronTranscript'),reveal=body.querySelector('#pronReveal');
 function revealText(on){transcript.hidden=!on;reveal.textContent=on?'隐藏英文字幕':'显示英文字幕与中文';reveal.setAttribute('aria-expanded',String(on));}
 reveal.onclick=()=>{if(live(reveal))revealText(transcript.hidden)};
 const route=k=>{openPronunciation(k);focusLearningPart(lesson,'[data-pron-tab="'+k+'"]')};
 body.querySelectorAll('[data-pron-tab]').forEach(b=>b.onclick=()=>{if(live(b))route(b.dataset.pronTab)});
 // A completed optional exercise retains its positive feedback and selected
 // answer, while wrong attempts before success remain freely retryable.
 const answerButtons=[...body.querySelectorAll('[data-pron-answer]')],conceptButtons=[...body.querySelectorAll('[data-pron-concept]')];
 function lockPronOptions(buttons,correct){buttons.forEach((button,i)=>{const selected=i===correct;button.classList.toggle('correct',selected);button.setAttribute('aria-pressed',String(selected));button.disabled=!selected;});}
 function showListeningComplete(){lockPronOptions(answerButtons,t.answer);body.querySelector('#pronFeedback').textContent='✓ '+t.answers[t.answer];body.querySelector('#pronRhythm').hidden=false;}
 function showConceptComplete(){lockPronOptions(conceptButtons,t.correct);body.querySelector('#pronConceptResult').textContent='✓ '+t.explain;body.querySelector('#pronPractice').hidden=false;}
 if(seen){showListeningComplete();showConceptComplete();}
 answerButtons.forEach(b=>b.onclick=()=>{if(!live(b)||understood)return;if(+b.dataset.pronAnswer!==t.answer){body.querySelector('#pronFeedback').textContent='再听一次，注意关键词。';return}understood=true;revealText(true);showListeningComplete();focusLearningPart(lesson,'#pronRhythm h3',false,'听辨正确 · 找出重点，轻读其余');});
 conceptButtons.forEach(b=>b.onclick=()=>{if(!live(b)||!understood||conceptDone)return;if(+b.dataset.pronConcept!==t.correct){body.querySelector('#pronConceptResult').textContent='再看一下上方的发音提示。';return}conceptDone=true;pronDone.add(key);panel.textContent=pronDone.size+'/'+keys.length;showConceptComplete();const active=body.querySelector('.pron-tabs .active');if(!active.textContent.startsWith('✓'))active.textContent='✓ '+active.textContent;focusLearningPart(lesson,'#pronPractice h3',false,'发音知识正确 · 跟读三遍，再自己说');});
 record.onclick=()=>{if(live(record))window.openVoicePractice(t.phrase,t.zh,'pronunciation')};
 const formal=()=>{goTo(t.scene);openLesson(t.scene)};
 const scene=body.querySelector('#pronScene');scene.onclick=()=>{if(live(scene))formal()};
 const nextButton=body.querySelector('#pronNext');nextButton.onclick=()=>{if(!live(nextButton)||!conceptDone)return;let next=keys[keys.indexOf(key)+1];if(next)route(next);else formal()};
 lesson.scrollTop=0;state();
}

const camStops={
 camriver:{title:'River Cam · Bridge of Sighs',zh:'康河 · 叹息桥',hint:'从撑篙船座位看过去，注意石拱、哥特式窗洞、河岸红砖与水面。叹息桥属于 St John’s College，连接学院建筑。参考康河真实建筑与旅拍细节设计。',phrase:'A guided tour, please. How long does it last?',zhPhrase:'请给我有向导的游览。它持续多久？',question:'You and a friend want a guide to steer the boat. Which booking is right?',answers:['Two seats on a guided punt, please.','One self-hire punt, please.','A train ticket to London, please.'],correct:0,explain:'Two seats · two people × £18 = £36. Guided means someone else steers the punt. Stay seated and follow the guide’s instructions.',next:'camturing',nextLabel:'走进国王学院 · 图灵'},
 camturing:{title:'King’s College · Alan Turing',zh:'国王学院 · 图灵',hint:'国王学院是图灵求学的地方。他于1931年入学读数学，1935年成为学院研究员。1936年的工作提出了通用机器的理论。和牛顿一样，他曾在剑桥求学，但两人相隔数百年，并非同时代人。观察学院建筑与科学学习桌。',phrase:'Which college is this?',zhPhrase:'这是哪所学院？',question:'Which college did Alan Turing study at?',answers:['Trinity College.','King’s College.','St John’s College.'],correct:1,explain:'Alan Turing studied mathematics at King’s College. A computer follows instructions. 今天的方向小游戏只是计算思维入门，不是图灵机的复刻。',next:'camnewton',nextLabel:'前往三一学院 · 牛顿'},
 camnewton:{title:'Trinity College · Newton',zh:'三一学院 · 牛顿',hint:'走近大门旁的苹果树，找一找树冠里的苹果。这里的树是林肯郡 Woolsthorpe 原树的嫁接后代；牛顿观察苹果与重力的故事并不是发生在剑桥。1661年，刚入学的牛顿与博物学家 John Ray 同在三一学院，Ray 已是学院研究员。2026年这片花园被重新设计为 Ray’s Garden。',phrase:'Newton was a famous scientist.',zhPhrase:'牛顿是一位著名的科学家。',question:'What pulls the apple towards the ground?',answers:['Light.','The wind.','Gravity.'],correct:2,explain:'Gravity pulls the apple towards the ground. 重力使苹果下落。这里用动画表示方向，不是精确物理实验。',next:null,nextLabel:'完成科学探索 · 返回正式学院任务'}
};
// Original story index for the existing three Cambridge stops. Learning order, not chronology or geographic navigation.
const camStoryIndex={
 camriver:{label:'康河',college:'St John’s',year:'1831 · 建成',icon:'<path d="M2 19h28M3 15h26V7H3zM6 15a10 7 0 0 1 20 0M9 8v5m7-5v5m7-5v5"/><path d="M2 23q5-3 10 0t10 0t8 0"/>'},
 camturing:{label:'图灵',college:'King’s',year:'1931 · 入学',icon:'<rect x="6" y="4" width="20" height="16" rx="2"/><path d="M11 8h3v3h-3zm7 4h3v3h-3zM2 9h4m-4 6h4m20-6h4m-4 6h4M10 20v4m6-4v4m6-4v4"/>'},
 camnewton:{label:'牛顿',college:'Trinity',year:'1661 · 求学',icon:'<path d="M16 8c-6-6-13 0-12 6 1 6 6 11 12 8 6 3 11-2 12-8 1-6-6-12-12-6zM16 8c0-4 2-6 5-7M17 6c2-4 6-4 8-3-1 4-5 5-8 3z"/>'}
};
function camStoryNav(steps,id){
 return '<div class="cam-story" role="group" aria-label="剑桥三站故事路线"><div class="cam-story-label"><b>剑桥三站故事路线</b><small>研学顺序 · 非时间线</small></div><div class="cam-tabs cam-story-tabs">'+steps.map((k,i)=>{const t=camStoryIndex[k],active=k===id,done=camDone.has(k);return '<button type="button" class="secondary '+(active?'active':'')+'" data-cam-stop="'+k+'" '+(active?'aria-current="step" ':'')+'aria-label="'+(i+1)+' '+t.label+' · '+t.college+' · '+t.year+(done?' · 已完成观察':'')+'"><svg aria-hidden="true" viewBox="0 0 32 28" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+t.icon+'</svg><b>'+(done?'✓ ':'')+(i+1)+' · '+t.label+'</b><span>'+t.college+'</span><small>'+t.year+'</small></button>'}).join('')+'</div><p class="cam-story-caption">同在剑桥，跨越不同时代 · 非实地导航</p></div>';
}
const camDone=new Set();
function openCamWalk(id){
 const t=camStops[id];stopAudio();clearRecord();current=null;showLessonSheet();
 document.querySelector('#lessonTag').textContent='CAMBRIDGE · RIVER & SCIENCE';
 document.querySelector('#lessonTitle').textContent='🧭 '+t.title+' · '+t.zh;
 const steps=Object.keys(camStops),seen=camDone.has(id);
 const extra=id==='camriver'?'<section class="cam-lab"><div class="memory-label">PUNT TICKETS · SIMULATION</div><div class="cam-ticket"><b>Guided tour</b><span>45 minutes · £18 per person</span><b>Self-hire punt</b><span>60 minutes · £40 per boat</span></div><p>两人想要有人掌篙，请用英文询问并选择。练习价格与时长均虚构，不是现行票价。</p><div class="speakrow"><button id="camPrice" class="secondary">🔊 How much is it per person?</button><button id="camSafe" class="secondary">🔊 Are life jackets available?</button></div><p class="muted">per person 每人；per boat 每条船。向导带领不等于保证安全，请遵守实际运营方要求。</p></section>':id==='camturing'?'<section class="cam-lab eo-turing-lab"><div class="memory-label">THINK IN ENGLISH · FOLLOW INSTRUCTIONS</div><h3 id="camPuzzleTitle" tabindex="-1">Can you guide the cursor to the goal?</h3><p>先说 “Move right.”，再按英文方向键。绕过 BLOCK 障碍，浅金格记录走过的位置。指令为文字练习。</p><div class="cam-board eo-command-board" id="camBoard" role="group" aria-label="三乘三方向任务"></div><div class="cam-arrows"><button data-cam-dir="up">↑ Up</button><button data-cam-dir="left">← Left</button><button data-cam-dir="down">↓ Down</button><button data-cam-dir="right">→ Right</button></div><p id="camRobot" role="status">START · Try a direction.</p><div class="eo-command-trace"><small>MY INSTRUCTIONS · 我的指令记录</small><ol id="camTrace" aria-label="已执行的英语方向指令"></ol><p id="camTraceEmpty" class="muted">先选择方向，走通的指令才会记下来。</p></div><button id="camReset" class="secondary full">重新开始指令练习</button></section>':'<section class="cam-lab"><div class="memory-label">GRAVITY · OBSERVE</div><h3>What happens when the apple falls?</h3><div id="camAppleScene" role="img" aria-label="挂在树枝上的苹果，等待下落"><svg viewBox="0 0 340 194" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="newtonSky" x2="0" y2="1"><stop stop-color="#e5eee3"/><stop offset="1" stop-color="#f8f3dc"/></linearGradient><linearGradient id="newtonApple" x2=".65" y2="1"><stop stop-color="#e78c58"/><stop offset=".6" stop-color="#bc4f36"/><stop offset="1" stop-color="#8b332a"/></linearGradient></defs><rect width="340" height="194" fill="url(#newtonSky)"/><path d="M0 127Q42 108 113 125T246 118T340 121V194H0Z" fill="#c5d2a5"/><path d="M0 161Q62 154 118 163T238 162T340 162V194H0Z" fill="#8da477"/><path d="M0 163H340" stroke="#627b57" stroke-dasharray="4 4" opacity=".6"/><path d="M0 166L0 0H31Q24 29 40 51L32 166Z" fill="#735d45"/><path d="M7 78Q44 38 111 40Q142 37 173 20" stroke="#866a4b" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M22 59Q65 12 112 14M71 40Q95 60 131 56M124 33Q145 18 159 17" stroke="#a48a64" stroke-width="4" stroke-linecap="round" fill="none"/><g fill="#66895b"><path d="M40 45Q19 22 58 15Q73 38 40 45Z"/><path d="M69 29Q55 2 100 4Q100 27 69 29Z"/><path d="M100 25Q91 0 128 3Q130 26 100 25Z"/><path d="M121 43Q98 55 88 32Q120 22 121 43Z"/><path d="M153 25Q141 0 180 7Q181 27 153 25Z"/><path d="M151 44Q171 25 183 45Q169 62 151 44Z"/></g><g fill="#9bb17b"><path d="M61 19Q56 9 79 1Q85 22 61 19Z"/><path d="M108 52Q129 39 142 57Q123 71 108 52Z"/><path d="M166 12Q182 0 196 13Q190 32 166 12Z"/></g><g fill="#f7f3db" stroke="#b9b988" opacity=".85"><path d="M37 177l3-7 3 7zM77 186l3-9 3 9zM244 179l3-9 3 9zM300 185l3-8 3 8z"/></g><ellipse class="newton-shadow" cx="169" cy="164" rx="19" ry="3" fill="#425d43" opacity=".16"/><g class="newton-drop-path" fill="none" stroke="#31594b" stroke-linecap="round"><path d="M169 66V145" stroke-width="1.6" stroke-dasharray="3 5"/><path d="M207 72V139M200 132L207 139L214 132" stroke-width="2.3"/></g><g class="newton-gravity" fill="#234838" font-family="system-ui,sans-serif"><rect x="220" y="91" width="106" height="42" rx="8" fill="#fffbee" stroke="#c1cdb3"/><text x="230" y="107" font-size="12" font-weight="700">Gravity</text><text x="230" y="122" font-size="10">towards Earth</text></g><g class="newton-apple"><path d="M169 35q-2-6 2-11" fill="none" stroke="#624a32" stroke-width="2.5" stroke-linecap="round"/><path d="M171 28q11-8 16-2q-8 9-16 2" fill="#5d8850"/><path d="M169 38C145 25 144 52 160 61Q169 65 175 61C194 54 187 27 169 38Z" fill="url(#newtonApple)" stroke="#963d2c" stroke-width=".7"/><path d="M155 39q-7 5-5 12" fill="none" stroke="#f7b978" stroke-linecap="round" stroke-width="2.6"/></g><g font-family="system-ui,sans-serif" fill="#35503b"><text x="13" y="187" font-size="10" font-weight="700" letter-spacing=".7">RAY’S GARDEN · STUDY</text><text x="326" y="187" font-size="11" font-weight="700" text-anchor="end">GROUND</text></g></svg></div><button id="camDrop" class="primary full">Drop the apple · 让苹果落下</button><p id="camDropStatus" role="status">预测苹果会往哪个方向移动。</p></section>';
 body.innerHTML=`<section class="cam-card"><div class="memory-label">CAMBRIDGE FIELD STUDY · OPTIONAL</div>${camStoryNav(steps,id)}<h3>${t.title}</h3><p>${t.hint}</p><button class="primary full" id="camLook">👁️ ${id==='camriver'?'从船上观察 · 进入康河':'进入原创3D学院观察点'}</button><small class="muted">返回 3D 时，可点击“继续任务”回来。${id==='camriver'?'点击“向桥靠近”可切换更近的观察视角。':id==='camturing'?'点击“近看指令桌”观察与下方方向游戏一致的3×3模型。':id==='camnewton'?'点击“近看苹果”观察树冠；点击 Newton study 返回原有重力观察。':' '} 三个学习站分别探索康河、国王学院和三一学院。</small></section>
 <section class="cam-card"><div class="memory-label">LISTEN · REPEAT</div><h3>${t.phrase}</h3><p>${t.zhPhrase}</p><div class="speakrow"><button class="secondary" id="camListen">🔊 内置英式范读</button><button class="secondary" id="camSlow">🐢 慢速读</button></div><p id="audioStatus" class="audio-status" role="status">正在准备内置英式音频…</p></section>${extra}
 <section class="cam-card"><div class="memory-label">CHECK YOUR UNDERSTANDING</div><h3>${t.question}</h3>${t.answers.map((a,i)=>`<button class="option" data-cam-choice="${i}">${a}</button>`).join('')}<p id="camResult" role="status">${seen?'✓ 已完成 · '+t.answers[t.correct]:''}</p><div id="camExplain" ${seen?'':'hidden'}><p>${t.explain}</p><button id="camNext" class="primary full">${t.nextLabel}</button></div><p class="muted" id="camCount">科学观察 · ${camDone.size}/3；不增加正式研学纪念章。</p><button class="secondary full" id="camFormal">← 返回正式${id==='camnewton'?'学院':'撑篙船'}任务 · 盖章</button></section>
 <section class="cam-card"><div class="memory-label">OFFICIAL REFERENCES · 选学</div><p><a href="https://www.joh.cam.ac.uk/about-us/our-history/the-bridge-of-sighs" target="_blank" rel="noopener noreferrer">St John’s College · Bridge of Sighs</a></p><p><a href="https://turingarchive.kings.cam.ac.uk/about-alan-turing" target="_blank" rel="noopener noreferrer">King’s College · Turing Archive</a></p><p><a href="https://www.trin.cam.ac.uk/news/john-rays-garden-reimagined/" target="_blank" rel="noopener noreferrer">Trinity College · Newton’s tree & Ray’s Garden</a></p><p><a href="https://www.trin.cam.ac.uk/library/highlights/" target="_blank" rel="noopener noreferrer">Trinity Library · Newton 1661 年求学资料</a></p><small>核心教学和音频均在本站内完成。</small></section>`;
 const packed=audioCatalog().packed?.[clipPath(t.phrase)];if(packed)primeOptionalAudio([packed]);
 const route=k=>{goTo(k);openCamWalk(k);focusLearningPart(lesson,'[data-cam-stop="'+k+'"]')};
 const card=body.querySelector('.cam-card'),live=b=>!!b?.isConnected&&card.isConnected&&body.contains(card)&&body.contains(b)&&!lesson.hidden&&!b.disabled&&!b.closest('[hidden],[inert]')&&b.getClientRects().length>0;
 const bind=(selector,fn)=>{const b=body.querySelector(selector);if(b)b.onclick=()=>{if(live(b))fn(b)};};
 bind('#camLook',()=>{closeLesson();goTo(id)});
 body.querySelectorAll('[data-cam-stop]').forEach(b=>b.onclick=()=>{if(live(b))route(b.dataset.camStop)});
 bind('#camListen',()=>listen(t.phrase));
 bind('#camSlow',()=>listen(t.phrase,.67));
 bind('#camPrice',()=>listen('How much is it per person?'));
 bind('#camSafe',()=>listen('Are life jackets available?'));
 let robotWon=seen,dropped=seen;
 if(id==='camturing'){
  let pos=6,moves=0,trace=[];const visited=new Map([[6,0]]),walls=new Set([3,5]),board=document.querySelector('#camBoard'),msg=document.querySelector('#camRobot'),history=body.querySelector('#camTrace'),empty=body.querySelector('#camTraceEmpty');
  const arrows={up:'↑',down:'↓',left:'←',right:'→'};
  function renderBoard(){
   board.innerHTML=Array.from({length:9},(_,i)=>{
    const step=visited.get(i),label=i===pos?'当前位置':walls.has(i)?'障碍':i===2?'目标':i===6?'起点':'空格';
    return `<div class="cam-cell ${walls.has(i)?'wall':''} ${i===pos?'here':''} ${i===2?'goal':''} ${step!==undefined?'visited':''}" aria-label="${label}${step!==undefined?'，最后到达第'+step+'步':''}">${i===pos?'●':walls.has(i)?'BLOCK':i===2?'GOAL':i===6?'START':'·'}${step!==undefined?'<small class="eo-command-step" aria-hidden="true">'+step+'</small>':''}</div>`;
   }).join('');
   history.start=Math.max(1,moves-trace.length+1);history.innerHTML=trace.map(dir=>'<li><span aria-hidden="true">'+arrows[dir]+'</span> Move '+dir+'.</li>').join('');
   empty.hidden=trace.length>0;history.hidden=!trace.length;history.setAttribute('aria-label',moves>trace.length?'最近'+trace.length+'个已执行的英语方向指令，总计'+moves+'步':'已执行的英语方向指令');
  }
  function move(dir){if(robotWon&&pos===2){msg.textContent='Goal reached. Reset to play again.';return}const row=Math.floor(pos/3),col=pos%3,delta={up:[-1,0],down:[1,0],left:[0,-1],right:[0,1]}[dir],r=row+delta[0],c=col+delta[1],next=r*3+c;if(r<0||r>2||c<0||c>2||walls.has(next)){msg.textContent='Blocked! Try another direction. 不能通过，请换个方向。';return}pos=next;moves++;visited.set(pos,moves);trace.push(dir);if(trace.length>12)trace.shift();renderBoard();msg.textContent='Move '+dir+'. · '+moves+' instructions.';if(pos===2){robotWon=true;msg.textContent='✓ Goal reached in '+moves+' instructions! 指令成功。现在回答学院问题。'}}
  body.querySelectorAll('[data-cam-dir]').forEach(b=>b.onclick=()=>{if(live(b))move(b.dataset.camDir)});bind('#camReset',()=>{pos=6;moves=0;robotWon=false;visited.clear();visited.set(6,0);trace=[];renderBoard();msg.textContent='START · Try a direction.'});renderBoard();
 }
 if(id==='camnewton'){
  const apple=body.querySelector('#camAppleScene'),status=body.querySelector('#camDropStatus');
  function revealApple(btn){const top=Math.max(lesson.getBoundingClientRect().top,lesson.querySelector('.sheethead').getBoundingClientRect().bottom)+8,bottom=lesson.getBoundingClientRect().bottom-8,a=apple.getBoundingClientRect(),r=btn.getBoundingClientRect();if(r.bottom-a.top<=bottom-top&&a.top<top)lesson.scrollTop+=a.top-top;}
  bind('#camDrop',btn=>{revealApple(btn);if(apple.classList.contains('fallen')){apple.classList.remove('fallen');apple.setAttribute('aria-label','挂在树枝上的苹果，等待下落');btn.textContent='Drop the apple · 让苹果落下';status.textContent='Ready to observe again. 再观察一次。';dropped=seen;return}apple.classList.add('fallen');apple.setAttribute('aria-label','苹果沿竖直方向落到地面，箭头标示重力向地球的方向');btn.textContent='Try again · 再观察一次';dropped=true;status.textContent='The apple moves down towards the ground. 苹果向地面落下。';});
 }
 body.querySelectorAll('[data-cam-choice]').forEach(b=>b.onclick=()=>{
  if(!live(b))return;const result=document.querySelector('#camResult');
  if(id==='camturing'&&!robotWon){result.textContent='先完成上方方向指令，把圆点带到 GOAL。';return}
  if(id==='camnewton'&&!dropped){result.textContent='先点击 Drop the apple，观察下落方向。';return}
  if(Number(b.dataset.camChoice)!==t.correct){result.textContent='Look again. 再看看线索。';return;}
  camDone.add(id);result.textContent='✓ Well done! '+t.answers[t.correct];document.querySelector('#camExplain').hidden=false;document.querySelector('#camCount').textContent='科学观察 · '+camDone.size+'/3；不增加正式研学纪念章。';const active=body.querySelector('.cam-tabs .active'),activeName=active?.querySelector('b');if(activeName&&!activeName.textContent.startsWith('✓')){activeName.textContent='✓ '+activeName.textContent;active.setAttribute('aria-label',active.getAttribute('aria-label')+' · 已完成观察');}
 });
 const formal=()=>{const k=id==='camnewton'?'cambridgecollege':'punting';goTo(k);openLesson(k)};
 bind('#camNext',()=>t.next?route(t.next):formal());
 bind('#camFormal',formal);
 appendPaperReturn();lesson.scrollTop=0;state();
}

window.openTuringPuzzle=()=>{openCamWalk('camturing');focusLearningPart(lesson,'#camPuzzleTitle');};

const poetsStops={
 poetscorner:{title:'Poets’ Corner',zh:'威斯敏斯特教堂诗人角',hint:'进入原创哥特式室内教学空间，寻找石柱、拱顶和彩色玻璃。真实诗人角位于教堂南耳堂，是英国文学纪念地。',clue:'Ask a member of staff: Could you show me on the map?',phrase:'Could you show me on the map?',zhPhrase:'能在地图上指给我看吗？',question:'You want directions inside the Abbey. What could you say?',answers:['Could you show me on the map?','Could I have the bill, please?','Can I pay by card?'],correct:0,explain:'Use a polite question to find a place. 在建筑内用礼貌问路句。',next:'poetsausten',nextLabel:'寻找简·奥斯汀'},
 poetsausten:{title:'Jane Austen',zh:'简·奥斯汀纪念地',hint:'走近原创教学铭牌，寻找 JANE AUSTEN 与 1967。她埋葬于温彻斯特大教堂，1967 年在威斯敏斯特诗人角设立纪念牌。不要把纪念地当作墓地。',clue:'Read the label: She is remembered here, but buried in Winchester Cathedral.',phrase:'I used to see this in a textbook. Now I’m here!',zhPhrase:'我以前在课本里看到它，现在我来到这里了！',question:'Where is Jane Austen buried?',answers:['Westminster Abbey.','Winchester Cathedral.','King’s Cross station.'],correct:1,explain:'Memorial = 纪念物；buried = 安葬。Jane Austen is remembered at Westminster Abbey.',next:'poetsshakespeare',nextLabel:'走向文学书籍与莎士比亚'},
 poetsshakespeare:{title:'Books & writers',zh:'文学线索与书籍',hint:'在右侧书台寻找 HAMLET 和作者名，再通过「简·奥斯汀」返回左侧书台比较 PRIDE & PREJUDICE 的作者。莎士比亚也受到诗人角纪念，他埋葬在 Stratford-upon-Avon 的 Holy Trinity Church。《傲慢与偏见》初版于 1813 年。这里是原创文学学习书台。',clue:'Pride and Prejudice · Jane Austen · 1813. Hamlet · William Shakespeare.',phrase:'What a beautiful room!',zhPhrase:'多么漂亮的房间！',question:'Who wrote Pride and Prejudice?',answers:['William Shakespeare.','Isaac Newton.','Jane Austen.'],correct:2,explain:'Describe your visit: I saw Jane Austen’s memorial. I want to read Pride and Prejudice. 试着用英文说出来。',next:null,nextLabel:'完成文学观察 · 返回正式伦敦地标任务'}
};
// Confirmed optional observation questions stay consistent on repeat visits.
function markCultureAnswer(attribute,correct){
 body.querySelectorAll('['+attribute+']').forEach(b=>{
  const selected=Number(b.getAttribute(attribute))===correct;
  b.classList.toggle('chosen',selected);b.setAttribute('aria-pressed',String(selected));
  // Keep the confirmed answer focusable, but prevent conflicting answers after completion.
  b.disabled=!selected;
 });
}
const poetsDone=new Set();
window.openShakespeareBook=()=>{openPoetsWalk('poetsshakespeare');focusLearningPart(lesson,'#poetsClueHeading',true);};
window.openAustenMemorial=()=>{openPoetsWalk('poetsausten');focusLearningPart(lesson,'#poetsClueHeading',true);};
function openPoetsWalk(id){
 const t=poetsStops[id];stopAudio();clearRecord();current=null;showLessonSheet();
 document.querySelector('#lessonTag').textContent='WESTMINSTER ABBEY · LITERATURE';
 document.querySelector('#lessonTitle').textContent='📚 '+t.title+' · '+t.zh;
 const n=Object.keys(poetsStops),seen=poetsDone.has(id);
 body.innerHTML=`<section class="poets-card"><div class="memory-label">LITERARY WALK · OPTIONAL STUDY</div><div class="poets-tabs">${n.map((k,i)=>`<button class="secondary ${k===id?'active':''}" data-poets-stop="${k}"${k===id?' aria-current="step"':''}>${poetsDone.has(k)?'✓ ':''}${i+1} · ${['走进教堂','简·奥斯汀','文学书籍'][i]}</button>`).join('')}</div><h3>${t.title}</h3><p>${t.hint}</p><button class="primary full" id="poetsLook">👁️ 进入原创3D文学空间 · 观察线索</button><div class="poets-clue"><small id="poetsClueHeading" tabindex="-1">READ THE CLUE · 英文线索</small><p>${t.clue}</p></div><small class="muted">从真实建筑细节与英国文学历史取材的原创学习空间。</small>${id==='poetsausten'?'<div class="poets-clue"><small>READ A CLASSIC · 原著英语</small><p>“It is a truth universally acknowledged…”</p><p><b>universally</b> = 普遍地；<b>acknowledged</b> = 被承认的。B1/B2 释义：something most people accept as true. 小说开头以讽刺的口吻讨论当时的婚姻观。<br><a href="https://www.gutenberg.org/files/1342/1342-h/1342-h" target="_blank" rel="noopener noreferrer">Project Gutenberg · 原著文字（选学）</a></p><small>原著片段自行朗读；下方为独立内置英式口语范句。</small></div>':''}</section>
 <section class="poets-card"><div class="memory-label">LISTEN · UNDERSTAND · SPEAK</div><h3>${t.phrase}</h3><p>${t.zhPhrase}</p><div class="speakrow"><button class="secondary" id="poetsListen">🔊 内置英式范读</button><button class="secondary" id="poetsSlow">🐢 慢速读</button></div><p id="audioStatus" class="audio-status" role="status">正在准备内置英式音频…</p><h3>${t.question}</h3>${t.answers.map((a,i)=>`<button class="option" aria-pressed="false" data-poets-choice="${i}">${a}</button>`).join('')}<p id="poetsResult" role="status">${seen?'✓ 已完成 · '+t.answers[t.correct]:''}</p><div id="poetsExplain" ${seen?'':'hidden'}><p>${t.explain}</p><button class="primary full" id="poetsNext">${t.nextLabel}</button></div><p class="muted" id="poetsCount">文学观察 · 已完成 ${poetsDone.size}/3；不增加正式研学纪念章。</p><button class="secondary full" id="poetsFormal">← 返回正式课本地标研学 · 盖章</button></section>
 <section class="poets-card"><h3>English literature · 官方资料</h3><p><a href="https://www.westminster-abbey.org/history/explore-our-history/poets-corner" target="_blank" rel="noopener noreferrer">Westminster Abbey · Poets’ Corner</a></p><p><a href="https://www.westminster-abbey.org/abbey-commemorations/commemorations/jane-austen" target="_blank" rel="noopener noreferrer">Jane Austen · 纪念地与埋葬地</a></p><p><a href="https://www.westminster-abbey.org/abbey-commemorations/commemorations/william-shakespeare" target="_blank" rel="noopener noreferrer">William Shakespeare · 纪念地</a></p><p><a href="https://janeaustens.house/jane-austen/novels/pride-and-prejudice/" target="_blank" rel="noopener noreferrer">Jane Austen’s House · Pride and Prejudice</a></p><small>站内任务无需外部网页；外链为选学。</small></section>`;
 const packed=audioCatalog().packed?.[clipPath(t.phrase)];if(packed)primeOptionalAudio([packed]);
 document.querySelector('#poetsLook').onclick=()=>{closeLesson();goTo(id)};
 const route=k=>{goTo(k);openPoetsWalk(k);focusLearningPart(lesson,'[data-poets-stop="'+k+'"]')};
 body.querySelectorAll('[data-poets-stop]').forEach(b=>b.onclick=()=>route(b.dataset.poetsStop));
 document.querySelector('#poetsListen').onclick=()=>listen(t.phrase);
 document.querySelector('#poetsSlow').onclick=()=>listen(t.phrase,.67);
 if(seen)markCultureAnswer('data-poets-choice',t.correct);
 body.querySelectorAll('[data-poets-choice]').forEach(b=>b.onclick=()=>{if(poetsDone.has(id))return;if(Number(b.dataset.poetsChoice)!==t.correct){document.querySelector('#poetsResult').textContent='Look again. 再读英文线索。';return;}poetsDone.add(id);markCultureAnswer('data-poets-choice',t.correct);document.querySelector('#poetsExplain').hidden=false;document.querySelector('#poetsResult').textContent='✓ Well done! '+t.answers[t.correct];document.querySelector('#poetsCount').textContent='文学观察 · 已完成 '+poetsDone.size+'/3；不增加正式研学纪念章。';const active=body.querySelector('.poets-tabs .active');if(active&&!active.textContent.startsWith('✓'))active.textContent='✓ '+active.textContent;});
 document.querySelector('#poetsNext').onclick=()=>{if(!poetsDone.has(id))return;if(t.next){route(t.next)}else{goTo('landmarks');openLesson('landmarks')}};
 document.querySelector('#poetsFormal').onclick=()=>{goTo('landmarks');openLesson('landmarks')};
 lesson.scrollTop=0;state();
}

// A guided optional art observation room; self-contained original reliefs and existing British audio.
const artStops={
 artchair:{title:'Van Gogh’s Chair',zh:'梵高的椅子',year:'1888',artist:'Vincent van Gogh',url:'https://www.nationalgallery.org.uk/paintings/vincent-van-gogh-van-gogh-s-chair',hint:'观察黄色椅子、蓝墙和红褐色地砖。走近侧面看看编织座面和椅腿：哪些是暖色，哪些是冷色？',question:'What colour is the chair?',answers:['Yellow.','Black.','Purple.'],correct:0,model:'I can see a yellow chair and a blue wall.',next:'artsun',nextLabel:'下一件作品 · 向日葵'},
 artsun:{title:'Sunflowers',zh:'向日葵',year:'1888',artist:'Vincent van Gogh',url:'https://www.nationalgallery.org.uk/paintings/vincent-van-gogh-sunflowers',hint:'走近侧面观察金黄色花瓣、深色花心和花瓶。哪些花朵靠前，哪些在后？不同明暗的黄色有何效果？',question:'What can you see?',answers:['A ship and a sunset.','A vase of sunflowers.','A train and a station.'],correct:1,model:'I can see sunflowers in a vase.',next:'artmonet',nextLabel:'下一件作品 · 莫奈睡莲池'},
 artmonet:{title:'The Water-Lily Pond',zh:'睡莲池',year:'1899',artist:'Claude Monet',url:'https://www.nationalgallery.org.uk/paintings/claude-monet-the-water-lily-pond',hint:'走近侧面观察桥的弧线、绿叶、水面和淡粉色花朵。从近处到远处，你看见了什么？',question:'What is above the pond?',answers:['A clock tower.','A railway platform.','A bridge.'],correct:2,model:'I can see a bridge and water lilies.',next:null}
};
// Optional original light-and-colour studio within the existing National Gallery art walk.
// A small generative illustration, not a reproduction of a Monet artwork. Local canvas only.
// A session-only draft survives a 3D observation round trip; no new browser storage.
const artLightDraft={palette:0,water:'still'};
function artControlLive(button){return !!button?.isConnected&&!button.disabled&&!lesson.hidden&&body.contains(button)&&!button.closest('[hidden],[inert]');}
function mountArtLightStudio(after){
 const lab=document.createElement('details');lab.id='artLightStudio';lab.className='eo-art-light';after.after(lab);
 lab.innerHTML='<summary><span class="eo-art-light-mark" aria-hidden="true">◒</span><span><b>光与色的小画室</b><small>同一片池塘 · 选择光线与倒影 · 创作英文纪念画</small></span></summary><div class="eo-art-light-body"><div class="memory-label">THE LIGHT STUDIO · YOUR OWN STUDY</div><p>莫奈曾反复观察同一座花园在不同时间与天气下的光线。试试用颜色改变你眼前的池塘，再说出你的感受。</p><canvas class="eo-art-light-canvas" id="artLightCanvas" width="1200" height="870" role="img" aria-label="原创水池光影习作"></canvas><div class="eo-art-light-controls"><div class="eo-art-light-label">01 · LIGHT / 光线</div><div class="eo-art-light-palette" role="group" aria-label="选择光线"></div><div class="eo-art-light-label">02 · WATER / 水面</div><div class="eo-art-light-water" role="group" aria-label="选择水面"><button type="button" data-art-water="still" aria-pressed="true"><b>Still water</b><small>静水</small></button><button type="button" data-art-water="ripples" aria-pressed="false"><b>Ripples</b><small>涟漪</small></button></div></div><div class="eo-art-light-words"><div class="memory-label">03 · SAY WHAT YOU SEE</div><h3 id="artLightPhrase" lang="en"></h3><p id="artLightTranslation"></p><small>上面两句按你的选择生成，请自己练读。先听这一句已有英式录音：</small><b lang="en">I like the colours and the light.</b><div class="speakrow"><button class="secondary" type="button" data-art-light-rate="0.92">🔊 英式范读</button><button class="secondary" type="button" data-art-light-rate="0.67">慢速跟读</button></div></div><button class="primary full" type="button" id="artLightSave">生成我的光影习作 PNG</button><div id="artLightOutput" aria-live="polite"></div><p class="eo-art-light-note">原创几何绘画习作，非莫奈原画或复刻。配色、水面和句子均在设备上处理；不上传、不另计章。<a href="https://www.nationalgallery.org.uk/paintings/claude-monet-the-water-lily-pond" target="_blank" rel="noopener noreferrer">国家美术馆 · 了解原作</a></p></div>';
 const canvas=lab.querySelector('#artLightCanvas'),ctx=canvas.getContext('2d'),output=lab.querySelector('#artLightOutput'),paletteHost=lab.querySelector('.eo-art-light-palette');
 const palettes=[
 {key:'morning',en:'Morning',zh:'清晨',phrase:'The light is soft.',cn:'光线很柔和。',sky:'#e7e3c5',horizon:'#e3c997',sun:'#fbefd0',far:'#a6b996',mid:'#6e9283',dark:'#305d57',shore:'#728d64',water:'#7caaa3',deep:'#447683',glint:'#c9dac5',lily:'#567f58',bloom:'#f4d6c5',accent:'#d3b87f',ink:'#31564e'},
 {key:'cloudy',en:'Overcast',zh:'阴天',phrase:'The colours are cool.',cn:'色彩偏冷。',sky:'#c7d2d3',horizon:'#b4c4cd',sun:'#e4e7dc',far:'#9baaa8',mid:'#70848c',dark:'#3d5267',shore:'#7a8d87',water:'#899eaf',deep:'#566e8f',glint:'#cbd6dc',lily:'#6b8990',bloom:'#ddd3e4',accent:'#b4a5c3',ink:'#405369'},
 {key:'sunset',en:'Sunset',zh:'日落',phrase:'The colours are warm.',cn:'色彩偏暖。',sky:'#e5baa3',horizon:'#f0b87d',sun:'#ffe1a4',far:'#bc9a8c',mid:'#a17a79',dark:'#5e555d',shore:'#8d7b62',water:'#b1959a',deep:'#756985',glint:'#f0c3a1',lily:'#777b5f',bloom:'#f5cf9e',accent:'#d39b78',ink:'#654f52'}
 ];
 const waters={still:{en:'The water is still.',zh:'水面很平静。'},ripples:{en:'I can see ripples on the water.',zh:'我能看见水面上的涟漪。'}};
 let palette=artLightDraft.palette,water=artLightDraft.water,ownAudio=false;
 const live=b=>artControlLive(b)&&lab.open&&lab.contains(b);
 paletteHost.innerHTML=palettes.map((p,i)=>'<button type="button" data-art-light="'+i+'" aria-pressed="'+(i===0)+'"><span class="eo-art-light-swatches" aria-hidden="true"><i style="background:'+p.sky+'"></i><i style="background:'+p.water+'"></i><i style="background:'+p.dark+'"></i></span><b>'+p.en+'</b><small>'+p.zh+'</small></button>').join('');
 if(!ctx){lab.querySelector('#artLightSave').disabled=true;output.textContent='此设备暂不支持画布；仍可继续原艺术观察。';return;}
 const rect=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,h)};
 const oval=(x,y,rx,ry,col,rot=0)=>{ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot,0,Math.PI*2);ctx.fill()};
 function draw(){
  const p=palettes[palette];const g=ctx.createLinearGradient(0,58,0,280);g.addColorStop(0,p.sky);g.addColorStop(1,p.horizon);
  rect(0,0,1200,870,'#f6efd9');ctx.fillStyle=p.ink;ctx.font='700 18px Georgia';ctx.letterSpacing='2px';ctx.fillText('EARTH ONLINE  /  ORIGINAL COLOUR STUDY',47,37);ctx.letterSpacing='0px';
  ctx.save();ctx.beginPath();ctx.rect(45,55,1110,622);ctx.clip();rect(45,55,1110,622,g);
  // Original asymmetrical garden horizon and reflections, not traced from the museum painting.
  oval(320,174,57,57,p.sun);ctx.globalAlpha=.35;oval(320,174,77,77,p.sun);ctx.globalAlpha=1;
  function hill(col,pts){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(45,320);for(const [a,b,c,d] of pts)ctx.quadraticCurveTo(a,b,c,d);ctx.lineTo(1155,370);ctx.lineTo(45,370);ctx.closePath();ctx.fill()}
  hill(p.far,[[125,184,215,246],[320,196,400,251],[560,166,655,239],[805,167,925,237],[1030,174,1155,217]]);
  hill(p.mid,[[110,230,200,289],[350,211,490,284],[590,243,711,282],[840,225,970,255],[1080,219,1155,267]]);
  const wg=ctx.createLinearGradient(0,315,0,677);wg.addColorStop(0,p.water);wg.addColorStop(1,p.deep);rect(45,315,1110,362,wg);
  // The sun and tree colours appear on the water as independent reflections.
  for(let k=0;k<13;k++){ctx.globalAlpha=.21-k*.009;oval(320+Math.sin(k)*16,343+k*15,19+k*7,3+k*.6,p.sun)}ctx.globalAlpha=1;
  let seed=52821;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  for(let k=0;k<115;k++){const x=45+rnd()*1110,y=325+rnd()*345,len=6+rnd()*48;ctx.globalAlpha=.12+rnd()*.18;rect(x,y,len*(water==='ripples'?1.8:.7),water==='ripples'?2.9:1.4,k%3===0?p.glint:k%3===1?p.dark:p.mid)}ctx.globalAlpha=1;
  // Land forms and individual tree silhouettes frame an airy off-centre pond.
  ctx.fillStyle=p.shore;ctx.beginPath();ctx.moveTo(45,268);ctx.quadraticCurveTo(173,305,282,297);ctx.quadraticCurveTo(236,323,177,349);ctx.quadraticCurveTo(95,387,45,365);ctx.closePath();ctx.fill();
  ctx.fillStyle=p.shore;ctx.beginPath();ctx.moveTo(1155,249);ctx.quadraticCurveTo(1004,272,951,299);ctx.quadraticCurveTo(1005,325,1050,363);ctx.quadraticCurveTo(1125,395,1155,361);ctx.closePath();ctx.fill();
  for(const [x,y,s] of [[96,270,1.0],[156,287,.72],[1058,291,.94],[1124,280,1.13]]){
   rect(x-6*s,y-105*s,12*s,108*s,p.dark);
   oval(x-24*s,y-90*s,39*s,67*s,p.dark,-.16);oval(x+22*s,y-92*s,31*s,53*s,p.mid,.19);oval(x,y-126*s,35*s,39*s,p.shore);
   ctx.globalAlpha=.18;oval(x+7,y+46,18*s,36*s,p.dark,.1);ctx.globalAlpha=1;
  }
  // A small arched garden bridge in the distance, on the right. Original geometry.
  ctx.strokeStyle=p.dark;ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(785,322);ctx.quadraticCurveTo(865,244,957,322);ctx.stroke();
  ctx.strokeStyle=p.accent;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(785,303);ctx.quadraticCurveTo(865,225,957,303);ctx.stroke();
  ctx.strokeStyle=p.dark;ctx.lineWidth=4;
  for(let i=0;i<=7;i++){const u=i/7,x=785+172*u,y=322-156*u*(1-u);ctx.beginPath();ctx.moveTo(x,y-19);ctx.lineTo(x,y);ctx.stroke()}
  ctx.globalAlpha=.27;ctx.strokeStyle=p.dark;ctx.lineWidth=5;ctx.setLineDash(water==='ripples'?[13,11]:[]);ctx.beginPath();ctx.moveTo(792,350);ctx.quadraticCurveTo(865,412,952,350);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
  // Original lily pads and blossoms, spaced intentionally for readable depth.
  const lilies=[[285,519,4],[168,590,8],[425,605,7],[625,495,4],[774,581,6],[1001,617,8],[886,420,3],[505,402,2],[131,447,4],[701,643,6],[352,463,3],[1070,481,5]];
  for(let k=0;k<lilies.length;k++){const [x,y,z]=lilies[k],rx=9+z*4.6,ry=rx*.33;ctx.globalAlpha=.25;oval(x+3,y+4,rx+3,ry,p.dark);ctx.globalAlpha=1;oval(x,y,rx,ry,p.lily,-.045);
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rx*.8,y-ry*.7);ctx.strokeStyle=p.water;ctx.lineWidth=2;ctx.stroke();
   if(k%3!==2){const r=4+z*1.6;for(let i=0;i<5;i++){const a=(i/5)*Math.PI*2;oval(x+Math.cos(a)*r*.54,y-5+Math.sin(a)*r*.37,r*.63,r*.34,p.bloom,a)}oval(x,y-5,r*.23,r*.18,p.sun)}
  }
  ctx.restore();ctx.strokeStyle='#b9ac85';ctx.lineWidth=3;ctx.strokeRect(45,55,1110,622);
  ctx.fillStyle=p.ink;ctx.font='700 38px Georgia';ctx.fillText('My quiet pond',48,729);ctx.font='600 21px system-ui';ctx.fillText(p.en.toUpperCase()+'  /  '+(water==='still'?'STILL WATER':'RIPPLES'),49,767);
  ctx.font='27px Georgia';ctx.fillText(p.phrase,49,807);ctx.fillText(waters[water].en,49,839);
  ctx.font='700 16px Georgia';ctx.textAlign='right';ctx.fillText('NATIONAL GALLERY STUDY',1153,729);ctx.textAlign='left';
  canvas.setAttribute('aria-label',p.en+' · '+waters[water].en+' · 原创水池光影习作');
  lab.querySelector('#artLightPhrase').textContent=p.phrase+' '+waters[water].en;lab.querySelector('#artLightTranslation').textContent=p.cn+waters[water].zh;
  paletteHost.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===palette)));lab.querySelectorAll('[data-art-water]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.artWater===water)));
  output.replaceChildren();
 }
 const stopOwn=()=>{if(ownAudio){ownAudio=false;stopAudio()}};
 paletteHost.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(!live(b))return;stopOwn();palette=artLightDraft.palette=Number(b.dataset.artLight);draw()});
 lab.querySelectorAll('[data-art-water]').forEach(b=>b.onclick=()=>{if(!live(b))return;stopOwn();water=artLightDraft.water=b.dataset.artWater;draw()});
 lab.querySelectorAll('[data-art-light-rate]').forEach(b=>b.onclick=()=>{if(!live(b))return;ownAudio=true;listen('I like the colours and the light.',Number(b.dataset.artLightRate))});
 lab.addEventListener('toggle',()=>{if(lab.isConnected&&!lesson.hidden&&!lab.open)stopOwn()});
 lab.querySelector('#artLightSave').onclick=e=>{
  if(!live(e.currentTarget))return;try{
   const src=canvas.toDataURL('image/png');if(!src.startsWith('data:image/png;base64,iVBORw0KGgo'))throw Error('PNG');
   const link=document.createElement('a');link.className='certificate-download';link.href=src;link.download='Earth-Online-Quiet-Pond.png';link.textContent='保存我的光影习作 PNG';const note=document.createElement('p');note.className='muted';note.textContent='已生成原创配色习作。返回观察后会保留本次配色；改变选项后请重新生成，下载无需上传。';output.replaceChildren(link,note);
   if(window.EarthCreatorAlbum)window.EarthCreatorAlbum.appendReturn(output,window.EarthCreatorAlbum.register('art-light',[src]),openCreatedWorks);
  }catch(e){output.textContent='暂时无法生成图片；你可以继续观察或重新尝试。'}
 };
 draw();
}

const artSeen=new Set();
function openArtWalk(id){
 const t=artStops[id];stopAudio();clearRecord();current=null;showLessonSheet();
 document.querySelector('#lessonTag').textContent='NATIONAL GALLERY · ART OBSERVATION';
 document.querySelector('#lessonTitle').textContent='🎨 '+t.title+' · '+t.zh;
 body.innerHTML=`<section class="artwalk-card"><div class="memory-label">ART & COLOUR · OPTIONAL STUDY</div><div class="artwalk-stops">${Object.keys(artStops).map((key,i)=>`<button class="secondary ${key===id?'active':''}" data-art-stop="${key}"${key===id?' aria-current="step"':''} aria-label="${artStops[key].zh}${artSeen.has(key)?'，已完成':''}">${artSeen.has(key)?'✓ ':''}${i+1} · ${artStops[key].zh}</button>`).join('')}</div><div class="artwork-year">${t.year} · ${t.artist}</div><h3>${t.title}</h3><p>${t.hint}</p><button class="primary full" id="artLook">👁️ 走近 3D 作品 · 从侧面观察</button><p><small>从真实馆藏作品汲取灵感的原创立体艺术观察室。原画可在官方馆藏欣赏。</small></p><a href="${t.url}" target="_blank" rel="noopener noreferrer">原画：National Gallery 官方馆藏</a></section>
 <section class="artwalk-card"><div class="memory-label">LOOK · THINK · SPEAK</div><h3>${t.question}</h3><p>先观察、开口描述，再选择正确答案。</p><button class="secondary full" id="artListen">🔊 What can you see in the painting?</button><button class="secondary full" id="artSlow">🐢 慢速范读 · 观察问题</button>${t.answers.map((a,i)=>`<button class="option" aria-pressed="false" data-art-choice="${i}">${a}</button>`).join('')}<p id="artResult" role="status">${artSeen.has(id)?'✓ 已完成 · '+t.answers[t.correct]:''}</p><div id="artSpeakBox" ${artSeen.has(id)?'':'hidden'}><div class="memory-label">SPEAK IN YOUR OWN WORDS</div><h3>${t.model}</h3><p>用上面的句型描述画面，再表达你喜欢什么。</p><button class="secondary full" id="artLike">🔊 I like the colours and the light.</button><button class="secondary full" id="artWho">🔊 Who painted this?</button><button class="primary full" id="artNext">${t.next?t.nextLabel:'✓ 完成艺术观察 · 返回正式美术馆任务'}</button></div><p id="audioStatus" class="audio-status" role="status">正在准备内置英式配音…</p><p class="muted">艺术观察支线 · 已完成 ${artSeen.size}/3；不会增加研学纪念章。</p><button class="secondary full" id="artFormal">← 返回国家美术馆正式英语任务 · 盖章</button></section>`;
 if(id==='artmonet'){
  // The observation and creation are one continuous path, without removing either original activity.
  mountArtLightStudio(body.querySelector('.artwalk-card:last-of-type'));
  // Keep the original completion/return path as well as the direct creative route.
  const next=body.querySelector('#artNext');
  const create=document.createElement('button');
  create.id='artCreate';create.type='button';create.className='primary full';
  create.textContent='🎨 观察完成 · 创作我的光影习作';
  next.className='secondary full';next.before(create);
  create.onclick=()=>{if(!artControlLive(create)||!artSeen.has(id))return;stopAudio();const studio=body.querySelector('#artLightStudio');if(studio){studio.open=true;focusLearningPart(lesson,'#artLightStudio summary');}};
 }
 const audio=['What can you see in the painting?','I like the colours and the light.','Who painted this?'];
 primeOptionalAudio(audio.map(p=>audioCatalog().packed?.[clipPath(p)]));
 document.querySelector('#artLook').onclick=e=>{if(!artControlLive(e.currentTarget))return;closeLesson();if(window.inspectArt)window.inspectArt(id);else goTo(id);};
 const route=k=>{goTo(k);openArtWalk(k);focusLearningPart(lesson,'[data-art-stop="'+k+'"]')};
 body.querySelectorAll('[data-art-stop]').forEach(b=>b.onclick=()=>{if(artControlLive(b))route(b.dataset.artStop)});
 document.querySelector('#artListen').onclick=e=>{if(artControlLive(e.currentTarget))listen(audio[0])};
 document.querySelector('#artSlow').onclick=e=>{if(artControlLive(e.currentTarget))listen(audio[0],.67)};
 document.querySelector('#artLike').onclick=e=>{if(artControlLive(e.currentTarget))listen(audio[1])};document.querySelector('#artWho').onclick=e=>{if(artControlLive(e.currentTarget))listen(audio[2])};
 if(artSeen.has(id))markCultureAnswer('data-art-choice',t.correct);
 body.querySelectorAll('[data-art-choice]').forEach(b=>b.onclick=()=>{if(!artControlLive(b)||artSeen.has(id))return;if(Number(b.dataset.artChoice)!==t.correct){document.querySelector('#artResult').textContent='Look again! 再观察画面。';return;}artSeen.add(id);markCultureAnswer('data-art-choice',t.correct);document.querySelector('#artSpeakBox').hidden=false;document.querySelector('#artResult').textContent='✓ Well done! '+t.answers[t.correct];const active=body.querySelector('.artwalk-stops button.active');active.textContent='✓ '+(Object.keys(artStops).indexOf(id)+1)+' · '+t.zh;active.setAttribute('aria-label',t.zh+'，已完成');body.querySelector('.artwalk-card .muted')?.replaceChildren('艺术观察支线 · 已完成 '+artSeen.size+'/3；不会增加研学纪念章。');focusLearningPart(lesson,'#artSpeakBox h3',false,'✓ '+t.answers[t.correct]+' '+t.model)});
 document.querySelector('#artNext').onclick=e=>{if(!artControlLive(e.currentTarget)||!artSeen.has(id))return;if(t.next){route(t.next)}else{goTo('gallery');openLesson('gallery')}};
 document.querySelector('#artFormal').onclick=e=>{if(!artControlLive(e.currentTarget))return;goTo('gallery');openLesson('gallery')};lesson.scrollTop=0;state();
}
// Optional on-location photo role-play. No added required stamp or persistent learner image.
let magicStage=0,magicRenderRevision=0;
const magicAsk='Where is the platform?',magicPhoto='Could you take a photo for me?';
function openMagicPlatform(restarted=false){
 stopAudio();clearRecord();current=null;showLessonSheet();
 document.querySelector('#lessonTag').textContent='KING’S CROSS · PLATFORM 9¾';
 document.querySelector('#lessonTitle').textContent='🚂 国王十字 · 魔法行李拍照';
 body.innerHTML=`<section class="magic-card"><div class="memory-label">A MAGICAL STUDY TOUR · OPTIONAL</div><h3>Welcome to King's Cross!</h3><p>Rowan 带你寻找大厅砖墙边的 9¾ 拍照装置。这里是真实车站里的趣味打卡点，不是可登车的站台。根据真实打卡点设计的原创3D场景，请勿在现实中冲撞墙面。</p><div class="magic-steps" aria-label="任务进度"><span class="${magicStage>0?'done':'here'}" ${magicStage===0?'aria-current="step"':''}>${magicStage>0?'✓':'①'} 问路</span><span class="${magicStage>1?'done':magicStage===1?'here':''}" ${magicStage===1?'aria-current="step"':''}>${magicStage>1?'✓':'②'} 走近行李车</span><span class="${magicStage>2?'done':magicStage===2?'here':''}" ${magicStage===2?'aria-current="step"':''}>${magicStage>2?'✓':'③'} 拍照</span></div><a class="ref" href="https://www.kingscross.co.uk/harry-potters-platform-9-34" target="_blank" rel="noopener noreferrer">King’s Cross · 官方拍照点介绍</a><p class="resource-note"><a href="https://www.bilibili.com/bangumi/media/md28221973/" target="_blank" rel="noopener noreferrer">▶ B站正版《哈利·波特与魔法石》</a><br><small>拓展观影，自愿选择；可能需要会员或家长陪同。站内英语任务无需打开视频。</small></p></section>
 <section class="magic-card"><div class="memory-label">MISSION ${Math.min(magicStage+1,3)} / 3</div>
 ${magicStage===0?`<h3>Excuse me…</h3><p>向工作人员询问站台在哪里。先说给自己听，再选出恰当的英语！</p><button class="secondary full" id="magicListen">🔊 英式范读 · Where is the platform?</button><button class="option" data-magic-answer="1">Where is the platform?</button><button class="option" data-magic-answer="0">Where is baggage reclaim?</button>`:magicStage===1?`<h3>Follow the brick wall.</h3><p>找到了！走近真实车站启发的原创行李车。拖动视角观察箱子、围巾和 9¾ 站牌，点击站台标签或「继续任务」进入拍照口语。</p><button class="primary full" id="magicWalk">🚶 走近行李车 · 第一人称视角</button>`:magicStage===2?`<h3>A photo, please!</h3><p>站在行李车旁，礼貌地请别人帮忙拍照。先开口，再选择正确短句。</p><button class="secondary full" id="magicListen">🔊 英式范读 · Could you take a photo for me?</button><button class="secondary full" id="magicSlow">🐢 慢速跟读</button><button class="option" data-magic-answer="1">Could you take a photo for me?</button><button class="option" data-magic-answer="0">Is there a direct train?</button>`:`<h3>Well done, traveller!</h3><p>生成一张原创 3D 国王十字站台明信片，留作英语学习纪念。用当前原创学习场景的站台取景生成横版纪念明信片，不含姓名或头像；成品暂存在本次作品册，刷新清空。</p><button class="primary full" id="magicCapture">📷 生成我的魔法站台明信片</button><div id="magicPreview"></div><button class="secondary full" id="magicRepeat">再玩一次</button>`}
 <p id="audioStatus" class="audio-status" role="status">正在准备内置英式音频…</p><p id="magicResult" role="status"></p><button class="secondary full" id="magicFormal">🚆 返回国王十字正式火车英语任务 · 盖章</button><small>文化支线不另计研学纪念章，26 章与结业证书条件不变。</small></section>`;
 const renderedStage=magicStage,revision=++magicRenderRevision,phrase=renderedStage===0?magicAsk:magicPhoto;
 const live=b=>revision===magicRenderRevision&&magicStage===renderedStage&&artControlLive(b)&&b.getClientRects().length>0;
 const packed=audioCatalog().packed?.[clipPath(phrase)];
 if(packed)primeOptionalAudio([packed]);
 document.querySelector('#magicListen')?.addEventListener('click',e=>{if(live(e.currentTarget))listen(phrase)});
 document.querySelector('#magicSlow')?.addEventListener('click',e=>{if(live(e.currentTarget))listen(phrase,.67)});
 body.querySelectorAll('[data-magic-answer]').forEach(b=>b.onclick=()=>{if(!live(b))return;if(b.dataset.magicAnswer!=='1'){document.querySelector('#magicResult').textContent='Try again. 想一想你的情境。';return;}magicStage=renderedStage===0?1:3;openMagicPlatform();document.querySelector('#magicResult').textContent='✓ Well done!';listen(phrase);});
 document.querySelector('#magicWalk')?.addEventListener('click',e=>{if(!live(e.currentTarget)||magicStage!==1)return;magicStage=2;closeLesson();window.magicApproach();});
 document.querySelector('#magicCapture')?.addEventListener('click',e=>{if(!live(e.currentTarget)||magicStage!==3)return;try{makeMagicPostcard();focusLearningPart(lesson,'#magicPreview .certificate-download',false,'明信片已生成，可下载。')}catch{document.querySelector('#magicResult').textContent='未能生成图片，请重试。'}});
 document.querySelector('#magicRepeat')?.addEventListener('click',e=>{if(!live(e.currentTarget)||magicStage!==3)return;magicStage=0;goTo('magicplatform');openMagicPlatform(true)});
 document.querySelector('#magicFormal').onclick=e=>{if(!live(e.currentTarget))return;goTo('rail');openLesson('rail')};
 lesson.scrollTop=0;state();
 if(magicStage>0||restarted){const target=body.querySelector('.magic-card + .magic-card h3');focusLearningPart(lesson,'.magic-card + .magic-card h3',true,'MISSION '+Math.min(magicStage+1,3)+' / 3 · '+target.textContent)}
}
function makeMagicPostcard(){
 // A fixed landscape souvenir, using only the original station geometry.
 const cap=window.captureMagicScene();
 const c=document.createElement('canvas');c.width=1500;c.height=1000;const g=c.getContext('2d');
 g.fillStyle='#f8f2e4';g.fillRect(0,0,1500,1000);
 g.strokeStyle='#9b8050';g.lineWidth=3;g.strokeRect(24,24,1452,952);
 g.fillStyle='#24483d';g.font='bold 26px Georgia';g.fillText('EARTH ONLINE',48,70);
 g.textAlign='right';g.font='18px sans-serif';g.fillText('UNITED KINGDOM  /  LONDON',1452,70);g.textAlign='left';
 g.drawImage(cap,48,91);g.strokeStyle='#9b8050';g.lineWidth=2;g.strokeRect(48,91,1404,710);
 g.fillStyle='#24483d';g.font='bold 47px Georgia';g.fillText('King’s Cross · Platform 9¾',48,867,1110);
 g.font='27px sans-serif';g.fillText('Could you take a photo for me?',48,913,1100);
 g.fillStyle='#667165';g.font='17px sans-serif';g.fillText('Original 3D study scene · English learning keepsake',48,948,1120);
 // An original study emblem, not a postal stamp or licensed logo.
 g.strokeStyle='#9b8050';g.lineWidth=2;g.beginPath();g.arc(1375,885,63,0,Math.PI*2);g.stroke();
 g.beginPath();g.arc(1375,885,55,0,Math.PI*2);g.stroke();g.fillStyle='#24483d';g.textAlign='center';
 g.font='bold 31px Georgia';g.fillText('9¾',1375,884);g.font='13px sans-serif';g.fillText('STUDY',1375,904);g.textAlign='left';
 const img=document.createElement('img');img.src=c.toDataURL('image/png');img.alt='国王十字站台原创研学明信片';const a=document.createElement('a');a.href=img.src;a.download='Earth-Online-Kings-Cross.png';a.className='certificate-download';a.textContent='下载站台明信片 PNG';const dest=document.querySelector('#magicPreview');dest.replaceChildren(img,a);if(window.EarthCreatorAlbum)window.EarthCreatorAlbum.appendReturn(dest,window.EarthCreatorAlbum.register('magic',[img.src]),openCreatedWorks);document.querySelector('#magicResult').textContent='✓ 明信片已生成，可保存或下载。';
}

// Optional Windsor heritage study excursion: curated history and original exercises, not a new stamp.
window.openWindsorBroadcast=()=>{openWindsor();focusLearningPart(lesson,'#windsorTimelineTitle',true);const title=body.querySelector('#windsorTimelineTitle'),head=lesson.querySelector('.sheethead');if(title&&head)lesson.scrollTop+=title.getBoundingClientRect().top-Math.max(lesson.getBoundingClientRect().top,head.getBoundingClientRect().bottom)-8;};
function openWindsor(){
 stopAudio();clearRecord();current=null;showLessonSheet();document.querySelector('#lessonTag').textContent='WINDSOR · ROYAL CHRISTMAS HISTORY';document.querySelector('#lessonTitle').textContent='🏰 Windsor Castle · 女王的圣诞致辞';
 body.innerHTML=`<section class="windsor-hero"><div class="memory-label">A CHRISTMAS AT WINDSOR</div><span class="windsor-emblem" aria-hidden="true">♜</span><h3>From a castle to a Christmas message.</h3><p>漫步温莎城堡，认识圆塔、圣乔治礼拜堂与英国王室的节日传统。城堡是原创教学微场景，不是精确实景或官方导览。</p><button class="primary full" id="windsorExplore">进入 3D 温莎城堡</button><a class="ref" href="https://www.rct.uk/visit/windsor-castle/highlights-of-windsor-castle" target="_blank" rel="noopener noreferrer">Royal Collection Trust · 城堡建筑</a><a class="ref" href="https://www.rct.uk/event/christmas-at-windsor-castle-11-2026" target="_blank" rel="noopener noreferrer">温莎圣诞活动官方介绍（外部）</a></section>
 <section class="windsor-card"><div class="memory-label">CHRISTMAS BROADCAST · 历史时间线</div><h3 id="windsorTimelineTitle" tabindex="-1">三次圣诞致辞与一段探索哲思</h3>
 <article><b class="windsor-year">1957</b><div><strong>From radio to television</strong><p>女王第一次电视直播圣诞致辞，地点是诺福克桑德林汉姆庄园，并非温莎城堡。</p><blockquote>“I very much hope that this new medium will make my Christmas message more personal and direct.”</blockquote><p>她希望新的传播媒介让节日致辞与公众更贴近。</p><a class="ref" href="https://www.royal.uk/christmas-broadcast-1957" target="_blank" rel="noopener noreferrer">王室原文</a> · <a class="ref" href="https://www.youtube.com/watch?v=KrtiD3nIHyQ" target="_blank" rel="noopener noreferrer">官方历史影像（外部）</a></div></article>
 <article><b class="windsor-year">1982</b><div><strong>At Windsor Castle</strong><p>圣诞致辞首次在温莎城堡图书室录制，纪念王室圣诞广播五十周年。</p><a class="ref" href="https://www.royal.uk/christmas-broadcast-1982" target="_blank" rel="noopener noreferrer">王室原文</a></div></article>
 <article><b class="windsor-year">2021</b><div><strong>Her final Christmas message</strong><p>伊丽莎白二世女王最后一次圣诞致辞录制于温莎城堡的白色会客厅；她回忆菲利普亲王，谈及家人、传统和对未来的希望。</p><blockquote>“I wish you all a very happy Christmas.”</blockquote><p>祝大家圣诞快乐。</p><a class="ref" href="https://www.royal.uk/christmas-broadcast-2021" target="_blank" rel="noopener noreferrer">王室原文</a> · <a class="ref" href="https://www.youtube.com/watch?v=q3mUkKan5C4" target="_blank" rel="noopener noreferrer">2021 历史影像（外部）</a></div></article>
 <article><b class="windsor-year">2011</b><div><strong>A traveller’s reflection · 旅者的人生感悟</strong><p>女王在澳大利亚珀斯的英联邦政府首脑会议演讲中，引用了一句澳大利亚原住民谚语。此处是独立历史语境，并非圣诞致辞。</p><blockquote>“We are all visitors to this time, this place.”</blockquote><p>旅程也是观察、学习、成长与关怀他人的机会。试着用英语回答：What did you learn on your journey?</p><a class="ref" href="https://www.royal.uk/speech-opening-commonwealth-heads-government-meeting-28-october-2011" target="_blank" rel="noopener noreferrer">2011 演讲原文 · Royal Household</a></div></article><p class="muted">自2022年起由查尔斯三世国王延续圣诞广播传统。以上是历史内容，不是本年度实时演讲。短引文注明来源，原声音视频通过外部官方渠道观看，不转载、不模仿女王声音。</p><a class="ref" href="https://www.royal.uk/the-christmas-broadcast" target="_blank" rel="noopener noreferrer">王室圣诞广播历史</a></section>
 <section class="windsor-card"><div class="memory-label">BBC-INSPIRED SPEAKING · 圣诞口语</div><h3>像一段圣诞致辞那样表达</h3><p>先听现有英式示范祝福，再读历史短句；停顿自然，不必模仿某一个人的声音。</p><div class="practicecard"><h3>Happy Christmas!</h3><p>圣诞快乐。英式日常祝福。</p><div class="speakrow"><button class="primary" id="windsorListen">🔊 英式范读</button><button class="secondary" id="windsorSlow">🐢 慢速跟读</button></div><p class="audio-status" role="status" id="audioStatus">正在准备内置英式示范…</p></div>
 <div class="windsor-speech"><small>历史短句 · 分意群练习（2021）</small><p>I <b>wish</b> you all <span aria-hidden="true">/</span> a very <b>happy Christmas</b>.</p><p class="muted">轻轻停顿，清楚说出关键词。亲自录一遍并回听；女王原声请通过上面的历史影像了解。本机不作自动评分。</p></div><button class="secondary full" id="windsorRecord">🎙️ 录音回听（可选）</button><audio controls id="recorded" hidden></audio><a class="ref" href="https://feeds.bbci.co.uk/learningenglish/english/features/pronunciation/" target="_blank" rel="noopener noreferrer">BBC Learning English · 发音与自然口语（外部课程）</a>
 <div class="windsor-challenge"><h3>小小文化侦探</h3><p>1957 年的首场电视圣诞致辞在哪里播出？</p><button class="option" data-windsor-choice="0">Windsor Castle</button><button class="option" data-windsor-choice="1">Sandringham</button><p id="windsorHistoryResult" role="status"></p><p>2021 年女王的最后一次圣诞致辞传达了什么？</p><button class="option" data-windsor-meaning="1">Family, remembrance and hope.</button><button class="option" data-windsor-meaning="0">How to buy a train ticket.</button><p id="windsorMeaningResult" role="status"></p></div>
 <button class="primary full" id="windsorFormal">继续正式圣诞研学 · 收集印章</button><small>温莎为可选历史文化探索，原有26场景与证书规则不变。</small></section>`;
 document.querySelector('#windsorExplore').onclick=()=>{goTo('windsor');closeLesson()};
 const wclip=clipPath('Happy Christmas!'),wpack=audioCatalog().packed?.[wclip];if(wpack){primeOptionalAudio([wpack]);}else audioState('英式示范 · 点击播放');document.querySelector('#windsorListen').onclick=()=>listen('Happy Christmas!',.92);
 document.querySelector('#windsorSlow').onclick=()=>listen('Happy Christmas!',.67);
 document.querySelector('#windsorRecord').onclick=e=>recordPractice(e.currentTarget);
 body.querySelectorAll('[data-windsor-choice]').forEach(b=>b.onclick=()=>{document.querySelector('#windsorHistoryResult').textContent=b.dataset.windsorChoice==='1'?'✓ Correct! Sandringham.':'再看1957年的时间线。'});
 body.querySelectorAll('[data-windsor-meaning]').forEach(b=>b.onclick=()=>{document.querySelector('#windsorMeaningResult').textContent=b.dataset.windsorMeaning==='1'?'✓ Well done! Family, remembrance and hope.':'再读一次2021年介绍。'});
 document.querySelector('#windsorFormal').onclick=()=>{goTo('christmas');openLesson('christmas')};lesson.scrollTop=0;state();
}

function openNottingHill(){stopAudio();clearRecord();current=null;showLessonSheet();document.querySelector('#lessonTag').textContent='NOTTING HILL · CULTURE WALK';document.querySelector('#lessonTitle').textContent='🎶 Notting Hill · 诺丁山音乐电影打卡';body.innerHTML=`<section class="notting-card"><div class="memory-label">PORTOBELLO ROAD · LONDON CITYWALK</div><h3>Find the colourful houses.</h3><p>从彩色排屋找到蓝色门，再走向复古书店和市集。诺丁山因同名电影闻名；周杰伦《大笨钟》也在伦敦取景。试着发现英国文化和音乐中的探索记忆。</p><div class="speakrow"><button class="primary" id="nottingExplore">进入 3D 诺丁山街区</button><button class="secondary" id="nottingBooks">📚 走进特色书店 · 选书挑战</button></div><p class="muted">蓝色门为原创旅行观察场景，并非真实住址；到访时请在公共人行道上拍照，尊重居民隐私。</p></section><section class="notting-card"><h3>Rowan 的街头挑战</h3><p>在蓝色门前，想请同行者拍照，怎么说？先听再跟读。</p><div class="practicecard"><h3>Could you take a photo for me?</h3><p>可以帮我拍张照片吗？</p><button class="secondary" id="nottingSpeak">🔊 英式范读</button><button class="secondary" id="nottingSlow">慢速跟读</button><p id="audioStatus" class="audio-status" role="status">正在准备内置英式音频…</p></div><button class="option" data-nh-answer="0">Could you take a photo for me?</button><button class="option" data-nh-answer="1">Where is baggage reclaim?</button><p id="nottingResult" role="status"></p><h3>市集寻宝</h3><p>在 Portobello Road 的复古摊位询价。</p><button class="secondary full" id="nottingPrice">🔊 How much is this?</button><button class="secondary full" id="nottingPractice">继续正式课本地标任务 · 盖章</button><small>文化彩蛋，不新增研学纪念章；26 个正式学习场景通关规则不变。</small></section><section class="notting-card"><h3>从电影走到音乐</h3><a class="ref" href="https://www.visitlondon.com/things-to-do/place/470049-notting-hill-and-portobello-road-market" target="_blank" rel="noopener noreferrer">Visit London · 诺丁山与 Portobello Road</a><a class="ref" href="https://www.youtube.com/watch?v=-u4sPnpaFEA" target="_blank" rel="noopener noreferrer">周杰伦《大笨钟》官方 MV（外部链接）</a><p class="muted">不嵌入电影画面、MV 音乐或私人原图。</p></section>`;document.querySelector('#nottingBooks').onclick=()=>{goTo('nottingbook');openNottingBook()};document.querySelector('#nottingExplore').onclick=()=>{goTo('nottinghill');closeLesson()};document.querySelector('#nottingSpeak').onclick=()=>listen('Could you take a photo for me?');document.querySelector('#nottingSlow').onclick=()=>listen('Could you take a photo for me?',.67);document.querySelector('#nottingPrice').onclick=()=>listen('How much is this?');const nhAudioButtons=['#nottingSpeak','#nottingSlow','#nottingPrice'].map(s=>body.querySelector(s)),nhStatus=body.querySelector('#audioStatus'),nhClips=['Could you take a photo for me?','How much is this?'].map(clipPath);nhAudioButtons.forEach(b=>b.disabled=true);Promise.all([...new Set(nhClips.map(f=>audioCatalog().packed?.[f]).filter(Boolean))].map(loadAudioPack)).then(()=>{if(nhStatus.isConnected){nhAudioButtons.forEach(b=>b.disabled=false);nhStatus.textContent=nhClips.every(f=>window.earthAudioData?.[f])?'内置英式音频已就绪 · 点击播放':'部分音频暂未就绪 · 可点击重试'}}).catch(()=>{if(nhStatus.isConnected){nhAudioButtons.forEach(b=>b.disabled=false);nhStatus.textContent='音频暂未就绪 · 可点击重试或先阅读'}});document.querySelector('#nottingPractice').onclick=()=>{goTo('landmarks');openLesson('landmarks')};body.querySelectorAll('[data-nh-answer]').forEach(b=>b.onclick=()=>{let ok=b.dataset.nhAnswer==='0';document.querySelector('#nottingResult').textContent=ok?'✓ Well done! Try saying it out loud.':'Try again. 想想拍照怎么说。';if(ok)listen('Could you take a photo for me?')});lesson.scrollTop=0;state()}
// Original optional reading-and-shopping mission, linked to the existing Notting Hill visit.
let nhBookStep=0,nhBookChosen='',nhBookDone=false;const nhBookPassed=new Set();
const nhBooks=[{id:'london',name:'London walking guide',price:8,cover:'LONDON',sub:'Walking routes & landmarks',colour:'green'},{id:'poetry',name:'A little book of poems',price:6,cover:'POETRY',sub:'Poems & stories',colour:'rose'},{id:'map',name:'London street map',price:4,cover:'MAP',sub:'Street names & routes',colour:'blue'}];
const nhBookTasks=[
 {label:'01 · CHOOSE A BOOK',prompt:'Rowan wants a book with walking routes and landmarks. You have £10. Which item is the best choice?',phrase:'Could you show me on the map?',choices:[],right:0},
 {label:'02 · ASK THE PRICE',prompt:'You have chosen the walking guide. Ask how much it costs.',phrase:'How much is this?',choices:['How far is this?','How much is this?','What time is breakfast?'],right:1},
 {label:'03 · PAY AT THE TILL',prompt:'Your book costs £8. You have £10 and want to pay by card. What do you say?',phrase:'I’ll take this one. Can I pay by card?',choices:['Could you take a photo for me?','I need a return ticket.','I’ll take this one. Can I pay by card?'],right:2}
];
window.openNottingBookChoice=id=>{if(nhBooks.some(b=>b.id===id))openNottingBook(false,id);};
function openNottingBook(restarted=false,displayChoice=''){
 stopAudio();clearRecord();current=null;showLessonSheet();document.querySelector('#lessonTag').textContent='NOTTING HILL · TRAVEL BOOKSHOP';document.querySelector('#lessonTitle').textContent='📚 Travel Books · 诺丁山特色书店';
 const done=nhBookDone,step=nhBookTasks[nhBookStep]||nhBookTasks[0];
 const selection=nhBooks.find(b=>b.id===nhBookChosen);
 body.innerHTML=`<section class="notting-card nh-book"><div class="memory-label">PORTOBELLO ROAD FIELD STUDY · OPTIONAL</div><h3>Find a travelling companion.</h3><p>跟 Rowan 走进独立特色书店：选一本适合 Citywalk 的书，问价并付款。此处为原创教学空间，商品和价格为练习示例。</p><button id="nhLook" class="primary full">👁️ 进入 3D 书店 · 看书架和柜台</button><small>点击“近看书台”观察三本原创书籍并选书，或用“继续任务”回到练习，保留本次进度。</small></section>
 <section class="notting-card nh-book" aria-label="特色书店任务"><div class="memory-label">${done?'MISSION COMPLETE':step.label} · ${done?'3/3':nhBookStep+'/3'} 已完成</div>
 ${done?'<h3>✓ Bookshop visit · 3/3 完成！</h3><p>你找到了适合 Citywalk 的城市指南，并完成模拟付款。可选探索，不增加正式研学纪念章。</p><button class="secondary full" id="nhAgain">再练一次</button>':`<h3>${step.prompt}</h3><div class="nh-budget"><span>YOUR BUDGET</span><b>£10.00</b>${selection?'<span>SELECTED · '+selection.name+' · £'+selection.price+'.00</span>':''}</div>
 ${nhBookStep===0?`<div class="nh-books">${nhBooks.map(b=>`<button type="button" class="nh-bookchoice" data-nh-book="${b.id}"><span class="nh-cover ${b.colour}"><small>TRAVEL TOWN</small><b>${b.cover}</b><i>✦</i></span><span><b>${b.name}</b><small>${b.sub}</small><strong>£${b.price}.00</strong></span></button>`).join('')}</div>`:`<div class="practicecard"><p>先说出你的答案，再听英式范句。</p><button id="nhAudio" class="secondary full" disabled>🔊 听英式范句</button><button id="nhSlow" class="secondary full" disabled>🐢 慢速跟读</button><p id="audioStatus" role="status" class="audio-status">正在准备内置英式音频…</p></div>${step.choices.map((a,i)=>`<button class="option" data-nh-step="${i}">${a}</button>`).join('')}`}
 <p id="nhFeedback" role="status"></p><button id="nhNext" class="primary full" disabled>${nhBookStep===2?'完成书店任务':'下一步'}</button>`}</section>
 <section class="notting-card"><button id="nhStreet" class="secondary full">← 返回诺丁山街区任务</button><button id="nhFormal" class="secondary full">继续正式约克购物任务 · 盖章</button><p class="muted">真实街区参考：<a href="https://www.visitlondon.com/things-to-do/london-areas/notting-hill" target="_blank" rel="noopener noreferrer">伦敦官方旅游指南</a> · 波多贝罗路古董市集与彩色排屋闻名；同名电影中的店面与今天的独立书店并非同一个店面。</p></section>`;
 const taskPanel=body.querySelector('.nh-book[aria-label]'),renderStep=nhBookStep;
 const live=button=>!!taskPanel.isConnected&&body.contains(taskPanel)&&!lesson.hidden&&nhBookStep===renderStep&&nhBookDone===done&&(!button||(button.isConnected&&body.contains(button)&&!button.disabled&&!button.closest('[hidden],[inert]')));
 const street=e=>{if(live(e.currentTarget)){goTo('nottinghill');openNottingHill()}};
 body.querySelector('#nhStreet').onclick=street;body.querySelector('#nhLook').onclick=e=>{if(live(e.currentTarget)){closeLesson();goTo('nottingbook')}};body.querySelector('#nhFormal').onclick=e=>{if(live(e.currentTarget)){goTo('shopping');openLesson('shopping')}};
 if(done){body.querySelector('#nhAgain').onclick=e=>{if(!live(e.currentTarget))return;nhBookDone=false;nhBookStep=0;nhBookChosen='';nhBookPassed.clear();openNottingBook(true)};lesson.scrollTop=0;state();focusLearningPart(lesson,'.nh-book[aria-label] h3',true);return}
 let passed=nhBookPassed.has(nhBookStep);const next=body.querySelector('#nhNext'),feedback=body.querySelector('#nhFeedback');
 if(passed){next.disabled=false;feedback.textContent='✓ 已答对 · 继续下一步。';const selected=nhBookStep===0?body.querySelector('[data-nh-book=london]'):body.querySelector('[data-nh-step="'+step.right+'"]');selected?.classList.add('chosen');}
 function pass(text){if(!live()||passed)return;passed=true;nhBookPassed.add(nhBookStep);feedback.textContent=text;next.disabled=false;}
 function chooseBook(id){
   if(!live()||passed||nhBookStep!==0)return;
   if(id!=='london'){feedback.textContent='Try again. Rowan needs walking routes and landmarks. 看看每本书的用途。';return}
   nhBookChosen='london';body.querySelector('[data-nh-book=london]')?.classList.add('chosen');pass('✓ Great choice! London walking guide · £8.00. £2 remains.');
 }
 body.querySelectorAll('[data-nh-book]').forEach(b=>b.onclick=()=>{if(live(b))chooseBook(b.dataset.nhBook)});
 body.querySelectorAll('[data-nh-step]').forEach(b=>b.onclick=()=>{
   if(!live(b)||passed)return;
   if(Number(b.dataset.nhStep)!==step.right){feedback.textContent='Try again. 先看场景，再选一句合适的英语。';return}
   b.classList.add('chosen');pass(nhBookStep===1?'✓ It’s eight pounds. 这本书 £8。':'✓ Card payment · £8.00. Budget remaining £2.00. 教学模拟付款。');
 });
 if(nhBookStep>0){
  const a=body.querySelector('#nhAudio'),slow=body.querySelector('#nhSlow'),msg=body.querySelector('#audioStatus'),f=clipPath(step.phrase),pack=audioCatalog().packed?.[f];
  const ready=()=>{if(live()&&a.isConnected&&window.earthAudioData?.[f]){a.disabled=false;slow.disabled=false;msg.textContent='内置英式音频已就绪 · 点击播放'}};
  if(window.earthAudioData?.[f])ready();else if(pack)loadAudioPack(pack).then(ready).catch(()=>{if(live()&&a.isConnected)msg.textContent='音频暂未就绪，可先阅读表达并继续练习。'});
  a.onclick=()=>{if(live(a))listen(step.phrase)};slow.onclick=()=>{if(live(slow))listen(step.phrase,.67)};
 }
 next.onclick=()=>{if(!live(next)||!passed)return;next.disabled=true;stopAudio();if(nhBookStep===2){nhBookDone=true;nhBookStep=0}else nhBookStep++;openNottingBook()};
 lesson.scrollTop=0;state();
 if(displayChoice&&nhBookStep===0&&!passed){chooseBook(displayChoice);focusLearningPart(lesson,'#nhFeedback');}
 else if(nhBookStep>0||passed||restarted)focusLearningPart(lesson,'.nh-book[aria-label] h3',true,step.label+' · '+step.prompt);
}

function initNavigation(){const nav=document.querySelector('#places'),mp=document.querySelector('#mapList');guidedMissions.forEach((id,i)=>{let l=lessons[id],b=document.createElement('button');b.dataset.id=id;b.title=l.en+' · '+l.zh;b.innerHTML='<span class="icon">'+l.emoji+'</span><span>'+shortNames[id]+'</span><span class="zh">'+l.zh+'</span>';if(id==='christmas')b.classList.add('festive');b.onclick=()=>{goTo(id);openLesson(id)};nav.append(b);let m=document.createElement('button');m.dataset.id=id;m.innerHTML='<span>'+(i<12?String(i+1).padStart(2,'0'):'✦')+'　'+l.emoji+' '+l.zh+'</span><small>'+category[id]+'</small>';m.onclick=()=>{goTo(id);openLesson(id)};mp.append(m)});let b=document.createElement('button');b.dataset.id='nottinghill';b.title='Notting Hill · 诺丁山 Citywalk';b.innerHTML='<span class="icon">🎶</span><span>Notting Hill</span><span class="zh">诺丁山彩蛋</span>';b.onclick=()=>{goTo('nottinghill');openNottingHill()};nav.append(b);let m=document.createElement('button');m.dataset.id='nottinghill';m.innerHTML='<span>🎶　诺丁山音乐电影 Citywalk</span><small>文化彩蛋 · 不另计章</small>';m.onclick=b.onclick;mp.append(m);let w=document.createElement('button');w.dataset.id='windsor';w.title='Windsor Castle · 温莎城堡';w.innerHTML='<span class="icon">🏰</span><span>Windsor</span><span class="zh">温莎城堡 · 圣诞致辞</span>';w.onclick=()=>{goTo('windsor');openWindsor()};nav.append(w);let wm=document.createElement('button');wm.dataset.id='windsor';wm.innerHTML='<span>🏰　温莎城堡 · 女王圣诞致辞</span><small>文化彩蛋 · 不另计章</small>';wm.onclick=w.onclick;mp.append(wm);let p=document.createElement('button');p.dataset.id='magicplatform';p.title='King’s Cross · Platform 9¾';p.innerHTML='<span class="icon">🚂</span><span>Platform 9¾</span><span class="zh">魔法拍照点</span>';p.onclick=()=>{goTo('magicplatform');openMagicPlatform()};nav.append(p);let pm=document.createElement('button');pm.dataset.id='magicplatform';pm.innerHTML='<span>🚂　9¾ 站台 · 魔法行李拍照</span><small>文化支线 · 不另计章</small>';pm.onclick=p.onclick;mp.append(pm);let a=document.createElement('button');a.dataset.id='artchair';a.title='National Gallery · Art observation';a.innerHTML='<span class="icon">🎨</span><span>Art Walk</span><span class="zh">梵高 · 莫奈</span>';a.onclick=()=>{goTo('artchair');openArtWalk('artchair')};nav.append(a);let am=document.createElement('button');am.dataset.id='artchair';am.innerHTML='<span>🎨　艺术观察室 · 梵高与莫奈</span><small>艺术支线 · 不另计章</small>';am.onclick=a.onclick;mp.append(am);let po=document.createElement('button');po.dataset.id='poetscorner';po.title='Westminster Abbey · Poets’ Corner';po.innerHTML='<span class="icon">📚</span><span>Poets’ Corner</span><span class="zh">诗人角 · 文学</span>';po.onclick=()=>{goTo('poetscorner');openPoetsWalk('poetscorner')};nav.append(po);let pom=document.createElement('button');pom.dataset.id='poetscorner';pom.innerHTML='<span>📚　威斯敏斯特教堂 · 诗人角</span><small>文学支线 · 不另计章</small>';pom.onclick=po.onclick;mp.append(pom);let cb=document.createElement('button');cb.dataset.id='camriver';cb.title='Cambridge · River & Science';cb.innerHTML='<span class="icon">🧭</span><span>Cambridge Study</span><span class="zh">康河 · 科学探索</span>';cb.onclick=()=>{goTo('camriver');openCamWalk('camriver')};nav.append(cb);let cm=document.createElement('button');cm.dataset.id='camriver';cm.innerHTML='<span>🧭　剑桥康河与科学探索</span><small>可选科学支线 · 不另计章</small>';cm.onclick=cb.onclick;mp.append(cm);let pr=document.createElement('button');pr.dataset.id='pronunciation';pr.title='British English · Speaking Lab';pr.innerHTML='<span class="icon">🎧</span><span>Speaking Lab</span><span class="zh">英式自然口语</span>';pr.onclick=()=>openPronunciation();nav.append(pr);let prm=document.createElement('button');prm.dataset.id='pronunciation';prm.innerHTML='<span>🎧　英式自然口语 · 六句练习</span><small>可选口语练习 · 不另计章</small>';prm.onclick=pr.onclick;mp.append(prm);let lb=document.createElement('button');lb.dataset.id='studylibrary';lb.title='Rowan’s Study Library · 学习资料库';lb.innerHTML='<span class="icon">📚</span><span>Study Library</span><span class="zh">学习资料库</span>';lb.onclick=()=>openStudyLibrary();nav.append(lb);let lm=document.createElement('button');lm.dataset.id='studylibrary';lm.innerHTML='<span>📚　实用英语学习资料库</span><small>独立选学 · 不另计章</small>';lm.onclick=lb.onclick;mp.append(lm);state()}
function openCreatedWorks(){showPassport();const album=body.querySelector('#eoCreatorAlbum');if(!album)return;album.open=true;focusLearningPart(lesson,'#eoCreatorAlbum summary');}
function showPassport(resumePaper=false){paperJourney=null;refreshPassportStorage();refreshProfileStorage();stopAudio();clearRecord();current=null;showLessonSheet();document.querySelector('#lessonTag').textContent='EARTH ONLINE · UK STUDY TOUR';document.querySelector('#lessonTitle').textContent='我的英国研学手册';const n=passCount();let pages='';
 for(let group=0;group<allMissions.length;group+=6){const ids=allMissions.slice(group,group+6);pages+='<section class="visa-page"><div class="visa-pagehead"><span>UNITED KINGDOM · STUDY JOURNAL</span><b>PAGE '+String(group/6+1).padStart(2,'0')+'</b></div><div class="visa-grid">'+ids.map(id=>'<button class="visa-entry" data-pass="'+id+'">'+stampMark(id,!!saved[id])+'<span class="visa-caption">'+lessons[id].zh+'</span></button>').join('')+'</div></section>';}
 body.innerHTML='<div class="passport-cover"><div class="passport-covercode">EARTH ONLINE · STUDY TRAVEL JOURNAL</div><div class="passport-emblem">✦</div><h2>研学手册</h2><span>UNITED KINGDOM</span><div class="passport-tally">'+n+' / '+missionTotal+' STAMPS</div><small>从课本走进世界 · 全部场景完成后领取结业证书</small></div>'+localProfileCard()+'<p class="goal passport-guide">每通过一个场景，即在这本学习手册收集一枚研学纪念章。点击空白印章继续学习；与真实出入境护照无关。</p>'+growthCard(true)+pages+'<button class="secondary full" id="savePassport">生成我的研学手册 PNG</button><div id="passportImage"></div><div class="certificate-lock"><h3>Certificate of Completion</h3><p id="certStatus">'+(n===missionTotal?'恭喜！所有 '+missionTotal+' 个学习场景均已盖章，填写姓名或昵称即可生成结业证书。':'尚有 '+(missionTotal-n)+' 个场景未盖章，证书锁定（'+n+'/'+missionTotal+'）。请完成所有正式关卡，含节日回忆中的约克寻宝。')+'</p><label for="learner">学员姓名 / 昵称</label><input id="learner" placeholder="输入姓名或昵称" maxlength="45" '+(n!==missionTotal?'disabled':'')+'><label class="certificate-avatar-option"><input type="checkbox" id="certAvatar" '+(localProfile.avatar?'checked':'disabled')+'> 将本机头像放入证书（可选）</label><button id="cert" class="primary" '+(n!==missionTotal?'disabled':'')+'>生成结业证书 PNG</button><div id="certificatePreview"></div><small>Earth Online 学习结业纪念，非学校或官方资格认证；进度仅存本机。</small></div>';
 // The paper travel book is a lazy, optional native section inside the existing handbook.
 const paper=document.createElement('details');paper.className='eo-paper-handbook';paper.id='eoPaperHandbook';
 paper.innerHTML='<summary><span class="eo-paper-icon" aria-hidden="true">✦</span><span><b>翻开立体旅行书</b><small>伦敦 · 剑桥 · 约克 · 白崖 · 博物馆 · 点地标进入原课</small></span><span class="eo-paper-chevron" aria-hidden="true">›</span></summary><div id="eoPaperHost" class="eo-paper-host"></div>';
 body.querySelector('.passport-cover').after(paper);
 function mountPaper(){if(!paper.open||!paper.isConnected||lesson.hidden)return;const host=paper.querySelector('#eoPaperHost');if(!window.EarthPaperJournal){host.textContent='纸艺书尚未加载，请重新打开页面；原手册可继续使用。';return;}window.EarthPaperJournal.mount(host,id=>{if(!paper.open||!paper.isConnected||lesson.hidden||!body.contains(paper)||!['landmarks','towerbridge','camturing','punting','camriver','camnewton','yorkmarket','yorkalley','hiking','museum','readingroom'].includes(id))return;goTo(id);paperJourney=id;openLesson(id);},id=>allMissions.includes(id)?(saved[id]?'earned':'pending'):'bonus',window.EarthPaperSouvenir?id=>{if(paper.open&&paper.isConnected&&!lesson.hidden&&body.contains(paper)&&['landmarks','towerbridge','hiking'].includes(id))openPaperWorkshop(id)}:null,(phrase,rate)=>{if(paper.open&&paper.isConnected&&!lesson.hidden&&body.contains(paper))listen(phrase,rate)},stopAudio);}
 paper.addEventListener('toggle',mountPaper);
 window.EarthCreatorAlbum?.mount(body,paper,id=>{if(id==='landmarks'){goTo(id);openLesson(id)}});
 bindGrowthCard();
 body.querySelectorAll('[data-pass]').forEach(b=>b.onclick=()=>{goTo(b.dataset.pass);openLesson(b.dataset.pass)});document.querySelector('#passProfileName').textContent=localProfile.name||'探索者';document.querySelector('#editProfile').onclick=()=>showProfile();document.querySelector('#learner').value=localProfile.name;const resetCertificate=()=>{certificateExportGeneration++;body.querySelector('#certificatePreview')?.replaceChildren()};document.querySelector('#learner').addEventListener('input',resetCertificate);document.querySelector('#certAvatar').addEventListener('change',resetCertificate);document.querySelector('#cert').onclick=()=>makeCertificate(document.querySelector('#learner').value);document.querySelector('#savePassport').onclick=()=>exportPassport();lesson.scrollTop=0;state();if(resumePaper===true){paper.open=true;mountPaper();focusLearningPart(lesson,'#eoPaperHost .eo-paper-hot[aria-pressed=true]');}
}
// A delayed avatar decode must never republish an old identity or a stale export.
let journalExportGeneration=0,certificateExportGeneration=0;
function studyExportStorage(){try{return [localStorage.getItem(passportKey),localStorage.getItem(profileKey)]}catch{return null}}
function studyExportStamps(){return JSON.stringify(allMissions.map(id=>[id,!!saved[id],stampDates[id]||'']))}
function studyExportSnapshot(kind,dest){return {kind,dest,generation:kind==='journal'?++journalExportGeneration:++certificateExportGeneration,name:localProfile.name,avatar:localProfile.avatar,stamps:studyExportStamps(),saved:{...saved},dates:{...stampDates},storage:studyExportStorage()}}
function studyExportCurrent(s){
 if(lesson.hidden||!document.querySelector('#profileOverlay').hidden||!s.dest.isConnected||document.querySelector(s.kind==='journal'?'#passportImage':'#certificatePreview')!==s.dest)return false;
 if(s.generation!==(s.kind==='journal'?journalExportGeneration:certificateExportGeneration)||s.name!==localProfile.name||s.avatar!==localProfile.avatar||s.stamps!==studyExportStamps())return false;
 const now=studyExportStorage();
 if(s.storage===null||now===null)return s.storage===now;
 return s.storage[0]===now[0]&&s.storage[1]===now[1];
}
function invalidateStudyExports(){journalExportGeneration++;certificateExportGeneration++;}
async function exportPassport(){refreshPassportStorage();refreshProfileStorage();const dest=document.querySelector('#passportImage');if(!dest)return;const snapshot=studyExportSnapshot('journal',dest);const c=document.createElement('canvas');c.width=1240;c.height=1850;const g=c.getContext('2d');g.fillStyle='#f7f0dd';g.fillRect(0,0,c.width,c.height);g.strokeStyle='#244b43';g.lineWidth=12;g.strokeRect(20,20,1200,1810);g.fillStyle='#244b43';g.fillRect(38,38,1164,250);g.fillStyle='#e6c48a';g.textAlign='center';g.font='bold 39px Georgia';g.fillText('EARTH ONLINE  ·  STUDY TRAVEL JOURNAL',620,99);g.font='bold 58px Georgia';g.fillText('UNITED KINGDOM',620,168);g.font='29px sans-serif';g.fillText((snapshot.name||'Travel learner')+'  ·  '+passCount()+'/'+missionTotal+' STAMPS',620,230,1050);
 if(snapshot.avatar)try{drawCircle(g,await photoImage(snapshot.avatar),1080,166,58)}catch{}
 if(!studyExportCurrent(snapshot))return;
 const colours=['#2c665c','#a74b47','#345c88','#a47c3c'];
 allMissions.forEach((id,i)=>{const x=170+(i%4)*300,y=410+Math.floor(i/4)*193,done=!!snapshot.saved[id];g.save();g.translate(x,y);g.rotate((done?(i%3-1)*.09:0));g.strokeStyle=done?colours[i%4]:'#bcb3a2';g.lineWidth=done?5:2;g.setLineDash(done?[]:[8,6]);g.beginPath();g.ellipse(0,0,116,69,0,0,Math.PI*2);g.stroke();g.setLineDash([]);g.font='bold 17px Georgia';g.fillStyle=done?colours[i%4]:'#978e7f';g.fillText(stampCode(id),0,-21,205);g.font='32px sans-serif';g.fillText(done?'✓':'○',0,17);g.font='15px sans-serif';g.fillText(done?(snapshot.dates[id]||'COMPLETE'):'AWAITING STAMP',0,46,215);g.restore()});
 g.fillStyle='#385b4d';g.font='19px sans-serif';g.fillText('Earth Online learning record · Not a travel document',620,1790);
 const img=document.createElement('img');img.alt='我的研学手册';img.src=c.toDataURL('image/png');const a=document.createElement('a');a.href=img.src;a.download='Earth-Online-study-travel-journal.png';a.className='certificate-download';a.textContent='下载我的研学手册';dest.replaceChildren(img,a);
}
async function makeCertificate(name){refreshPassportStorage();refreshProfileStorage();name=name.trim();if(passCount()!==missionTotal){state();refreshOpenPassport();return;}const originalDest=document.querySelector('#certificatePreview');if(!originalDest)return;if(!name){notify('请输入学员姓名');return}const snapshot=studyExportSnapshot('certificate',originalDest),includeAvatar=!!document.querySelector('#certAvatar')?.checked;let c=document.createElement('canvas');c.width=1600;c.height=1120;let g=c.getContext('2d');g.fillStyle='#f7f1de';g.fillRect(0,0,c.width,c.height);g.strokeStyle='#214c41';g.lineWidth=15;g.strokeRect(24,24,1552,1072);g.strokeStyle='#bc8a47';g.lineWidth=3;g.strokeRect(48,48,1504,1024);g.textAlign='center';g.fillStyle='#174941';g.font='bold 46px Georgia';g.fillText("EARTH ONLINE · UK STUDY TOUR",800,132);g.fillStyle='#a76a3d';g.font='21px sans-serif';g.fillText('BRITISH TRAVEL ENGLISH  •  '+missionTotal+' MISSIONS COMPLETED',800,190);g.fillStyle='#214c41';g.font='bold 74px Georgia';g.fillText('Certificate of Completion',800,305);g.fillStyle='#6d715f';g.font='30px Georgia';g.fillText('Presented to',800,402);g.fillStyle='#213e36';g.font='bold '+(name.length>30?56:76)+'px Georgia';g.fillText(name,800,522,1370);g.strokeStyle='#bc8a47';g.beginPath();g.moveTo(300,550);g.lineTo(1300,550);g.stroke();g.fillStyle='#214c41';g.font='30px sans-serif';g.fillText('for completing all '+missionTotal+' immersive travel English missions',800,635);g.fillText('London  ·  York  ·  Cambridge  ·  Seven Sisters',800,685);g.fillStyle='#ab583c';g.font='30px Georgia';g.fillText('★  STUDY JOURNAL COMPLETE  ★',800,772);g.fillStyle='#214c41';g.font='25px sans-serif';g.fillText(new Intl.DateTimeFormat('en-GB',{dateStyle:'long'}).format(new Date()),800,855);g.font='bold 30px Georgia';g.fillText('UK Travel English',800,933);g.font='19px sans-serif';g.fillText('Personal course completion keepsake · Not an accredited language qualification',800,997);if(snapshot.avatar&&includeAvatar){try{drawCircle(g,await photoImage(snapshot.avatar),1390,200,92)}catch{}}const dest=document.querySelector('#certificatePreview');if(!studyExportCurrent(snapshot)||passCount()!==missionTotal||document.querySelector('#learner')?.value.trim()!==name||!!document.querySelector('#certAvatar')?.checked!==includeAvatar)return;const img=document.createElement('img');img.src=c.toDataURL('image/png');img.alt='研学结业证书';const a=document.createElement('a');a.href=img.src;a.download='UK-Travel-English-Certificate.png';a.className='certificate-download';a.textContent='保存 PNG 证书';dest.replaceChildren(img,a);dest.scrollIntoView({block:'nearest',behavior:'smooth'});notify('证书已生成，可保存图片或下载 PNG')}
// Local-only learner identity, optional avatar. Client-side re-encoding strips original EXIF.
const profileKey='earth-online-learner-v7';let localProfile={name:'',avatar:'',registered:false,checkins:[]},profileRaw,unsavedCheckins=[];let pendingAvatar='',profileNext=null,flightFrame=0,avatarEpoch=0;
function refreshProfileStorage(clearPending=false){
 try{
  const raw=localStorage.getItem(profileKey);
  if(clearPending||raw===null&&profileRaw!==undefined&&profileRaw!==null)unsavedCheckins=[];
  if(raw===profileRaw&&!clearPending)return false;
  const p=JSON.parse(raw||'{}');localProfile={name:typeof p.name==='string'?p.name.slice(0,35):'',avatar:typeof p.avatar==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p.avatar)?p.avatar:'',registered:!!p.registered,checkins:[...new Set([...(Array.isArray(p.checkins)?p.checkins.filter(k=>['landmarks','towerbridge'].includes(k)):[]),...unsavedCheckins])]};
  profileRaw=raw;return true;
 }catch{return false}
}
refreshProfileStorage();
const profileOverlay=document.querySelector('#profileOverlay'),profileAvatar=document.querySelector('#profileAvatar'),avatarBadge=document.querySelector('#avatarBadge');
function persistProfile(changes={}){
 refreshProfileStorage();
 for(const k of ['name','avatar','registered'])if(Object.prototype.hasOwnProperty.call(changes,k))localProfile[k]=changes[k];
 if(changes.checkins){unsavedCheckins=[...new Set([...unsavedCheckins,...changes.checkins])];localProfile.checkins=[...new Set([...localProfile.checkins,...changes.checkins])]}
 try{const raw=JSON.stringify(localProfile);localStorage.setItem(profileKey,raw);profileRaw=raw;unsavedCheckins=[];return true}catch{notify('当前浏览器无法持久保存资料，本次页面修改有效，刷新后可能丢失。');return false}
}
function syncProfileUI(){const hint=document.querySelector('#introProfileHint');hint.textContent=localProfile.registered?'研学手册已开启 · '+(localProfile.name||'探索者')+' · 数据只在本机':'26章 · 英式音频 · 不需实名 · 进度保存在本机'}
function previewAvatar(url){profileAvatar.hidden=!url;avatarBadge.hidden=!!url;if(url)profileAvatar.src=url;else profileAvatar.removeAttribute('src')}
let profileInvoker=null;
function showProfile(next=null){profileInvoker=document.activeElement;stopAudio();clearRecord();refreshProfileStorage();profileNext=next;avatarEpoch++;pendingAvatar=localProfile.avatar;document.querySelector('#profileName').value=localProfile.name;document.querySelector('#avatarFile').value='';previewAvatar(pendingAvatar);profileOverlay.hidden=false;window.syncModalFocus();document.querySelector('#profileName').focus()}
function finishProfile(save){avatarEpoch++;if(save){persistProfile({name:document.querySelector('#profileName').value.trim().slice(0,35),avatar:pendingAvatar,registered:true});}else if(!localProfile.registered){persistProfile({registered:true})}profileOverlay.hidden=true;window.syncModalFocus();syncProfileUI();const next=profileNext,invoker=profileInvoker;profileNext=null;profileInvoker=null;if(next){goTo(next);openLesson(next)}else if(!lesson.hidden){showPassport();document.querySelector('#editProfile')?.focus({preventScroll:true})}else if(invoker?.isConnected)invoker.focus({preventScroll:true})}
document.querySelector('#avatarFile').addEventListener('change',async e=>{let file=e.target.files?.[0];if(!file)return;if(file.size>8*1024*1024){notify('请选择小于8MB的头像图片');return}if(file.type==='image/svg+xml'||!file.type.startsWith('image/')){notify('请选择 JPG、PNG 或 WebP 图片');return}
 const epoch=++avatarEpoch,url=URL.createObjectURL(file),img=new Image();try{await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src=url});if(epoch!==avatarEpoch||profileOverlay.hidden)return;let c=document.createElement('canvas');c.width=c.height=256;let g=c.getContext('2d');g.fillStyle='#f3e8cb';g.fillRect(0,0,256,256);let edge=Math.min(img.naturalWidth,img.naturalHeight);g.drawImage(img,(img.naturalWidth-edge)/2,(img.naturalHeight-edge)/2,edge,edge,0,0,256,256);pendingAvatar=c.toDataURL('image/jpeg',.84);previewAvatar(pendingAvatar);notify('头像已裁剪，原图及定位信息不会保存')}catch{notify('这类图片暂不能读取，请选择 JPG 或 PNG')}finally{URL.revokeObjectURL(url)}});
document.querySelectorAll('[data-avatar]').forEach(b=>b.onclick=()=>{avatarEpoch++;let c=document.createElement('canvas');c.width=c.height=256;let g=c.getContext('2d');g.fillStyle='#264e45';g.fillRect(0,0,256,256);g.strokeStyle='#ceaf73';g.lineWidth=13;g.beginPath();g.arc(128,128,108,0,Math.PI*2);g.stroke();g.fillStyle='#f1d49a';g.font='bold 128px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText(b.textContent,128,134);pendingAvatar=c.toDataURL('image/jpeg',.84);previewAvatar(pendingAvatar);});
document.querySelector('#saveProfile').onclick=()=>finishProfile(true);
document.querySelector('#skipProfile').onclick=()=>finishProfile(false);
document.querySelector('#eraseProfile').onclick=()=>{avatarEpoch++;localProfile.name='';localProfile.avatar='';pendingAvatar='';document.querySelector('#profileName').value='';document.querySelector('#avatarFile').value='';previewAvatar('');const stored=persistProfile({name:'',avatar:''});syncProfileUI();notify(stored?'本机头像与昵称已删除':'当前页面已移除头像和昵称，但浏览器未能保存删除；刷新后可能恢复。')};
function launch(id){refreshProfileStorage();if(!localProfile.registered){persistProfile({registered:true});syncProfileUI()}goTo(id);openLesson(id)}
function photoImage(src){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})}
function drawCircle(g,i,x,y,r){let s=Math.min(i.naturalWidth,i.naturalHeight);g.save();g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.clip();g.drawImage(i,(i.naturalWidth-s)/2,(i.naturalHeight-s)/2,s,s,x-r,y-r,2*r,2*r);g.restore();g.strokeStyle='#b48a46';g.lineWidth=4;g.beginPath();g.arc(x,y,r+2,0,Math.PI*2);g.stroke()}
function localProfileCard(){return '<div class="local-pass-profile"><div class="profile-avatar-small">'+(localProfile.avatar?'<img alt="学员本机头像" src="'+localProfile.avatar+'">':'✶')+'</div><div><b id="passProfileName">探索者</b><small>本机研学手册 · '+localProfile.checkins.length+' 枚地标打卡</small></div><button class="secondary" id="editProfile">编辑头像</button></div>'}
function refreshOpenPassport(){
 if(lesson.hidden||!body.querySelector('.passport-cover'))return;
 const n=passCount(),tally=body.querySelector('.passport-tally');if(tally)tally.textContent=n+' / '+missionTotal+' STAMPS';const growth=body.querySelector('#growthStamps');if(growth&&growth.textContent!==n+'/'+missionTotal){growth.textContent=n+'/'+missionTotal;body.querySelector('#growthImage')?.replaceChildren();}
 for(const button of body.querySelectorAll('[data-pass]')){const seal=button.querySelector('.visa-seal');if(seal)seal.outerHTML=stampMark(button.dataset.pass,!!saved[button.dataset.pass])}
 const ready=n===missionTotal,cert=body.querySelector('#cert'),learner=body.querySelector('#learner'),status=body.querySelector('#certStatus');
 if(cert&&learner&&status){cert.disabled=learner.disabled=!ready;status.textContent=ready?'恭喜！所有 '+missionTotal+' 个学习场景均已盖章，填写姓名或昵称即可生成结业证书。':'尚有 '+(missionTotal-n)+' 个场景未盖章，证书锁定（'+n+'/'+missionTotal+'）。请完成所有正式关卡，含节日回忆中的约克寻宝。'}
 const name=body.querySelector('#passProfileName'),sub=body.querySelector('.local-pass-profile small'),avatar=body.querySelector('.profile-avatar-small'),certAvatar=body.querySelector('#certAvatar');
 if(name)name.textContent=localProfile.name||'探索者';if(sub)sub.textContent='本机研学手册 · '+localProfile.checkins.length+' 枚地标打卡';
 if(avatar){const image=avatar.querySelector('img');if(localProfile.avatar){if(image)image.src=localProfile.avatar;else{const im=document.createElement('img');im.alt='学员本机头像';im.src=localProfile.avatar;avatar.replaceChildren(im)}}else avatar.textContent='✶'}
 if(certAvatar){certAvatar.disabled=!localProfile.avatar;if(!localProfile.avatar)certAvatar.checked=false;}
 invalidateStudyExports();body.querySelector('#passportImage')?.replaceChildren();body.querySelector('#certificatePreview')?.replaceChildren();refreshStudyFootprint();
}
function syncSharedStudy({clearedPassport=false,clearedProfile=false,force=false}={}){
 const previousName=localProfile.name,oldPassport=passportRaw,oldProfile=profileRaw,p=refreshPassportStorage(clearedPassport),u=refreshProfileStorage(clearedProfile);
 clearedPassport=clearedPassport||oldPassport!=null&&passportRaw===null;clearedProfile=clearedProfile||oldProfile!=null&&profileRaw===null;
 try{const id=localStorage.getItem(lastMissionKey);lastMission=allMissions.includes(id)?id:null}catch{}
 if(clearedPassport||clearedProfile){window.EarthCreatorAlbum?.clear();window.EarthPaperJournal?.reset();paperJourney=null;body.querySelector('#returnPaperBook')?.remove();}
 if(clearedProfile){avatarEpoch++;pendingAvatar='';profileNext=null;profileOverlay.hidden=true;window.syncModalFocus();document.querySelector('#profileName').value='';document.querySelector('#avatarFile').value='';previewAvatar('');}
 if(p||u||clearedPassport||clearedProfile){syncProfileUI();state();
  if(!lesson.hidden&&(body.querySelector('.passport-cover')||body.querySelector('[data-paper-only=yes]')&&(clearedPassport||clearedProfile))){
   if(clearedPassport||clearedProfile){showPassport();notify('其他学习页面已清除本机记录，当前页面已同步。')}
   else{const learner=body.querySelector('#learner');if(learner&&learner.value===previousName&&document.activeElement!==learner)learner.value=localProfile.name;refreshOpenPassport()}
  }
  body.querySelector('#localBackupBox')?.dispatchEvent(new CustomEvent('study-storage-update',{detail:{cleared:clearedPassport||clearedProfile}}));
 }else state();
}
window.addEventListener('storage',e=>{if(e.storageArea===localStorage&&e.key===studyFocusStorageKey){refreshStudyFootprint();return}if(e.storageArea!==localStorage||![null,passportKey,profileKey,lastMissionKey].includes(e.key))return;syncSharedStudy({clearedPassport:(e.key===null||e.key===passportKey&&e.newValue===null),clearedProfile:(e.key===null||e.key===profileKey&&e.newValue===null),force:true})});
window.addEventListener('pageshow',()=>syncSharedStudy());
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncSharedStudy()});
// Original two-sided postcard: inspired by the layout of a real souvenir, not its artwork or brand.
const cardPlaces={
 landmarks:{title:'Big Ben',line:'Westminster · London',caption:'Hello from London!',sample:`Dear friend,
I am in London. I have just seen Big Ben. The view is beautiful. Wish you were here!
Best wishes,
A traveller`},
 towerbridge:{title:'Tower Bridge',line:'River Thames · London',caption:'Greetings from the Thames!',sample:`Dear friend,
I am by the River Thames. Tower Bridge looks wonderful. I hope we can visit together one day!
Best wishes,
A traveller`},
 hiking:{title:'Seven Sisters',line:'East Sussex · English Channel',caption:'Greetings from the coast!',region:'SUSSEX',sample:`Dear friend,
I have explored the Seven Sisters. The chalk cliffs are white, and the sea is blue. I enjoyed the view from a safe footpath.
Best wishes,
A learner`}
};
function openPaperWorkshop(id){
 if(!['landmarks','towerbridge','hiking'].includes(id)||!window.EarthPaperSouvenir)return;
 stopAudio();clearRecord();current=null;paperJourney=id;showLessonSheet();
 document.querySelector('#lessonTag').textContent='PAPER EDITION · CREATE';
 document.querySelector('#lessonTitle').textContent=cardPlaces[id].title+' · 纸艺';
 body.innerHTML=checkinPanel(id,true);appendPaperReturn();bindPostcard(id);
 body.querySelector('[data-checkin]')?.addEventListener('click',e=>makeCheckin(id,e.currentTarget).catch(()=>notify('纸艺明信片制作失败，请重试')));
 lesson.scrollTop=0;focusLearningPart(lesson,'[data-paper-only=yes] h3',true);
}
function checkinPanel(id,paperOnly=false){
 const place=cardPlaces[id];if(!place)return '';
 return `<section class="checkin-card postcard-studio"${paperOnly?' data-paper-only="yes"':''}><small class="memory-label">TEXTBOOK TO EARTH ONLINE · POSTCARD STUDIO</small><h3>${paperOnly?'设计一张自己的明信片':'寄一张来自伦敦的研学明信片'}</h3><p>${paperOnly?'选纸色和图案，再用英语写下你的探索记忆。作品可下载，也会暂存作品册；刷新清空。独立创作不计正式章或打卡。':'从课本走进真实世界！挑选正面风景，写一段简短英语，生成可保存的正反两面纪念卡。原创纸艺成品暂存在本次作品册，刷新清空。'}明信片不实际邮寄。</p>
 ${paperOnly?'<input type="radio" name="pcStyle" value="paper" checked hidden aria-hidden="true">':`<fieldset class="postcard-choices"><legend>正面风格 · Choose a view</legend><label><input type="radio" name="pcStyle" value="bluehour" checked><span>🌆 蓝调时刻<br><small>原创地标插画</small></span></label><label><input type="radio" name="pcStyle" value="scene"><span>📷 3D街景<br><small>本站模型抓拍 · 自动取向</small></span></label>${window.EarthPaperSouvenir?'<label class="paper-choice"><input type="radio" name="pcStyle" value="paper"><span>✂️ 原创纸艺<br><small>选图案 · 纸色 · 自由摆放</small></span></label>':''}</fieldset>`}
 ${window.EarthPaperSouvenir?.markup()||''}
 <div class="postcard-writing"><label for="postcardMessage">背面英文寄语 · Write a postcard</label><p>问候 → 在哪里 → 看见什么 → 祝愿。可以修改范例，写出自己的探索记忆。</p><textarea id="postcardMessage" maxlength="240" rows="5" spellcheck="true">${place.sample}</textarea><button class="secondary full" id="postcardExample" type="button">使用英文范例</button><small id="postcardCount" role="status"></small><small>不需要填写真实姓名或地址；内容只在当前页面制作，不上传。建议不写联系方式。</small></div>
 ${paperOnly?'':'<label class="postcard-identity"><input type="checkbox" id="postcardIdentity"> 可选：把本机昵称／头像放在正面（默认不加入）</label>'}
 <button type="button" class="primary full" data-checkin="${id}">${paperOnly?'生成双面纸艺明信片':localProfile.checkins.includes(id)?'重新制作双面明信片':'生成双面研学明信片'}</button><div id="checkinPreview" aria-live="polite"></div></section>`;
}
function postcardControlLive(node){return !!node?.isConnected&&!lesson.hidden&&body.contains(node)&&!node.closest('[hidden],[inert]');}
function bindPostcard(id){
 const ta=body.querySelector('#postcardMessage'),count=body.querySelector('#postcardCount'),example=body.querySelector('#postcardExample');
 if(!ta||!count||!example)return;
 const show=()=>count.textContent=ta.value.length+'/240 characters · 英文寄语';
 const dest=body.querySelector('#checkinPreview');
 const invalidate=()=>{if(!postcardControlLive(dest))return;dest.dataset.revision=String(Number(dest.dataset.revision||0)+1);if(dest.querySelector('.postcard-output')){dest.replaceChildren();dest.textContent='内容已修改，请重新生成后保存。';}};
 ta.addEventListener('input',()=>{if(!postcardControlLive(ta))return;show();invalidate()});example.onclick=()=>{if(!postcardControlLive(example))return;if(ta.value!==cardPlaces[id].sample){ta.value=cardPlaces[id].sample;invalidate()}show();ta.focus()};
 body.querySelectorAll('[name=pcStyle],#postcardIdentity').forEach(control=>control.addEventListener('change',invalidate));window.EarthPaperSouvenir?.mount(body,id,invalidate);show();
}
function artLine(g,x1,y1,x2,y2,colour,width=2){g.strokeStyle=colour;g.lineWidth=width;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()}
function artPoly(g,points,colour){g.fillStyle=colour;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
// Original, parametric landmark illustration: no externally sourced photo, logo or stamp art.
function drawBlueHour(g,w,h,id){
 g.save();g.beginPath();g.rect(0,0,w,h);g.clip();
 const sky=g.createLinearGradient(0,0,0,h*.78);sky.addColorStop(0,'#10264b');sky.addColorStop(.55,'#385b80');sky.addColorStop(.84,'#a0949b');sky.addColorStop(1,'#e3b28b');g.fillStyle=sky;g.fillRect(0,0,w,h*.72);
 let river=g.createLinearGradient(0,h*.65,0,h);river.addColorStop(0,'#293e57');river.addColorStop(1,'#142a48');g.fillStyle=river;g.fillRect(0,h*.66,w,h*.34);
 const ground=h*.66,scale=h/640;
 g.translate(0,ground);g.scale(w/1200,scale);
 const stone='#b79169',shadow='#71566c',window='#f2cd86',dark='#302c45';
 function rect(x,y,W,H,c){g.fillStyle=c;g.fillRect(x,y,W,H)}
 function pinnacle(x,y,width,colour){artPoly(g,[[x-width/2,y],[x,y-width*1.7],[x+width/2,y]],colour);artLine(g,x,y-width*1.7,x,y-width*2.1,stone,1.3)}
 function lancet(x,y,W,H,c){rect(x,y,W,H,c);artPoly(g,[[x,y],[x+W/2,y-W*.65],[x+W,y]],c)}
 function palacePiece(x,y,W,H){
   rect(x,y,W,H,stone);rect(x,y,W,5,'#e5b98a');rect(x,y+H*.44,W,4,'#9c785f');
   for(let v=x+13;v<x+W-8;v+=15){lancet(v,y+14,5,H*.24,shadow);lancet(v,y+H*.61,5,H*.22,Math.round(v)%3===0?window:dark);rect(v-3,y,1,H,'#e0b58a')}
   artPoly(g,[[x-5,y],[x+W/2,y-17],[x+W+5,y]],shadow);
   for(let v=x;v<=x+W;v+=18){rect(v-2,y-6,4,8,'#bfa083');pinnacle(v,y-6,5,'#bfa083')}
 }
 // distant embankment and roofs, original silhouette.
 for(let i=0;i<24;i++){let x=i*53,h0=18+((i*73)%55);rect(x,-h0,48,h0,'#60637a');artPoly(g,[[x,-h0],[x+24,-h0-10],[x+48,-h0]],'#4b526b');}
 if(id==='landmarks'){
  palacePiece(84,-91,152,91);palacePiece(236,-115,152,115);palacePiece(388,-99,153,99);palacePiece(541,-130,146,130);
  for(let x of [235,390,540,685]){rect(x-11,-148,22,148,stone);rect(x-13,-151,26,8,'#d9b082');for(let dx of [-7,7])pinnacle(x+dx,-151,8,shadow)}
  // Elizabeth Tower: clock face, tracery and roof.
  const x=724;rect(x,-258,59,258,stone);rect(x-7,-254,73,9,'#d6b98d');rect(x-4,-184,67,7,'#d7b68c');rect(x+8,-245,43,52,'#52465a');
  for(let dx of [7,22,38,52])rect(x+dx,-179,2,178,'#d7b18a');
  g.fillStyle='#f7e3a8';g.beginPath();g.arc(x+29.5,-220,17,0,Math.PI*2);g.fill();g.strokeStyle='#a7794c';g.lineWidth=3;g.stroke();for(let k=0;k<12;k++){let a=k*Math.PI/6;artLine(g,x+29.5+13*Math.sin(a),-220+13*Math.cos(a),x+29.5+15*Math.sin(a),-220+15*Math.cos(a),dark,1)}
  artLine(g,x+29.5,-220,x+32,-231,dark,2);artLine(g,x+29.5,-220,x+21,-217,dark,2);
  rect(x-3,-258,65,7,'#d0a981');artPoly(g,[[x-5,-258],[x+29,-315],[x+64,-258]],'#45415c');pinnacle(x+29,-315,9,'#c7a174');for(let dx of [0,58])pinnacle(x+dx,-258,8,stone);
  // Westminster Bridge and its arch silhouettes.
  rect(784,-42,416,12,'#c2a085');for(let i=0;i<5;i++){let xx=786+83*i;g.strokeStyle='#a78e86';g.lineWidth=11;g.beginPath();g.arc(xx+40,-4,39,Math.PI,2*Math.PI);g.stroke();rect(xx,-29,7,29,'#856f78')}
  for(let i=0;i<7;i++){let xx=806+58*i;artLine(g,xx,-42,xx,-61,shadow,2);rect(xx-2,-64,4,5,window)}
 }else{
  // Tower Bridge: two Gothic towers, upper walkway and bascule span.
  function tower(x){rect(x,-210,91,210,stone);rect(x-8,-207,107,9,'#dfc19a');rect(x-7,-145,105,6,'#d4b28e');rect(x-7,-78,105,6,'#d4b28e');for(let j=0;j<4;j++)for(let i=0;i<3;i++)lancet(x+18+i*22,-50-j*45,9,17,j%2===0?shadow:window);for(let dx of [5,86]){rect(x+dx-7,-229,14,27,shadow);pinnacle(x+dx,-229,11,stone)}artPoly(g,[[x-5,-210],[x+45,-269],[x+96,-210]],'#444363');pinnacle(x+45,-269,12,'#d0a77a')}
  tower(310);tower(805);rect(400,-158,406,13,'#d6b08b');rect(400,-141,406,6,'#55798e');for(let i=0;i<24;i++)rect(407+i*16,-154,5,9,'#3d526c');
  rect(65,-39,1080,10,'#b8a28d');rect(65,-29,1080,7,'#547c96');for(let x=72;x<1145;x+=26)rect(x,-43,3,11,'#8ca2ad');
  g.strokeStyle='#84a3b3';g.lineWidth=5;for(let [a,b] of [[65,310],[401,805],[896,1145]]){g.beginPath();g.moveTo(a,-38);g.quadraticCurveTo((a+b)/2,-26,b,-165);g.stroke();}
  for(let xx=92;xx<310;xx+=30)artLine(g,xx,-40,xx,-40-(xx-65)*.45,'#7c97ab',1.4);
  for(let xx=420;xx<805;xx+=25)artLine(g,xx,-39,xx,-61-Math.abs(xx-602)*.36,'#8da2ad',1.2);
 }
 rect(0,-2,1200,5,'#242b42');
 // warm lights reflected through the Thames: hand-drawn dashes taper into the blue water.
 for(let i=0;i<35;i++){let x=86+i*31,clr=i%3===0?'#e1b16d':'#556d94';for(let k=0;k<8;k++){const yy=11+k*12+((i*13)%7),ww=6+k*2+((i*17)%8);g.globalAlpha=(.50-k*.052)*(i%3===0?1:.55);rect(x-ww/2+Math.sin(i+k)*6,yy,ww,1.5+k*.38,clr)}}
 g.globalAlpha=1;g.restore();
}
function wrapPostcard(g,text,width){
 const lines=[];for(const para of text.split(/\r?\n/)){let line='';const words=para.split(/\s+/);for(const word of words){if(!word)continue;let next=line?(line+' '+word):word;if(g.measureText(next).width>width&&line){lines.push(line);line=word}else line=next;if(g.measureText(line).width>width){let cut='';for(const ch of line){if(g.measureText(cut+ch).width>width){lines.push(cut);cut=ch}else cut+=ch}line=cut;}}lines.push(line);}
 return lines;
}
async function makeCheckin(id,button){
 if(!postcardControlLive(button)||button.disabled||button.dataset.checkin!==id||body.querySelector('[data-checkin]')!==button)return;
 const dest=body.querySelector('#checkinPreview'),place=cardPlaces[id],field=body.querySelector('#postcardMessage');if(!dest||!place||!field)return;
 const paperOnly=Boolean(body.querySelector('[data-paper-only=yes]')),style=paperOnly?'paper':body.querySelector('[name=pcStyle]:checked')?.value||'bluehour',paper=style==='paper'&&window.EarthPaperSouvenir,paperOptions=paper?paper.read(body):null,withIdentity=!paperOnly&&!paper&&body.querySelector('#postcardIdentity')?.checked;if(paperOnly&&!paper){notify('纸艺工坊暂未加载，请返回手册后重试。');return;}
 const text=field.value.trim().slice(0,240);if(!text){notify('请写一句英文寄语，或使用范例。');field.focus();return;}if(paper&&text===place.sample.trim()){notify('纸艺工坊：把范例改成自己的英文寄语再生成。');field.focus();return;}
 if(!button||button.disabled)return;button.disabled=true;const revision=dest.dataset.revision||"0";
 try{
  const c=document.createElement('canvas'),sc0=document.querySelector('#scene'),portrait=style==='scene'&&sc0.width<sc0.height;c.width=portrait?1000:1500;c.height=portrait?1500:1000;const g=c.getContext('2d');
  g.fillStyle='#fffaf1';g.fillRect(0,0,c.width,c.height);g.strokeStyle='#d7ccb3';g.lineWidth=2;g.strokeRect(20,20,c.width-40,c.height-40);
  g.save();g.translate(55,52);const iw=c.width-110,ih=c.height-250;
  if(paper)paper.drawFront(g,iw,ih,id,paperOptions);
  else if(style==='bluehour')drawBlueHour(g,iw,ih,id);
  else{
   window.worldDebug.render();const sc=document.querySelector('#scene'),gpu=document.querySelector('.gpu-scene'),cap=document.createElement('canvas');cap.width=sc.width;cap.height=sc.height;const cg=cap.getContext('2d');let sky=cg.createLinearGradient(0,0,0,cap.height);sky.addColorStop(0,'#80b4d2');sky.addColorStop(1,'#e7e4d3');cg.fillStyle=sky;cg.fillRect(0,0,cap.width,cap.height);if(gpu)cg.drawImage(gpu,0,0,cap.width,cap.height);cg.drawImage(sc,0,0,cap.width,cap.height);g.beginPath();g.rect(0,0,iw,ih);g.clip();g.fillStyle="#223950";g.fillRect(0,0,iw,ih);const scale=Math.min(iw/cap.width,ih/cap.height);g.drawImage(cap,(iw-cap.width*scale)/2,(ih-cap.height*scale)/2,cap.width*scale,cap.height*scale);
  }g.restore();
  g.fillStyle='#224942';g.font='bold 46px Georgia';g.fillText(place.caption,60,c.height-133,c.width-150);g.fillStyle='#8b7753';g.font='25px Georgia';g.fillText(place.line+' · EARTH ONLINE',62,c.height-89,c.width-180);g.font='19px system-ui';g.fillStyle='#5e6f67';g.fillText(paper?'Your original paper-cut study souvenir':style==='bluehour'?'Original blue-hour study illustration':'Original 3D study scene',62,c.height-55,c.width-180);
  if(withIdentity){g.font='22px sans-serif';g.fillText((localProfile.name||'Travel learner').slice(0,35),c.width-540,c.height-55,Math.min(350,c.width*.3));if(localProfile.avatar)try{drawCircle(g,await photoImage(localProfile.avatar),c.width-130,c.height-113,65)}catch{}}
  const back=document.createElement('canvas');back.width=1500;back.height=1000;const b=back.getContext('2d');b.fillStyle='#fffaf1';b.fillRect(0,0,1500,1000);b.strokeStyle='#d7ccb3';b.lineWidth=3;b.strokeRect(24,24,1452,952);
  b.fillStyle='#204941';b.font='bold 46px Georgia';b.fillText('POSTCARD',70,100);b.font='24px Georgia';b.fillStyle='#927b53';b.fillText('EARTH ONLINE · UK STUDY TOUR',73,143);artLine(b,760,190,760,902,'#a8aa97',2);
  b.font='32px Georgia';b.fillStyle='#253d48';const lines=wrapPostcard(b,text,640);if(lines.length>18){notify('背面寄语行数太多，请减少换行再生成。');field.focus();return;}let y=222;for(const line of lines){b.fillText(line,74,y,640);y+=38}
  b.font='20px system-ui';b.fillStyle='#707969';b.fillText('Written on this learning journey · '+new Intl.DateTimeFormat('en-GB',{dateStyle:'medium'}).format(new Date()),74,920,650);
  // Original decorative stamp + circular commemorative cancellation, no real postal value (+ no address collection).
  if(paper){paper.drawBackStamp(b,paperOptions)}else{b.fillStyle='#e2dcc5';b.fillRect(1207,68,218,218);b.strokeStyle='#7f9a8e';b.lineWidth=3;b.setLineDash([4,5]);b.strokeRect(1218,79,196,196);b.setLineDash([]);b.fillStyle='#2b5a50';b.font='bold 19px Georgia';b.fillText('EARTH ONLINE',1233,109);b.fillStyle='#b97a50';artPoly(b,[[1235,184],[1264,145],[1277,168],[1320,168],[1333,145],[1361,184],[1340,219],[1298,245],[1256,219]],'#b97a50');artPoly(b,[[1259,200],[1298,225],[1337,200],[1319,234],[1298,247],[1277,234]],'#f7e2c3');b.fillStyle='#263e3a';b.beginPath();b.arc(1280,188,4,0,Math.PI*2);b.arc(1316,188,4,0,Math.PI*2);b.fill();b.font='bold 15px sans-serif';b.fillText('STUDY STAMP',1247,266);}
  b.strokeStyle='#487c8b';b.lineWidth=4;b.beginPath();b.arc(1105,197,77,0,Math.PI*2);b.stroke();b.beginPath();b.arc(1105,197,65,0,Math.PI*2);b.stroke();b.fillStyle='#487c8b';b.textAlign='center';b.font='bold 17px Georgia';b.fillText(place.region||'LONDON',1105,181);b.font='16px sans-serif';b.fillText('STUDY TOUR',1105,208);b.textAlign='left';for(let i=0;i<3;i++){b.beginPath();b.moveTo(1178,178+i*20);b.quadraticCurveTo(1215,194+i*20,1250,178+i*20);b.stroke()}
  b.font='bold 25px Georgia';b.fillStyle='#30524a';b.fillText('TO:',822,368);b.font='24px Georgia';b.fillText('A friend',880,368);for(let yy of [430,527,624,721])artLine(b,821,yy,1414,yy,'#adad99',2);b.font='19px system-ui';b.fillStyle='#6b776d';b.fillText('Address lines intentionally blank',821,785);b.fillText('Digital study souvenir · not valid for postage',821,918,600);
  if(!postcardControlLive(dest)||!postcardControlLive(button)||body.querySelector('[data-checkin]')!==button||(dest.dataset.revision||"0")!==revision)return;
  const fronts=[c.toDataURL('image/png'),back.toDataURL('image/png')],buttons=[];
  if(fronts.some(src=>!src.startsWith('data:image/png;base64,')))throw new Error('postcard export failed');
  let stored=true;if(!paper){refreshProfileStorage();if(!localProfile.checkins.includes(id)||unsavedCheckins.includes(id)){stored=persistProfile({checkins:[id]})}}
  const out=document.createElement('div');out.className='postcard-output';
  const currentOutput=node=>postcardControlLive(node)&&dest.contains(out)&&out.contains(node)&&!button.disabled&&(dest.dataset.revision||"0")===revision;
  const ctl=document.createElement('div');ctl.className='postcard-tabs';const img=document.createElement('img');img.alt='地标明信片正面';
  for(let i=0;i<2;i++){const t=document.createElement('button');t.type='button';t.className='secondary';t.textContent=i?'背面 · 英文寄语':'正面 · 风景';t.setAttribute('aria-pressed',String(i===0));t.onclick=()=>{if(!currentOutput(t))return;img.src=fronts[i];img.alt=i?'地标明信片背面':'地标明信片正面';buttons.forEach((v,j)=>v.setAttribute('aria-pressed',String(j===i)))};buttons.push(t);ctl.append(t)}
  img.src=fronts[0];out.append(ctl,img);
  for(let i=0;i<2;i++){const a=document.createElement('a');a.href=fronts[i];a.download='Earth-Online-'+id+(i?'-back.png':'-front.png');a.className='certificate-download';a.textContent=i?'保存背面 PNG':'保存正面 PNG';const guard=e=>{if(!currentOutput(a))e.preventDefault()};a.addEventListener('click',guard);a.addEventListener('auxclick',guard);out.append(a)}
  const note=document.createElement('p');note.textContent=(paper?'原创纸艺正反面已生成；未改变学习进度或本机打卡。':stored?'地标打卡已保存到本机研学手册。':'明信片已生成，但本机研学手册暂未能持久保存打卡。')+(portrait?'3D正面为竖版，书写背面为横版。':'正反两面均为横版。')+' 可分别保存；不实际寄送。';out.append(note);if(paper&&window.EarthCreatorAlbum)window.EarthCreatorAlbum.appendReturn(out,window.EarthCreatorAlbum.register('paper-'+id,fronts),openCreatedWorks);dest.replaceChildren(out);button.textContent='重新制作双面明信片';focusLearningPart(lesson,'#checkinPreview .postcard-tabs button:first-child');notify(paper?'纸艺双面纪念品制作完成':stored?'双面明信片制作完成':'双面明信片已生成，打卡暂未持久保存');
 }finally{if(button?.isConnected)button.disabled=false;}
}
function animateFlight(){cancelAnimationFrame(flightFrame);const route=document.querySelector('#santaRoute'),marker=document.querySelector('#santaMarker'),status=document.querySelector('#flightStatus'),length=route.getTotalLength();
 const start=performance.now(),duration=4600,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function frame(now){if(document.querySelector('#intro').hidden||!document.querySelector('#holidayMemories').open)return;const t=reduced?1:Math.min(1,(now-start)/duration);const p=route.getPointAtLength(length*t);marker.setAttribute('transform','translate('+p.x+' '+p.y+')');status.textContent=t<.25?'罗瓦涅米 · 准备启程':t<.78?'飞越欧洲 · 节日想象路线':t<.92?'Hello, London! · 抵达伦敦':'Merry Christmas, York! · 节日路线';if(t<1)flightFrame=requestAnimationFrame(frame)}
 flightFrame=requestAnimationFrame(frame);
}
document.querySelector('#replayFlight').onclick=animateFlight;
document.querySelector('#holidayMemories').addEventListener('toggle',event=>{if(!event.currentTarget.open)cancelAnimationFrame(flightFrame)});
syncProfileUI();
initNavigation();loadAudioPack('immigration').catch(()=>{});loadAudioPack('yorkalley').catch(()=>{});document.querySelector('#start').onclick=startFromHome;document.querySelector('#setupProfile').onclick=()=>showProfile();document.querySelector('#libraryStart').onclick=()=>openStudyLibrary();document.querySelector('#progress').onclick=showPassport;document.querySelector('#yorkStart').onclick=()=>launch('yorkalley');document.querySelector('#christmasStart').onclick=()=>launch('christmas');document.querySelector('#textbookStart').onclick=()=>launch('landmarks');document.querySelector('#coastStart').onclick=()=>launch('hiking');document.querySelector('#nottingStart').onclick=()=>launch('nottinghill');document.querySelector('#windsorStart').onclick=()=>launch('windsor');document.querySelector('#magicStart').onclick=()=>launch('magicplatform');document.querySelector('#artStart').onclick=()=>launch('artchair');document.querySelector('#poetsStart').onclick=()=>launch('poetscorner');document.querySelector('#journal').onclick=openJournal;
window.addEventListener('pagehide',()=>{stopAudio();clearRecord()});

function coastQuest(){return '<section class="coast-task"><div class="memory-label">GEOGRAPHY · SOUTH COAST</div><h3>感受英吉利的海风</h3><p>沿七姐妹白崖俯瞰海峡。听海风声，然后用英语问天气和潮汐。</p><button class="secondary full" id="seaBreeze">🎧 听一段英吉利海风（模拟环境声）</button><button class="secondary full" id="coastWeather">🔊 Is it windy today?</button><p class="muted">模拟海风由程序合成，不是现场录音或实时天气；自动停止，可手动关闭。</p>'+photoCard('hiking')+'<div class="coast-map" aria-label="英吉利海峡地理示意"><svg viewBox="0 0 340 190" role="img" aria-label="英格兰位于北部，法国位于南部，英吉利海峡隔开两岸"><rect width="340" height="190" rx="8" fill="#7ba9b5"/><path d="M0 0H340V60L292 55 245 71 181 61 137 74 73 67 0 82Z" fill="#91a87d"/><path d="M0 156L65 142 119 153 167 136 202 142 266 125 340 137V190H0Z" fill="#d3c19b"/><g fill="#173c38" font-size="13" font-family="sans-serif" font-weight="bold"><text x="16" y="24">ENGLAND · 英格兰</text><text x="16" y="175">FRANCE · 法国</text><text x="113" y="105">ENGLISH CHANNEL</text><text x="137" y="121">英吉利海峡</text><text x="174" y="53">East Sussex</text></g><circle cx="168" cy="71" r="6" fill="#b4433d"/><text x="184" y="84" font-size="12" fill="#244943">Seven Sisters</text><text x="15" y="117" font-size="10" fill="#214941">示意 · 不按比例</text></svg></div><div class="coast-safety"><b>安全观察</b><p>留在正式步道，距崖边和崖脚至少5米，行前检查天气和潮汐。教学模型不可用于真实导航。</p><a href="https://www.sevensisters.org.uk/visit/plan-your-visit/cliff-safety/" target="_blank" rel="noopener noreferrer">官方安全指南</a> · <a href="https://commons.wikimedia.org/wiki/File:Seven_Sisters_Cliffs.jpg" target="_blank" rel="noopener noreferrer">照片来源</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0</a></div></section>'}
function officialMemory(id){
 if(id==='emergency')return '<section id="helpBoard" class="official-memory eo-help-board"><div class="memory-label">TRAVEL SAFETY · HELP IN ENGLAND</div><h3>Where can I get help?</h3><p>先读药店窗边的原创研学求助牌，再练两种清楚的英语情境。真实危及生命时立即拨打 999，本页只供学习，不拨号、不评估病情。</p><button type="button" class="secondary full" id="helpBoardLook">近看 3D 求助信息牌 →</button><div id="helpBoardPractice"></div><small>官方信息：<a href="https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-call-999/" target="_blank" rel="noopener noreferrer">何时拨打 999</a> · <a href="https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-use-111/" target="_blank" rel="noopener noreferrer">英格兰 NHS 111</a>。原创教学牌，并非实际药店设施。</small></section>';
 if(id==='hotel')return '<section class="official-memory"><div class="memory-label">HOTEL RECEPTION · 情境观察</div><h3>走进酒店大堂</h3><p>先看看前台、早餐牌和右侧 LIFT 电梯，再跟接待员用英语办理入住。返回本课可练习选择英式楼层；沿用原入住任务和印章。</p><button class="primary full" id="hotelLobbyEnter">进入 3D 酒店大堂 →</button></section>';
 if(id==='hiking')return coastQuest()+'<section class="notting-card"><div class="memory-label">MUSIC & GEOGRAPHY · 文化彩蛋</div><h3>白崖与电影般的风景</h3><p>周杰伦《怎么了》官方 MV 介绍称取景于多佛白崖。七姐妹白崖位于东萨塞克斯，两者都是英格兰南岸的白垩岩风景，但不是同一地点。这里按七姐妹研学，不将 MV 取景断言为七姐妹。</p><a class="ref" href="https://www.youtube.com/watch?v=RcdscWaat_w" target="_blank" rel="noopener noreferrer">《怎么了》官方 MV（外部链接）</a></section>';
 if(id==='yorkmarket')return '<section class="official-memory market-gifts"><div class="memory-label">YORK · LOCAL CRAFTS</div><h3>Look closer at the market.</h3><p>在原创示意礼品摊找木碗、蜡烛和贺卡。挑喜欢的小物件，试着问价；下方也能直接听句子。</p><button class="primary full" id="marketLook">近看 3D 手作礼品 →</button><div class="market-gift-phrase"><div id="marketGiftPicked" tabindex="-1" hidden><small>你选了 · YOUR PICK</small><b></b><span lang="en"></span><small>自读上方选物句；下方问价使用原有英式范读。</small></div><strong lang="en">How much is this?</strong><small>这件多少钱？</small><div class="speakrow"><button class="secondary" id="marketSpeak">🔊 英式范读</button><button class="secondary" id="marketSpeakSlow">慢速跟读</button></div><small id="marketGiftAudioState" role="status" aria-live="polite">正在准备英式范读…</small></div><small>原创建模示意，并非具体商家实物或实际在售商品。选学，不增加研学章。</small></section>'+photoCard(id)+'<div class="official-memory"><div class="memory-label">YORK WAYFINDING</div><p>认识 Shambles Market 与 York Minster；通过简明研学地图认识两个地标。</p><svg viewBox="0 0 320 160" role="img" aria-label="约克简化学习地图"><rect width="320" height="160" rx="12" fill="#e5dbc4"/><path d="M18 121L117 121Q166 121 180 75L182 20" stroke="#a69b82" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M23 121L117 121Q166 121 180 75L182 20" stroke="#466858" stroke-width="2" stroke-dasharray="6 5" fill="none"/><rect x="18" y="90" width="104" height="24" rx="5" fill="#a08154"/><text x="70" y="106" fill="white" font-size="11" text-anchor="middle">Shambles Market</text><rect x="210" y="20" width="92" height="56" fill="#a59c87"/><path d="M213 20V8H226V20M285 20V8H298V20" stroke="#786d59" stroke-width="5" fill="none"/><text x="256" y="51" text-anchor="middle" font-size="13" fill="#fff">York Minster</text><circle cx="22" cy="122" r="6" fill="#b74442"/><text x="18" y="145" font-size="10">教学示意 · 非实地导航</text></svg><small>导向图为原创教学示意，未使用原地图插画、二维码或实拍招牌。<br><a href="https://yorkminster.org/discover/interactive-map/" target="_blank" rel="noopener noreferrer">York Minster 官方介绍</a></small></div>';
 if(id==='immigration')return '<section class="welcome-card"><div class="memory-label">FIRST STOP · LONDON HEATHROW</div><h3>London Heathrow Airport · LHR</h3><p>伦敦希思罗机场。Welcome to London! 欢迎来到伦敦。先跟读这句，再进入入境对话。</p><button class="secondary full" data-welcome>🔊 英式发音 · 跟我说</button><p class="resource-note"><a href="https://www.bilibili.com/bangumi/media/md24948661/" target="_blank" rel="noopener noreferrer">▶ B站剧集页 · 《神探夏洛克》第一季</a><br><small>可选影视文化参考；播放以平台为准，涉及犯罪剧情，未成年人建议由家长选择。站内练习不依赖视频。</small></p></section>';
 if(id==='airporttrain')return '<section class="welcome-card eo-airport-route" id="airportRoute"><div class="memory-label">HEATHROW · ROUTE FINDER</div><h3>Which train should I take?</h3><p>读线路示意牌，为三位研学旅客选择符合目的地和需求的交通方式。</p><button class="secondary full" id="airportRouteLook">近看 3D 线路牌 →</button><div class="airport-route-body"></div><p class="muted">普通运行情况下的教学示意：并非完整站点、实际路线图或实时班次。节假日、航站楼、票价和工程影响以 <a href="https://www.heathrow.com/transport-and-directions/by-rail-or-train" target="_blank" rel="noopener noreferrer">Heathrow 官方交通信息</a> 为准。</p></section>';
 if(id==='gallery')return turnerQuest()+'<section class="official-memory"><h3>走进艺术观察室</h3><p>看梵高的黄色椅子、向日葵、莫奈的睡莲池，再用英文描述颜色和画面。</p><button class="primary full" data-scene-jump="artchair">🎨 进入 3D 艺术观察室</button></section>'+'<div class="official-memory"><div class="memory-label">艺术与音乐 · 国内拓展</div><p>周杰伦《最伟大的作品》把音乐与艺术相连。它是艺术文化拓展，不是本馆实景记录。</p><a href="https://www.bilibili.com/video/BV1ua411p7iA/" target="_blank" rel="noopener noreferrer">▶ B站 · 杰威尔音乐官方 MV</a></div>';
 if(id==='landmarks'||id==='towerbridge')return (id==='landmarks'?clockLab():'')+photoCard(id)+'<div class="official-memory"><div class="memory-label">从英语课本走进 Earth Online</div><p>先找出大本钟、双塔桥与泰晤士河，再用英语问路、拍照和描绘现场。</p><p>音乐文化彩蛋：周杰伦《大笨钟》官方 MV 与伦敦地标，一起走进诺丁山。</p><button class="secondary full" data-scene-jump="nottinghill">🎶 前往诺丁山 Citywalk</button></div>';
 if(id==='yorkalley')return photoCard(id)+'<div class="official-memory"><div class="memory-label">YORK · MAGICAL ALLEY</div><p>对照实拍，找找两侧向街道探出的上层木筋屋和支撑木梁。沿石板路走，用英语问去魔杖铺的方向。</p></div><section class="folklore-note"><div class="memory-label">BONUS · 文化彩蛋</div><h3>约克古街 · 好运小物件</h3><p>在街巷门旁找到一件 U 形铁器，辨认它是什么，并听懂一个英国民俗故事。</p><button class="primary full" id="folkloreSeek">走进街巷，寻找线索 →</button><button class="secondary full" id="folkloreRead">直接观察线索（无障碍）</button><small>选学 · 约1分钟 · 不增加正式研学印章</small></section>';
 if(id==='christmas')return photoCard(id)+'<div class="official-memory"><div class="memory-label">YORK · MAGICAL WINTER STUDY TOUR</div><p>沿约克古街寻三枚魔法线索：寻找魔杖、包装圣诞礼物、购买热巧克力。完成全部情境题，点亮专属徽章。出行时请查看实际集市营业信息。</p><button class="secondary full" data-scene-jump="windsor">🏰 温莎城堡与女王圣诞致辞</button></div>';
 return photoCard(id);
}
const trip=[
['01','希思罗机场入境','Heathrow 希思罗 / 取行李 / 铁路进城','immigration','I’m here on holiday.'],
['02','课本地标 Citywalk','大本钟 / 塔桥 / 泰晤士河 / 诗人角','landmarks','Could you take a photo for me?'],
['03','艺术与音乐剧','国家美术馆 / 梵高与莫奈 / Sondheim Theatre','artchair','Who painted this?'],
['04','剑桥研学','康河 / 叹息桥 / 国王学院与图灵 / 三一学院与苹果树','punting','A guided tour, please.'],
['05','海岸地理研学','七姐妹白崖 / 英吉利海峡 / 白垩岩','hiking','Is that the English Channel?'],
['06','文化与侦探','贝克街站台 / 福尔摩斯 / Speedy’s / 博物馆圆形阅览室','transport','Which way is the exit?'],
['07','国王十字与约克魔法古城','9¾ 站台 / 约克站 / 古街 / 魔杖商店','magicplatform','Could you take a photo for me?'],
['08','诺丁山 Citywalk','彩色排屋 / Portobello Road / 音乐电影文化','nottinghill','Could you take a photo for me?'],
['09','温莎城堡与返程','温莎圆塔 / 圣诞广播 / 返程','windsor','Happy Christmas!']
];
function openJournal(){stopAudio();clearRecord();current=null;showLessonSheet();document.querySelector('#lessonTag').textContent='EARTH ONLINE · STUDY TOUR';document.querySelector('#lessonTitle').textContent='跟 Rowan 从课本走进世界';body.innerHTML='<button class="primary full" id="familyJournal">🧭 第一次英国研学 · 8步研学预演</button><div class="mission"><small>BRITAIN STUDY TOUR · 英国研学路线</small><b>真实旅拍与见闻启发的3D场景，实用生活英语。跟 Rowan 探索主题地点，收集全部 26 枚研学纪念章，点亮完整英国研学手册。</b></div><p class="goal">从真实英国实地照片与见闻中提炼研学路线，跟着 Rowan 探索地标、文化与实用英语。具体出行、天气和场馆开放信息请以当地官方公告为准。</p><div class="journal-timeline">'+trip.map(([d,title,place,id,phrase])=>'<button data-jump="'+id+'"><span class="journal-date">'+d+'</span><span><b>'+title+'</b><small>'+place+'</small><em>'+phrase+'</em></span></button>').join('')+ '</div><section class="official-memory"><div class="memory-label">国内用户 · 课外资源</div><p>研学任务、英式配音、盖章与证书均可留在本站完成，无需访问 YouTube 或其他视频平台。课外链接可能受平台会员和地区限制。</p><a href="https://www.britishcouncil.cn/english/online" target="_blank" rel="noopener noreferrer">英国文化教育协会中国站 · 免费英语学习资源</a></section>'+learningMediaHub();body.querySelector('#familyJournal')?.addEventListener('click',()=>openFamilyJourney());body.querySelector('[data-open-library]')?.addEventListener('click',()=>openStudyLibrary());body.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{goTo(b.dataset.jump);openLesson(b.dataset.jump)});lesson.scrollTop=0;state()}
window.enterNPC=p=>{const g=document.createElement('div');g.className='npc-greeting';const emoji=document.createElement('span');emoji.className='avatar';emoji.textContent=p.emoji||'💬';const words=document.createElement('div');const b=document.createElement('b');b.textContent=p.english;const small=document.createElement('small');const sample=lessons[p.id]?.demo.find(x=>x[0]!=='You');const line=sample?.[1]||'Hello! How can I help you?';small.textContent=line;words.append(b,small);const say=document.createElement('button');say.textContent='🔊 打招呼';say.onclick=()=>listen(line,.86);g.append(emoji,words,say);body.prepend(g)};

for(const type of ['playing','pause','ended','error','emptied'])lessonAudio.addEventListener(type,()=>{window.rowanSpeaking=type==='playing'});

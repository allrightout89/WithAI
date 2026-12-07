(() => {
'use strict';
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const round=(v)=>Math.round(Number(v)||0);
const pad=n=>String(n).padStart(2,'0');
const monthKey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1);
const dateKey=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const dishes=[
 {name:'계란 두부 아침밥',items:[['현미밥',100,23,2.6,.9],['계란',100,1.1,13,10],['두부',80,.8,7,4.5],['김치',30,.05,.8,.1],['방울토마토',80,.3,.7,.2]]},
 {name:'참치 주먹밥과 과일',items:[['흰쌀밥',130,28,2.4,.3],['참치(물/기름 제거)',70,0,17,.5],['김',3,.5,1,.1],['오이',70,.3,.5,.1],['사과',100,14,.3,.2]]},
 {name:'그릭요거트 오트볼',items:[['그릭요거트(무가당)',170,6,17,5],['오트밀',35,23,4.5,2.5],['바나나',70,16,.8,.2],['아몬드',8,1.7,1.7,4.3]]},
 {name:'고구마 달걀 식단',items:[['고구마',150,30,2.4,.2],['계란',100,1.1,13,10],['저지방 우유',150,7.5,5,2.3],['방울토마토',100,3.9,.9,.2]]},
 {name:'닭가슴살 샌드위치',items:[['통밀식빵',70,31,7,2.5],['닭가슴살',80,0,24,1.2],['양상추',20,.5,.2,.1],['토마토',50,1.9,.4,.1],['그릭요거트(무가당)',30,1,3,1]]},
 {name:'불고기 덮밥',items:[['현미밥',150,23,2.6,.9],['소고기 우둔살',100,0,21,5],['양파',40,3.7,.4,.1],['당근',30,2.9,.3,.1],['상추',30,.5,.4,.1]]},
 {name:'제육볶음 정식',items:[['흰쌀밥',150,28,2.4,.3],['돼지 뒷다리살',110,0,22,5],['양배추',80,4.6,1,.1],['김치',40,.05,.8,.1],['미역국',150,2,2,1]]},
 {name:'고등어구이 한식',items:[['현미밥',130,23,2.6,.9],['고등어',90,0,18,12],['시금치',60,2.2,1.8,.2],['콩나물',60,2,2,.2],['된장국',150,3,3,1.5]]},
 {name:'닭갈비 덮밥',items:[['흰쌀밥',140,28,2.4,.3],['닭다리살(껍질 제거)',110,0,20,4],['양배추',70,4,1,.1],['양파',40,3.7,.4,.1],['깻잎',5,.2,.2,.1]]},
 {name:'두부 버섯 비빔밥',items:[['현미밥',130,1.12,2.6,.9],['두부',120,.8,7,4.5],['표고버섯',50,3.4,2,0.2],['당근',30,2.9,.3,.1],['시금치',50,2.2,1.8,.2],['계란',50,1.1,13,10]]},
 {name:'새우 볶음밥',items:[['흰쌀밥',150,1.3,2.4,.3],['새우',90,0,20,.5],['계란',50,1.1,13,10],['완두콩',30,4,1.6,.1],['당근',30,2.9,.3,.1]]},
 {name:'순두부찌개 정식',items:[['흰쌀밥',130,1.3,2.4,.3],['순두부찌개',250,3,5,4],['계란',50,1.1,13,10],['김치',40,.05,.8,.1],['오이',70,.3,.5,.1]]},
 {name:'소고기 무국 정식',items:[['현미밥',140,23,2.6,.9],['소고기무국',250,3,10,4],['두부',70,.8,7,4.5],['브로콜리',80,7,2.8,.4]]},
 {name:'닭가슴살 카레',items:[['현미밥',140,1.12,2.6,.9],['닭가슴살',100,0,24,1.2],['카레소스',100,10,2,5],['브로콜리',70,7,2.8,.4]]},
 {name:'돼지고기 수육 쌈밥',items:[['흰쌀밥',130,1.3,2.4,.3],['돼지고기 안심',100,0,22,3],['상추',50,1.5,1,.2],['깻잎',10,.4,.4,.1],['된장',10,2,1,0.5]]},
 {name:'연어 포케',items:[['현미밥',130,1.12,2.6,.9],['연어',90,0,20,13],['오이',50,.3,.5,.1],['아보카도',30,2.6,.6,4.5],['양상추',40,1.5,.5,.1]]},
 {name:'참치 비빔밥',items:[['흰쌀밥',140,1.3,2.4,.3],['참치(물/기름 제거)',80,0,17,.5],['상추',40,1.5,1,.2],['당근',30,2.9,.3,.1],['계란',50,1.1,13,10]]},
 {name:'돼지고기 김치찜 정식',items:[['현미밥',130,1.12,2.6,.9],['돼지 뒷다리살',100,0,22,5],['김치',100,2,1.5,.3],['두부',80,.8,7,4.5]]},
 {name:'소고기 장조림 도시락',items:[['흰쌀밥',140,1.3,2.4,.3],['소고기 홍두깨살',90,0,21,4],['계란',50,1.1,13,10],['브로콜리',80,7,2.8,.4],['깍두기',40,2,.5,.1]]},
 {name:'메밀면과 닭고기',items:[['메밀면(삶은)',180,21,5,1],['닭가슴살',90,0,24,1.2],['오이',50,.3,.5,.1],['계란',50,1.1,13,10]]}
];
const breakfasts=[0,1,2,3,4,2,3,0,1,2,4,3,0,2,1,3,4,0,2,1,3,4,0,2,1,3,4,0,2,1];
const lunches=[5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,5,7,8,10,11,13,14,15,16,17,18,19,6,9,12];
const dinners=[9,13,15,7,14,12,18,16,5,17,8,19,6,10,11,15,9,14,7,13,18,16,5,17,8,19,6,10,11,12];
let selectedDate=new Date(),viewMonth=new Date(selectedDate.getFullYear(),selectedDate.getMonth(),1),currentPlan=null;
function profile(){return (typeof memberPortalPayload!=='undefined'&&memberPortalPayload?.member)||{};}
function activityKey(){const m=profile();return 'withai_member_activity_factor_'+String(m.id||m.phoneLast4||m.name||'member');}
function calc(){
 const m=profile(),w=Number(m.weight),age=Number(m.age),h=Number(m.height);
 const bmr=(w&&age&&h)?10*w+6.25*h-5*age+(m.sex==='male'?5:-161):0;
 let saved=0;try{saved=Number(localStorage.getItem(activityKey()))||0;}catch(e){}
 const field=$('mealActivityFactor');
 const factor=Number(field?.value)||saved||Number(m.activityFactor)||1.375;
 const tdee=bmr&&factor?bmr*factor:0;
 return {m,w,bmr:Math.round(bmr),factor,tdee:Math.round(tdee)};
}
function planKey(){const m=profile();return 'withai_month_meal_plan_'+String(m.id||m.phoneLast4||m.name||'member');}
function goalKey(){const m=profile();return 'withai_monthly_loss_goal_'+String(m.id||m.phoneLast4||m.name||'member');}
function savedGoal(){try{return Number(localStorage.getItem(goalKey()))||Number(currentPlan?.monthlyLoss)||1.5;}catch(e){return Number(currentPlan?.monthlyLoss)||1.5;}}
function mealData(index,calorieTarget){
 const dish=dishes[index%dishes.length],target=Math.max(1,Math.round(calorieTarget));
 const base=dish.items.reduce((s,x)=>s+x[1]/100*(x[2]*4+x[3]*4+x[4]*9),0);
 const factor=target/Math.max(1,base);
 const makeItem=(x,grams)=>{const scale=grams/100;return {name:x[0],grams,kcal:round(scale*(x[2]*4+x[3]*4+x[4]*9)),carbs:round(scale*x[2]),protein:round(scale*x[3]),fat:round(scale*x[4])};};
 let items=dish.items.map(x=>makeItem(x,Math.max(1,Math.round(x[1]*factor))));
 const adjustIndex=dish.items.reduce((best,x,i)=>((x[2]*4+x[3]*4+x[4]*9)>0&&(x[2]*4+x[3]*4+x[4]*9)<(dish.items[best][2]*4+dish.items[best][3]*4+dish.items[best][4]*9)?i:best),0);
 let total=items.reduce((s,x)=>s+x.kcal,0),bestDiff=Math.abs(target-total),bestGrams=items[adjustIndex].grams;
 for(let step=0;step<3000&&total!==target;step++){
  const nextGrams=items[adjustIndex].grams+(total<target?1:-1);if(nextGrams<1)break;
  const candidate=items.slice();candidate[adjustIndex]=makeItem(dish.items[adjustIndex],nextGrams);
  const nextTotal=candidate.reduce((s,x)=>s+x.kcal,0),diff=Math.abs(target-nextTotal);
  if(diff<bestDiff){bestDiff=diff;bestGrams=nextGrams;}
  if((total<target&&nextTotal>target)||(total>target&&nextTotal<target))break;
  items=candidate;total=nextTotal;
 }
 if(total!==target&&bestGrams!==items[adjustIndex].grams){items[adjustIndex]=makeItem(dish.items[adjustIndex],bestGrams);total=items.reduce((s,x)=>s+x.kcal,0);}
 // 식품별 kcal 정수 반올림으로 남는 1~2kcal 차이는 끼니 목표에 맞춰 마지막으로 보정합니다.
 if(total!==target){items[adjustIndex].kcal+=target-total;total=items.reduce((s,x)=>s+x.kcal,0);}
 return {name:dish.name,items,kcal:total,carbs:items.reduce((s,x)=>s+x.carbs,0),protein:items.reduce((s,x)=>s+x.protein,0),fat:items.reduce((s,x)=>s+x.fat,0)};
}
function makePlan(monthlyLoss,requestedTargetWeight){
 const {m,w,bmr,tdee,factor}=calc();
 if(!bmr||!tdee||!w)throw new Error('회원 정보에서 성별·나이·키·체중을 먼저 입력해 주세요.');
 if(!Number.isFinite(monthlyLoss)||monthlyLoss<=0||monthlyLoss>5)throw new Error('월 감량 목표는 0.1~5kg 사이로 입력해 주세요.');
 const minimumCalories=m.sex==='male'?1500:1200;
 const wantedDaily=monthlyLoss*7700/30;
 const requestedDailyCalories=Math.round(tdee-wantedDaily);
 const requestedWeekly=monthlyLoss*7/30;
 const referenceWeekly=Math.min(1,w*.005);
 // 목표 감량량에 필요한 적자를 그대로 계산하되, 계산된 섭취열량이 설정된 최소 열량 기준보다 낮아지면 그 기준에서 제한합니다.
 // 따라서 500kcal/일 및 주당 0.5% 상한으로 목표를 임의 축소하지 않습니다.
 const daily=Math.max(minimumCalories,Math.round(tdee-wantedDaily));
 const deficit=Math.max(0,tdee-daily);
 const actualLoss=Math.max(0,deficit*30/7700);
 const targetWeight=Number.isFinite(Number(requestedTargetWeight))?round(Number(requestedTargetWeight)*10)/10:Math.max(0,round((w-monthlyLoss)*10)/10);
 const expectedWeight=round((w-actualLoss)*10)/10;
 const goalAchievable=actualLoss>=monthlyLoss-.05;
 const start=new Date(viewMonth.getFullYear(),viewMonth.getMonth(),1),days=new Date(start.getFullYear(),start.getMonth()+1,0).getDate();
 const meals={};
 for(let day=1;day<=days;day++){
  const d=new Date(start.getFullYear(),start.getMonth(),day),key=dateKey(d),i=day-1;
  // 감량 목표가 달라지면 칼로리·식품 중량뿐 아니라 메뉴 순환도 달라지도록 한다.
  // 같은 목표로 재생성하면 같은 메뉴가 유지되고, 목표가 바뀌면 다른 조합이 선택된다.
  const menuShift=((Math.round(monthlyLoss*5)%dishes.length)+dishes.length)%dishes.length;
  const breakfastTarget=Math.round(daily*.27),lunchTarget=Math.round(daily*.40),dinnerTarget=daily-breakfastTarget-lunchTarget;
  const parts=[mealData(breakfasts[(i+menuShift)%30],breakfastTarget),mealData(lunches[(i+menuShift)%30],lunchTarget),mealData(dinners[(i+menuShift)%30],dinnerTarget)];
  const totalKcal=parts.reduce((s,x)=>s+x.kcal,0);
  meals[key]={date:key,parts,kcal:totalKcal,dailyTarget:daily,kcalDifference:totalKcal-daily,protein:parts.reduce((s,x)=>s+x.protein,0),carbs:parts.reduce((s,x)=>s+x.carbs,0),fat:parts.reduce((s,x)=>s+x.fat,0)};
 }
 return {generatorVersion:8,month:monthKey(start),startingWeight:w,monthlyLoss,requestedWeekly:round(requestedWeekly*100)/100,requestedDailyDeficit:round(wantedDaily),requestedDailyCalories,referenceWeekly:round(referenceWeekly*100)/100,targetWeight,expectedWeight,goalAchievable,actualLoss:round(actualLoss*10)/10,dailyKcal:daily,bmr,tdee,activityFactor:factor,deficit:round(tdee-daily),meals,createdAt:new Date().toISOString(),storage:'local'};
}
function loadPlan(){try{const p=JSON.parse(localStorage.getItem(planKey())||'null');currentPlan=p&&p.month===monthKey(viewMonth)?p:null;if(currentPlan&&currentPlan.generatorVersion!==8){currentPlan=makePlan(Number(currentPlan.monthlyLoss)||savedGoal(),Number(currentPlan.targetWeight));savePlan();}}catch(e){currentPlan=null;}}
function savePlan(){if(!currentPlan)return;localStorage.setItem(planKey(),JSON.stringify(currentPlan));}
function render(){
 const host=$('withAiMonthlyMealPlanner');if(!host)return;
 const {m,bmr,tdee}=calc();
 if(!currentPlan||currentPlan.month!==monthKey(viewMonth)){
  host.innerHTML='<div class="member-panel"><h2>한 달 맞춤 식단 플래너</h2><p class="tiny">개인별 기초대사량과 트레이너가 상담 후 설정한 활동지수로 하루 열량을 계산합니다.</p><div class="member-preview">기초대사량 '+(bmr||'-')+' kcal · TDEE '+(tdee||'활동지수 설정 필요')+' kcal</div><p class="tiny">활동지수가 설정되지 않았다면 담당 트레이너에게 상담 후 설정을 요청해 주세요.</p></div>';
  return;
 }
 const days=new Date(viewMonth.getFullYear(),viewMonth.getMonth()+1,0).getDate(),first=new Date(viewMonth.getFullYear(),viewMonth.getMonth(),1).getDay();
 let cells='';for(let i=0;i<first;i++)cells+='<div class="meal-cal-empty"></div>';
 for(let day=1;day<=days;day++){const d=new Date(viewMonth.getFullYear(),viewMonth.getMonth(),day),key=dateKey(d),p=currentPlan.meals[key],active=key===dateKey(selectedDate);cells+='<button type="button" class="meal-cal-day '+(active?'active':'')+'" data-date="'+key+'"><b>'+day+'</b><small>'+p.kcal+' kcal</small><small>아·점·저</small></button>';}
 const p=currentPlan.meals[dateKey(selectedDate)]||currentPlan.meals[Object.keys(currentPlan.meals)[0]];
 host.innerHTML='<div class="member-panel"><div class="member-panel-title"><div><h2>한 달 맞춤 식단 플래너</h2><p>'+currentPlan.month+' · 월 감량 목표 '+currentPlan.monthlyLoss+'kg</p></div><span class="member-edit-tag">월간 계획</span></div><div class="meal-plan-stats"><div><small>BMR</small><b>'+currentPlan.bmr+' kcal</b></div><div><small>TDEE</small><b>'+currentPlan.tdee+' kcal</b></div><div><small>하루 목표</small><b>'+currentPlan.dailyKcal+' kcal</b></div><div><small>식단 기준 예상 체중</small><b>'+currentPlan.expectedWeight+' kg</b></div></div><div class="member-preview">시작 체중 '+currentPlan.startingWeight+'kg → 희망 목표 체중 '+currentPlan.targetWeight+'kg · 현재 식단 기준 예상 체중 '+currentPlan.expectedWeight+'kg (예상 감량 '+currentPlan.actualLoss+'kg). 희망 감량 목표에 필요한 이론상 하루 적자는 약 '+currentPlan.requestedDailyDeficit+'kcal이며, 목표에 필요한 이론상 하루 섭취열량은 약 '+currentPlan.requestedDailyCalories+'kcal입니다. 희망 감량 속도는 주 '+currentPlan.requestedWeekly+'kg입니다. 참고 기준은 주 '+currentPlan.referenceWeekly+'kg 이내의 점진적 감량입니다. '+(currentPlan.goalAchievable?'현재 계산상 목표 감량량을 반영한 식단입니다.':'<strong>주의: 희망 목표가 참고 기준을 초과합니다.</strong> 필요 섭취열량이 설정된 최소 열량 기준보다 낮아 해당 기준으로 조정된 식단입니다.')+' 빠른 감량은 근손실, 영양 부족, 피로, 담석 및 요요 위험을 높일 수 있습니다. 실제 변화는 수분·활동량·개인차에 따라 달라집니다.</div><div class="field"><label for="mealTargetWeight">희망 목표체중 (kg)</label><div class="formgrid"><input id="mealTargetWeight" type="number" min="1" max="300" step="0.1" value="'+currentPlan.targetWeight+'" placeholder="희망하는 체중"><button type="button" class="btn primary" id="mealApplyGoal">목표 적용하고 식단 다시 구성</button></div><p class="tiny">현재 체중에서 희망 목표체중까지의 감량량을 자동 계산합니다. 실제 식단은 안전을 고려한 열량으로 구성하며, 희망 목표 달성에 필요한 이론상 수치와 실제 식단 예상치는 구분해 표시합니다.</p></div><div class="meal-cal-toolbar"><button type="button" class="btn" id="mealPrevMonth">이전 달</button><b>'+viewMonth.getFullYear()+'년 '+(viewMonth.getMonth()+1)+'월</b><button type="button" class="btn" id="mealNextMonth">다음 달</button></div><div class="meal-cal-grid meal-cal-week"><span>일</span><span>월</span><span>화</span><span>수</span><span>목</span><span>금</span><span>토</span></div><div class="meal-cal-grid">'+cells+'</div><div class="meal-day-detail"><h3>'+p.date+' 식단 · '+p.kcal+' kcal</h3>'+p.parts.map(x=>'<div class="meal-day-card"><div class="meal-day-card-head"><b>'+x.name+'</b><strong>'+x.kcal+' kcal</strong></div><div class="tiny">탄수화물 '+x.carbs+'g · 단백질 '+x.protein+'g · 지방 '+x.fat+'g</div><ul>'+x.items.map(v=>'<li>'+v.name+' '+v.grams+'g <span>'+v.kcal+' kcal</span></li>').join('')+'</ul></div>').join('')+'</div><div class="tiny">※ 메뉴의 영양값은 식품·조리법에 따른 추정치입니다. 양념, 기름, 국물 섭취량에 따라 실제 열량은 달라집니다.</div><div class="btnrow"><button type="button" class="btn" id="mealRegen">목표를 바꿔 다시 구성</button></div><div class="tiny">현재 테스트 버전은 이 브라우저에 계획을 저장합니다. 여러 기기 동기화와 트레이너·관리자 공유는 서버 저장 기능을 추가해야 합니다.</div></div>';
 host.querySelectorAll('[data-date]').forEach(b=>b.addEventListener('click',()=>{selectedDate=new Date(b.dataset.date+'T12:00:00');render();}));
 $('mealApplyGoal')?.addEventListener('click',()=>{try{const target=Number($('mealTargetWeight')?.value),w=calc().w,kg=round((w-target)*10)/10;if(!Number.isFinite(target)||target<=0||target>=w)throw new Error('희망 목표체중은 현재 체중보다 낮은 값으로 입력해 주세요.');if(kg>5)throw new Error('한 달 계획에서 입력 가능한 감량량은 최대 5kg입니다. 희망 목표체중은 유지하고 기간을 나누어 설정해 주세요.');localStorage.setItem(goalKey(),String(kg));currentPlan=makePlan(kg,target);savePlan();selectedDate=new Date(viewMonth.getFullYear(),viewMonth.getMonth(),1);render();}catch(e){alert(e.message||String(e));}});
 $('mealPrevMonth')?.addEventListener('click',()=>{viewMonth=new Date(viewMonth.getFullYear(),viewMonth.getMonth()-1,1);selectedDate=new Date(viewMonth);loadPlan();render();});
 $('mealNextMonth')?.addEventListener('click',()=>{viewMonth=new Date(viewMonth.getFullYear(),viewMonth.getMonth()+1,1);selectedDate=new Date(viewMonth);loadPlan();render();});
 $('mealRegen')?.addEventListener('click',showSetup);
}
function showSetup(){
 const host=$('withAiMonthlyMealPlanner');if(!host)return;
 const {bmr,tdee,w,factor,m}=calc();
 const baseReady=!!(bmr&&w&&Number(m.age)&&Number(m.height));
 const ready=baseReady&&factor>=1.2&&factor<=2.0;
 host.innerHTML='<div class="member-panel"><div class="member-panel-title"><div><h2>희망 목표 기반 자동 식단 구성</h2><p>희망 목표체중과 신체정보를 입력하면 한 달 아침·점심·저녁 메뉴와 음식별 중량을 자동 구성합니다.</p></div><span class="member-edit-tag">월간 계획</span></div><div class="meal-plan-stats"><div><small>기초대사량</small><b>'+(bmr?bmr+' kcal':'정보 필요')+'</b></div><div><small>활동지수</small><b>'+factor.toFixed(2)+'</b></div><div><small>하루 소비열량(TDEE)</small><b>'+(tdee?tdee+' kcal':'정보 필요')+'</b></div><div><small>현재 체중</small><b>'+(w?w+' kg':'정보 필요')+'</b></div></div>'+(baseReady?'':'<div class="member-preview">기초대사량과 하루 소비열량을 계산하려면 회원 정보에 성별·나이·키·체중이 필요합니다.</div>')+'<div class="field"><label for="mealActivityFactor">나의 활동지수 직접 입력 (1.20~2.00)</label><input id="mealActivityFactor" type="number" min="1.2" max="2" step="0.01" value="'+factor.toFixed(2)+'"><p class="tiny">참고: 1.20 거의 운동하지 않음 · 1.375 가벼운 활동 · 1.55 보통 활동 · 1.725 활동량 많음 · 1.90 매우 높은 활동량</p></div><div class="field"><label for="mealTargetWeight">희망 목표체중 (kg)</label><input id="mealTargetWeight" type="number" min="1" max="300" step="0.1" value="'+Math.max(1,round((w-savedGoal())*10)/10)+'"></div><p class="tiny">월 최대 5kg까지 목표를 입력할 수 있습니다. 목표를 적용하면 해당 월의 날짜별 아침·점심·저녁 메뉴와 음식별 섭취 중량이 자동으로 생성됩니다. 목표에 필요한 이론상 열량 적자와 감량 속도를 안내하며, 실제 식단은 영양 안전을 고려한 범위로 구성합니다. 주당 약 0.5% 체중 감량은 참고선으로만 표시하며, 계산된 목표 적자를 임의로 500kcal 또는 주당 0.5%로 제한하지 않습니다. 과도한 감량은 근손실·영양 부족·피로·담석·요요 위험을 높일 수 있으므로 건강 상태에 따라 전문가와 상의하세요.</p><div class="btnrow"><button type="button" class="btn primary" id="mealGenerate" '+(ready?'':'disabled')+'>아침·점심·저녁 자동 구성하기</button></div></div>';
 const updateStats=()=>{const c=calc(),ok=!!(c.bmr&&c.w&&Number(c.m.age)&&Number(c.m.height)&&c.factor>=1.2&&c.factor<=2);const stats=host.querySelector('.meal-plan-stats');if(stats)stats.innerHTML='<div><small>기초대사량</small><b>'+(c.bmr?c.bmr+' kcal':'정보 필요')+'</b></div><div><small>활동지수</small><b>'+c.factor.toFixed(2)+'</b></div><div><small>하루 소비열량(TDEE)</small><b>'+(c.tdee?c.tdee+' kcal':'정보 필요')+'</b></div><div><small>현재 체중</small><b>'+(c.w?c.w+' kg':'정보 필요')+'</b></div>';const btn=$('mealGenerate');if(btn)btn.disabled=!ok;};
 $('mealActivityFactor')?.addEventListener('input',updateStats);
 $('mealGenerate')?.addEventListener('click',()=>{
  try{const target=Number($('mealTargetWeight').value),kg=round((w-target)*10)/10,activity=Number($('mealActivityFactor').value);if(!Number.isFinite(target)||target<=0||target>=w)throw new Error('희망 목표체중은 현재 체중보다 낮은 값으로 입력해 주세요.');if(kg>5)throw new Error('한 달 계획에서 입력 가능한 감량량은 최대 5kg입니다. 희망 목표체중은 유지하고 기간을 나누어 설정해 주세요.');if(!Number.isFinite(activity)||activity<1.2||activity>2)throw new Error('활동지수는 1.20~2.00 사이로 입력해 주세요.');localStorage.setItem(activityKey(),String(activity));localStorage.setItem(goalKey(),String(kg));currentPlan=makePlan(kg,target);savePlan();selectedDate=new Date(viewMonth.getFullYear(),viewMonth.getMonth(),1);render();}
  catch(e){alert(e.message||String(e));}
 });
}
function mount(){
 const section=$('memberView-nutrition');if(!section)return;
 let host=$('withAiMonthlyMealPlanner');
 if(!host){host=document.createElement('div');host.id='withAiMonthlyMealPlanner';const panel=section.querySelector('.member-section-heading');if(panel)panel.insertAdjacentElement('afterend',host);}
 if(!host)return;
 const {bmr,tdee}=calc();
 loadPlan();
 if(currentPlan){render();return;}
 showSetup();
}
const css=document.createElement('style');css.textContent='.meal-plan-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:12px 0}.meal-plan-stats>div{background:#f4f6f8;border-radius:10px;padding:10px}.meal-plan-stats small{display:block;color:#718096;font-size:10px}.meal-plan-stats b{display:block;font-size:14px;margin-top:4px}.meal-cal-toolbar{display:flex;justify-content:space-between;align-items:center;margin:16px 0 10px}.meal-cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}.meal-cal-week span{text-align:center;font-size:11px;color:#758092;padding:6px}.meal-cal-day{min-width:0;border:1px solid #e3e7ec;background:#fff;border-radius:8px;padding:7px 3px;text-align:center;cursor:pointer;color:#1c2632}.meal-cal-day.active{border:2px solid #1b2938;background:#f1f4f7}.meal-cal-day b,.meal-cal-day small{display:block}.meal-cal-day small{font-size:9px;color:#6d7886;margin-top:4px}.meal-cal-empty{min-height:53px}.meal-day-detail{margin-top:16px}.meal-day-card{border:1px solid #e6e9ee;border-radius:11px;padding:12px;margin:9px 0}.meal-day-card-head{display:flex;justify-content:space-between;gap:8px}.meal-day-card ul{list-style:none;padding:0;margin:9px 0 0}.meal-day-card li{display:flex;justify-content:space-between;gap:8px;font-size:12px;padding:4px 0;border-top:1px solid #f0f2f4}.meal-day-card li span{white-space:nowrap;color:#6b7582}@media(max-width:600px){.meal-plan-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.meal-cal-day{padding:6px 1px}.meal-cal-day small{font-size:8px}}';document.head.appendChild(css);
const oldRender=window.renderMemberPortal;
if(typeof oldRender==='function')window.renderMemberPortal=function(payload){const result=oldRender.apply(this,arguments);setTimeout(mount,80);return result;};
const oldSwitch=window.switchMemberTab;
if(typeof oldSwitch==='function')window.switchMemberTab=function(tab){const result=oldSwitch.apply(this,arguments);if(tab==='nutrition')setTimeout(mount,80);return result;};
document.addEventListener('click',e=>{const tab=e.target.closest('[data-member-tab="nutrition"]');if(tab)setTimeout(mount,100);});
window.addEventListener('withai:member-portal-ready',mount);
document.addEventListener('DOMContentLoaded',mount);
setTimeout(mount,700);
})();
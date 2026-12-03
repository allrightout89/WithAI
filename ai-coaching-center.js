(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const today = () => new Date().toISOString().slice(0,10);
  const goals = {
    weight: {
      title:'체중 감량',
      evaluations:[
        '최근 4주 체중 변화와 주간 평균 체중 확인',
        '허리둘레 및 동일 조건의 신체 구성 추세 확인',
        '휴식 시 컨디션, 일상 활동량, 운동 가능 시간 확인',
        '기초 동작(의자 일어서기·스쿼트·힙힌지)의 수행 능력과 RPE 확인',
        '가능한 경우 대화 가능한 강도의 걷기 6분 수행 후 호흡·회복 상태 관찰'
      ],
      plan:[
        '전신 저항운동: 스쿼트 또는 의자 일어서기, 힙힌지, 당기기, 밀기, 코어',
        '유산소: 걷기·실내 자전거 등 관절 부담이 낮은 방식부터 시작',
        '일상 활동량과 식사 기록을 함께 점검하고 체중은 주간 평균으로 판단'
      ],
      session:[['준비 및 컨디션 확인',5],['전신 워밍업·관절 가동',7],['전신 저항운동 4~5종',25],['저강도 유산소',8],['정리·다음 주 실천 목표',5]],
      dosage:'초기 2~3세트 × 8~12회, RPE 5~7. 동작 품질과 회복이 안정되면 반복 수 또는 세트 수를 먼저 소폭 증가'
    },
    strength: {
      title:'근력 향상',
      evaluations:[
        '스쿼트·힙힌지·수평 밀기·수평 당기기·수직 밀기 패턴 관찰',
        '주요 관절 가동범위와 좌우 차이 확인',
        '안전한 중량에서 8~12회 수행 시 RPE 및 반복 여유(RIR) 기록',
        '세트 간 회복, 호흡·몸통 안정성, 통증 유무 확인'
      ],
      plan:[
        '주요 복합 동작을 우선 배치하고 보조 운동으로 약한 부위를 보완',
        '초기에는 실패 지점까지 수행하지 않고 2~4회 여유를 남김',
        '동일한 자세·가동범위로 기록을 비교해 점진적 과부하 적용'
      ],
      session:[['준비·이전 기록 확인',5],['동적 워밍업 및 패턴 연습',8],['주요 근력 운동 2종',20],['보조 근력 운동 2~3종',12],['수행 기록·다음 목표',5]],
      dosage:'초기 2~4세트 × 6~12회, RPE 6~8(약 2~4 RIR). 모든 세트에서 목표 반복 수와 자세가 유지되면 다음 회차 중량을 소폭 증가'
    },
    pain: {
      title:'통증 관리',
      evaluations:[
        '통증 부위·시작 시점·외상 여부·통증 강도(NRS 0~10)·악화/완화 요인 확인',
        '저림·감각 저하·근력 저하·야간통·일상 기능 제한 등 동반 증상 확인',
        '통증을 유발하지 않는 범위에서 능동/수동 관절가동범위 비교',
        '기능 동작(앉기·서기·걷기·팔 들기 등)과 가벼운 저항 동작 관찰',
        '부위별 특이 검사는 증상과 병력에 맞는 경우에만 선택하고 단일 검사로 진단하지 않음'
      ],
      plan:[
        '증상 반응이 낮은 범위에서 호흡·가벼운 관절 움직임으로 시작',
        '통증을 악화시키는 부하·범위·속도를 일시 조절하고 가능한 기능은 유지',
        '등척성 또는 짧은 가동범위 저항운동부터 점진적으로 확대',
        '운동 전후 통증과 다음 날 반응을 기록해 부하를 조절'
      ],
      session:[['증상·주의 신호 확인',7],['편안한 범위의 호흡·가동성',8],['기능 동작 재교육',10],['저강도 근력 운동 2~3종',18],['증상 재확인·자가관리 안내',7]],
      dosage:'통증이 뚜렷하게 증가하지 않는 범위에서 1~2세트 × 8~12회 또는 10~20초 등척성부터 시작. 증상 악화가 지속되면 중단하고 의료진 평가 권고'
    },
    posture: {
      title:'자세·움직임 개선',
      evaluations:[
        '정면·측면의 정적 자세는 참고 정보로만 기록',
        '오버헤드 스쿼트, 의자 일어서기, 한발 서기 등 기능 동작 관찰',
        '발목 무릎-벽 테스트, 흉추 회전, 어깨 굴곡 등 필요한 가동성 확인',
        '좌우 차이와 보상 움직임이 실제 과제 수행에 미치는 영향 확인',
        '교정 운동 전후 동일 과제를 재검사해 변화 확인'
      ],
      plan:[
        '제한이 확인된 관절의 가동성 훈련을 짧게 적용',
        '몸통·골반·견갑 등 필요한 부위의 안정화와 근력 훈련 연결',
        '분리 동작에서 시작해 스쿼트·런지·당기기 등 전체 동작으로 통합'
      ],
      session:[['목표 동작·불편감 확인',5],['제한 부위 가동성 훈련',10],['안정화·활성화 운동',10],['기능성 근력 운동',20],['동일 동작 재평가',5]],
      dosage:'각 드릴 1~2세트 × 6~10회 또는 20~30초. 보상 동작이 줄고 과제 수행이 안정되면 가동범위·부하·복잡도를 한 단계씩 증가'
    },
    senior: {
      title:'시니어 기능·근력 향상',
      evaluations:[
        '30초 의자 일어서기 검사로 하지 기능 확인',
        'Timed Up and Go(TUG) 또는 보행 관찰로 이동 능력 확인',
        '4단계 균형 검사와 낙상 경험·보행 보조기 사용 여부 확인',
        '가능하면 악력 및 평소 활동량·피로·회복 상태 기록',
        '검사 결과는 연령·건강 상태·보조 여부와 함께 해석하고 낙상 위험이 높으면 의료진과 협력'
      ],
      plan:[
        '안정적인 지지면에서 의자 일어서기·스텝업 등 기능 중심 하지 근력 훈련',
        '균형 훈련은 벽·바·의자 옆에서 안전 확보 후 실시',
        '당기기·밀기·종아리 근력과 보행 능력을 함께 훈련',
        '피로와 다음 날 회복을 확인하며 빈도·반복 수를 점진적으로 증가'
      ],
      session:[['컨디션·낙상 위험 확인',7],['관절 준비·가벼운 보행',8],['의자 일어서기·하지 근력',15],['상체 당기기·밀기 및 종아리',10],['지지물 활용 균형·보행',7],['정리·자가운동 안내',3]],
      dosage:'초기 1~2세트 × 8~12회, RPE 4~6. 충분한 휴식과 안정된 지지 환경을 확보하고, 수행 품질이 유지될 때 반복 수부터 증가'
    }
  };
  function purposeKey(){return $('acGoal')?.value||'weight';}
  function locationTests(location){
    const s=(location||'').toLowerCase();
    if(/어깨|팔|shoulder/.test(s)) return ['어깨 능동 굴곡·외전 및 통증 범위 확인','견갑 움직임 관찰과 가벼운 외회전 저항 확인','필요 시 painful arc 등 증상에 맞는 보조 검사 고려'];
    if(/허리|요추|등|lumbar|back/.test(s)) return ['허리·고관절 능동 움직임과 기능 동작 확인','하지 방사통이 있으면 감각·근력·반사 등 신경학적 징후 확인(전문가 범위 내)','필요 시 SLR 또는 slump 등 신경 긴장 관련 검사를 증상에 맞게 고려'];
    if(/무릎|knee/.test(s)) return ['무릎 굽힘·폄 가동범위와 부종 여부 확인','의자 일어서기·낮은 스텝다운에서 정렬과 통증 관찰','외상·불안정감이 있으면 전문 평가 의뢰 후 특수검사 고려'];
    if(/목|경추|neck/.test(s)) return ['목 능동 가동범위와 팔 저림·감각 변화 확인','어깨·견갑 움직임과 증상 변화 비교','팔의 진행성 근력 저하나 보행·균형 변화가 있으면 의료진 평가 우선'];
    if(/발목|발|ankle|foot/.test(s)) return ['발목 배측굴곡 무릎-벽 테스트','보행·균형 및 한발 지지 가능 범위 확인','통증 없는 범위의 종아리 근력과 발목 저항 확인'];
    if(/고관절|엉덩|hip/.test(s)) return ['고관절 굴곡·신전·회전 가동범위 확인','의자 일어서기·스쿼트에서 골반과 무릎 움직임 관찰','한발 지지 시 통증·균형·골반 조절 확인'];
    return ['통증 부위의 능동 가동범위와 좌우 차이 확인','통증을 유발하지 않는 기능 동작 관찰','필요 시 해당 부위에 맞는 특이 검사는 추가 병력 확인 후 선택'];
  }
  function makeRecommendations(data){
    const g=goals[data.goal], extras=[];
    if(data.goal==='pain') extras.push(...locationTests(data.painLocation));
    if(data.limitation) extras.push('입력된 움직임 제한 재확인: '+data.limitation+' — 관련 관절 가동범위, 근력, 기능 과제를 나누어 원인 후보를 확인');
    if(data.strength) extras.push('근력 상태 확인: '+data.strength+' — 동일한 자세·가동범위·부하 조건으로 기준 기록');
    if(data.goal==='weight' && Number(data.weight)>0 && Number(data.height)>0){
      const bmi=Number(data.weight)/Math.pow(Number(data.height)/100,2);
      extras.push('참고 BMI '+bmi.toFixed(1)+' (단독으로 건강 상태나 체지방을 판단하지 않음)');
    }
    return {evaluations:[...g.evaluations,...extras],plan:g.plan,session:g.session,dosage:g.dosage};
  }
  function memberOptions(){
    const members=Array.isArray(db?.members)?db.members:[];
    $('acMember').innerHTML='<option value="">회원 선택 또는 직접 입력</option>'+members.map(m=>'<option value="'+esc(m.id)+'">'+esc(m.name)+'</option>').join('');
  }
  function fillFromMember(){
    const m=(db?.members||[]).find(x=>String(x.id)===$('acMember').value);
    if(!m)return;
    if(m.age)$('acAge').value=m.age;
    if(m.weight)$('acWeight').value=m.weight;
    if(m.height)$('acHeight').value=m.height;
    if(m.sex)$('acSex').value=m.sex;
    if(m.goal&&/감량|체중/.test(m.goal))$('acGoal').value='weight';
    if(m.memo)$('acHistory').value=m.memo;
  }
  function renderResult(){
    const goal=purposeKey(),data={
      goal,memberId:$('acMember').value,memberName:$('acName').value.trim()||((db?.members||[]).find(m=>String(m.id)===$('acMember').value)?.name||'미지정'),
      date:$('acDate').value||today(),age:$('acAge').value,sex:$('acSex').value,weight:$('acWeight').value,height:$('acHeight').value,
      painLocation:$('acPainLocation').value.trim(),painScore:$('acPainScore').value,symptoms:$('acSymptoms').value.trim(),
      limitation:$('acLimitation').value.trim(),strength:$('acStrength').value.trim(),experience:$('acExperience').value,
      history:$('acHistory').value.trim(),redFlags:$('acRedFlags').value.trim()
    };
    if(goal==='pain'&&!data.painLocation){alert('통증 관리 목적은 통증 부위를 입력해 주세요.');return;}
    if(data.redFlags){
      $('acSafety').innerHTML='<b>안전 확인이 우선입니다.</b><br>'+esc(data.redFlags)+'<br>운동으로 해결하려고 진행하지 말고 증상에 따라 의료기관 또는 적절한 전문가의 평가를 먼저 받으세요.';
      $('acSafety').classList.remove('hidden');
    }else{
      $('acSafety').innerHTML='';$('acSafety').classList.add('hidden');
    }
    const rec=makeRecommendations(data);
    const items=a=>a.map(x=>'<li>'+esc(x)+'</li>').join('');
    const session=rec.session.map((x,i)=>'<tr><td>'+esc(x[0])+'</td><td>'+x[1]+'분</td></tr>').join('');
    $('acResult').innerHTML='<div class="ac-result-head"><div><span class="tag">평가·코칭 초안</span><h2>'+esc(data.memberName)+' · '+esc(goals[goal].title)+'</h2><p class="tiny">'+esc(data.date)+' · 입력 정보에 기반한 참고 제안</p></div><button class="btn no-print" type="button" id="acPrint">인쇄 / PDF</button></div>'+
      '<div class="ac-report-grid"><div><h3>회원 상태 요약</h3><p>'+esc([data.age?data.age+'세':'나이 미입력',data.weight?data.weight+'kg':'체중 미입력',data.height?data.height+'cm':'키 미입력',data.painLocation?'통증 부위 '+data.painLocation:'',data.painScore?'통증 '+data.painScore+'/10':''].filter(Boolean).join(' · '))+'</p><p>'+esc(data.symptoms||data.history||'추가 증상·병력 미입력')+'</p></div><div><h3>관찰·제한 사항</h3><p>'+esc(data.limitation||'미입력')+'</p><p>'+esc(data.strength||'근력 상태 미입력')+'</p></div></div>'+
      '<h3>1. 권장 평가 방법</h3><ol>'+items(rec.evaluations)+'</ol>'+
      '<h3>2. 개선 방향</h3><ul>'+items(rec.plan)+'</ul>'+
      '<h3>3. 50분 레슨 구성 예시</h3><table><thead><tr><th>구성</th><th>시간</th></tr></thead><tbody>'+session+'</tbody></table>'+
      '<h3>4. 운동 강도·진행 기준</h3><p>'+esc(rec.dosage)+'</p>'+
      '<h3>5. 다음 레슨 목표</h3><p>오늘 평가에서 확인된 기준을 동일한 조건으로 재검사하고, 통증·동작 품질·수행량 변화를 비교합니다. 안정적으로 수행되면 한 가지 변수(반복 수, 세트 수, 부하 또는 난이도)만 점진적으로 높입니다.</p>'+
      '<p class="ac-disclaimer">본 내용은 트레이너의 평가와 운동 계획 수립을 돕는 참고 초안이며 의학적 진단이나 치료 지시가 아닙니다. 통증의 원인을 단정하지 말고, 급격한 악화·외상 후 심한 통증·진행성 근력 저하·감각 이상·흉통·호흡곤란·실신 등 위험 신호가 있으면 운동을 중단하고 의료진 평가를 우선합니다.</p>';
    $('acResult').dataset.payload=JSON.stringify({...data,recommendations:rec});
    $('acResult').classList.remove('hidden');
    $('acPrint').onclick=()=>window.print();
  }
  function savePlan(){
    const node=$('acResult');
    if(!node.dataset.payload){alert('먼저 평가 제안을 생성해 주세요.');return;}
    const plan=JSON.parse(node.dataset.payload);
    db.aiCoachingPlans=Array.isArray(db.aiCoachingPlans)?db.aiCoachingPlans:[];
    db.aiCoachingPlans.unshift({id:'ac_'+Date.now(),...plan,createdAt:new Date().toISOString()});
    if(typeof persist==='function')persist();
    renderSaved();
    alert('평가·코칭 초안을 저장했습니다.');
  }
  function renderSaved(){
    const rows=(db?.aiCoachingPlans||[]).slice(0,20);
    $('acSaved').innerHTML=rows.length?'<table><thead><tr><th>날짜</th><th>회원</th><th>목적</th><th>불러오기</th></tr></thead><tbody>'+rows.map(p=>'<tr><td>'+esc(p.date)+'</td><td>'+esc(p.memberName)+'</td><td>'+esc(goals[p.goal]?.title||p.goal)+'</td><td><button class="btn" data-ac-load="'+esc(p.id)+'">열기</button></td></tr>').join('')+'</tbody></table>':'<div class="empty">저장된 평가 초안이 없습니다.</div>';
    $('acSaved').querySelectorAll('[data-ac-load]').forEach(b=>b.onclick=()=>{
      const p=rows.find(x=>x.id===b.dataset.acLoad);if(!p)return;
      const map={acName:'memberName',acDate:'date',acAge:'age',acSex:'sex',acWeight:'weight',acHeight:'height',acPainLocation:'painLocation',acPainScore:'painScore',acSymptoms:'symptoms',acLimitation:'limitation',acStrength:'strength',acExperience:'experience',acHistory:'history',acRedFlags:'redFlags'};
      Object.entries(map).forEach(([id,key])=>$(id).value=p[key]||'');
      $('acGoal').value=p.goal;$('acMember').value=p.memberId||'';
      renderResult();
    });
  }
  function install(){
    const shell=$('appShell'),main=shell?.querySelector('main'),nav=shell?.querySelector('aside nav');
    if(!main||!nav||$('aiCoach'))return;
    if(currentProfile?.role!=='admin')return;
    const button=document.createElement('button');button.type='button';button.dataset.page='aiCoach';button.textContent='✦ 개인별 평가·코칭';
    nav.appendChild(button);button.addEventListener('click',()=>go('aiCoach'));
    const section=document.createElement('section');section.id='aiCoach';section.className='hidden';
    section.innerHTML='<h1>개인별 평가·코칭 센터</h1><div class="sub">레슨 목적과 회원의 현재 상태를 입력하면 평가 방법, 운동 방향과 50분 레슨 구성을 제안합니다. 결과는 트레이너가 검토·수정하는 초안입니다.</div>'+
      '<div class="panel"><h2>1. 레슨 목적 및 회원 상태 입력</h2><div class="formgrid">'+
      '<div class="field"><label>레슨 목적 *</label><select id="acGoal"><option value="weight">체중 감량</option><option value="strength">근력 향상</option><option value="pain">통증 관리</option><option value="posture">자세·움직임 개선</option><option value="senior">시니어 기능·근력 향상</option></select></div>'+
      '<div class="field"><label>기존 회원 선택</label><select id="acMember"><option value="">회원 선택 또는 직접 입력</option></select></div>'+
      '<div class="field"><label>회원 이름</label><input id="acName" placeholder="직접 입력 가능"></div><div class="field"><label>평가 날짜</label><input id="acDate" type="date" value="'+today()+'"></div>'+
      '<div class="field"><label>나이</label><input id="acAge" type="number" min="10" max="110" placeholder="세"></div><div class="field"><label>성별 (선택)</label><select id="acSex"><option value="">미입력</option><option value="female">여성</option><option value="male">남성</option></select></div>'+
      '<div class="field"><label>체중 (kg)</label><input id="acWeight" type="number" min="20" max="300" step="0.1"></div><div class="field"><label>키 (cm)</label><input id="acHeight" type="number" min="100" max="230" step="0.1"></div>'+
      '<div class="field"><label>통증 부위</label><input id="acPainLocation" placeholder="예: 오른쪽 어깨, 허리, 무릎"></div><div class="field"><label>통증 강도 (0~10)</label><input id="acPainScore" type="number" min="0" max="10"></div>'+
      '<div class="field full"><label>증상 및 악화·완화 요인</label><textarea id="acSymptoms" placeholder="언제 시작됐는지, 어떤 동작에서 아픈지, 저림이나 감각 변화가 있는지"></textarea></div>'+
      '<div class="field full"><label>움직임 제한·관찰 사항</label><textarea id="acLimitation" placeholder="예: 스쿼트 시 발뒤꿈치 들림, 팔을 들 때 어깨 앞쪽 불편감"></textarea></div>'+
      '<div class="field full"><label>근력 상태 / 평가 결과</label><textarea id="acStrength" placeholder="예: 의자 일어서기 30초 10회, 좌우 근력 차이, 사용 중량과 반복 수"></textarea></div>'+
      '<div class="field"><label>운동 경험</label><select id="acExperience"><option>초보</option><option>중급</option><option>숙련</option><option>운동 경험 없음</option></select></div>'+
      '<div class="field"><label>병력·수술·복용약·주의사항</label><textarea id="acHistory" placeholder="회원이 공유한 정보만 기록"></textarea></div>'+
      '<div class="field full"><label>운동 전 의료진 확인이 필요한 위험 신호 / 기타 특이사항</label><textarea id="acRedFlags" placeholder="예: 최근 외상 후 심한 통증, 진행성 근력 저하, 새롭게 발생한 감각 이상 등. 해당 사항이 없으면 비워 두세요."></textarea></div>'+
      '</div><div class="btnrow"><button class="btn primary" id="acGenerate">평가 방법 및 개선 방향 제안</button><button class="btn" id="acReset">입력 초기화</button></div></div>'+
      '<div id="acSafety" class="panel hidden" style="margin-top:14px;border-left:4px solid #bd5555;background:#fff8f7"></div>'+
      '<div id="acResult" class="panel hidden" style="margin-top:14px"></div>'+
      '<div class="btnrow no-print"><button class="btn primary" id="acSave">평가 초안 저장</button></div>'+
      '<div class="panel" style="margin-top:14px"><h2>저장된 평가 초안</h2><div id="acSaved"></div></div>';
    main.appendChild(section);
    const style=document.createElement('style');style.textContent='.ac-result-head{display:flex;justify-content:space-between;gap:12px;align-items:flex-start;border-bottom:2px solid #e8d23b;padding-bottom:12px;margin-bottom:14px}.ac-result-head h2{margin:8px 0}.ac-report-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;background:#f7f8f9;border-radius:10px;padding:12px;margin:12px 0}.ac-report-grid p{font-size:12px;line-height:1.6;white-space:pre-wrap}.ac-result h3{margin:16px 0 7px}.ac-result li{font-size:12px;line-height:1.65;margin:4px 0}.ac-disclaimer{font-size:10px;line-height:1.6;color:#687385;border-top:1px solid #e5e9ee;padding-top:10px;margin-top:16px}.ac-report-grid h3{margin:0}.ac-report-grid p{margin:6px 0}.ac-result-head~h3{margin-top:17px}#acResult{max-width:900px}#acResult ol,#acResult ul{padding-left:21px}@media(max-width:650px){.ac-report-grid{grid-template-columns:1fr}.ac-result-head{align-items:center}}@media print{body *{visibility:hidden!important}#acResult,#acResult *{visibility:visible!important}#acResult{position:absolute;left:0;top:0;width:100%;max-width:none;border:0;box-shadow:none;padding:0}.ac-result-head .no-print{display:none!important}}';
    document.head.appendChild(style);
    memberOptions();renderSaved();
    $('acMember').onchange=fillFromMember;
    $('acGenerate').onclick=renderResult;
    $('acSave').onclick=savePlan;
    $('acReset').onclick=()=>{section.querySelectorAll('input,textarea').forEach(x=>x.value='');$('acGoal').value='weight';$('acDate').value=today();$('acResult').classList.add('hidden');$('acSafety').classList.add('hidden');};
    nav.querySelectorAll('button').forEach(b=>{if(b.dataset.page==='aiCoach')b.addEventListener('click',()=>{memberOptions();renderSaved();});});
  }
  const wait=()=>{if(typeof currentProfile!=='undefined'&&currentProfile?.role==='admin')install();};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(wait,0));else setTimeout(wait,0);
  const originalShowApp=window.showApp;
  if(typeof originalShowApp==='function'){
    window.showApp=function(){originalShowApp();setTimeout(install,0);};
  }
  const observer=new MutationObserver(()=>{if($('appShell')?.style.display==='grid')install();});
  observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style']});
})();
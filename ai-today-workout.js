(() => {
'use strict';
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stretchLibrary = {
  하체: [
    ['발목 무릎-벽 가동성','벽을 마주 보고 한 발을 벽에서 손바닥 너비 정도 떨어뜨립니다. 뒤꿈치를 바닥에 둔 채 무릎을 두 번째 발가락 방향으로 천천히 벽 쪽으로 보냈다가 돌아옵니다. 좌우 8~10회.'],
    ['하프 니링 고관절 굴곡근 스트레칭','한쪽 무릎을 바닥에 대고 반대쪽 발은 앞에 둡니다. 골반을 정면으로 유지하고 배에 가볍게 힘을 준 뒤 몸을 조금 앞으로 이동합니다. 뒤쪽 다리 앞면이 당기는 지점에서 20~30초 유지, 좌우 2회.'],
    ['누워서 햄스트링 스트레칭','누워 한쪽 허벅지 뒤를 잡고 무릎을 편안하게 펴며 다리를 들어 올립니다. 허리가 바닥에서 과하게 뜨지 않는 범위에서 20~30초, 좌우 2회.']
  ],
  등: [
    ['네발기기 흉추 회전','네발기기 자세에서 한 손을 머리 뒤에 둡니다. 골반을 고정하고 팔꿈치를 바닥 쪽으로 내렸다가 천장 쪽으로 천천히 회전합니다. 좌우 8회.'],
    ['차일드 포즈 광배근 스트레칭','무릎을 바닥에 대고 엉덩이를 뒤로 보낸 뒤 양손을 앞으로 뻗습니다. 겨드랑이와 옆구리가 길어지는 범위에서 20~30초 유지합니다.'],
    ['밴드 스트레이트암 풀다운 준비 동작','가벼운 밴드를 잡고 팔꿈치를 편 상태에서 어깨를 으쓱하지 않으며 팔을 허벅지 쪽으로 내립니다. 10~12회 부드럽게 반복합니다.']
  ],
  가슴: [
    ['문틀 가슴 스트레칭','팔꿈치를 어깨 높이보다 약간 낮게 문틀에 대고 한 발을 앞으로 내딛습니다. 갈비뼈가 들리지 않게 유지하며 몸통을 천천히 앞으로 이동합니다. 20~30초, 좌우 2회.'],
    ['누워서 오픈북','옆으로 누워 무릎을 포개고 양팔을 앞으로 뻗습니다. 위쪽 팔을 반대 방향으로 열어 가슴 앞쪽을 회전시키고 시선은 손을 따라갑니다. 좌우 8회.'],
    ['벽 슬라이드','벽에 팔뚝을 대고 가볍게 바깥쪽으로 밀며 팔을 위로 올립니다. 허리를 꺾지 않고 가능한 범위에서 8~10회.']
  ],
  어깨: [
    ['밴드 외회전 준비운동','팔꿈치를 옆구리에 붙이고 90도로 굽힙니다. 가벼운 밴드를 잡고 팔꿈치 위치를 유지한 채 손을 바깥으로 벌립니다. 좌우 12회.'],
    ['크로스 바디 어깨 스트레칭','한쪽 팔을 가슴 앞으로 가져오고 반대 손으로 위팔을 부드럽게 당깁니다. 어깨 앞쪽에 통증이 생기지 않는 범위에서 20초, 좌우 2회.'],
    ['월 엔젤','등을 벽에 대고 갈비뼈가 들리지 않도록 복부에 힘을 줍니다. 팔을 벽 가까이 둔 채 가능한 범위에서 위아래로 천천히 움직입니다. 8회.']
  ],
  팔: [
    ['손목 굽힘근 스트레칭','팔을 앞으로 뻗고 팔꿈치를 편 상태에서 반대 손으로 손바닥을 부드럽게 몸 쪽으로 당깁니다. 15~20초, 좌우 2회.'],
    ['손목 폄근 스트레칭','팔꿈치를 편 상태에서 손등이 몸 쪽을 향하도록 손목을 아래로 굽히고 반대 손으로 가볍게 보조합니다. 15~20초, 좌우 2회.'],
    ['밴드 가벼운 컬·푸시다운','아주 가벼운 저항으로 팔꿈치 굽힘과 폄을 각각 12회 수행해 관절과 근육을 준비합니다.']
  ],
  복근: [
    ['캣카우','네발기기 자세에서 숨을 내쉬며 등을 둥글게 하고, 들이마시며 허리를 과하게 꺾지 않는 범위에서 가슴을 엽니다. 8~10회.'],
    ['데드버그 준비 동작','누워 무릎과 고관절을 90도로 들고 허리가 과하게 뜨지 않도록 복부에 힘을 줍니다. 한쪽 발뒤꿈치를 천천히 바닥에 터치하고 돌아옵니다. 좌우 8회.'],
    ['흉곽 호흡','누워 무릎을 세우고 코로 들이마시며 옆구리와 등 쪽 갈비뼈가 넓어지는 것을 느낍니다. 길게 내쉬며 복부 긴장을 유지합니다. 5회.']
  ]
};
const cardioLibrary = {
  '체중 감량': [
    ['빠르게 걷기','대화는 가능하지만 숨이 조금 차는 정도로 20~30분 걷습니다. 처음에는 10~15분부터 시작하고 주당 운동량을 서서히 늘립니다.'],
    ['실내 자전거','안장 높이를 맞추고 무릎이 과하게 접히지 않게 페달을 밟습니다. 가벼움~보통 강도로 15~25분 유지합니다.'],
    ['일립티컬','발을 페달에 고정하고 몸통을 세운 채 일정한 리듬으로 움직입니다. 10~20분, 무릎이나 허리에 불편감이 없는 범위에서 수행합니다.']
  ],
  '근력 향상': [
    ['가벼운 실내 자전거','웨이트 전후 회복 목적의 낮은 강도로 5~10분 페달을 밟습니다. 하체 메인 운동 전에는 피로가 쌓이지 않게 합니다.'],
    ['경사 없는 트레드밀 걷기','대화가 편안한 속도로 8~12분 걷습니다. 근력 운동의 수행 능력을 떨어뜨리지 않을 정도로 유지합니다.']
  ],
  '통증 관리': [
    ['편안한 속도의 평지 걷기','증상을 악화시키지 않는 속도와 보폭으로 5~10분 걷습니다. 통증이 증가하거나 저림·힘 빠짐이 나타나면 중단합니다.'],
    ['가벼운 실내 자전거','관절 가동범위가 편안한 범위에서 저항을 낮게 설정하고 5~10분 움직입니다. 증상 변화가 있으면 중단합니다.']
  ]
};
const mainByGoal = {
  '체중 감량': ['레그 프레스','랫풀다운','체스트 프레스','시티드 로우','고블릿 스쿼트','글루트 브리지'],
  '근력 향상': ['스쿼트','데드리프트','벤치 프레스','랫풀다운','루마니안 데드리프트','시티드 로우'],
  '통증 관리': ['글루트 브리지','글루트 브리지','데드버그','시티드 로우','시티드 로우']
};
const partForExercise = name => {
  const guides = typeof getMemberExerciseGuides === 'function' ? getMemberExerciseGuides() : [];
  return guides.find(x => x.name === name)?.part || '전신';
};
function recentParts() {
  const p = typeof memberPortalPayload !== 'undefined' ? memberPortalPayload : {};
  const rows = [...(p.memberExercises || []), ...(p.sessions || [])].filter(x => x && x.date).sort((a,b) => String(b.date).localeCompare(String(a.date)));
  const cutoff = new Date(); cutoff.setDate(cutoff.getDate()-2);
  return rows.filter(x => new Date(String(x.date).slice(0,10)+'T23:59:59') >= cutoff).map(x => x.part || '').filter(Boolean);
}
function selectGoal() {
  const m = (typeof memberPortalPayload !== 'undefined' ? memberPortalPayload : {})?.member || {};
  const stored = $('todayWorkoutGoal')?.value;
  const goal = stored || m.goal || '체중 감량';
  if (/통증|재활|관리/.test(goal)) return '통증 관리';
  if (/근력|근육|증가|향상/.test(goal)) return '근력 향상';
  return '체중 감량';
}
function movementHowto(name) {
  const guides = typeof getMemberExerciseGuides === 'function' ? getMemberExerciseGuides() : [];
  const item = guides.find(x => x.name === name);
  return item?.howto || '가벼운 중량으로 자세를 먼저 익힙니다. 몸통을 안정시키고 관절이 편안한 가동범위에서 천천히 수행하세요. 통증이 생기면 중단합니다.';
}
function stepsMarkup(value) {
  const lines = String(value || '')
    .replaceAll(String.fromCharCode(13), '')
    .split(String.fromCharCode(10))
    .flatMap(line => line.split(/(?<=[.!?]) /))
    .map(line => line.trim().replace(/^[0-9]+[.)、] +/, ''))
    .filter(Boolean);
  return '<ol class="workout-steps">' + lines.map(line => '<li>' + esc(line) + '</li>').join('') + '</ol>';
}
function startExercise(name, part) {
  const tab = document.querySelector('[data-member-tab="exercise"]');
  if (typeof selectMemberExerciseGuide === 'function') selectMemberExerciseGuide(name);
  if ($('memberExercisePart')) $('memberExercisePart').value = part || partForExercise(name);
  if (typeof switchMemberTab === 'function') switchMemberTab('exercise');
  $('memberExerciseName')?.scrollIntoView({behavior:'smooth',block:'center'});
}
function render() {
  const host = $('todayWorkoutRecommendation');
  if (!host || typeof memberPortalPayload === 'undefined' || !memberPortalPayload) return;
  const goal = selectGoal();
  const m = memberPortalPayload.member || {};
  const recent = recentParts();
  const candidates = mainByGoal[goal] || mainByGoal['체중 감량'];
  const chosen = candidates.filter(n => !recent.includes(partForExercise(n))).slice(0,3);
  const main = chosen.length ? chosen : candidates.slice(0,3);
  const stretchParts = [...new Set(main.map(partForExercise).filter(x => stretchLibrary[x]))];
  const stretches = stretchParts.flatMap(x => stretchLibrary[x].map(y=>({part:x,name:y[0],how:y[1]}))).slice(0,6);
  const cardio = cardioLibrary[goal] || cardioLibrary['체중 감량'];
  host.innerHTML = `
    <div class="member-panel workout-recommend-panel">
      <div class="member-panel-title"><div><h2>오늘의 운동 추천</h2><p>운동 목적과 최근 레슨·개인 운동 기록을 참고해 구성합니다.</p></div><span class="member-edit-tag">개인 맞춤</span></div>
      <div class="field"><label for="todayWorkoutGoal">오늘의 운동 목적</label><select id="todayWorkoutGoal"><option value="체중 감량" ${goal==='체중 감량'?'selected':''}>체중 감량</option><option value="근력 향상" ${goal==='근력 향상'?'selected':''}>근력 향상</option><option value="통증 관리" ${goal==='통증 관리'?'selected':''}>통증 관리</option></select></div>
      <div class="workout-plan-note"><b>${esc(m.name||'회원')}님을 위한 오늘의 구성</b><p>최근 운동 부위: ${recent.length?esc([...new Set(recent)].join(', ')):'기록 없음'} · 오늘은 회복 상태와 운동 목적을 고려해 부위를 분배했습니다.</p></div>
      <h3>1. 메인 운동 전 스트레칭·준비운동</h3>
      <p class="tiny">각 동작은 반동 없이 편안한 범위에서 진행하세요. 스트레칭으로 통증을 참거나 강하게 밀어붙이지 않습니다.</p>
      ${stretches.map(x=>`<details class="workout-guide-card"><summary><b>${esc(x.name)}</b><span>${esc(x.part)} · 방법 보기</span></summary>${stepsMarkup(x.how)}</details>`).join('')}
      <h3>2. 오늘의 메인 웨이트</h3>
      ${main.map((n,i)=>`<div class="workout-guide-card"><div class="workout-guide-head"><b>${i+1}. ${esc(n)}</b><span>3세트 · 8~12회 권장 시작점</span></div>${stepsMarkup(movementHowto(n))}<button type="button" class="btn" data-start-exercise="${esc(n)}">이 운동 기록하기</button></div>`).join('')}
      <h3>3. 부가 유산소 운동</h3>
      ${cardio.map(x=>`<details class="workout-guide-card"><summary><b>${esc(x[0])}</b><span>방법 보기</span></summary>${stepsMarkup(x[1])}</details>`).join('')}
      <div class="workout-plan-note"><b>운동 강도 조절</b><p>제시된 세트·횟수는 시작 예시입니다. 최근 수행 기록과 당일 컨디션에 따라 중량·횟수·휴식시간을 조절하세요. 통증 관리 목적은 진단이나 치료를 대신하지 않으며, 새롭거나 심한 통증·저림·근력 저하가 있으면 운동을 중단하고 의료 전문가의 평가를 받으세요.</p></div>
    </div>`;
  $('todayWorkoutGoal')?.addEventListener('change',render);
  host.querySelectorAll('[data-start-exercise]').forEach(b=>b.addEventListener('click',()=>startExercise(b.dataset.startExercise)));
}
function mount() {
  const section = $('memberView-exercise');
  if (!section) return;
  let host = $('todayWorkoutRecommendation');
  if (!host) {
    host = document.createElement('div');
    host.id = 'todayWorkoutRecommendation';
    const heading = section.querySelector('.member-section-heading');
    (heading || section).insertAdjacentElement('afterend',host);
  }
  render();
}
const css = document.createElement('style');
css.textContent = `
.workout-recommend-panel{margin-bottom:14px}.workout-plan-note{background:#f4f6f8;border-radius:10px;padding:12px;margin:10px 0;color:#3d4856;font-size:12px;line-height:1.65}.workout-plan-note p{margin:5px 0 0}.workout-recommend-panel h3{margin:18px 0 9px}.workout-guide-card{border:1px solid #e4e8ed;border-radius:10px;padding:12px;margin:8px 0;font-size:12px;line-height:1.7}.workout-guide-card summary{display:flex;justify-content:space-between;gap:10px;cursor:pointer;list-style:none}.workout-guide-card summary::-webkit-details-marker{display:none}.workout-guide-card summary span{color:#687385;font-size:11px;text-align:right}.workout-guide-card p{white-space:pre-wrap;margin:9px 0;color:#485362}.workout-steps{margin:10px 0 2px;padding-left:25px;color:#485362;line-height:1.8}.workout-steps li{padding-left:4px;margin:4px 0}.workout-steps li::marker{font-weight:700;color:#34465b}.workout-guide-head{display:flex;justify-content:space-between;gap:8px;align-items:center}.workout-guide-head span{font-size:11px;color:#687385}@media(max-width:600px){.workout-guide-head{align-items:flex-start;flex-direction:column}}
`;
document.head.appendChild(css);
document.addEventListener('click',e=>{if(e.target.closest('[data-member-tab="exercise"]'))setTimeout(mount,100);});
window.addEventListener('withai:member-portal-ready',mount);
const prior = window.renderMemberPortal;
if(typeof prior === 'function') window.renderMemberPortal = function(){const r=prior.apply(this,arguments);setTimeout(mount,120);return r;};
document.addEventListener('DOMContentLoaded',()=>setTimeout(mount,300));
setTimeout(mount,900);
})();
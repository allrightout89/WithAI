(() => {
'use strict';
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stretchLibrary = {
  하체: [
    ['발목 무릎-벽 가동성','1. 벽을 보고 서서 한쪽 발을 벽에서 손바닥 한 뼘 정도 떨어뜨립니다. 2. 발뒤꿈치는 바닥에 붙인 채 무릎을 앞으로 보내 벽에 가볍게 닿게 합니다. 3. 무릎을 다시 펴 시작 자세로 돌아옵니다. 4. 발뒤꿈치가 뜨지 않게 하고 양쪽 발을 각각 8~10회 움직입니다.'],
    ['하프 니링 고관절 굴곡근 스트레칭','1. 매트 위에 한쪽 무릎을 대고 반대쪽 발은 몸 앞에 세웁니다. 2. 양손은 앞쪽 허벅지에 올리고 상체를 세웁니다. 3. 허리를 꺾지 말고 몸 전체를 조금 앞으로 이동합니다. 4. 뒤에 놓인 다리의 앞쪽이 가볍게 당기면 20~30초 멈춥니다. 5. 반대쪽도 같은 방법으로 2회 반복합니다.'],
    ['누워서 햄스트링 스트레칭','1. 바닥에 누워 한쪽 무릎을 굽힙니다. 2. 양손으로 허벅지 뒤쪽을 잡고 다리를 천천히 들어 올립니다. 3. 허벅지 뒤가 당기면 그 위치에서 20~30초 멈춥니다. 4. 무릎을 억지로 완전히 펴지 않아도 됩니다. 5. 다리를 바꿔 양쪽을 2회씩 합니다.']
  ],
  등: [
    ['네발기기 흉추 회전','1. 매트에 손과 무릎을 대고 네발로 엎드립니다. 2. 오른손을 머리 뒤에 가볍게 댑니다. 3. 오른쪽 팔꿈치를 왼쪽 팔 쪽으로 천천히 내립니다. 4. 이어서 오른쪽 팔꿈치를 천장 쪽으로 열며 가슴을 돌립니다. 5. 골반은 움직이지 않게 하고 좌우 8회씩 합니다.'],
    ['차일드 포즈 광배근 스트레칭','1. 매트에 무릎을 대고 엉덩이를 발뒤꿈치 쪽으로 천천히 내립니다. 2. 양손을 바닥에 대고 앞으로 길게 뻗습니다. 3. 가슴을 바닥 쪽으로 편안하게 낮춥니다. 4. 겨드랑이와 옆구리가 당기는 느낌으로 20~30초 유지합니다. 5. 어깨나 무릎이 아프면 당기는 범위를 줄입니다.'],
    ['밴드 스트레이트암 풀다운 준비 동작','1. 케이블이나 밴드 손잡이를 양손으로 잡고 팔을 앞으로 뻗어 섭니다. 2. 팔꿈치를 거의 편 상태로 유지합니다. 3. 손잡이를 허벅지 앞쪽까지 천천히 내립니다. 4. 같은 속도로 시작 위치까지 올립니다. 5. 어깨를 으쓱하지 말고 가벼운 저항으로 10~12회 합니다.']
  ],
  가슴: [
    ['문틀 가슴 스트레칭','1. 문 옆에 서서 한쪽 팔꿈치를 어깨보다 조금 낮은 높이로 문틀에 댑니다. 2. 같은 쪽 발은 뒤에 두고 반대쪽 발을 앞으로 내딛습니다. 3. 가슴이 살짝 늘어날 때까지 몸을 앞으로 이동합니다. 4. 20~30초 유지한 뒤 반대쪽도 합니다. 5. 어깨 앞쪽에 통증이 생기면 즉시 멈춥니다.'],
    ['누워서 오픈북','1. 옆으로 누워 무릎을 굽혀 위아래로 포갭니다. 2. 양팔을 가슴 앞에서 포개 앞으로 뻗습니다. 3. 위쪽 팔을 천천히 반대편 바닥 쪽으로 열어 줍니다. 4. 눈으로 손끝을 따라가고 무릎은 포갠 상태를 유지합니다. 5. 천천히 돌아와 양쪽 8회씩 합니다.'],
    ['벽 슬라이드','1. 벽을 보고 서서 양팔뚝을 벽에 댑니다. 2. 팔꿈치는 어깨 아래에 두고 벽을 가볍게 밀어 줍니다. 3. 팔뚝을 벽에서 떼지 않고 천천히 위로 미끄러뜨립니다. 4. 가능한 높이까지 올린 뒤 천천히 내립니다. 5. 허리가 꺾이지 않게 하고 8~10회 반복합니다.']
  ],
  어깨: [
    ['밴드 외회전 준비운동','1. 가벼운 밴드 한쪽을 잡고 팔꿈치를 옆구리에 붙입니다. 2. 팔꿈치를 직각으로 굽히고 손은 배 앞에 둡니다. 3. 팔꿈치가 몸에서 떨어지지 않게 손을 바깥쪽으로 천천히 벌립니다. 4. 천천히 처음 위치로 돌아옵니다. 5. 어깨가 아프지 않은 범위에서 양쪽 12회 합니다.'],
    ['크로스 바디 어깨 스트레칭','1. 한쪽 팔을 가슴 앞쪽으로 곧게 가져옵니다. 2. 반대쪽 손으로 팔꿈치 위쪽을 잡습니다. 3. 팔을 가슴 쪽으로 부드럽게 당깁니다. 4. 어깨 뒤쪽이 가볍게 당기는 위치에서 20초 멈춥니다. 5. 양쪽을 2회씩 하되 통증이 있으면 중단합니다.'],
    ['월 엔젤','1. 벽에 등을 대고 섭니다. 발은 벽에서 조금 앞으로 둡니다. 2. 팔꿈치를 굽혀 양팔을 어깨 높이로 들어 벽에 가볍게 댑니다. 3. 팔이 벽에서 많이 떨어지지 않게 천천히 위로 올립니다. 4. 가능한 높이까지 올린 뒤 다시 내립니다. 5. 허리를 꺾지 말고 8회 반복합니다.']
  ],
  팔: [
    ['손목 굽힘근 스트레칭','1. 한쪽 팔을 앞으로 뻗고 손바닥이 앞을 향하게 합니다. 2. 반대 손으로 손가락을 잡습니다. 3. 손가락을 몸 쪽으로 부드럽게 당겨 손목 앞쪽이 늘어나게 합니다. 4. 15~20초 유지하고 반대쪽도 합니다. 5. 손목에 찌르는 통증이 있으면 중단합니다.'],
    ['손목 폄근 스트레칭','1. 한쪽 팔을 앞으로 뻗고 손등이 위를 향하게 합니다. 2. 반대 손으로 손등을 잡습니다. 3. 손목을 아래로 부드럽게 굽혀 손등 쪽이 늘어나게 합니다. 4. 15~20초 유지하고 반대쪽도 합니다. 5. 강하게 누르지 말고 편안한 범위에서 합니다.'],
    ['밴드 가벼운 컬·푸시다운','1. 가벼운 밴드나 아주 작은 무게를 준비합니다. 2. 팔꿈치를 몸 옆에 붙이고 손바닥이 위를 향하게 합니다. 3. 팔꿈치를 굽혀 손을 어깨 쪽으로 올렸다가 천천히 내립니다. 4. 이번에는 팔꿈치를 옆구리에 둔 채 팔을 아래로 펴는 동작을 합니다. 5. 두 동작을 각각 12회씩 가볍게 합니다.']
  ],
  복근: [
    ['캣카우','1. 매트에 손과 무릎을 대고 네발로 엎드립니다. 2. 숨을 내쉬며 배꼽을 바라보고 등을 천장 쪽으로 둥글게 올립니다. 3. 숨을 들이마시며 가슴을 앞으로 내밀고 등을 편안하게 펴줍니다. 4. 허리를 과하게 꺾지 않습니다. 5. 천천히 8~10회 반복합니다.'],
    ['데드버그 준비 동작','1. 바닥에 누워 양팔을 천장으로 뻗습니다. 2. 양쪽 무릎을 들어 무릎과 엉덩이를 직각으로 만듭니다. 3. 배에 가볍게 힘을 줘 허리가 바닥에서 뜨지 않게 합니다. 4. 한쪽 발뒤꿈치를 바닥에 살짝 댔다가 다시 들어 올립니다. 5. 반대쪽도 하고 좌우 8회씩 반복합니다.'],
    ['흉곽 호흡','1. 바닥에 누워 무릎을 세우고 발을 바닥에 둡니다. 2. 양손을 옆구리에 가볍게 올립니다. 3. 코로 숨을 들이마시며 배와 옆구리가 부풀어 오르는 것을 느낍니다. 4. 입으로 천천히 숨을 내쉬며 배에 가볍게 힘을 줍니다. 5. 편안한 호흡으로 5회 반복합니다.']
  ]
};
const cardioLibrary = {
  '체중 감량': [
    ['빠르게 걷기','1. 트레드밀에 올라 손잡이를 잡고 속도를 아주 느리게 시작합니다. 2. 걷는 것이 편해지면 속도를 조금씩 올립니다. 3. 숨이 약간 차지만 짧은 문장으로 대화할 수 있는 속도를 유지합니다. 4. 처음에는 10~15분 걷고 익숙해지면 20~30분으로 늘립니다. 5. 어지럽거나 가슴이 아프면 즉시 멈춥니다.'],
    ['실내 자전거','1. 자전거에 앉아 페달이 가장 아래에 있을 때 무릎이 살짝 굽혀지는 높이로 안장을 맞춥니다. 2. 양발을 페달에 올리고 발 앞쪽으로 페달을 밟습니다. 3. 처음 3분은 아주 천천히 돌립니다. 4. 편안한 속도로 15~25분 움직입니다. 5. 무릎이 아프면 저항을 낮추거나 운동을 멈춥니다.'],
    ['일립티컬','1. 기계에 올라 양발을 발판에 올리고 손잡이를 잡습니다. 2. 상체를 세우고 무릎을 살짝 굽힌 상태로 시작합니다. 3. 걷듯이 한쪽 발을 누르면 반대쪽 발판이 올라오게 움직입니다. 4. 처음에는 천천히 5분 움직이고 괜찮으면 10~20분까지 늘립니다. 5. 무릎이나 허리가 불편하면 즉시 멈춥니다.']
  ],
  '근력 향상': [
    ['가벼운 실내 자전거','1. 자전거 안장에 앉아 발을 페달에 올립니다. 2. 저항을 가장 낮거나 가벼운 단계로 설정합니다. 3. 숨이 차지 않을 정도로 천천히 페달을 돌립니다. 4. 5~10분 움직이며 몸을 따뜻하게 합니다. 5. 다리가 무거워질 정도로 세게 밟지 않습니다.'],
    ['경사 없는 트레드밀 걷기','1. 트레드밀 위에 올라 손잡이를 잡습니다. 2. 낮은 속도로 시작해 편안하게 걷습니다. 3. 숨이 차지 않고 대화할 수 있는 속도를 유지합니다. 4. 8~12분 걷고 속도를 천천히 낮춰 마칩니다. 5. 어지럽거나 통증이 생기면 즉시 멈춥니다.']
  ],
  '통증 관리': [
    ['편안한 속도의 평지 걷기','1. 평평한 바닥에서 편안하게 설 수 있는지 먼저 확인합니다. 2. 평소보다 보폭을 조금 짧게 하고 천천히 걷기 시작합니다. 3. 통증이 늘어나지 않는 속도로 5~10분 걷습니다. 4. 걷는 동안 통증이 커지거나 저림·힘 빠짐이 생기면 즉시 멈춥니다. 5. 증상이 계속되면 운동을 이어가지 말고 전문가에게 확인받습니다.'],
    ['가벼운 실내 자전거','1. 자전거 안장에 앉아 발을 페달에 올립니다. 2. 저항을 가장 낮게 설정합니다. 3. 무릎과 엉덩이가 불편하지 않은 범위에서 천천히 페달을 돌립니다. 4. 5분 정도 해보고 괜찮을 때만 최대 10분까지 진행합니다. 5. 통증이나 저림이 늘어나면 즉시 멈춥니다.']
  ]
};
const mainByGoal = {
  '체중 감량': ['레그 프레스','랫풀다운','체스트 프레스','시티드 로우','고블릿 스쿼트','글루트 브리지'],
  '근력 향상': {
    '하체': ['스쿼트','레그 프레스','루마니안 데드리프트','레그 컬','힙 쓰러스트','레그 익스텐션'],
    '등': ['랫풀다운','시티드 로우','원암 덤벨 로우','바벨 로우','풀업','케이블 풀오버'],
    '가슴': ['벤치 프레스','덤벨 벤치 프레스','인클라인 덤벨 프레스','체스트 프레스','펙덱 플라이','푸시업'],
    '어깨': ['숄더 프레스','덤벨 레터럴 레이즈','페이스 풀','리어 델트 플라이'],
    '팔': ['바벨 컬','덤벨 컬','해머 컬','트라이셉스 푸시다운','케이블 오버헤드 익스텐션']
  },
  '통증 관리': ['글루트 브리지','데드버그','시티드 로우']
};
const dailyCore = ['데드버그','플랭크'];
let recommendationPoolCache = Object.create(null);
function shuffled(items) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
function getMainSelection(goal, focus, recent, refresh = false) {
  const key = goal + '::' + focus;
  if (refresh) delete recommendationPoolCache[key];
  if (recommendationPoolCache[key]) return recommendationPoolCache[key];
  let candidates;
  if (goal === '근력 향상') {
    const guides = typeof getMemberExerciseGuides === 'function' ? getMemberExerciseGuides() : [];
    const preferred = mainByGoal['근력 향상'][focus] || mainByGoal['근력 향상']['하체'];
    const available = guides.filter(x => x.part === focus).map(x => x.name);
    candidates = [...new Set([...preferred.filter(n => available.includes(n)), ...available])];
  } else {
    candidates = [...new Set(mainByGoal[goal] || mainByGoal['체중 감량'])];
  }
  const rested = candidates.filter(n => !recent.includes(partForExercise(n)));
  const pool = rested.length >= 4 ? rested : candidates;
  const mixed = shuffled(pool);
  const count = Math.min(mixed.length, mixed.length >= 5 ? (Math.random() < 0.5 ? 4 : 5) : 4);
  const selected = mixed.slice(0, count);
  recommendationPoolCache[key] = selected;
  return selected;
}
function exerciseRecommendation(name, focus) {
  const guides = typeof getMemberExerciseGuides === 'function' ? getMemberExerciseGuides() : [];
  const item = guides.find(x => x.name === name);
  const purpose = String(item?.purpose || '').trim();
  const part = item?.part || focus || partForExercise(name);
  const reason = `오늘 선택한 ${part} 부위의 근육과 움직임을 직접 훈련하는 동작이며, 다른 각도·저항 방식의 운동과 조합해 부위 전체를 균형 있게 자극하도록 선정했습니다.`;
  const expected = purpose
    ? `${purpose} 반복 수행과 점진적인 부하 조절을 통해 해당 근육의 근력·근육량 및 동작 조절 능력 향상을 기대할 수 있습니다.`
    : `${part} 부위의 근력과 근지구력, 해당 관절 움직임을 조절하는 능력 향상에 도움을 줄 수 있습니다.`;
  return {part, reason, expected};
}
const goalDetails = {
  '체중 감량': {
    title:'전신 근육 사용과 지속 가능한 에너지 소비',
    objective:'여러 큰 근육 부위를 사용하는 전신 웨이트로 근육량과 근력을 유지·향상하고, 무리하지 않는 유산소를 더해 일일 에너지 소비와 심폐 지구력을 높이는 것이 오늘의 목표입니다.',
    effects:'큰 근육을 반복해서 사용해 운동 수행 능력과 근지구력 향상에 도움을 주고, 유산소를 병행해 심폐 체력과 일상 활동 능력을 높이는 데 도움이 됩니다. 체중 변화는 식사·수면·활동량을 함께 관리할 때 더 안정적으로 이어집니다.'
  },
  '근력 향상': {
    title:'선택 부위의 점진적 과부하와 동작 숙련',
    objective:'회원이 선택한 부위의 주요 근육을 중심으로 기본 복합 동작과 보조 운동을 수행합니다. 각 세트는 자세가 무너지기 전 멈출 수 있는 무게로 진행하고, 반복 횟수와 중량을 기록해 다음 훈련의 기준을 만듭니다.',
    effects:'선택 부위의 근력과 근육량 향상, 관절을 조절하는 능력 및 동작 숙련도 향상에 도움을 줍니다. 기록을 누적하면 무게·횟수·세트의 변화를 확인해 점진적으로 훈련량을 조절할 수 있습니다.'
  },
  '통증 관리': {
    title:'증상 악화 없이 편안한 움직임과 기초 근력 회복',
    objective:'통증을 유발하지 않는 범위에서 낮은 강도의 안정화·기초 근력 운동과 가벼운 유산소를 진행합니다. 통증 부위와 원인이 확인되지 않은 상태에서는 특정 관절을 강하게 자극하는 운동을 피하고, 운동 중·후 증상 변화를 확인합니다.',
    effects:'편안한 움직임에 대한 자신감, 기초 근지구력 및 일상 활동 능력 유지에 도움을 줄 수 있습니다. 통증의 원인을 진단하거나 치료하는 프로그램은 아니며 증상이 지속·악화되면 의료 전문가의 평가가 필요합니다.'
  }
};
const beginnerExerciseHowto = {
  '레그 프레스': '1. 기계에 앉아 엉덩이와 등을 등받이에 붙입니다. 2. 두 발을 어깨너비로 벌려 발판 가운데에 올립니다. 발끝은 살짝 바깥쪽을 향하게 합니다. 3. 손잡이를 잡고 발바닥 전체로 발판을 밀어 무릎을 폅니다. 무릎은 끝까지 딱 잠그지 않습니다. 4. 무릎을 천천히 굽혀 발판을 내립니다. 엉덩이나 허리가 등받이에서 떨어지기 전까지만 내립니다. 5. 무릎이 안쪽으로 모이지 않게 하고, 무릎에 통증이 있으면 멈춥니다.',
  '랫풀다운': '1. 기계에 앉아 허벅지 고정 패드가 허벅지를 편안하게 눌러주도록 맞춥니다. 2. 양손으로 머리 위 긴 손잡이를 어깨보다 조금 넓게 잡습니다. 3. 가슴을 편안하게 세우고 손잡이를 쇄골 앞쪽으로 천천히 당깁니다. 팔꿈치는 옆구리 아래쪽을 향하게 합니다. 4. 손잡이를 놓치지 않도록 힘을 유지하며 팔을 천천히 위로 뻗습니다. 5. 몸을 뒤로 크게 젖히거나 손잡이를 목 뒤로 당기지 않습니다.',
  '체스트 프레스': '1. 기계에 앉아 등과 엉덩이를 등받이에 붙입니다. 2. 손잡이가 가슴 가운데 높이에 오도록 의자 높이를 맞춥니다. 3. 양손으로 손잡이를 잡고 발은 바닥에 둡니다. 4. 가슴 앞에서 손잡이를 앞으로 밀어 팔을 뻗습니다. 팔꿈치는 완전히 잠그지 않습니다. 5. 손잡이를 천천히 가슴 쪽으로 되돌립니다. 어깨가 귀 쪽으로 올라가거나 팔꿈치가 몸 뒤로 너무 넘어가지 않게 합니다.',
  '시티드 로우': '1. 기계에 앉아 두 발을 발판에 올리고 무릎을 살짝 굽힙니다. 2. 양손으로 손잡이를 잡고 허리를 둥글게 말지 않은 채 상체를 세웁니다. 3. 손잡이를 배꼽 쪽으로 당깁니다. 이때 팔꿈치를 몸 옆으로 뒤로 보냅니다. 4. 손잡이를 천천히 앞으로 보내 팔을 뻗습니다. 5. 몸을 앞뒤로 흔들어 당기지 말고 어깨를 으쓱하지 않습니다.',
  '고블릿 스쿼트': '1. 발을 어깨너비로 벌리고 발끝을 살짝 바깥쪽으로 둡니다. 2. 가벼운 덤벨 하나를 양손으로 잡아 가슴 앞에 붙입니다. 3. 의자에 앉는 것처럼 엉덩이를 뒤로 보내며 천천히 앉습니다. 무릎은 발끝이 향하는 방향으로 굽힙니다. 4. 발바닥 전체로 바닥을 밀어 일어섭니다. 5. 뒤꿈치가 뜨거나 무릎이 안쪽으로 모이지 않게 하고, 처음에는 맨몸이나 아주 가벼운 무게로 연습합니다.',
  '글루트 브리지': '1. 바닥에 등을 대고 누워 무릎을 굽힙니다. 2. 발을 골반너비로 벌리고 발바닥 전체를 바닥에 붙입니다. 손은 몸 옆 바닥에 둡니다. 3. 배에 가볍게 힘을 주고 엉덩이를 천천히 들어 올립니다. 4. 어깨부터 골반, 무릎이 비스듬한 한 줄이 되면 잠깐 멈춥니다. 5. 엉덩이를 천천히 바닥으로 내립니다. 허리를 꺾어 높이 들지 않습니다.',
  '스쿼트': '1. 발을 어깨너비로 벌리고 발끝을 살짝 바깥쪽으로 둡니다. 2. 양팔을 앞으로 뻗어 균형을 잡습니다. 3. 의자에 앉는 것처럼 엉덩이를 뒤로 보내며 무릎을 굽힙니다. 무릎은 발끝 방향으로 움직입니다. 4. 발바닥 전체로 바닥을 밀어 천천히 일어섭니다. 5. 뒤꿈치가 뜨거나 무릎이 안쪽으로 모이지 않게 합니다. 처음에는 의자를 뒤에 두고 가볍게 앉았다 일어나는 연습부터 합니다.',
  '데드리프트': '1. 처음에는 바벨 대신 가벼운 덤벨 두 개를 허벅지 앞에 들고 섭니다. 2. 발은 골반너비로 두고 무릎을 살짝 굽힙니다. 3. 허리를 둥글게 말지 말고 엉덩이를 뒤쪽 벽으로 밀어 보냅니다. 덤벨은 허벅지 앞을 따라 무릎 아래쪽까지 내립니다. 4. 발바닥으로 바닥을 누르며 엉덩이를 앞으로 가져와 똑바로 섭니다. 5. 허리를 숙여 바닥에 닿으려 하지 말고, 등이 둥글어지기 전까지만 내려갑니다. 자세가 익숙하지 않으면 트레이너에게 먼저 확인받습니다.',
  '벤치 프레스': '1. 벤치에 누워 눈이 바벨 바로 아래에 오도록 자리를 잡습니다. 2. 발바닥을 바닥에 붙이고 양손으로 바를 어깨보다 조금 넓게 잡습니다. 손목은 꺾지 않습니다. 3. 보조자가 있는 상태에서 바를 안전걸이에서 꺼내 가슴 가운데 위에 둡니다. 4. 바를 가슴 쪽으로 천천히 내렸다가 양손으로 위로 밀어 올립니다. 5. 바벨 운동은 처음부터 혼자 시도하지 말고 반드시 보조자와 안전장치를 사용합니다. 어깨나 가슴에 통증이 생기면 중단합니다.',
  '루마니안 데드리프트': '1. 가벼운 덤벨 두 개를 허벅지 앞에 들고 섭니다. 2. 발은 골반너비로 두고 무릎을 살짝 굽힌 뒤 그 각도를 유지합니다. 3. 무릎을 더 깊게 굽히기보다 엉덩이를 뒤로 밀어 상체를 앞으로 기울입니다. 덤벨은 다리에 가깝게 내립니다. 4. 허벅지 뒤쪽이 당기는 느낌이 들면 멈추고 엉덩이를 앞으로 가져와 섭니다. 5. 허리를 둥글게 말거나 덤벨을 다리에서 멀리 보내지 않습니다.',
  '데드버그': '1. 바닥에 등을 대고 누워 양팔을 천장으로 뻗습니다. 2. 양쪽 무릎을 들어 올려 무릎과 엉덩이를 직각으로 만듭니다. 3. 허리가 바닥에서 심하게 뜨지 않도록 배에 가볍게 힘을 줍니다. 4. 오른팔과 왼발을 천천히 바닥 쪽으로 내렸다가 시작 자세로 돌아옵니다. 5. 반대쪽 팔과 다리도 같은 방법으로 움직입니다. 허리가 뜨면 팔과 다리를 조금만 내립니다.',
  '플랭크': '1. 바닥에 엎드려 팔꿈치를 어깨 바로 아래에 둡니다. 2. 무릎을 바닥에 둔 쉬운 자세 또는 발끝을 세운 자세 중 가능한 방법을 선택합니다. 3. 배와 엉덩이에 가볍게 힘을 주고 머리부터 무릎 또는 발뒤꿈치까지 일직선을 만듭니다. 4. 허리가 꺼지거나 엉덩이가 높이 들리지 않게 호흡하며 15~25초 유지합니다. 5. 자세가 무너지기 전에 무릎을 내려 쉽니다.'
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
  return beginnerExerciseHowto[name] || item?.howto || '1. 먼저 기구와 몸의 위치를 확인합니다. 2. 아주 가벼운 무게로 시작합니다. 3. 몸통을 흔들지 않고 천천히 움직입니다. 4. 시작 자세로 천천히 돌아옵니다. 5. 통증이 생기면 즉시 멈추고 트레이너에게 자세를 확인받습니다.';
}
function stepsMarkup(value) {
  const raw = String(value || '').replaceAll(String.fromCharCode(13), '').trim();
  let lines = raw.split(/(?=\d+[.)、]\s*)/)
    .map(line => line.trim().replace(/^\d+[.)、]\s*/, ''))
    .filter(Boolean);
  if (lines.length <= 1) {
    lines = raw.split(String.fromCharCode(10))
      .flatMap(line => line.split(/(?<=[.!?])\s+/))
      .map(line => line.trim().replace(/^\d+[.)、]\s*/, ''))
      .filter(Boolean);
  }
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
  const focus = $('todayWorkoutFocus')?.value || '하체';
  const recent = recentParts();
  const main = getMainSelection(goal, focus, recent, window.__withaiRefreshWorkout === true);
  window.__withaiRefreshWorkout = false;
  const coreExercises = dailyCore;
  const stretchParts = [...new Set([...main.map(partForExercise), '복근'].filter(x => stretchLibrary[x]))];
  const stretches = stretchParts.flatMap(x => stretchLibrary[x].map(y=>({part:x,name:y[0],how:y[1]}))).slice(0,8);
  const cardio = cardioLibrary[goal] || cardioLibrary['체중 감량'];
  const detail = goalDetails[goal] || goalDetails['체중 감량'];
  host.innerHTML = `
    <div class="member-panel workout-recommend-panel">
      <div class="member-panel-title"><div><h2>오늘의 운동 추천</h2><p>운동 목적과 최근 레슨·개인 운동 기록을 참고해 구성합니다.</p></div><span class="member-edit-tag">개인 맞춤</span></div>
      <div class="field"><label for="todayWorkoutGoal">오늘의 운동 목적</label><select id="todayWorkoutGoal"><option value="체중 감량" ${goal==='체중 감량'?'selected':''}>체중 감량</option><option value="근력 향상" ${goal==='근력 향상'?'selected':''}>근력 향상</option><option value="통증 관리" ${goal==='통증 관리'?'selected':''}>통증 관리</option></select></div>
      ${goal==='근력 향상'?'<div class="field"><label for="todayWorkoutFocus">오늘 집중할 부위</label><select id="todayWorkoutFocus">'+['하체','등','가슴','어깨','팔'].map(x=>'<option value="'+x+'" '+(focus===x?'selected':'')+'>'+x+'</option>').join('')+'</select><p class="tiny">선택한 부위의 운동을 중심으로 메인 웨이트를 4~5가지 구성합니다.</p></div>':''}
      <div class="workout-plan-note"><b>${esc(m.name||'회원')}님을 위한 오늘의 구성</b><p>오늘의 훈련 주제: ${esc(detail.title)}</p><p><b>훈련 목표</b> · ${esc(detail.objective)}</p><p><b>기대 효과</b> · ${esc(detail.effects)}</p><p>최근 운동 부위: ${recent.length?esc([...new Set(recent)].join(', ')):'기록 없음'} · 최근 기록을 참고하되 당일 컨디션과 회복 상태에 맞춰 강도를 조절하세요.</p></div>
      <h3>1. 메인 운동 전 스트레칭·준비운동</h3>
      <p class="tiny">각 동작은 반동 없이 편안한 범위에서 진행하세요. 스트레칭으로 통증을 참거나 강하게 밀어붙이지 않습니다.</p>
      ${stretches.map(x=>`<details class="workout-guide-card"><summary><b>${esc(x.name)}</b><span>${esc(x.part)} · 방법 보기</span></summary>${stepsMarkup(x.how)}</details>`).join('')}
      <h3>2. 오늘의 메인 웨이트</h3>
      ${goal==='근력 향상'?'<p class="tiny">'+esc(focus)+' 부위 운동 중 매번 다른 조합으로 4~5가지를 추천합니다. 아래 버튼으로 새 구성을 다시 받을 수 있습니다.</p>':''}
      ${goal==='근력 향상'?'<button type="button" class="btn btn-secondary" id="refreshTodayWorkout">다른 운동 조합 추천받기</button>':''}
      ${main.map((n,i)=>{const info=exerciseRecommendation(n,focus);return `<div class="workout-guide-card"><div class="workout-guide-head"><b>${i+1}. ${esc(n)}</b><span>3세트 · 8~12회 권장 시작점</span></div><div class="workout-plan-note"><p><b>추천 이유</b> · ${esc(info.reason)}</p><p><b>기대되는 향상</b> · ${esc(info.expected)}</p></div><b>수행 방법</b>${stepsMarkup(movementHowto(n))}<button type="button" class="btn" data-start-exercise="${esc(n)}">이 운동 기록하기</button></div>`}).join('')}
      <h3>3. 매일의 복부·코어 운동</h3>
      <p class="tiny">복부 운동은 매일 짧고 가볍게 구성합니다. 근육통이 심하거나 허리·복부 통증이 있으면 휴식하거나 통증 없는 범위로 낮추세요.</p>
      ${coreExercises.map((n,i)=>`<div class="workout-guide-card"><div class="workout-guide-head"><b>${i+1}. ${esc(n)}</b><span>2세트 · 8~12회 또는 15~25초</span></div>${stepsMarkup(movementHowto(n))}<button type="button" class="btn" data-start-exercise="${esc(n)}">이 운동 기록하기</button></div>`).join('')}
      <h3>4. 부가 유산소 운동</h3>
      ${cardio.map(x=>`<details class="workout-guide-card"><summary><b>${esc(x[0])}</b><span>방법 보기</span></summary>${stepsMarkup(x[1])}</details>`).join('')}
      <div class="workout-plan-note"><b>운동 강도 조절</b><p>제시된 세트·횟수는 시작 예시입니다. 최근 수행 기록과 당일 컨디션에 따라 중량·횟수·휴식시간을 조절하세요. 통증 관리 목적은 진단이나 치료를 대신하지 않으며, 새롭거나 심한 통증·저림·근력 저하가 있으면 운동을 중단하고 의료 전문가의 평가를 받으세요.</p></div>
    </div>`;
  $('todayWorkoutGoal')?.addEventListener('change',()=>{recommendationPoolCache=Object.create(null);render();});
  $('todayWorkoutFocus')?.addEventListener('change',render);
  $('refreshTodayWorkout')?.addEventListener('click',()=>{const key=goal+'::'+focus;delete recommendationPoolCache[key];render();});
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
(() => {
'use strict';
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const regions=[
 ['cervical','목·경추','목 뒤/옆 통증, 팔 저림, 두통'],
 ['lumbar','허리·요추','허리 통증, 엉치·다리 방사통'],
 ['thoracic','등·흉추·갈비뼈','등 중앙/옆구리, 호흡 시 통증'],
 ['shoulder','어깨','앞·옆·뒤 어깨, 팔 들기 통증'],
 ['elbow','팔꿈치','바깥쪽/안쪽 팔꿈치, 굽힘·폄 통증'],
 ['wrist','손목·손','손바닥 저림, 엄지 쪽/새끼손가락 쪽 통증'],
 ['hip','고관절·둔부','서혜부/엉덩이 옆/뒤 통증'],
 ['knee','무릎','앞·안쪽·바깥쪽·뒤쪽 통증, 불안정'],
 ['ankle','발목','발목 바깥·안쪽, 접질림, 불안정'],
 ['foot','발·발바닥','발뒤꿈치, 발바닥, 발등·발가락 통증']
];
const tests={
 cervical:[
  ['Spurling test','경추 신경근 자극 가능성 확인','앉은 자세에서 목을 증상 쪽으로 회전·측굴하고 숙인 뒤, 숙련된 검사자가 아주 조심스럽게 축성 압박을 적용한다.','목에서 팔로 뻗치는 익숙한 방사통이 재현됨. 목 국소 통증만으로 양성 판정하지 않는다.','신경근병증을 확진하지 못한다. 강한 압박은 금지하며 트레이너 단독 시행보다 의료진 평가가 적절하다.'],
  ['Cervical distraction test','경추 견인 시 증상 완화 여부','바로 누운 자세에서 검사자가 머리를 중립에 가깝게 지지하고 부드럽게 위쪽으로 견인한다.','팔의 익숙한 방사통·저림이 감소하면 보조 소견이다.','단독 진단 불가. 불안정성·외상·골다공증·혈관성 문제 의심 시 시행하지 않는다.'],
  ['Upper Limb Neurodynamic Test 1 (Median nerve bias)','정중신경 관련 신경 민감성 평가','누운 자세에서 어깨 벌림·외회전, 전완 회외, 손목·손가락 폄, 팔꿈치 폄을 단계적으로 적용하고 목 위치에 따른 차이를 비교한다.','평소 증상과 유사한 감각이 재현되고 목 측굴 등 구조적 분화에 따라 변화한다.','신경 포착 진단 검사가 아니다. 과도한 당김·저림을 만들지 말고 반대쪽과 비교한다.']
 ],
 lumbar:[
  ['Straight Leg Raise (SLR)','좌골신경 경로의 신경 민감성 평가','바로 누워 무릎을 편 상태에서 다리를 천천히 들어 올린다. 증상 각도와 위치를 기록하고 발목 움직임으로 변화를 확인한다.','대개 30~70도 범위에서 평소와 같은 무릎 아래 방사통이 재현되고 구조적 분화에 따라 변함.','햄스트링 당김이나 허리 통증만으로 양성이라 하지 않는다. 디스크 탈출을 확진하지 않는다.'],
  ['Crossed SLR','반대쪽 다리 거상으로 증상 다리 방사통 확인','증상이 없는 쪽 다리를 무릎 편 상태로 천천히 들어 올린다.','반대쪽의 익숙한 방사통이 재현되면 의미 있는 보조 소견이다.','민감도는 낮고 의료진의 신경학적 평가와 함께 해석한다.'],
  ['Slump test','신경계 기계적 민감성 평가','앉아 등을 둥글게 하고 목을 숙인 뒤 무릎 폄·발목 배측굴곡을 단계적으로 적용한다. 목을 들어 증상 변화가 있는지 확인한다.','평소 방사 증상이 재현되고 목 위치 변경 등 구조적 분화로 증상이 변함.','신경 손상이나 디스크를 단독 진단하지 않는다. 통증을 강제로 유발하지 않는다.'],
  ['SIJ pain provocation cluster','천장관절 부위 통증 기여 가능성 평가','Distraction, compression, thigh thrust, sacral thrust, Gaenslen 중 의료진/숙련자가 적절한 항목을 선택해 시행한다.','동일한 익숙한 후방 골반 통증이 여러 검사에서 재현될 때 군집 소견으로 해석한다.','단일 검사가 아니라 군집으로 해석한다. 급성 외상·임신 관련 통증·골반 불안정 의심 시 전문 평가.']
 ],
 thoracic:[
  ['Thoracic rotation / extension AROM','흉추 회전·신전 제한과 증상 위치 확인','앉거나 네발기기에서 골반을 고정하고 좌우 회전, 벽 기대 신전을 수행해 범위와 통증을 비교한다.','좌우 차이 또는 익숙한 국소 통증이 반복 재현됨.','특정 질환을 진단하는 특수검사가 아닌 기능 평가다. 흉통·호흡곤란·발열·외상 후 통증은 운동보다 진료 우선.'],
  ['Rib spring / rib compression (clinician assessment)','갈비뼈·흉곽의 국소 압통 및 외상 징후 확인','전문가가 흉곽을 관찰하고 필요한 경우 갈비뼈 부위를 부드럽게 촉진한다. 외상·골절 의심 시 압박 검사를 하지 않는다.','국소 압통·호흡 시 통증이 확인될 수 있으나 결과만으로 손상을 구분할 수 없다.','트레이너가 강한 압박을 가하지 않는다. 흉부 외상·호흡곤란·흉통은 의료 평가.']
 ],
 shoulder:[
  ['Painful arc test','어깨 외전 중 통증 구간 확인','팔을 엄지 위 방향으로 천천히 옆으로 들어 올렸다 내린다.','대략 60~120도 사이에서 익숙한 어깨 통증이 나타나고 그 위에서 줄어드는 패턴.','회전근개/견봉하 통증을 단독 확진하지 않는다.'],
  ['Hawkins–Kennedy test','어깨 전방·외측 통증 유발 여부','어깨와 팔꿈치를 약 90도로 굽히고 어깨를 부드럽게 내회전한다.','익숙한 앞·옆 어깨 통증 재현.','특이도가 제한적이며 통증 유발만으로 충돌 증후군 확진 불가. 강제 끝범위 금지.'],
  ['Neer test','견봉하 부위 통증 반응 확인','견갑골을 안정화하고 엄지가 아래를 향하도록 팔을 수동 전방 거상한다.','익숙한 앞·옆 어깨 통증 재현.','다른 어깨 질환에서도 양성 가능. 단독 진단 금지.'],
  ['Jobe / Empty Can test','극상근 관련 통증·근력 저하 확인','팔을 견갑면에서 약 90도 들어 엄지를 아래로 향하게 하고 검사자가 아래 방향 저항을 준다.','통증 또는 반대쪽 대비 뚜렷한 근력 저하.','통증 억제로 근력이 떨어질 수 있다. 급성 외상 후 현저한 근력 소실은 진료 우선.'],
  ['Resisted external rotation test','회전근개 외회전 기능 확인','팔꿈치를 몸통 옆 90도로 굽히고 전완을 바깥으로 밀도록 저항을 준다.','익숙한 통증 또는 명확한 근력 차이.','극하근·소원근만을 특정하지 못한다. 통증과 근력 저하를 구분해 기록.'],
  ['Drop Arm test','큰 회전근개 손상 의심 소견 확인','검사자가 팔을 옆으로 들어 올린 뒤 천천히 내리도록 한다.','팔을 부드럽게 내리지 못하거나 갑자기 떨어짐, 심한 통증·약화.','큰 파열 가능성 평가를 위해 의료진 의뢰. 트레이너가 강제로 시행하지 않는다.'],
  ['Apprehension / Relocation test','전방 어깨 불안정성 평가','어깨 90도 벌림·팔꿈치 90도 굽힘에서 외회전을 아주 천천히 증가시킨다. 필요 시 숙련된 임상의가 상완골두 후방 지지를 추가한다.','단순 통증보다 빠질 것 같은 불안감(apprehension)이 재현되고 지지 시 감소.','탈구 병력·불안정성이 있으면 전문가만 시행. 강한 외회전 금지.'],
  ['Cross-body adduction test','견봉쇄골(AC) 관절 통증 확인','팔을 어깨 높이에서 반대쪽 가슴 방향으로 수평 내전한다.','어깨 꼭대기 AC 관절 부위의 국소 통증.','후방 어깨 당김과 구분. 단독으로 AC 손상 확진 불가.'],
  ['Belly Press / Lift-off','견갑하근 기능 확인','Belly press는 손바닥을 배에 대고 팔꿈치를 앞으로 유지하며 누른다. Lift-off는 손등을 허리 뒤에 대고 뒤로 밀어낸다.','팔꿈치가 뒤로 빠지거나 손목 굽힘으로 보상, 반대쪽 대비 약화·통증.','가동범위 제한이 있으면 해석 불가. 큰 약화·외상은 의료진 평가.']
 ],
 elbow:[
  ['Cozen test','외측상과 주변 신전근 부위 통증 확인','팔꿈치를 약간 굽히고 전완 회내, 손목을 폄·요측 편위하도록 저항을 준다.','외측상과 부근에 익숙한 통증.','외측 팔꿈치 통증을 유발하는 다른 원인과 감별 필요.'],
  ['Mill test','손목 신전근 기시부 스트레스 반응','팔꿈치를 편 상태에서 전완 회내, 손목·손가락 굽힘을 부드럽게 적용한다.','외측상과 부위의 익숙한 통증.','강한 끝범위 신장 금지. 단독 진단 불가.'],
  ['Maudsley test','중지 신전 저항 시 외측 팔꿈치 통증','팔꿈치를 편 상태에서 중지를 펴도록 저항을 준다.','외측상과 또는 근위 전완의 익숙한 통증.','요골터널 등 다른 원인과 중복될 수 있다.'],
  ['Medial collateral ligament valgus stress','팔꿈치 내측 인대 안정성 평가','팔꿈치를 약 20~30도 굽혀 관절을 잠그지 않고 숙련자가 부드럽게 외반 스트레스를 준다.','내측 통증 또는 반대쪽보다 과도한 벌어짐.','투구 선수·외상 환자는 의료진 평가. 트레이너의 강한 스트레스 검사 금지.'],
  ['Tinel sign at cubital tunnel','척골신경 자극 소견 확인','팔꿈치 안쪽 cubital tunnel 부위를 가볍게 두드린다.','약지·새끼손가락 쪽으로 익숙한 저림이 퍼짐.','단독 진단 불가. 지속 감각저하·손 intrinsic 약화는 의뢰.']
 ],
 wrist:[
  ['Phalen test','수근관 증후군 관련 증상 유발 여부','손등을 서로 맞대고 손목을 굽힌 자세를 최대 60초 이내 편안한 범위에서 유지한다.','엄지·검지·중지 및 약지 일부의 익숙한 저림/감각 이상.','단독 진단 금지. AAOS는 Phalen/Tinel 단독 사용을 권고하지 않으며 병력·감각·근력·CTS-6 등과 함께 판단.'],
  ['Tinel sign at carpal tunnel','정중신경 자극 소견 확인','손목 손바닥 쪽 수근관 위를 가볍게 두드린다.','정중신경 분포 손가락으로 익숙한 저림이 퍼짐.','민감도 제한. 단독으로 확진·배제하지 않는다.'],
  ['Durkan / Carpal compression test','수근관 압박 시 정중신경 증상 확인','수근관 부위에 부드럽고 일정한 압박을 최대 약 30초 적용한다.','정중신경 분포의 익숙한 저림·감각 이상.','과도한 압박 금지. 다른 감각·근력 평가와 함께 해석.'],
  ['Eichhoff maneuver (Finkelstein과 구분)','엄지 쪽 손목 힘줄 구획 통증 확인','엄지를 손바닥 안에 넣고 손가락으로 감싼 뒤 손목을 새끼손가락 방향으로 부드럽게 기울인다.','요골 경상돌기 주변의 국소 통증.','검사 변형에 따라 자극이 과도할 수 있다. 엄지 관절 자체 통증과 구분하고 무리하게 당기지 않는다.'],
  ['TFCC load / fovea tenderness (clinician assessment)','손목 새끼손가락 쪽 TFCC 주변 증상 평가','전문가가 척골와 부위 압통과 전완 회전·척측 편위·축성 부하 반응을 병력에 맞춰 평가한다.','척골와의 국소 압통 또는 익숙한 척측 손목 통증.','손목 불안정·외상 시 임상가 평가 및 필요 영상검사. 자가 압박검사 금지.']
 ],
 hip:[
  ['FADIR test','고관절 굴곡·내전·내회전 시 서혜부 통증 확인','바로 누워 고관절·무릎을 굽히고 고관절을 부드럽게 내전·내회전한다.','익숙한 서혜부 통증 또는 깊은 고관절 통증.','FAI/labrum을 확진하지 못하며 민감도는 있어도 특이도가 제한적.'],
  ['FABER / Patrick test','고관절·천장관절 주변 통증 위치 평가','바로 누워 발목을 반대쪽 무릎 위에 두고 무릎을 바깥쪽으로 부드럽게 내린다.','서혜부 통증은 고관절 관련 가능성, 뒤쪽 골반 통증은 SIJ 주변 가능성을 고려.','통증 위치와 좌우 가동범위를 기록. 단일 진단 불가.'],
  ['Hip Scour test','고관절 관절 내 증상 유발 여부','고관절을 굽힌 상태에서 축성 압박을 최소화해 여러 방향으로 부드럽게 움직인다.','익숙한 깊은 관절 통증·걸림감.','전문가가 시행. 날카로운 통증·잠김이 있으면 즉시 중단.'],
  ['Trendelenburg test','한발 지지 시 골반 조절 관찰','벽이나 지지물 옆에서 한쪽 다리로 서고 반대쪽 골반 높이와 몸통 기울기를 관찰한다.','들고 있는 쪽 골반 하강 또는 지지 쪽 몸통 기울임.','둔근 기능만을 특정하지 않으며 균형·통증·발목 기능 영향도 고려.'],
  ['Resisted external derotation / Single-leg stance','대전자부 통증 증후군 관련 증상 확인','고관절을 굽힌 자세에서 외회전 저항을 주거나 안전한 지지 환경에서 한발 서기 시간을 관찰한다.','대전자 주변의 익숙한 측면 고관절 통증.','증상 위치·압통·기능과 함께 해석. 통증을 오래 참게 하지 않는다.']
 ],
 knee:[
  ['Lachman test','전방십자인대(ACL) 기능 평가','무릎을 약 20~30도 굽히고 대퇴를 고정한 뒤 경골을 앞쪽으로 부드럽게 당겨 반대쪽과 비교한다.','과도한 전방 이동 또는 단단한 종말감 소실.','외상성 불안정은 의료진 평가. 급성 부종·통증이 심하면 트레이너가 시행하지 않는다.'],
  ['Anterior drawer test','ACL 관련 전방 이동 확인','바로 누워 무릎 90도 굽힘, 발을 안정화한 뒤 경골을 앞쪽으로 당긴다.','반대쪽보다 전방 이동 증가·종말감 감소.','햄스트링 긴장과 급성 통증이 결과에 영향. 단독 진단 금지.'],
  ['Posterior drawer / Sag sign','후방십자인대(PCL) 기능 평가','무릎 90도 굽힘에서 경골의 후방 처짐을 관찰한 뒤 부드럽게 뒤로 밀어 반대쪽과 비교한다.','경골 후방 처짐 또는 후방 이동 증가.','급성 외상·불안정성은 의료진 의뢰.'],
  ['Valgus / Varus stress test','내측·외측 측부인대 안정성 평가','무릎을 약 20~30도 굽혀 외반(내측)·내반(외측) 스트레스를 부드럽게 적용한다.','관절선 통증 또는 반대쪽보다 과도한 벌어짐.','급성 손상 시 강한 스트레스 금지. 통증만과 인대 이완을 구분.'],
  ['McMurray test','반월상연골 손상 관련 소견 확인','무릎을 굽힌 상태에서 경골 회전과 무릎 폄을 조합해 관절선을 관찰한다.','관절선 통증 또는 명확한 촉지성 클릭과 익숙한 증상.','단독 진단 불가. 잠김·큰 부종·체중부하 불가 시 진료 우선.'],
  ['Thessaly test','체중부하 회전 시 반월상연골 관련 증상 확인','지지물을 잡고 한발로 선 뒤 무릎을 약 5~20도 굽혀 몸을 좌우로 소폭 회전한다.','관절선 통증·걸림·잠김 느낌.','급성 외상·불안정·통증이 심한 사람에게 시행하지 않는다.'],
  ['Patellar apprehension test','슬개골 외측 불안정성 평가','무릎을 약간 굽힌 상태에서 숙련자가 슬개골을 바깥쪽으로 아주 부드럽게 이동시킨다.','통증보다 빠질 것 같은 불안감·방어 반응.','탈구 병력은 전문가 평가. 강제로 밀지 않는다.']
 ],
 ankle:[
  ['Anterior drawer test (ankle)','전거비인대(ATFL) 관련 발목 불안정성 평가','발목을 약간 족저굴곡한 상태에서 종골을 안정화하고 거골을 앞쪽으로 부드럽게 이동시킨다.','반대쪽보다 전방 이동 증가 또는 외측 발목 통증.','급성 염좌 직후 통증·부종이 심하면 시행 보류.'],
  ['Talar tilt test','종비인대(CFL) 등 외측 인대 안정성 평가','발목을 중립 또는 약간 배측굴곡한 상태에서 뒤꿈치를 잡고 내번 스트레스를 부드럽게 준다.','반대쪽보다 과도한 내번 기울기 또는 외측 인대 부위 통증.','강한 스트레스 금지. 골절 의심 시 시행하지 않는다.'],
  ['Squeeze test','원위 경비인대결합(syndesmosis) 손상 의심 소견','종아리 중간부 경골·비골을 부드럽게 압박한다.','발목 위쪽 원위 경비인대 부위에 통증이 재현됨.','고위 발목 염좌 의심 시 운동 중단 및 의료진 평가.'],
  ['External rotation stress test','원위 경비인대결합 손상 관련 증상','무릎을 굽히고 발목을 중립에 둔 상태에서 발을 바깥으로 아주 부드럽게 회전시킨다.','발목 앞·위쪽 syndesmosis 부위 통증.','전문가 평가 권장. 강제 회전 금지.'],
  ['Thompson test','아킬레스건 완전 파열 의심 소견','엎드려 발을 침대 밖으로 둔 상태에서 종아리 근복을 압박하고 발바닥 굽힘 반응을 관찰한다.','발바닥 굽힘이 나타나지 않거나 반대쪽보다 현저히 감소.','파열 의심 시 즉시 운동 중단·신속한 의료 평가. 자가 반복 검사 금지.'],
  ['Weight-bearing lunge / Knee-to-wall','발목 배측굴곡 가동범위 비교','발뒤꿈치를 바닥에 둔 채 무릎을 벽 쪽으로 이동하고 발끝-벽 거리 또는 정강이 각도를 좌우 비교한다.','좌우 거리·각도 차이 또는 익숙한 제한·통증.','인대 파열 진단검사가 아니라 기능 가동성 평가.']
 ],
 foot:[
  ['Windlass test','족저근막 관련 통증 반응','체중부하 또는 앉은 자세에서 엄지발가락을 위로 젖혀 족저근막을 긴장시킨다.','발뒤꿈치 안쪽 또는 족저근막 경로의 익숙한 통증.','족저근막염을 단독 확진하지 않는다.'],
  ['Mulder test','중족간 신경종 관련 증상 확인','전문가가 중족부를 양옆에서 압박하며 중족골 사이를 촉진한다.','발가락으로 퍼지는 익숙한 저림·화끈거림 또는 클릭감.','강한 압박 금지. 신경종 외 원인과 감별 필요.'],
  ['Tinel sign at tarsal tunnel','후경골신경 자극 소견 확인','내측 복사뼈 뒤쪽 족근관 부위를 가볍게 두드린다.','발바닥으로 퍼지는 익숙한 저림·전기감.','단독 진단 불가. 감각 저하·근력 저하는 의료진 평가.'],
  ['Ottawa ankle/foot rules (referral screen)','발목·중족부 외상 후 영상검사 필요성 선별','외상 후 복사뼈 뒤쪽 가장자리/끝 압통, 주상골·제5중족골 기저부 압통 및 즉시·평가 시 4걸음 체중부하 가능 여부를 확인한다.','규칙의 기준을 충족하면 골절 배제를 위한 의료기관 영상 평가가 필요할 수 있다.','특수검사가 아닌 임상 의사결정 규칙이다. 트레이너가 골절을 배제하지 말고 의료기관으로 의뢰.']
 ]
};
function install(){
 const section=$('aiCoach'),condition=$('rcCondition');
 if(!section||!condition||$('rcSpecialTests'))return;
 const options=regions.map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('');
 const old=Array.from(condition.options).map(o=>o.value);
 regions.forEach(([v,n])=>{if(!old.includes(v)){const o=document.createElement('option');o.value=v;o.textContent=n;condition.appendChild(o);}});
 const panel=document.createElement('div');panel.id='rcSpecialTests';panel.className='panel';
 panel.innerHTML='<h2>3. 관절별 스페셜 테스트 라이브러리</h2><p class="rc-st-note">통증 위치와 증상에 맞는 검사만 선택하세요. 각 검사는 목적·방법·양성 반응·해석 한계를 함께 제공합니다. 모든 검사를 일괄 시행하지 않습니다.</p><div class="formgrid"><div class="field"><label>검사할 신체 부위 / 관절</label><select id="rcTestRegion">'+options+'</select></div><div class="field"><label>통증 위치 / 증상 패턴</label><select id="rcPainPattern"><option value="">부위 선택 후 해당 증상 선택</option></select></div></div><div id="rcTestList" class="rc-test-list"></div><div class="rc-st-note">검사 전후 통증 강도, 좌우 차이, 익숙한 증상 재현 여부를 기록하세요. 양성 하나만으로 질환을 확진하거나 운동 처방을 결정하지 않습니다.</div><div class="rc-st-note"><b>근거·해석 참고</b><br>수근관 증후군은 Phalen/Tinel 단독 검사로 확진·배제하지 말고 병력·감각·근력 및 검증된 임상 기준과 함께 판단합니다. 무릎 인대·반월상연골 검사도 단일 검사보다 병력과 전체 평가를 함께 해석합니다.<br><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11928260/" target="_blank" rel="noopener">AAOS/ASSH 수근관 증후군 진료지침 요약</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/37366626/" target="_blank" rel="noopener">수근관 유발검사 정확도 체계적 문헌고찰</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/27693100/" target="_blank" rel="noopener">무릎 신체검사 정확도 문헌고찰</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/35150292/" target="_blank" rel="noopener">ACL 검사 정확도 메타분석</a></div>';
 const buttons=section.querySelector('.btnrow');if(buttons)buttons.parentNode.insertBefore(panel,buttons);else section.appendChild(panel);
 const style=document.createElement('style');style.textContent='#rcSpecialTests{margin-top:14px}#rcSpecialTests .rc-st-note{font-size:11px;line-height:1.65;color:#657080;margin:8px 0 12px}.rc-test-list{display:grid;gap:9px;margin-top:12px}.rc-test-card{border:1px solid #e3e8ee;border-radius:11px;padding:12px;background:#fff}.rc-test-top{display:flex;justify-content:space-between;gap:10px;align-items:center}.rc-test-top b{font-size:13px}.rc-test-card p{font-size:11px;line-height:1.65;margin:7px 0;color:#3e4855}.rc-test-card p strong{color:#17212b}.rc-test-result{width:150px;flex-shrink:0}.rc-st-recommended{display:inline-block;background:#fff2bd;color:#715b00;border-radius:20px;padding:3px 7px;font-size:10px;margin-left:5px}.rc-test-warning{background:#fff7e8;border-radius:8px;padding:9px;font-size:10px;line-height:1.55;color:#755400;margin-top:8px}@media(max-width:650px){.rc-test-top{align-items:flex-start;flex-direction:column}.rc-test-result{width:100%}}';document.head.appendChild(style);
 const region=$('rcTestRegion'),pattern=$('rcPainPattern'),list=$('rcTestList');
 const patterns={
  cervical:['목 뒤·옆 통증','팔로 뻗치는 통증·저림','두통·목 회전 제한'],
  lumbar:['허리 중앙 통증','엉치·다리 방사통·저림','한쪽 다리 근력·감각 변화'],
  thoracic:['등 중앙·날개뼈 사이 통증','갈비뼈·옆구리 통증','호흡·기침 시 통증'],
  shoulder:['어깨 앞쪽 통증','어깨 바깥쪽·팔 들기 통증','어깨 위쪽(AC 관절) 통증','어깨 뒤쪽 통증','빠질 듯한 불안정감·외상'],
  elbow:['팔꿈치 바깥쪽 통증','팔꿈치 안쪽 통증','약지·새끼손가락 저림'],
  wrist:['엄지·검지·중지 저림/야간 저림','엄지 쪽 손목 통증','새끼손가락 쪽 손목 통증'],
  hip:['서혜부·깊은 고관절 통증','엉덩이 옆쪽 통증','뒤쪽 골반·천장관절 부근 통증','한발 서기·보행 시 골반 흔들림'],
  knee:['무릎 앞쪽·슬개골 주변 통증','무릎 안쪽·바깥쪽 통증','무릎 뒤쪽 통증','잠김·걸림·부종','휘청거림·인대 손상 의심'],
  ankle:['발목 바깥쪽 접질림·불안정','발목 안쪽 통증','발목 위쪽 통증·고위 염좌 의심','뒤꿈치 뒤쪽 통증·아킬레스건'],
  foot:['발뒤꿈치·발바닥 첫발 통증','발가락으로 퍼지는 저림·화끈거림','발바닥·발목 안쪽 저림','발목·발 외상 후 뼈 압통']
 };
 const recommendationMap={
  cervical:{1:[0,1,2],2:[0,1,2]},
  lumbar:{1:[0,1,2,3],2:[0,2]},
  thoracic:{},
  shoulder:{1:[0,1,2,3,4],2:[0,1,2,3,4],3:[7],4:[4,8],5:[6,8]},
  elbow:{0:[0,1,2],1:[3],2:[4]},
  wrist:{0:[0,1,2],1:[3],2:[4]},
  hip:{0:[0,1,2],1:[3,4],2:[3,4],3:[3,4]},
  knee:{0:[6],1:[3],2:[4,5],3:[4,5],4:[0,1,2,3]},
  ankle:{0:[0,1],1:[0,1],2:[2,3],3:[4]},
  foot:{0:[0],1:[1],2:[2],3:[3]}
 };
 function renderList(){
  const r=region.value,arr=tests[r]||[],selected=pattern.selectedIndex-1,preferred=(recommendationMap[r]||{})[selected]||[];
  const order=preferred.length?[...preferred,...arr.map((_,i)=>i).filter(i=>!preferred.includes(i))]:arr.map((_,i)=>i);
  list.innerHTML=order.map(i=>{const t=arr[i],isPreferred=preferred.includes(i);return '<article class="rc-test-card"><div class="rc-test-top"><b>'+esc(t[0])+(isPreferred?' <span class="rc-st-recommended">증상 패턴 권장</span>':'')+'</b><select class="rc-test-result" data-test-index="'+i+'"><option value="미실시">결과: 미실시</option><option value="음성">음성</option><option value="양성">양성</option><option value="불명확">불명확</option></select></div><p><strong>목적</strong> · '+esc(t[1])+'</p><p><strong>검사 방법</strong> · '+esc(t[2])+'</p><p><strong>양성 반응</strong> · '+esc(t[3])+'</p><p><strong>해석·한계</strong> · '+esc(t[4])+'</p></article>';}).join('');
 }
 function render(){
  pattern.innerHTML='<option value="">증상 패턴 선택</option>'+(patterns[region.value]||[]).map(x=>'<option>'+esc(x)+'</option>').join('');
  renderList();
 }
 region.onchange=()=>{render();const c=$('rcCondition');if(c&&Array.from(c.options).some(o=>o.value===region.value))c.value=region.value;};
 condition.onchange=()=>{const map={disc:'lumbar',stenosis:'lumbar',senior:'knee'};const next=map[condition.value]||condition.value;if(tests[next]){region.value=next;render();}};
 pattern.onchange=()=>{const s=$('rcSymptoms');if(s&&pattern.value)s.value=(s.value?s.value+'\n':'')+'통증 위치/패턴: '+pattern.value;};
 render();
 const gen=$('rcGenerate');
 if(gen&&!gen.dataset.specialTestsBound){
  gen.dataset.specialTestsBound='1';
  gen.addEventListener('click',()=>{
   const regionName=regions.find(x=>x[0]===region.value)?.[1]||region.value;
   const chosen=Array.from(list.querySelectorAll('[data-test-index]')).filter(x=>x.value!=='미실시');
   const records=chosen.map(x=>{const t=(tests[region.value]||[])[+x.dataset.testIndex];return regionName+' / '+t[0]+': '+x.value;});
   const findings=$('rcFindings');if(findings){const marker='[스페셜 테스트 기록]';const prior=findings.value.split(marker)[0].trim();findings.value=prior+(records.length?(prior?'\n':'')+marker+'\n'+records.join('\n'):'');}
  },true);
 }
}
const observer=new MutationObserver(install);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{install();observer.observe(document.body,{childList:true,subtree:true});});
else {install();observer.observe(document.body,{childList:true,subtree:true});}
})();

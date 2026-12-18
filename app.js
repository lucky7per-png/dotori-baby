const LINKS = {
  momPregnancy: "https://www.gov.kr/portal/onestopSvc/fertility",
  govMain: "https://www.gov.kr/",
  nhis: "https://www.nhis.or.kr/nhis/policy/wbhada13900m01.do",
  voucher: "https://www.voucher.go.kr/card/how.do?p_sn=54",
  bebeform: "https://bebeform.co.kr/kookminhappycard",
  bepang: "https://bebe-box.co.kr/",
  miztalktalk: "https://www.miztalktalk.com/",
  nhisApply: "https://www.nhis.or.kr/nhis/minwon/retrievePregOnlnAply.do",
  ehealth: "https://www.e-health.go.kr/gh/caSrvcGud/selectParSupGudInfo.do?appFlg=05&menuId=200005",
  bokjiro: "https://www.bokjiro.go.kr/",
  korail: "https://www.korail.com/ticket/discountSystem/KTX",
  momKorailGov: "https://www.gov.kr/portal/service/serviceInfo/B55145700016",
  happyBirth: "https://www.gov.kr/portal/service/serviceInfo/174000000029",
  postInsurance: "https://epostlife.go.kr/",
  seongnamHealth: "https://www.seongnam.go.kr/health/1002096/11385/contents.do",
  seongnam: "https://www.seongnam.go.kr/",
  birthGuide: "https://www.scourt.go.kr/nm/min_17/min_17_3/min_17_3b/index.html",
  cheilHospital: "https://www.bundangcheil.com/",
  bundangChaMom: "https://bundangwoman.chamc.co.kr/obstetrics/postpartumCare.cha",
  kdca: "https://www.kdca.go.kr/",
  moel: "https://www.moel.go.kr/"
};

const ITEMS = [
 {id:"wo5check", week:5, cat:"hospital", owner:"공동", title:"아기집 확인, 임신 확인서 발급", prep:"산부인과 방문", tip:"5~6주 방문 권장. 임신확인서 스캔본을 폰과 PC에 저장하면 신청할 때 편합니다.", links:[{label:"분당제일여성병원 홈페이지",url:LINKS.cheilHospital,phone:"031-725-8500"}]},
 {id:"wo5vit", week:5, cat:"hospital", owner:"아내", title:"필수 영양제 확인", prep:"엽산, 비타민D 등 영양제 구매", tip:"기존에 먹던 약이 있으면 끊기 전에 주치의와 상담하세요.", links:[]},
 {id:"wo5work", week:5, cat:"work", owner:"아내", title:"임신기 근로시간 단축 신청 준비", prep:"회사 HR 문의", tip:"임신 후 12주 이내 또는 32주 이후, 하루 2시간 단축을 신청할 수 있습니다. 간호사 교대근무에 어떻게 적용되는지 HR에 확인하세요.", links:[{label:"고용노동부",url:LINKS.moel,phone:"1350"}]},
 {id:"wo6health", week:6, cat:"support", owner:"아내", title:"보건소 임산부 등록", prep:"주소지 관할 중원구보건소 방문, 임신확인서 지참", tip:"엽산제·산모수첩·임산부 뱃지 등을 받을 수 있습니다. 철분제는 16주 이후 5개월분입니다.", links:[{label:"e보건소 안내",url:LINKS.ehealth},{label:"성남시 보건소",url:LINKS.seongnamHealth}]},
 {id:"wo6card", week:6, cat:"support", owner:"아내", title:"국민행복카드 발급 + 진료비 바우처 등록", prep:"1) 베팡·베베폼·미즈톡톡 혜택 비교 2) 카드 신청·수령 3) 건강보험공단 온라인으로 바우처 등록", tip:"단태아 100만 원. 카드만 만들면 진료비를 쓸 수 없고, 바우처 등록까지 해야 합니다. 이미 카드가 있으면 새로 만들지 말고 바우처만 등록하세요. 정부24를 거치면 6~7일 더 걸릴 수 있어, 진료비 등록은 공단·카드사 경로가 빠릅니다. 사은품 조건은 직전 6개월 카드 이력 없음 + 일반결제 실적(바우처 결제 제외) + 응모 버튼이 붙는 경우가 많습니다.", links:[{label:"공단 온라인 신청",url:LINKS.nhisApply},{label:"베베폼 비교",url:LINKS.bebeform},{label:"베팡 비교",url:LINKS.bepang},{label:"미즈톡톡 비교",url:LINKS.miztalktalk}]},
 {id:"wo6mom", week:6, cat:"support", owner:"아내", title:"맘편한 임신 신청", prep:"정부24 온라인 또는 보건소·주민센터 방문", tip:"엽산·철분, 산모수첩, 국민행복카드, 맘편한 코레일 등을 한 번에 안내받고 신청할 수 있습니다. 서비스마다 신청 시기가 다릅니다.", links:[{label:"정부24 맘편한 임신",url:LINKS.momPregnancy}]},
 {id:"wo6korail", week:6, cat:"support", owner:"공동", title:"맘편한 코레일 등록 확인", prep:"코레일 회원가입 후 임산부 등록", tip:"임산부와 동행 1명까지 일반열차 40% 할인, KTX 특실은 일반실 가격으로 이용할 수 있습니다. 출산예정일 후 1년까지 적용됩니다.", links:[{label:"코레일 맘편한 KTX",url:LINKS.korail},{label:"정부24 안내",url:LINKS.momKorailGov}]},
 {id:"wo6post", week:6, dueWeek:22, cat:"insurance", owner:"아내", title:"우체국 대한민국 엄마보험 가입", prep:"우체국 창구 또는 우체국보험 홈페이지", tip:"무료 공익보험입니다. 민간 태아보험과 별개로 가입할 수 있고, 산모 특약은 임신 22주 이내에 들어야 합니다. 임신확인서와 신분증을 준비하세요.", links:[{label:"우체국보험",url:LINKS.postInsurance,phone:"1599-0100"}]},
 {id:"wo6fetal", week:6, cat:"insurance", owner:"공동", title:"민간 태아보험 상담 시작 (우체국 보험과 별개)", prep:"보험사 2~3곳 상담·비교, 시험관 임신 가입 가능 여부 확인", tip:"우체국 엄마보험은 무료지만 보장이 작습니다. 민간 태아보험은 보장이 넓은 대신 심사가 있고, 11~13주 검사 결과 전에 상담을 마치는 게 유리합니다.", links:[]},
 {id:"wo7heart", week:7, cat:"hospital", owner:"공동", title:"난황·심장소리 확인", prep:"병원 방문", tip:"날짜는 시험관 병원 일정이 우선입니다. 일반 표와 다를 수 있습니다.", links:[]},
 {id:"wo7delivery", week:7, cat:"place", owner:"공동", title:"분만 병원 선정 상담", prep:"현재 다니고 있는 병원에서 분만 상담, 필요하면 다른 후보 비교", tip:"담당 선생님 일정, 응급·신생아 대응, 제왕절개 가능 여부를 진료 때 확인하세요.", links:[]},
 {id:"wo7jori", week:7, cat:"place", owner:"공동", title:"산후조리원 투어·예약 시작", prep:"전화 또는 온라인 예약", tip:"인기 있는 곳은 임신 초기에 마감될 수 있습니다. 예약금과 무료 취소 기한을 꼭 확인하세요.", links:[{label:"분당차 산후조리원",url:LINKS.bundangChaMom}]},
 {id:"wo8tests", week:8, cat:"hospital", owner:"아내", title:"산전검사 진행", prep:"산부인과 방문", tip:"혈액·소변검사, 풍진·간염·매독·HIV 등 기본검사를 합니다. 시험관 병원에서 한 검사는 결과지를 가져가 중복을 피하세요.", links:[]},
 {id:"wo11fetal", week:11, cat:"insurance", owner:"공동", title:"민간 태아보험 가입 마무리 (우체국 보험과 별개)", prep:"보험사 상담 및 비교, 12주 전에 목표", tip:"우체국 엄마보험과 중복 가입할 수 있습니다. 검사 결과 이상 시 가입이 거절되거나 조건이 나빠질 수 있으니, 시험관 임신 심사 기준을 먼저 확인하세요.", links:[]},
 {id:"wo12nt", week:12, cat:"hospital", owner:"아내", title:"1차 기형아 검사", prep:"산부인과 방문", tip:"목덜미 투명대 초음파와 피검사를 합니다. NIPT·융모막·양수검사는 주치의와 상담 후 선택하세요.", links:[]},
 {id:"wo16iron", week:16, cat:"support", owner:"아내", title:"철분제 수령 시기 챙기기", prep:"보건소 방문 또는 e보건소 확인", tip:"철분제는 임신 16주 이상, 최대 5개월분 지원입니다. 시기를 놓치면 소급이 안 될 수 있습니다.", links:[{label:"e보건소 안내",url:LINKS.ehealth}]},
 {id:"wo20ultra", week:20, cat:"hospital", owner:"아내", title:"임신중기 정밀초음파", prep:"산부인과 방문", tip:"20~24주 사이에 태아 장기와 태반 위치 등을 확인합니다.", links:[]},
 {id:"wo20jori", week:20, cat:"place", owner:"공동", title:"산후조리원 예약 확정", prep:"후보 비교 후 예약금·취소 조건 확인", tip:"투어 사진보다 실제 방, 식사, 신생아 돌봄 인력과 야간 대응을 확인하세요.", links:[{label:"분당차 산후조리원",url:LINKS.bundangChaMom}]},
 {id:"wo24diabetes", week:24, cat:"hospital", owner:"아내", title:"임신성 당뇨 검사", prep:"산부인과 방문", tip:"24~28주 사이에 검사합니다. 결과에 따라 식단·운동 상담이 필요할 수 있습니다.", links:[]},
 {id:"wo27whoop", week:27, cat:"hospital", owner:"공동", title:"백일해 예방접종 확인", prep:"주치의와 접종 시기 상담", tip:"보통 임신 27~36주 사이 접종을 권합니다. 두 부모 접종 여부도 주치의에게 확인하세요.", links:[{label:"질병관리청",url:LINKS.kdca}]},
 {id:"wo32work", week:32, cat:"work", owner:"아내", title:"임신기 근로시간 단축 다시 신청", prep:"회사 HR 문의", tip:"32주 이후부터 다시 하루 2시간 단축을 신청할 수 있습니다.", links:[{label:"고용노동부",url:LINKS.moel,phone:"1350"}]},
 {id:"wo36milk", week:36, cat:"hospital", owner:"아내", title:"막달 검사 준비", prep:"산부인과 방문", tip:"36주 이후에는 검진 간격이 짧아집니다. 분만병원 연락처와 입원 가방을 챙기세요.", links:[]},
 {id:"adminbirth", week:40, cat:"admin", owner:"남편", title:"아빠 친생자 출생신고", prep:"출생증명서, 부 신분증, 모 인적사항, 모 혼인관계증명서 준비", tip:"출생 후 1개월 이내 신고합니다. 아빠가 신고하면 인지의 효력이 생깁니다. 출산 전에 중원구청에 필요 서류만 확인해 두세요.", links:[{label:"법원 출생신고 안내",url:LINKS.birthGuide}]},
 {id:"adminhappy", week:40, cat:"admin", owner:"공동", title:"행복출산 원스톱 신청", prep:"정부24 또는 주소지 행정복지센터", tip:"출생신고와 함께 신청하면 지원금 신청을 놓치기 어렵습니다. 부모급여·아동기본수당 등 2027년 새 제도 확정공고를 확인하세요.", links:[{label:"정부24 행복출산",url:LINKS.happyBirth},{label:"복지로",url:LINKS.bokjiro}]},
 {id:"adminseongnam", week:40, cat:"admin", owner:"공동", title:"성남시 출산장려금 신청", prep:"주소지 동 행정복지센터", tip:"첫째 30만 원. 출산일 기준 부 또는 모가 성남에 180일 이전부터 주민등록·실거주여야 하고, 부족하면 180일 경과 후 신청할 수 있습니다.", links:[{label:"성남시청",url:LINKS.seongnam,phone:"031-729-2916"}]},
 {id:"adminbabyhealth", week:40, cat:"admin", owner:"공동", title:"아기 건강보험·주민등록 확인", prep:"출생신고 후 주민등록번호 발급 확인", tip:"아기 진료와 보험 가입 전에 주민등록번호가 필요합니다. 부모 중 건강보험 가입자 기준으로 피부양자 등록 절차를 확인하세요.", links:[{label:"복지로",url:LINKS.bokjiro}]}
];

const LINK_CARDS = [
 {title:"맘편한 임신", amount:"정부24 한 번에 신청", desc:"엽산·철분, 산모수첩, 국민행복카드, 맘편한 코레일 등을 안내받아 신청합니다.", url:LINKS.momPregnancy, btn:"정부24 열기"},
 {title:"국민행복카드 진료비", amount:"단태아 100만 원 포인트", desc:"베팡·베베폼·미즈톡톡에서 혜택을 비교해 카드를 발급받고, 건강보험공단 온라인으로 진료비 바우처를 등록하세요. 정부24 경유보다 공단·카드사 등록이 빠릅니다.", url:LINKS.nhis, btn:"건강보험 안내"},
 {title:"보건소 임산부 등록", amount:"엽산 ~12주 · 철분 16주~", desc:"중원구보건소에 등록하고 시기별 영양제를 챙깁니다.", url:LINKS.ehealth, btn:"e보건소 열기"},
 {title:"맘편한 코레일", amount:"일반열차 40% 할인", desc:"임산부와 동행 1명까지 적용됩니다. 코레일 회원 등록이 필요합니다.", url:LINKS.korail, btn:"코레일 열기"},
 {title:"우체국 엄마보험", amount:"무료 공익보험", desc:"민간 태아보험과 별개입니다. 산모 특약은 22주 이내 가입을 확인하세요.", url:LINKS.postInsurance, btn:"우체국보험 열기"},
 {title:"성남 출산장려금", amount:"첫째 30만 원", desc:"출산 후 동 행정복지센터에서 신청합니다. 180일 거주 조건을 확인하세요.", url:LINKS.seongnamHealth, btn:"성남시 안내"}
];

const PLACES = [
 {id:"place-cheil", name:"분당제일여성병원", desc:"성남 분당구 서현동 · 현재 다니고 있는 병원입니다. 분만 상담 가능 여부와 선생님 일정을 확인하세요.", url:LINKS.cheilHospital, phone:"031-725-8500", btn:"병원 홈페이지"},
 {id:"place-cha", name:"분당차여성병원·산후조리원", desc:"성남 분당구 · 분만과 산후조리원을 함께 알아볼 수 있는 후보입니다. 가격과 예약금을 전화로 확인하세요.", url:LINKS.bundangChaMom, phone:"031-780-2998", btn:"산후조리원 안내"},
 {id:"place-custom", name:"우리 동네 후보 직접 적기", desc:"집에서 가까운 병원이나 조리원을 새로 적어 비교하세요.", url:LINKS.seongnam, phone:"", btn:"성남시청 열기"}
];

const KEY = "baby-checklist-v1";
let settings = {transfer:"2026-11-30", edd:"2027-08-18"};
let state = {};
let personalMemos = [];
let notes = [];
try {
  const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
  if (saved.settings) settings = {...settings, ...saved.settings};
  if (saved.state) state = saved.state;
  if (Array.isArray(saved.personal)) personalMemos = saved.personal;
  if (Array.isArray(saved.notes)) notes = saved.notes;
} catch(e) {}
let currentCat = "all";
let currentShopCat = "전체";
function thisMonthKey(){ const n=new Date(); return `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}`; }
let currentMonth = thisMonthKey();
const MONTHS = [];
(function(){ const labels=["12월","1월","2월","3월","4월","5월","6월","7월","8월"];
  const keys=["2026-12","2027-01","2027-02","2027-03","2027-04","2027-05","2027-06","2027-07","2027-08"];
  keys.forEach((k,i)=>MONTHS.push({key:k, label:(k.startsWith("2026")?"2026년 ":"2027년 ")+labels[i]}));
  MONTHS.push({key:"after", label:"출산 후"});
})();

const $ = s => document.querySelector(s);
const fmt = d => d.toLocaleDateString("ko-KR",{year:"numeric",month:"long",day:"numeric",weekday:"short"});
function lmpDate(){ const t = new Date(settings.transfer+"T00:00:00"); return new Date(t.getFullYear(),t.getMonth(),t.getDate()-19); }
function eddFromCalc(){ const l=lmpDate(); return new Date(l.getFullYear(),l.getMonth(),l.getDate()+280); }
function weekDate(week){ const l=lmpDate(); return new Date(l.getFullYear(),l.getMonth(),l.getDate()+week*7); }
function todayWeek(){ const now=new Date(); const l=lmpDate(); const diff=Math.floor((strip(now)-strip(l))/86400000); return {weeks:Math.floor(diff/7), days:diff%7, total:diff}; }
function strip(d){ return new Date(d.getFullYear(),d.getMonth(),d.getDate()); }
function isoLocal(d){ const p=n=>String(n).padStart(2,"0"); return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`; }
function save(){ localStorage.setItem(KEY, JSON.stringify({settings,state,personal:personalMemos,notes})); scheduleSync(); }
function persistPersonal(){ localStorage.setItem(KEY, JSON.stringify({settings,state,personal:personalMemos,notes})); scheduleSync(); }

let syncCode = "";
try { syncCode = localStorage.getItem("dotori-sync-code") || "dotori-i8lq4y"; } catch(e) { syncCode = "dotori-i8lq4y"; }
let suppressSync = false;
let syncTimer = null;
let lastServerUpdatedAt = 0;
function syncHeaders(){ return syncCode ? {"x-sync-code":syncCode} : {}; }
async function pushToServer(){
  if(!syncCode) return false;
  try{
    const res = await fetch("/api/state",{method:"PUT",headers:{"Content-Type":"application/json",...syncHeaders()},body:JSON.stringify({settings,state,personal:personalMemos,notes})});
    if(res.ok){ const j=await res.json(); lastServerUpdatedAt=j.updatedAt||lastServerUpdatedAt; return true; }
  }catch(e){}
  return false;
}
function scheduleSync(){
  if(suppressSync || !syncCode) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(()=>{ pushToServer(); }, 800);
}
async function pullFromServer(){
  if(!syncCode) return "none";
  if(document.activeElement && document.activeElement.tagName==="TEXTAREA") return "skip";
  try{
    const res = await fetch("/api/state",{headers:syncHeaders()});
    if(res.status===404) return "empty";
    if(res.status===401) return "badcode";
    if(!res.ok) return "none";
    const data = await res.json();
    if(data.updatedAt && data.updatedAt>lastServerUpdatedAt){
      suppressSync = true;
      if(data.state) state = data.state;
      if(Array.isArray(data.personal)) personalMemos = data.personal;
      if(Array.isArray(data.notes)) notes = data.notes;
      if(data.settings) settings = {...settings, ...data.settings};
      lastServerUpdatedAt = data.updatedAt;
      localStorage.setItem(KEY, JSON.stringify({settings,state,personal:personalMemos,notes}));
      renderAll();
      suppressSync = false;
      return "loaded";
    }
    if(data.updatedAt) lastServerUpdatedAt = data.updatedAt;
    return "uptodate";
  }catch(e){ return "none"; }
}
function itemState(id){ return state[id] || {done:false, owner:"공동", date:"", memo:""}; }
function setState(id,patch){ state[id] = {...itemState(id), ...patch}; save(); }

function renderHeader(){
  const tw = todayWeek();
  const edd = settings.edd ? new Date(settings.edd+"T00:00:00") : eddFromCalc();
  const dday = Math.round((strip(edd)-strip(new Date()))/86400000);
  $("#statWeek").textContent = tw.total < 0 ? "아직 이식 전" : `${tw.weeks}주 ${tw.days}일`;
  $("#statWeekSub").textContent = tw.total < 0 ? "" : `${fmt(lmpDate())} 기준`;
  $("#statEdd").textContent = fmt(edd);
  $("#statDday").textContent = dday >= 0 ? `출산까지 D-${dday}일` : `D+${Math.abs(dday)}일`;
  const now = new Date();
  const wd = now.toLocaleDateString("en-US",{weekday:"short"}).toUpperCase();
  const pad = n => String(n).padStart(2,"0");
  const calD = document.getElementById("calDate");
  if(calD) calD.textContent = `${now.getFullYear()}/${pad(now.getMonth()+1)}/${pad(now.getDate())} (${wd})`;
  const calB = document.getElementById("calBubble");
  if(calB) calB.textContent = tw.total < 0 ? "도토리를 만나러 가는 중!" : `도토리 오늘부터 임신 ${tw.weeks}주 ${tw.days}일!`;
  const calDd = document.getElementById("calDday");
  if(calDd) calDd.textContent = dday >= 0 ? dday : 0;
  const calDc = document.getElementById("calDayCount");
  if(calDc){
    const month = Math.floor(tw.weeks/4)+1;
    calDc.innerHTML = tw.total < 0 ? "이식일 기준" : `${tw.total+1}일째<br>${month}개월 (${tw.weeks}주 ${tw.days}일)`;
  }
  const visibleItems = ITEMS.filter(i=>!itemState(i.id).deleted);
  const done = visibleItems.filter(i=>itemState(i.id).done).length;
  const pct = visibleItems.length ? Math.round(done/visibleItems.length*100) : 0;
  $("#statProgress").textContent = pct+"%";
  $("#progressBar").style.width = pct+"%";
  $("#transferDate").value = settings.transfer;
  $("#eddDate").value = settings.edd;
  $("#thisWeekLabel").textContent = `${tw.weeks}주 일정`;
}

function linkButtons(links){
  if(!links || !links.length) return "";
  const btns = links.map(l=>{
    const phone = l.phone ? ` <a class="btn light" href="tel:${l.phone.replace(/[^0-9]/g,'')}">전화 ${l.phone}</a>` : "";
    return `<a class="btn" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>${phone}`;
  }).join("");
  return `<div class="links">${btns}</div>`;
}

function isThisWeek(item){
  const tw=todayWeek();
  if(item.week===tw.weeks) return true;
  if(item.week===40) return tw.weeks>=39;
  return false;
}

function renderThisWeek(){
  const list = ITEMS.filter(i=>isThisWeek(i) && !itemState(i.id).deleted);
  const el = $("#thisWeekList");
  if(!list.length){ el.innerHTML = `<p class="small">이번 주에 따로 표시된 할 일이 없습니다. 아래 전체 체크리스트에서 다음 일정을 확인하세요.</p>`; return; }
  el.innerHTML = list.map(i=>{
    const s=itemState(i.id);
    return `<div class="mini-item ${s.done?'done':''}"><span><b>${i.title}</b> <span class="small">· ${fmt(weekDate(i.week))}</span></span><span>${s.done?'완료':'진행 전'}</span></div>`;
  }).join("");
}

function catName(cat){
  return {hospital:"병원 검사",support:"정부·보건소 신청",work:"직장",insurance:"보험",place:"분만병원·조리원",admin:"출산 후 행정"}[cat]||cat;
}

function renderList(){
  const q = $("#searchBox").value.trim().toLowerCase();
  const filtered = ITEMS.filter(i=>{
    if(currentCat!=="all" && i.cat!==currentCat) return false;
    if(itemState(i.id).deleted) return false;
    if(monthKeyOf(i)!==currentMonth) return false;
    if(q && !(i.title+" "+i.prep+" "+i.tip).toLowerCase().includes(q)) return false;
    return true;
  });
  $("#emptyMsg").hidden = filtered.length>0;
  $("#checkList").innerHTML = filtered.map(i=>{
    const s=itemState(i.id);
    const dueLabel = i.dueWeek ? ` · 마감 ${i.dueWeek}주 (${fmt(weekDate(i.dueWeek))})` : "";
    return `<article class="card ${s.done?'done':''}" data-id="${i.id}">
      <div class="card-top"><span class="when">${i.week===40?"출산 후":i.week+"주"} · ${fmt(weekDate(i.week))}${dueLabel}</span><span class="cat">${catName(i.cat)}</span></div>
      <h3>${i.title}</h3>
      <p><b>준비물/방법:</b> ${i.prep}</p>
      <p class="tip"><b>팁:</b> ${i.tip}</p>
      ${linkButtons(i.links)}
      <div class="controls">
        <label class="checkline"><input type="checkbox" data-act="done" ${s.done?'checked':''}> 완료했어요</label>
      </div>
      <textarea class="memo" data-act="memo" placeholder="메모: 병원 이름, 전화 상담 결과, 예약금 등">${s.memo.replace(/</g,"&lt;")}</textarea>
      <div class="links"><button type="button" class="btn light" data-memosave="${i.id}">저장</button><button type="button" class="btn light" data-delitem="${i.id}">삭제</button></div>
    </article>`;
  }).join("");
}

const FLOW = [
 {item:"wo5check", title:"임신확인서 발급받기", desc:"분당제일여성병원에서 임신확인서를 받아 폰에 저장해 두세요. 아래 혜택은 이 서류로 신청합니다.", links:[{label:"분당제일여성병원",url:LINKS.cheilHospital,phone:"031-725-8500"}]},
 {item:"wo6health", title:"보건소 임산부 등록", desc:"임신확인서를 들고 중원구보건소에 등록하면 엽산·산모수첩·임산부 뱃지를 받을 수 있습니다.", links:[{label:"e보건소 안내",url:LINKS.ehealth}]},
 {item:"wo6mom", title:"맘편한 임신 신청", desc:"정부24에서 엽산·철분 시기, 산모수첩, 국민행복카드, 맘편한 코레일을 한 번에 안내받아 신청합니다.", links:[{label:"정부24 맘편한 임신",url:LINKS.momPregnancy}]},
 {item:"wo6card", title:"국민행복카드 발급 + 진료비 바우처 등록", desc:"베팡\u00b7베베폼\u00b7미즈톡톡에서 혜택을 비교해 카드를 발급받은 뒤, 건강보험공단 온라인으로 진료비 바우처를 등록하면 100만 원 포인트가 들어옵니다.", links:[{label:"공단 온라인 신청",url:LINKS.nhisApply},{label:"베베폼 비교",url:LINKS.bebeform},{label:"베팡 비교",url:LINKS.bepang}]},
 {item:"wo6post", title:"우체국 엄마보험 가입", desc:"무료 공익보험입니다. 임신확인서로 가입하고, 산모 특약은 임신 22주 이내에 확인하세요.", links:[{label:"우체국보험",url:LINKS.postInsurance,phone:"1599-0100"}]},
 {item:"wo11fetal", title:"민간 태아보험 가입", desc:"우체국 엄마보험과 별개로 가입하는 보험입니다. 보험사 2~3곳을 비교해 12주 전에 가입을 마무리하세요.", links:[]},
 {item:"wo6korail", title:"맘편한 코레일 등록", desc:"코레일 회원으로 임산부 등록을 마치면 일반열차 40% 할인과 KTX 특실 혜택을 받을 수 있습니다.", links:[{label:"코레일 맘편한 KTX",url:LINKS.korail}]}
];

function renderFlow(){
  const certDone = itemState("wo5check").done;
  $("#benefitFlow").innerHTML = FLOW.map((s,idx)=>{
    const st = itemState(s.item);
    const isCert = idx===0;
    const locked = !isCert && !certDone && !st.done;
    const badge = st.done ? "완료했어요" : locked ? "임신확인서 발급 후 가능" : isCert ? "첫 단계 · 서류 받기" : "지금 신청 가능";
    const cls = st.done ? "done" : (!locked ? "ready" : "locked");
    return `<li class="flow-step ${cls}">
      <span class="dot">${st.done ? "✓" : idx+1}</span>
      <div><h3>${s.title}</h3><p>${s.desc}</p><span class="flow-badge">${badge}</span></div>
      <div class="flow-actions">${linkButtons(s.links)}
        <label class="flow-check"><input type="checkbox" data-flow="${s.item}" ${st.done?"checked":""}> 완료</label>
      </div>
    </li>`;
  }).join("");
}

function monthKeyOf(item){
  if(item.week>=40) return "after";
  const d=weekDate(item.week);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
}
function renderMonthTabs(){
  const el=document.getElementById("monthTabs"); if(!el) return;
  el.innerHTML = MONTHS.map(m=>`<button data-month="${m.key}" class="${m.key===currentMonth?'active':''}">${m.label}</button>`).join("");
  const cur = MONTHS.find(m=>m.key===currentMonth);
  const mt=document.getElementById("monthTitle");
  if(mt) mt.textContent = cur ? cur.label+" 할 일" : "";
}
let selectedDateKey = "";
function fmtKeyDate(key){
  const d = new Date(key+"T00:00:00");
  return isNaN(d) ? key : d.toLocaleDateString("ko-KR",{year:"numeric",month:"long",day:"numeric",weekday:"short"});
}
function renderDayMemos(){
  const titleEl = document.getElementById("dayMemoTitle");
  const listEl = document.getElementById("dayMemoList");
  if(titleEl) titleEl.textContent = selectedDateKey ? `${fmtKeyDate(selectedDateKey)} 메모` : "날짜를 눌러 메모 추가";
  if(!listEl) return;
  const mine = personalMemos.filter(m=>m.date===selectedDateKey);
  if(!selectedDateKey){ listEl.innerHTML = ""; return; }
  if(!mine.length){ listEl.innerHTML = `<p class="small">이 날짜에 메모가 없습니다. 위에 내용을 쓰고 저장하세요.</p>`; return; }
  listEl.innerHTML = mine.map(m=>`<div class="daymemo-item"><div><b>${String(m.title||"메모").replace(/</g,"&lt;")}</b><p>${String(m.text||"").replace(/</g,"&lt;")}</p></div><button type="button" class="btn light" data-delpersonal="${m.id}">삭제</button></div>`).join("");
}
function selectDate(key){
  selectedDateKey = key;
  renderCalendar();
  renderDayMemos();
}
function renderCalendar(){
  const cal=document.getElementById("monthCal"); if(!cal) return;
  const bn=document.getElementById("birthNote"); if(bn) bn.hidden = currentMonth!=="after";
  if(currentMonth==="after"){ cal.innerHTML = `<p class="small" style="padding:8px 2px">출산 후 행정은 태어난 뒤 1개월 안에 하는 일들이 모여 있습니다. 아래에서 준비물을 확인하세요.</p>`; return; }
  const [y,mo] = currentMonth.split("-").map(Number);
  const first = new Date(y,mo-1,1);
  const startDay = first.getDay();
  const daysInMonth = new Date(y,mo,0).getDate();
  const edd = settings.edd ? strip(new Date(settings.edd+"T00:00:00")) : null;
  const taskDays = new Set(ITEMS.filter(i=>monthKeyOf(i)===currentMonth).map(i=>weekDate(i.week).getDate()));
  const personalDays = new Set(personalMemos.filter(m=>String(m.date).startsWith(currentMonth)).map(m=>Number(String(m.date).slice(8,10))));
  const today = strip(new Date());
  let html = ["일","월","화","수","목","금","토"].map(d=>`<div class="cal-dow">${d}</div>`).join("");
  for(let i=0;i<startDay;i++) html += `<div class="cal-empty"></div>`;
  for(let d=1; d<=daysInMonth; d++){
    const cur = new Date(y,mo-1,d);
    const key = `${y}-${String(mo).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    const cls = ["cal-day", strip(cur).getTime()===today.getTime()?"today":"", edd && strip(cur).getTime()===edd.getTime()?"edd":"", key===selectedDateKey?"selected":""].join(" ").trim();
    const star = edd && strip(cur).getTime()===edd.getTime() ? `<span class="cal-star-mark">★ 예정일</span>` : "";
    const dot = (taskDays.has(d) || personalDays.has(d)) ? `<span class="cal-dot"></span>` : "";
    html += `<button type="button" class="${cls}" data-caldate="${key}"><b>${d}</b>${dot}${star}</button>`;
  }
  cal.innerHTML = html;
}
function renderShopTabs(){
  const el=document.getElementById("shopTabs"); if(!el || typeof SHOP_CATS==="undefined") return;
  el.innerHTML = SHOP_CATS.map(c=>`<button data-shopcat="${c}" class="${c===currentShopCat?'active':''}">${c}</button>`).join("");
}
function renderShop(){
  const listEl=document.getElementById("shopList"); if(!listEl || typeof SHOP_ITEMS==="undefined") return;
  const q=(document.getElementById("shopSearch")?.value||"").trim().toLowerCase();
  const dgOnly=document.getElementById("shopDgOnly")?.checked;
  const filtered = SHOP_ITEMS.map((s,idx)=>({...s,idx})).filter(s=>{
    if(currentShopCat!=="전체" && s.cat!==currentShopCat) return false;
    if(dgOnly && !/추천/.test(s.dg||"")) return false;
    if(q && !`${s.n} ${s.p} ${s.tip} ${s.cat}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const countEl=document.getElementById("shopCount");
  if(countEl) countEl.textContent = `전체 ${SHOP_ITEMS.length}개 중 ${filtered.length}개가 보입니다. 상태는 우리 집 기준으로 고르세요(첨부 목록의 현황은 참고였습니다).`;
  const emptyEl=document.getElementById("shopEmpty"); if(emptyEl) emptyEl.hidden = filtered.length>0;
  const opts=["","아직 안 삼","구매예정","구매완료","선물·물려받음","당근에서 사기","필요 없음"];
  listEl.innerHTML = filtered.map(s=>{
    const st=itemState("shop-"+s.idx);
    const selOpts = opts.map(o=>`<option value="${o}" ${st.owner===o?"selected":""}>${o||"우리 현황 선택"}</option>`).join("");
    return `<article class="card shop-card">
      <div class="card-top"><span class="when">${s.cat}</span><span class="cat">${s.dg?("당근: "+s.dg):""}</span></div>
      <h3>${s.n}</h3>
      ${s.p?`<p><b>제품 참고:</b> ${s.p}</p>`:""}
      <div class="shop-meta">
        <span>추천 수량 <b>${s.r||"-"}</b></span>
        ${s.price?`<span>가격 참고 <b>${s.price}</b></span>`:""}
        ${s.buy?`<span>구매 경로 <b>${s.buy}</b></span>`:""}
      </div>
      ${s.tip?`<p class="tip">${s.tip}</p>`:""}
      <div class="controls"><span class="small">우리 현황</span>
        <select data-shop-status="${s.idx}" aria-label="우리 현황">${selOpts}</select></div>
      <textarea class="memo" data-shop-memo="${s.idx}" placeholder="메모: 산 곳, 가격, 당근에서 산 날짜">${(st.memo||"").replace(/</g,"&lt;")}</textarea>
      <div><button type="button" class="btn light" data-shopmemosave="${s.idx}">저장</button></div>
    </article>`;
  }).join("");
}

let editingNoteId = null;
function renderNotes(){
  const listEl = document.getElementById("noteList");
  if(!listEl) return;
  const emptyEl = document.getElementById("noteEmpty");
  const sorted = [...notes].sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
  if(emptyEl) emptyEl.hidden = sorted.length>0;
  listEl.innerHTML = sorted.map(n=>`<article class="card">
    <div class="card-top"><h3>${String(n.title||"메모").replace(/</g,"&lt;")}</h3><span class="cat">${n.updatedAt?new Date(n.updatedAt).toLocaleDateString("ko-KR",{month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"}):""}</span></div>
    <p style="white-space:pre-wrap">${String(n.text||"").replace(/</g,"&lt;")}</p>
    <div class="links">
      <button type="button" class="btn light" data-editnote="${n.id}">수정</button>
      <button type="button" class="btn light" data-deletenote="${n.id}">삭제</button>
    </div>
  </article>`).join("");
}
let currentBabyCat = "전체";
function renderBabyTabs(){
  const el=document.getElementById("babyTabs");
  if(!el || typeof BABY_ITEMS==="undefined") return;
  const cats=["전체",...new Set(BABY_ITEMS.map(i=>i.cat))];
  el.innerHTML = cats.map(c=>`<button data-babycat="${c}" class="${c===currentBabyCat?'active':''}">${c}</button>`).join("");
}
function renderBabyItems(){
  const listEl=document.getElementById("babyList");
  if(!listEl || typeof BABY_ITEMS==="undefined") return;
  const q=(document.getElementById("babySearch")?.value||"").trim().toLowerCase();
  const filtered = BABY_ITEMS.map((s,idx)=>({...s,idx})).filter(s=>{
    if(currentBabyCat!=="전체" && s.cat!==currentBabyCat) return false;
    if(q && !`${s.n} ${s.p} ${s.note} ${s.after} ${s.cat}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const countEl=document.getElementById("babyCount");
  if(countEl) countEl.textContent = `전체 ${BABY_ITEMS.length}개 중 ${filtered.length}개가 보입니다. 금액은 엑셀에 적어둔 참고 금액입니다.`;
  const emptyEl=document.getElementById("babyEmpty"); if(emptyEl) emptyEl.hidden = filtered.length>0;
  const opts=["","아직 안 삼","구매예정","구매완료","선물·물려받음","당근에서 사기","필요 없음"];
  listEl.innerHTML = filtered.map(s=>{
    const st=itemState("baby-"+s.idx);
    const selOpts = opts.map(o=>`<option value="${o}" ${st.owner===o?"selected":""}>${o||"우리 현황 선택"}</option>`).join("");
    const tipParts = [];
    if(s.note) tipParts.push(s.note);
    if(s.after) tipParts.push("출산 후 생각: "+s.after);
    return `<article class="card">
      <div class="card-top"><span class="when">${s.cat}</span>${s.price?`<span class="cat">${s.price}원</span>`:""}</div>
      <h3>${s.n}</h3>
      ${s.p?`<p><b>브랜드/제품:</b> ${s.p}</p>`:""}
      ${tipParts.length?`<p class="tip">${tipParts.join(" ")}</p>`:""}
      <div class="controls"><span class="small">우리 현황</span>
        <select data-babystatus="${s.idx}" aria-label="우리 현황">${selOpts}</select></div>
      <textarea class="memo" data-babymemo="${s.idx}" placeholder="메모: 산 곳, 가격, 당근에서 산 날짜">${(st.memo||"").replace(/</g,"&lt;")}</textarea>
      <div><button type="button" class="btn light" data-babymemosave="${s.idx}">저장</button></div>
    </article>`;
  }).join("");
}

function renderLinks(){
  $("#linkCards").innerHTML = LINK_CARDS.map(c=>`
    <div class="link-card"><h3>${c.title}</h3><p class="amount">${c.amount}</p><p>${c.desc}</p>
    <a class="btn" href="${c.url}" target="_blank" rel="noopener noreferrer">${c.btn} ↗</a></div>`).join("");
}

function renderPlaces(){
  const gridEl = document.getElementById("placeGrid");
  if(!gridEl) return;
  gridEl.innerHTML = PLACES.map(p=>{
    const s=itemState(p.id);
    const phone = p.phone ? `<a class="btn light" href="tel:${p.phone.replace(/[^0-9]/g,'')}">전화 ${p.phone}</a>`:"";
    return `<div class="place-card"><h3>${p.name}</h3><p>${p.desc}</p>
      <div class="links"><a class="btn" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.btn} ↗</a>${phone}</div>
      <p style="margin-top:12px"><label class="checkline"><input type="checkbox" data-place-done="${p.id}" ${s.done?'checked':''}> 상담했어요</label></p>
      <textarea class="memo" data-place-memo="${p.id}" placeholder="메모: 가격, 예약금, 취소 조건, 상담 날짜">${s.memo.replace(/</g,"&lt;")}</textarea>
      <div style="margin-top:8px"><button type="button" class="btn light" data-placememosave="${p.id}">저장</button></div></div>`;
  }).join("");
}

function renderAll(){ renderHeader(); renderThisWeek(); renderFlow(); renderMonthTabs(); renderCalendar(); renderDayMemos(); renderList(); renderLinks(); renderPlaces(); renderShopTabs(); renderShop(); renderBabyTabs(); renderBabyItems(); renderNotes(); }

document.addEventListener("change", e=>{
  if(e.target.dataset.shopStatus!==undefined && e.target.dataset.shopStatus!==""){ setState("shop-"+e.target.dataset.shopStatus,{owner:e.target.value}); return; }
  if(e.target.dataset.babystatus!==undefined && e.target.dataset.babystatus!==""){ setState("baby-"+e.target.dataset.babystatus,{owner:e.target.value}); return; }
  if(e.target.id==="shopDgOnly"){ renderShop(); return; }
  if(e.target.dataset.flow){ setState(e.target.dataset.flow,{done:e.target.checked}); renderAll(); return; }
  const card = e.target.closest("[data-id]");
  if(card){
    const id=card.dataset.id, act=e.target.dataset.act;
    if(act==="done") setState(id,{done:e.target.checked});
    if(act==="owner") setState(id,{owner:e.target.value});
    if(act==="date") setState(id,{date:e.target.value});
    renderAll(); return;
  }
  if(e.target.dataset.placeDone){ setState(e.target.dataset.placeDone,{done:e.target.checked}); renderHeader(); }
  if(e.target.id==="transferDate"){ settings.transfer=e.target.value; settings.edd=isoLocal(eddFromCalc()); save(); renderAll(); }
  if(e.target.id==="eddDate"){ settings.edd=e.target.value; save(); renderAll(); }
});
document.addEventListener("input", e=>{
  const card = e.target.closest("[data-id]");
  if(card && e.target.dataset.act==="memo"){ setState(card.dataset.id,{memo:e.target.value}); return; }
  if(e.target.dataset.placeMemo){ setState(e.target.dataset.placeMemo,{memo:e.target.value}); return; }
  if(e.target.dataset.shopMemo!==undefined && e.target.dataset.shopMemo!==""){ setState("shop-"+e.target.dataset.shopMemo,{memo:e.target.value}); return; }
  if(e.target.id==="searchBox") renderList();
  if(e.target.id==="shopSearch") renderShop();
  if(e.target.id==="babySearch") renderBabyItems();
  if(e.target.dataset.babymemo!==undefined && e.target.dataset.babymemo!==""){ setState("baby-"+e.target.dataset.babymemo,{memo:e.target.value}); return; }
});
$("#tabs").addEventListener("click", e=>{
  const btn=e.target.closest("button[data-cat]"); if(!btn) return;
  currentCat=btn.dataset.cat;
  document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("active", b===btn));
  renderList();
});
window.addEventListener("pageshow", (e)=>{
  if(!e.persisted) return;
  document.querySelectorAll(".view-btn").forEach(b=>b.classList.toggle("active", b.dataset.view==="main"));
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active", v.id==="view-main"));
});
document.querySelectorAll(".view-btn").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    document.querySelectorAll(".view-btn").forEach(b=>b.classList.toggle("active", b===btn));
    document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active", v.id==="view-"+btn.dataset.view));
    window.scrollTo({top:0, behavior:"smooth"});
  });
});
document.getElementById("monthTabs")?.addEventListener("click", e=>{
  const btn=e.target.closest("button[data-month]"); if(!btn) return;
  currentMonth=btn.dataset.month;
  renderMonthTabs(); renderCalendar(); renderList();
});
document.getElementById("shopTabs")?.addEventListener("click", e=>{
  const btn=e.target.closest("button[data-shopcat]"); if(!btn) return;
  currentShopCat=btn.dataset.shopcat;
  renderShopTabs(); renderShop();
});
document.getElementById("babyTabs")?.addEventListener("click", e=>{
  const btn=e.target.closest("button[data-babycat]"); if(!btn) return;
  currentBabyCat=btn.dataset.babycat;
  renderBabyTabs(); renderBabyItems();
});
document.getElementById("monthCal")?.addEventListener("click", (e)=>{
  const btn = e.target.closest("[data-caldate]");
  if(btn) selectDate(btn.dataset.caldate);
});
document.getElementById("dayMemoSave")?.addEventListener("click", async ()=>{
  if(!selectedDateKey){ toast("먼저 캘린더 날짜를 눌러주세요."); return; }
  const nameEl = document.getElementById("dayMemoName");
  const textEl = document.getElementById("dayMemoText");
  const title = (nameEl?.value||"").trim();
  const text = (textEl?.value||"").trim();
  if(!title && !text){ toast("메모 내용을 입력하세요."); return; }
  personalMemos.push({id:Date.now(), date:selectedDateKey, title:title||"메모", text});
  persistPersonal();
  if(nameEl) nameEl.value = "";
  if(textEl) textEl.value = "";
  renderCalendar(); renderDayMemos();
  if(syncCode){ const ok = await pushToServer(); toast(ok ? "저장됨 ✓" : "저장 실패 (다시 눌러주세요)"); }
  else toast("이 날짜에 저장됨 (이 기기에만)");
});
document.getElementById("noteSave")?.addEventListener("click", async ()=>{
  const titleEl = document.getElementById("noteTitle");
  const textEl = document.getElementById("noteText");
  const title = (titleEl?.value||"").trim();
  const text = (textEl?.value||"").trim();
  if(!title && !text){ toast("메모 내용을 입력하세요."); return; }
  const now = Date.now();
  if(editingNoteId){
    const n = notes.find(x=>x.id===editingNoteId);
    if(n){ n.title = title||"메모"; n.text = text; n.updatedAt = now; }
  } else {
    notes.unshift({id:now, title:title||"메모", text, updatedAt:now});
    editingNoteId = now;
  }
  persistPersonal();
  renderNotes();
  editingNoteId = null;
  if(titleEl) titleEl.value = "";
  if(textEl) textEl.value = "";
  if(syncCode){ const ok = await pushToServer(); toast(ok ? "저장됨 ✓" : "저장 실패 (다시 눌러주세요)"); }
  else toast("이 기기에만 저장됨");
});
document.getElementById("noteNew")?.addEventListener("click", ()=>{
  editingNoteId = null;
  const titleEl = document.getElementById("noteTitle");
  const textEl = document.getElementById("noteText");
  if(titleEl) titleEl.value = "";
  if(textEl) textEl.value = "";
  titleEl?.focus();
});
document.addEventListener("click", async (e)=>{
  const delItemBtn = e.target.closest("[data-delitem]");
  if(delItemBtn){
    if(!confirm("이 항목을 지울까요?")) return;
    setState(delItemBtn.dataset.delitem,{deleted:true});
    renderAll();
    if(syncCode) await pushToServer();
    toast("항목을 지웠어요.");
    return;
  }
  const editBtn = e.target.closest("[data-editnote]");
  if(editBtn){
    const n = notes.find(x=>x.id===Number(editBtn.dataset.editnote));
    if(n){
      editingNoteId = n.id;
      const titleEl = document.getElementById("noteTitle");
      const textEl = document.getElementById("noteText");
      if(titleEl) titleEl.value = n.title||"";
      if(textEl) textEl.value = n.text||"";
      textEl?.scrollIntoView({behavior:"smooth", block:"center"});
    }
    return;
  }
  const delNoteBtn = e.target.closest("[data-deletenote]");
  if(delNoteBtn){
    const id = Number(delNoteBtn.dataset.deletenote);
    notes = notes.filter(x=>x.id!==id);
    if(editingNoteId===id) editingNoteId = null;
    persistPersonal();
    renderNotes();
    if(syncCode) await pushToServer();
    toast("메모를 지웠어요.");
    return;
  }
  const delBtn = e.target.closest("[data-delpersonal]");
  if(delBtn){
    const id = Number(delBtn.dataset.delpersonal);
    personalMemos = personalMemos.filter(m=>m.id!==id);
    persistPersonal();
    renderCalendar(); renderDayMemos();
    if(syncCode) await pushToServer();
    toast("메모를 지웠어요.");
    return;
  }
  const saveBtn = e.target.closest("[data-memosave],[data-shopmemosave],[data-placememosave],[data-babymemosave]");
  if(saveBtn){
    const card = saveBtn.closest("article, .place-card");
    const ta = card ? card.querySelector("textarea") : null;
    const val = ta ? ta.value : "";
    let id = null;
    if(saveBtn.dataset.memosave) id = saveBtn.dataset.memosave;
    if(saveBtn.dataset.shopmemosave) id = "shop-"+saveBtn.dataset.shopmemosave;
    if(saveBtn.dataset.placememosave) id = saveBtn.dataset.placememosave;
    if(saveBtn.dataset.babymemosave) id = "baby-"+saveBtn.dataset.babymemosave;
    if(id) setState(id,{memo:val});
    const old = saveBtn.textContent;
    saveBtn.textContent = "저장 중…";
    let done = false;
    if(syncCode){ done = await pushToServer(); }
    saveBtn.textContent = syncCode ? (done ? "저장됨 ✓" : "저장 실패 (다시 눌러주세요)") : "이 기기에만 저장됨";
    setTimeout(()=>{ saveBtn.textContent = old; }, 1800);
    return;
  }
  if(e.target.id==="syncConnectBtn"){
    const input = document.getElementById("syncCodeInput");
    const status = document.getElementById("syncStatus");
    syncCode = (input?.value||"").trim();
    try{ localStorage.setItem("dotori-sync-code", syncCode); }catch(err){}
    if(!syncCode){ if(status) status.textContent="코드를 입력하세요."; return; }
    if(status) status.textContent="연결 중…";
    lastServerUpdatedAt = 0;
    const r = await pullFromServer();
    if(r==="badcode"){ if(status) status.textContent="코드가 맞지 않아요."; return; }
    if(r==="empty"){
      const ok = await pushToServer();
      if(status) status.textContent = ok ? "연결됨 · 이 기기 내용을 공유 공간에 올렸어요." : "연결 실패. 다시 눌러주세요.";
      return;
    }
    if(status) status.textContent = "연결됨 · 최신 내용을 불러왔어요.";
  }
});


function toast(msg){
  const t=document.getElementById("toast"); if(!t) return;
  t.textContent=msg; t.hidden=false;
  clearTimeout(t._h); t._h=setTimeout(()=>{t.hidden=true;},2200);
}
async function makeCardImageFile(dateText, bubbleText, ddayText){
  try{
    const img = new Image(); img.src = "baby-womb.jpg"; await img.decode();
    const c = document.createElement("canvas"); c.width = c.height = 1080;
    const x = c.getContext("2d");
    const side = Math.min(img.width, img.height);
    x.drawImage(img, (img.width-side)/2, (img.height-side)/2, side, side, 0, 0, 1080, 1080);
    x.fillStyle = "rgba(255,253,248,0.94)"; x.fillRect(0, 872, 1080, 208);
    x.fillStyle = "#6b4a35"; x.textAlign = "center";
    x.font = "700 40px sans-serif"; x.fillText(dateText, 540, 80);
    x.font = "700 44px sans-serif"; x.fillText(bubbleText, 540, 930);
    x.font = "400 38px sans-serif"; x.fillStyle = "#8d7a68"; x.fillText(ddayText, 540, 1000);
    return await new Promise(res=>c.toBlob(b=>res(b?new File([b],"dotori-dday.png",{type:"image/png"}):null),"image/png"));
  }catch(e){ return null; }
}
async function shareCard(){
  const tw = todayWeek();
  const edd = settings.edd ? strip(new Date(settings.edd+"T00:00:00")) : eddFromCalc();
  const dday = Math.round((strip(edd)-strip(new Date()))/86400000);
  const text = tw.total<0 ? "도토리를 만나러 가는 중!" : `도토리 오늘부터 임신 ${tw.weeks}주 ${tw.days}일! 태어나기까지 ${dday}일 남았어요.`;
  const url = location.href.split("#")[0];
  const KAKAO_JS_KEY = "";
  if(KAKAO_JS_KEY && window.Kakao && !window.Kakao.isInitialized()){ try{ window.Kakao.init(KAKAO_JS_KEY); }catch(e){} }
  if(window.Kakao && window.Kakao.isInitialized()){
    try{
      window.Kakao.Link.sendDefault({objectType:"feed", content:{title:"도토리 D-day", description:text, imageUrl:location.origin+"/baby-womb.jpg", link:{mobileWebUrl:url, webUrl:url}}});
      return;
    }catch(e){}
  }
  try{
    const dateText = document.getElementById("calDate")?.textContent || "";
    const file = await makeCardImageFile(dateText, text.split(" 태어나기까지")[0], `태어나기까지 앞으로 ${dday}일`);
    if(file && navigator.canShare && navigator.canShare({files:[file]})){
      await navigator.share({files:[file], title:"도토리 D-day", text});
      return;
    }
  }catch(e){ if(e && e.name==="AbortError") return; }
  if(navigator.share){
    try{ await navigator.share({title:"도토리 D-day", text, url}); return; }
    catch(e){ if(e && e.name==="AbortError") return; }
  }
  try{ await navigator.clipboard.writeText(text+" "+url); toast("링크를 복사했어요. 카톡에 붙여넣어 보내세요."); }
  catch(e){ toast("이 브라우저는 공유를 지원하지 않아요."); }
}
document.getElementById("shareBtn")?.addEventListener("click", shareCard);

if(!settings.edd){ settings.edd=isoLocal(eddFromCalc()); }
renderAll();
const syncInputEl = document.getElementById("syncCodeInput");
if(syncInputEl && syncCode) syncInputEl.value = syncCode;
const syncStatusEl = document.getElementById("syncStatus");
if(syncStatusEl && syncCode) syncStatusEl.textContent = "공유 연결됨";
if(syncCode) pullFromServer();
setInterval(()=>{ renderHeader(); renderThisWeek(); pullFromServer(); }, 30000);

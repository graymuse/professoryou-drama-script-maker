const OPTIONS={
  kind:[["food","먹는 것"],["goods","쓰는 물건"],["service","받는 서비스"]],
  genre:[["sida","참교육 사이다"],["twist","반전 코미디"],["promo","가게 홍보 드라마"]],
  owner:[["sly","능청스러운"],["blunt","무뚝뚝한"],["chatty","수다쟁이"]],
  villain:[["scalper","싹쓸이 되팔이 업자"],["gapjil","갑질 손님"],["review","별점 협박꾼"],["landlord","건물주 조카"]],
  team:[["grandma","단골 할머니"],["uncle","동네 아저씨"],["parttime","알바생"],["rider","배달 기사"]],
  twist:[["army","전직 특전사"],["detective","전직 강력계 형사"],["customs","전직 세관 직원"],["judo","전직 유도 국가대표"]]
};
const state={kind:"food",genre:"sida",owner:"sly",villain:"scalper",team:"grandma",twist:"army"};
let seed=0;

const KIND={
  food:{pick:"{p}을 잔뜩 고른다.",ask:"사장님, 다섯 개 사면 하나 더 줘요?",give:"사장이 웃으며 {p}을 하나 더 봉투에 넣는다.",haggle:"다섯 개면 내가 손해인데… 에이, 하나 더!",try:"돈을 내고 {p}을 한입 먹는다",show:"{p}을 카메라 앞에 들어 보인다",deal:"오늘만 하나 더!"},
  goods:{pick:"{p}을 잔뜩 고른다.",ask:"사장님, 다섯 개 사면 하나 더 줘요?",give:"사장이 웃으며 {p}을 하나 더 봉투에 넣는다.",haggle:"다섯 개면 내가 손해인데… 에이, 하나 더!",try:"돈을 내고 {p}을 직접 써 본다",show:"{p}을 카메라 앞에 들어 보인다",deal:"오늘만 하나 더!"},
  service:{pick:"{p} 예약표에 이름을 쓴다.",ask:"사장님, 다섯 번 끊으면 한 번 더 해 줘요?",give:"사장이 웃으며 쿠폰에 도장을 하나 더 찍어 준다.",haggle:"다섯 번이면 내가 손해인데… 에이, 한 번 더!",try:"돈을 내고 {p}을 받아 본다",show:"{p}을 받은 손님을 카메라 앞으로 데려온다",deal:"오늘만 한 번 더!"}
};
const TEAM={
  grandma:{who:"할머니",role:"가게 단골 할머니 세 명",names:["순자","말숙","옥분"],age:"70대 여자",look:"꽃무늬 조끼에 장바구니",young:"할머니들은 빠져요.",reply:["할머니? 나 아직 언니 소리 들어!","할머니 아니고 이 가게 단골이야!"]},
  uncle:{who:"아저씨",role:"가게 단골 동네 아저씨 세 명",names:["만복","덕구","춘배"],age:"60대 남자",look:"등산 조끼에 모자",young:"아저씨들은 빠져요.",reply:["아저씨? 나 아직 오빠 소리 들어!","이 동네 삼십 년 살았어."]},
  parttime:{who:"알바생",role:"가게 알바생 세 명",names:["하늘","지우","도윤"],age:"20대",look:"가게 앞치마",young:"알바는 빠져.",reply:["알바도 오늘은 정직원이에요.","시급에 이거 포함 안 됐는데요?"]},
  rider:{who:"배달 기사",role:"가게 단골 배달 기사 세 명",names:["철민","동수","영태"],age:"30대 남자",look:"헬멧과 배달 조끼",young:"배달은 저리 가요.",reply:["배달은 빨라, 신고도 빨라.","콜 받았어. 당신 퇴장 콜."]}
};
const TWIST={
  army:{label:"전직 특전사",squad:"특전사 출신 경호단",outfit:"검은 정장과 선글라스",hint:"무거운 상자 다섯 개를 한 손으로 번쩍 든다.",hintLine:"이 정도는 운동도 안 돼.",check:"줄 선 손님 가방을 하나씩 확인한다",checkLine:"한 줄로! 가방 열어요.",catchLine:"물건 내려놔."},
  detective:{label:"전직 강력계 형사",squad:"강력계 출신 수사대",outfit:"트렌치코트와 선글라스",hint:"나쁜 사람의 신발 자국을 보고 단번에 알아챈다.",hintLine:"이 신발, 어제 뒷골목에서 봤어.",check:"수첩을 들고 손님 얼굴을 하나씩 확인한다",checkLine:"얼굴 한 번만 봅시다.",catchLine:"현행범이네. 내려놔."},
  customs:{label:"전직 세관 직원",squad:"세관 출신 검문단",outfit:"남색 제복 조끼와 선글라스",hint:"돈다발을 한 장씩 넘겨 보다가 멈춘다.",hintLine:"이거 위조지폐야. 촉감부터 달라.",check:"돋보기로 가방과 물건을 꼼꼼히 확인한다",checkLine:"신고할 물건 있어요?",catchLine:"압수. 내려놔."},
  judo:{label:"전직 유도 국가대표",squad:"국가대표 출신 경호단",outfit:"하얀 도복 위에 정장 재킷",hint:"달려드는 부하를 가볍게 뒤로 넘겨 매트 같은 쌀 포대 위에 눕힌다.",hintLine:"허리 조심해요.",check:"줄 선 손님들을 팔짱 끼고 지켜본다",checkLine:"새치기하면 한판이에요.",catchLine:"한판. 내려놔."}
};
const VILLAIN={
  scalper:{name:"큰손 업자",look:"번쩍이는 양복에 금목걸이, 선글라스",why:"{p}을 싹쓸이해 비싸게 되팔려고 온",enter:["저 {p}, 다른 데서 열 배 값에 팔린다.","이 동네 {p}, 내가 다 가져간다."],demand:"이 가게 {p}, 전부 내가 산다.",demandAct:"돈가방을 진열대에 툭 내려놓는다.",deed:"줄 선 손님들을 밀치고 새치기해 돈도 안 내고 {p}을 쓸어 담는다.",deedComplain:"줄 서요, 줄!",back:"모자와 마스크로 얼굴을 가리고 다시 줄에 끼어든다.",backLine:"다른 데 가서 열 배로 팔려고요."},
  gapjil:{name:"갑질 손님",look:"명품 가방을 든 화려한 차림",why:"다 먹고 공짜로 받아 내려고 온",enter:["나 이 동네 큰손이야.","사장 나오라 그래."],demand:"단골이니까 오늘은 공짜로 줘.",demandAct:"계산대에 팔꿈치를 턱 올리고 사장을 내려다본다.",deed:"{p}을 다 먹고 나서 맛없다며 환불해 달라고 소리친다.",deedComplain:"다 드셨잖아요!",back:"선글라스를 쓰고 모르는 척 다시 줄에 선다.",backLine:"이번엔 진짜 맛만 볼게요."},
  review:{name:"별점 협박꾼",look:"휴대폰 두 대를 든 깔끔한 차림",why:"별점 1점 리뷰로 겁줘서 공짜를 얻으려고 온",enter:["리뷰 하나면 이 가게 끝나요.","별점 몇 점 받고 싶어요?"],demand:"공짜로 주면 별 다섯 개.",demandAct:"휴대폰 카메라를 사장 얼굴에 들이댄다.",deed:"멀쩡한 {p}에 머리카락을 몰래 올려놓고 사진을 찍는다.",deedComplain:"방금 올리는 거 봤어요!",back:"모자를 눌러쓰고 다시 휴대폰을 들이댄다.",backLine:"리뷰 쓰러 온 거예요."},
  landlord:{name:"건물주 조카",look:"자동차 열쇠를 돌리는 정장 차림",why:"가게를 내쫓고 자기 가게를 차리려고 온",enter:["여기 곧 내 가게 된다.","다음 달부터 월세 두 배."],demand:"이 자리, 오늘까지 비워요.",demandAct:"서류 봉투를 진열대에 툭 내려놓는다.",deed:"가게 앞에 박스를 잔뜩 쌓아 손님들이 못 들어오게 막는다.",deedComplain:"길 막지 마요!",back:"이번엔 부동산 서류를 들고 다시 찾아온다.",backLine:"계약서 다시 쓰러 왔어요."}
};
const OWNER={
  sly:{tone:"늘 능청스럽고 장난기 많은",haggle:["이러다 나 집에 걸어가요. 그래도 드려요!","단골한테 지는 게 남는 거예요!"],retort:["단골들 줄 서는 재미는요?","돈은 많은데 줄은 못 서요?"]},
  blunt:{tone:"말수 적고 무뚝뚝하지만 속정 깊은",haggle:["...단골이니까요.","안 돼요. ...그래도 드려요."],retort:["줄 서요.","안 팔아요."]},
  chatty:{tone:"말이 많고 목소리 큰",haggle:["어머 그걸 어떻게 알았어? 오늘만이에요!","손님, 이건 비밀인데요 오늘만이에요!"],retort:["아이고 우리 단골들은 어떡하라고!","돈으로 단골이 사져요?"]}
};
const GENRE={
  sida:{title:"참교육은 나이가 없다",end1:"가게 앞이 술렁인다.",lastHook:"멀리서 {v} 일행이 새로운 사람들을 데리고 걸어온다. (3화에 계속)"},
  twist:{title:"단골의 정체",end1:"아무도 예상 못 한 손님들이 온다.",lastHook:"사장이 조용히 묻는다. \"근데 진짜 정체가 뭐예요?\" 세 사람이 동시에 웃는다. (3화에 계속)"},
  promo:{title:"{s} 지킴이",end1:"{s} 앞에 줄이 더 길어졌다.",lastHook:"손님들이 {p}을 들고 사진을 찍으며 줄을 선다. (3화에 계속)"}
};

function pick(a,i){return a[(i+seed)%a.length]}
function josa(word,a,b){const c=word.charCodeAt(word.length-1);if(c<0xac00||c>0xd7a3)return word+a;return word+(((c-0xac00)%28)?a:b)}
function val(id,fb){const v=document.getElementById(id).value.trim();return v||fb}

function customs(){
  const tv=val("cGenre","우리 가게를 지켜라");
  const g={title:tv,end1:"가게 앞이 술렁인다.",lastHook:"멀리서 {v} 일행이 새로운 사람들을 데리고 걸어온다. (3화에 계속)"};
  const ow={tone:val("cOwner","정 많고 솔직한"),haggle:["오늘만이에요, 하나 더!","단골은 하나 더 드려야죠!"],retort:["우리 단골들은 어떡하라고요?","줄은 서셔야죠."]};
  const vn=val("cVName","진상 손님");
  const vl={name:vn,look:"눈에 띄는 화려한 차림",why:val("cVWhy","가게를 마음대로 휘두르려고")+" 온",enter:["오늘 이 가게, 내 마음대로 한다.","여기 사장 어디 있어?"],demand:"비켜요. 이 가게 내가 접수한다.",demandAct:"거들먹거리며 가게 안으로 들어온다.",deed:val("cVDeed","줄 선 손님들을 밀치고 새치기한다").replace(/[.。]$/,"")+".",deedComplain:"그만해요!",back:"모자를 눌러쓰고 다시 나타난다.",backLine:"이번엔 그냥 손님이에요."};
  const who=val("cTWho","가게 단골 세 명");
  let names=val("cTNames","").split(/[,，、\s]+/).filter(Boolean);
  if(names.length<3) names=["미숙","정희","영자"];
  const t={who,role:who,names:names.slice(0,3),age:"",look:val("cTLook","평범한 동네 차림"),young:"다들 빠져요.",reply:["우리가 이 가게 단골이야!","우리 없이는 이 가게 안 돌아가."]};
  const lab=val("cWLabel","전직 경호원");
  const tw={label:lab,squad:lab.replace(/^전직\s*/,"")+" 출신 경호단",outfit:val("cWOutfit","검은 정장과 선글라스"),hint:val("cWHint","아무렇지 않게 묵직한 상자를 번쩍 든다").replace(/[.。]$/,"")+".",hintLine:"이 정도는 기본이지.",check:"줄 선 손님들을 꼼꼼히 살핀다",checkLine:"한 줄로 서요.",catchLine:"거기까지. 내려놔."};
  return {g,ow,vl,t,tw};
}

function build(){
  const C=customs(),K=KIND[state.kind];
  const t=state.team==="custom"?C.t:TEAM[state.team],tw=state.twist==="custom"?C.tw:TWIST[state.twist],vl=state.villain==="custom"?C.vl:VILLAIN[state.villain],ow=state.owner==="custom"?C.ow:OWNER[state.owner],g=state.genre==="custom"?C.g:GENRE[state.genre];
  const shopType=val("shopType","가게"),shopName=val("shopName","우리 가게"),p=val("product","상품"),boast=val("boast","");
  const S=shopName+" "+shopType;
  const f=s=>s.replaceAll("{p}을",josa(p,"을","를")).replaceAll("{p}",p).replaceAll("{s}",S).replaceAll("{v}",vl.name);
  const [a,b,c]=t.names;
  const lines=[];let n=0;
  const scene=(place,act,...talk)=>{n++;lines.push(`장면 ${n}. ${place}`);lines.push(act);talk.forEach(x=>lines.push(x));lines.push("");};
  const I=x=>josa(x,"이","가"),E=x=>josa(x,"을","를"),W=x=>josa(x,"과","와");
  const title=f(g.title);
  lines.push(`${title} — 1화·2화 대본`,"");
  lines.push("등장인물");
  lines.push(`- 사장 (40대) — ${S} 사장. ${ow.tone} 성격. 가게 앞치마.`);
  lines.push(`- ${a}·${b}·${c}${t.age?` (${t.age})`:""} — ${t.role}. 평소엔 ${t.look}. 알고 보니 ${tw.label}. 2화부터는 ${tw.outfit}.`);
  lines.push(`- ${vl.name} (50대 남자) — ${vl.look}. ${f(vl.why)} 사람.`);
  lines.push(`- 부하 두 명 — 회색 후드티의 덩치 큰 남자들.`);
  lines.push(`- 손님들 — 가게 앞에 줄을 선 동네 손님들.`,"");
  lines.push(`1화 — ${E(p)} 지켜라`,"");
  n=0;
  scene(`${S} 앞, 낮`,`손님들이 줄을 서 있다. 검은 차에서 ${W(vl.name)} 부하 두 명이 내린다.`,`${vl.name}: ${f(pick(vl.enter,0))}`);
  scene(`${S} 안`,`${I(a)} ${f(K.pick)}`,`${a}: ${K.ask}`);
  scene(`${S} 안, 계산대`,f(K.give),`사장: ${state.owner==="sly"&&seed%2===0?K.haggle:f(pick(ow.haggle,0))}`);
  scene(`${S} 앞`,`${I(vl.name)} ${vl.demandAct}`,`${vl.name}: ${f(vl.demand)}`);
  scene(`${S} 앞`,`사장이 팔짱을 끼고 ${E(vl.name)} 쳐다본다.`,`사장: ${pick(ow.retort,0)}`);
  scene(`${S} 앞 줄`,`부하들이 ${f(vl.deed)}`,`손님: ${vl.deedComplain}`);
  scene(`${S} 안`,`부하가 단골 세 명 앞을 막아선다.`,`부하: ${t.young}`);
  scene(`${S} 안`,`${I(b)} 부하를 위아래로 훑어본다.`,`${b}: ${pick(t.reply,0)}`);
  scene(`${S} 안`,`${I(c)} ${tw.hint}`,`${c}: ${tw.hintLine}`);
  scene(`${S} 안`,`단골 세 명이 순식간에 부하들의 손목을 포장 끈으로 묶는다. 때리는 장면 없이 코믹하게. ${I(a)} ${vl.name} 앞을 막아선다.`,`${a}: ${tw.catchLine}`);
  scene(`${S} 앞`,`${W(vl.name)} 부하들이 허둥지둥 도망간다. 손님들이 박수를 친다.`,`${b}: 동네 단톡방에 올렸다.`);
  scene(`다음 날 아침, ${S} 앞`,`${f(g.end1)} ${tw.outfit} 차림의 ${a}·${b}·${I(c)} 나란히 걸어온다. 사장이 입을 벌린다.`);
  const ep1=n;
  lines.push(`2화 — ${tw.squad} 출근`,"");
  n=0;
  scene(`${S} 앞, 아침`,`${a}·${b}·${I(c)} ${tw.outfit} 차림으로 한 줄로 선다.`,`${a}: 우린 ${tw.squad}.`);
  scene(`${S} 앞 줄`,`손님들이 길게 줄을 선다. ${I(b)} ${tw.check}.`,`${b}: ${tw.checkLine}`);
  scene(`${S} 앞 줄`,`줄 선 손님이 웃으며 옆 사람에게 속삭인다.`,`손님: 공항보다 빡세네.`);
  scene(`${S} 앞 줄`,`${I(vl.name)} ${vl.back} ${I(c)} 단번에 알아본다.`,`${c}: 어제 그 사람이네.`);
  scene(`${S} 앞`,`${I(vl.name)} 머쓱하게 웃는다.`,`${vl.name}: ${vl.backLine}`);
  scene(`${S} 앞`,`${I(a)} 선글라스를 살짝 내리며 줄 맨 끝을 가리킨다.`,`${a}: 제값 내고 줄 서요.`);
  scene(`${S} 앞`,`${I(vl.name)} 결국 줄을 서서 ${f(K.try)}. 화면 가득 ${p} 클로즈업${boast?` — ${boast}`:""}. 눈이 커지며 엄지를 든다.`,`${vl.name}: 이건… 줄 설 만하네.`);
  scene(`${S} 앞`,`사장이 ${f(K.show)}. 뒤로 긴 줄과 ${tw.squad}.`,`사장: ${tw.squad.split(" ").pop()}도 반한 ${p}! ${K.deal}`);
  scene(`${S} 앞`,f(g.lastHook));
  const ep2=n;
  const text=lines.join("\n").replace(/\n{3,}/g,"\n\n").trim();
  return {text,count:ep1+ep2};
}

function render(){
  const r=build();
  const pre=document.getElementById("script");
  pre.textContent=r.text;
  document.getElementById("ticket").hidden=false;
  document.getElementById("nScenes").textContent=r.count;
  document.getElementById("nChars").textContent=r.text.length.toLocaleString();
}

for(const [k,list] of Object.entries(OPTIONS)){
  const box=document.querySelector(`[data-k="${k}"]`);
  const cbox=document.querySelector(`[data-c="${k}"]`);
  (k==="kind"?list:[...list,["custom","✏️ 직접 쓰기"]]).forEach(([v,lab])=>{
    const bt=document.createElement("button");bt.className="opt"+(v==="custom"?" mine":"");bt.textContent=lab;bt.type="button";
    bt.setAttribute("aria-pressed",state[k]===v);
    bt.onclick=()=>{state[k]=v;box.querySelectorAll(".opt").forEach(x=>x.setAttribute("aria-pressed",x===bt));if(cbox)cbox.hidden=v!=="custom";if(v==="custom"&&cbox)cbox.querySelector("input").focus();};
    box.appendChild(bt);
  });
}
document.getElementById("go").onclick=()=>{seed=0;render();};
document.getElementById("again").onclick=()=>{seed++;render();};
document.getElementById("copy").onclick=async()=>{
  const pre=document.getElementById("script");
  if(pre.querySelector(".empty")){render();}
  const txt=pre.textContent;
  const toast=document.getElementById("toast");
  try{await navigator.clipboard.writeText(txt);toast.textContent="복사했어요";}
  catch(e){const r=document.createRange();r.selectNodeContents(pre);const s=getSelection();s.removeAllRanges();s.addRange(r);toast.textContent="선택했어요. Ctrl+C로 복사하세요";}
  toast.classList.add("on");setTimeout(()=>toast.classList.remove("on"),1800);
};

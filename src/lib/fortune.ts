import {Solar} from "lunar-javascript";
const stems="甲乙丙丁戊己庚辛壬癸", branches="子丑寅卯辰巳午未申酉戌亥";
const animals="쥐 소 호랑이 토끼 용 뱀 말 양 원숭이 닭 개 돼지".split(" ");
const animalsEn="Rat Ox Tiger Rabbit Dragon Snake Horse Goat Monkey Rooster Dog Pig".split(" ");
export const cycle=Array.from({length:60},(_,i)=>stems[i%10]+branches[i%12]);
export function pillars(date:string,time=""){
 const [y,m,d]=date.split("-").map(Number),[h,i]=(time||"12:00").split(":").map(Number);
 const a=Solar.fromYmdHms(y,m,d,h,i,0).getLunar().getEightChar();
 return [a.getYear(),a.getMonth(),a.getDay(),...(time?[a.getTime()]:[])];
}
export const iso=(n:number)=>new Date(n*86400000).toISOString().slice(0,10);
const element=(p:string)=>Math.floor(stems.indexOf(p[0])/2);
const branch=(p:string)=>branches.indexOf(p[1]);
export function label(p:string,en:boolean){
 if(!p)return "—";
 return en?p+" · "+animalsEn[branch(p)]:"갑을병정무기경신임계"[stems.indexOf(p[0])]+"자축인묘진사오미신유술해"[branch(p)]+" "+p;
}
export const zodiac=(p:string,en:boolean)=>en?animalsEn[branch(p)]:animals[branch(p)];
export function inspect(profile:string[],n:number,en=false){
 const t=(k:string,e:string)=>en?e:k;
 const [year,month,day]=pillars(iso(n)),me=profile[2];
 const group=(element(day)-element(me)+5)%5;
 const god=2*group+Math.abs(stems.indexOf(day[0])-stems.indexOf(me[0]))%2;
 const name=t("비견 겁재 식신 상관 편재 정재 편관 정관 편인 정인","Peer Rival Creator Challenger Opportunity Steward Pressure Duty Intuition Learning").split(" ")[god];
 const el=t("목 화 토 금 수","Wood Fire Earth Metal Water").split(" ");
 const pair=[branch(day),branch(me)].sort((a,b)=>a-b).join("-");
 const links=[
 ["0-1 2-11 3-10 4-9 5-8 6-7",t("육합","Harmony")],
 ["0-6 1-7 2-8 3-9 4-10 5-11",t("충","Clash")],
 ["0-3 4-4 6-6 9-9 11-11",t("형","Penalty")],
 ["0-9 1-4 2-11 3-6 5-8 7-10",t("파","Break")],
 ["0-7 1-6 2-5 3-4 8-11 9-10",t("해","Harm")]
 ].filter(([pairs])=>pairs.split(" ").includes(pair)).map(x=>x[1]);
 const seed=profile.reduce((sum,p,j)=>sum+(cycle.indexOf(p)+1)*(j+3),0);
 const v=(seed*31+cycle.indexOf(day)*17+cycle.indexOf(month)*7+cycle.indexOf(year)*13);
 return {group,god,name,year,month,day,links,score:60+v%41,v,mine:el[element(me)],theirs:el[element(day)],color:element(day)};
}
export function reading(a:ReturnType<typeof inspect>,en:boolean){
 const t=(k:string,e:string)=>en?e:k;
 const pick=(k:string,e:string,i=a.group)=>t(k,e).split("|")[i];
 const theme=pick("내 속도 찾기|경쟁을 협력으로|작은 완성|관점을 바꾸는 질문|뜻밖의 선택지|생활 속 균형|부담 나누기|약속 정돈|낯선 연결|배운 것 써보기","Your own pace|Team up|Finish something|A better question|Another option|Steady habits|Share the load|Keep a promise|New connections|Use what you know",a.god);
 const reason=pick("같은 기운이 나란히 서는 날이에요. 옆 사람의 속도에 맞추다 보면 정작 내가 원한 걸 놓치기 쉬워요. 비교를 잠시 멈추고 내 기준부터 세워 보세요.|내 기운이 그날의 기운을 키우는 흐름이에요. 머릿속에 오래 두었던 생각을 꺼내 말하거나 손으로 표현할 때 비로소 다음 단계가 보일 수 있어요.|내가 그날의 기운을 다루는 관계예요. 원하는 걸 전부 잡으려 하기보다 한정된 시간과 돈을 어디에 쓸지 직접 고르는 데 초점을 맞춰 보세요.|그날의 기운이 나를 다듬는 관계예요. 누군가의 요청을 받았을 때 당장 해내야 한다는 생각이 들면, 먼저 범위와 마감부터 확인해 보세요.|그날의 기운이 내 쪽으로 이어지는 흐름이에요. 혼자서 처음부터 답을 만들기보다 이미 받은 도움이나 예전에 배운 내용을 다시 살펴보세요.","The two elements match. Set a standard of your own before comparing your pace with a friend’s.|Your element feeds the day’s element. Put a thought into words so you can see what comes next.|Your element shapes the day’s element. Decide what deserves your limited time and money.|The day’s element shapes yours. Check the scope and deadline before accepting a request.|The day’s element nourishes yours. Revisit advice you once received before starting from scratch.");
 const task=pick("오늘 끝낼 일을 딱 하나만 표시하세요. 다른 사람이 세 가지를 끝내도 내 한 가지가 끝나면 충분하다고 정해 두는 거예요.|함께할 사람과 역할을 먼저 나눠 보세요. 서로 잘하는 일을 하나씩 맡으면 같은 목표를 두고도 경쟁할 이유가 줄어들어요.|완성하기 쉬운 크기로 줄여 보세요. 긴 글이라면 제목과 첫 문단만, 정리라면 서랍 한 칸만 끝내도 눈으로 변화를 확인할 수 있어요.|회의에서 바로 반박하고 싶어질 땐 상대가 가장 걱정하는 점을 먼저 물어보세요. 문제의 모양이 달라지면 제안도 달라져요.|평소라면 지나칠 선택지를 하나 더 찾아보세요. 그걸 골랐을 때 포기해야 하는 것도 옆에 적으면 기대와 비용을 함께 볼 수 있어요.|매달 반복하는 일 중 유독 시간을 많이 쓰는 하나를 골라 보세요. 다음번에 그대로 쓸 수 있게 짧은 순서표를 남겨 두면 좋아요.|급한 요청이 들어오면 기존 일정을 펼쳐 놓고 어떤 일을 미뤄도 되는지 확인해 보세요. 혼자 감당할 범위도 미리 알려 주세요.|대충 정해 둔 약속을 구체적인 문장으로 바꿔 보세요. 누가 언제까지 무엇을 할지가 분명해지면 기다리는 쪽도 마음이 편해져요.|서로 무관해 보이는 메모 두 개를 꺼내 공통점을 찾아보세요. 떠오른 생각은 바로 결론으로 삼지 말고 작은 실험으로 확인해 봐요.|최근에 배운 요령을 실제 생활에 한 번 써 보세요. 따라 하다 막힌 지점을 적어 두면 다음에 무엇을 더 물어볼지 분명해져요.","Circle one finish line that belongs to you.|Divide a shared task by strengths.|Finish one paragraph or one drawer.|Ask what worries the other person before objecting.|List one overlooked option and its trade-off.|Make a short checklist for a recurring task.|Ask what can wait if a new request is urgent.|Write down who promised what and by when.|Connect two notes and test your idea on a small scale.|Try a recent lesson and note where you get stuck.",a.god);
 const middle=pick("점심 무렵에는 아침에 세운 기준이 여전히 나에게 맞는지 확인해 보세요. 예상보다 일이 커졌다면 처음 계획을 붙잡고 있기보다 가장 작은 단위로 다시 쪼개도 괜찮아요.|오후에 다른 사람의 의견을 들을 때는 마음에 남은 표현 하나를 적어 두세요. 그 말에 동의하는 부분과 내 생각이 다른 부분을 나눠 보면 다음 행동을 고르기 쉬워져요.|일과 약속 사이에 비어 있는 시간을 일부러 남겨 두세요. 갑자기 생긴 부탁을 전부 받아들이기 전에 내 계획과 나란히 놓고 어느 쪽이 더 중요한지 살펴보는 거예요.","At lunch, check whether your morning plan still fits. Shrink it if necessary.|Write down a phrase you heard and separate what you agree with from what you would change.|Leave space between commitments. Compare a new request with your own plans before agreeing.",Math.floor(a.v/7)%3);
 const end=pick("저녁에는 오늘을 점수로 평가하기보다 내가 선택한 순간을 하나 떠올려 보세요. 그때 무엇이 편했고 무엇이 부담스러웠는지 한 문장씩 남겨 두면 비슷한 상황이 다시 왔을 때 나만의 기준이 생겨요.|하루를 마칠 때는 계획대로 되지 않은 이유를 따지기 전에 실제로 움직인 만큼을 먼저 확인해 보세요. 내일 이어가고 싶은 장면이 있다면 시작할 때 필요한 물건 하나를 눈에 띄는 곳에 꺼내 두세요.","Tonight, recall a choice and write down what felt easy and what felt hard.|Notice the progress you made. Leave one useful object in sight for tomorrow.",a.v%2);
 const rows=[
 ["재물운","Money","친구와 비용을 나눌 땐 각자 편한 예산부터 물어봐요. 같은 금액도 사람마다 무게가 달라요.|취미 용품은 집에 있는 도구로 한 번 해본 뒤 사도 늦지 않아요.|할인율을 가리고 최종 결제액을 봐요. 정해 둔 한도와 비교해 보세요.|자동 결제 목록에서 마지막으로 쓴 날짜가 기억나지 않는 항목을 확인해요.|예전 영수증 하나를 보고 지금도 만족하는 지출의 공통점을 찾아봐요.","Agree on a budget before splitting a bill.|Try borrowed tools before buying hobby gear.|Compare the checkout total with your limit.|Check the last time you used each subscription.|Find a past purchase you still appreciate."],
 ["연애운 · 솔로","Love · Single","취향이 겹치는 순간에 다음 만남의 힌트가 있어요. 좋아하는 장소를 하나씩 이야기해 봐요.|길게 고민한 인사보다 지난 대화에 나온 노래 한 곡을 보내 봐요.|두 장소를 제안하고 상대가 편한 쪽을 고르게 해 보세요.|답이 늦어도 의미를 미리 정하지 말고 하던 일로 돌아가요.|소개를 부탁한다면 조건보다 함께 보내고 싶은 주말을 설명해 봐요.","Trade favorite places.|Send a song you talked about.|Offer two places to meet.|Give a slow reply room.|Describe your ideal weekend to a friend."],
 ["연애운 · 커플","Love · Together","이번 약속은 각자 하고 싶은 일을 하나씩 넣어 봐요.|고마웠던 순간을 구체적으로 말해 주세요. 어떤 행동이 좋았는지도요.|데이트 비용과 이동 시간을 같이 정해 한쪽의 부담을 줄여요.|서운했던 일은 한 번에 하나씩 꺼내고 원하는 변화를 말해요.|둘이 좋아했던 장소를 다시 찾아 그때의 이야기를 나눠 봐요.","Take turns picking activities.|Thank them for a specific gesture.|Plan travel time and costs together.|Discuss one concern at a time.|Revisit a place you both loved."],
 ["일과 공부","Work & study","혼자 집중할 구간과 함께 검토할 구간을 구분해요.|초안을 일찍 보여 주고 한 가지에만 피드백을 받아요.|오늘 끝낼 분량을 숫자로 적고 중간에 한 번 확인해요.|요청을 받은 뒤 이해한 내용을 한 줄로 되짚어 주세요.|지난번에 잘된 자료의 순서를 참고해 시작해요.","Separate solo time from review time.|Ask for feedback on one part of a draft.|Set a measurable finish line.|Repeat back the brief.|Reuse a structure that worked."],
 ["인간관계","People","서로의 근황을 비슷한 길이로 나눠 봐요.|칭찬하고 싶은 일이 있다면 그 자리에서 표현해요.|도움을 받았다면 무엇이 도움이 됐는지 알려 주세요.|거절할 때는 가능한 시간도 함께 알려 주세요.|조언하기 전에 들어주기만 해도 되는지 물어봐요.","Make room for both stories.|Give a compliment on the spot.|Say exactly how someone helped.|Offer a time that works.|Ask whether they just need a listener."],
 ["컨디션","Wellbeing","혼자 쉬는 시간을 일정에 넣어 봐요.|좋아하는 음악 한 곡 동안 가볍게 몸을 풀어요.|약속 사이에 숨 돌릴 시간을 남겨요.|알림을 잠시 끄고 조용한 곳에 앉아 봐요.|잠들기 전 눈에 들어오는 물건을 하나만 정리해요.","Schedule quiet time.|Stretch for one song.|Leave a buffer.|Mute alerts for a break.|Clear your bedside table."]
 ].map(([k,e,x,y],i)=>[t(k,e),pick(x,y,(a.group+Math.floor(a.v/(i+3)))%5)]);
 return {theme,paragraphs:[t("내 일간의 "+a.mine+" 기운과 이날의 "+a.theirs+" 기운을 함께 읽으면 십성은 ‘"+a.name+"’에 해당해요. ","Your day stem ("+a.mine+") meets "+a.theirs+" — "+a.name+". ")+reason,task,middle,end+pick(' 오늘 내린 결정 중 내일도 같은 선택을 하고 싶은 건 무엇인가요?| 마음에 들었던 한마디를 내일 누구에게 먼저 건네고 싶나요?| 조금 더 여유가 생긴다면 오늘의 어떤 순간을 더 길게 보내고 싶나요?| 다시 부탁을 받는다면 그때는 어떤 조건을 먼저 확인하고 싶나요?| 오늘 알게 된 것을 친구에게 설명한다면 어떤 예를 들고 싶나요?',' Which choice would you repeat tomorrow?| Who would appreciate a kind word tomorrow?| Which moment would you like to stretch out?| What would you ask first next time?| Which example would help a friend understand?')],rows,task,
 avoid:pick("남의 진도에 맞추기|초안부터 완벽하게 다듬기|가격만 보고 결정하기|확인 없이 마감 약속하기|조언을 전부 따라 하기","Matching someone else’s pace|Polishing a first draft|Deciding on price alone|Promising a deadline too soon|Taking every suggestion"),
 luck:[pick("청록|산호색|황토색|은색|남색","Teal|Coral|Ochre|Silver|Navy",a.color),String(a.v%9+1),pick("동쪽|남쪽|중앙|서쪽|북쪽","East|South|Center|West|North",a.color),pick("양장 다이어리|향초 캔들|머그컵|볼펜|텀블러","Small plant|Mirror|Mug|Pen|Water bottle",a.color)],
 times:[pick("오늘의 기준 한 줄|아이디어 메모|예산 확인|일정 조율|어제 기록 읽기","Set a goal|Note an idea|Check costs|Confirm plans|Review notes"),pick("동료와 진도 확인|초안 나누기|선택지 비교|우선순위 합의|궁금한 점 질문","Check in|Share a draft|Compare options|Agree on priorities|Ask a question"),pick("나만의 시간|감사 인사|지출 돌아보기|미완료 목록 정리|배운 점 기록","Solo time|Give thanks|Review spending|List loose ends|Write a lesson")]};
}

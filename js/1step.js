(function(){
"use strict";
const SOURCE="https://help.finotivefutures.com/en/articles/19-1-step-challenge-complete-guide";
const DATA={
en:{
 eyebrow:"FINOTIVE FUTURES · OFFICIAL RULES GUIDE",title:"1-Step Challenge",intro:"A practical, interactive guide to the Evaluation stage, Funded stage, drawdown limits and payout requirements.",
 highlights:[["90 / 10","Reward split once funded"],["No fee","Funded account activation"],["No time limit","Complete evaluation at your pace"],["1 day","Evaluation can be passed in one day"]],
 tocTitle:"On this page",sections:["Account journey","Evaluation rules","Account limits","Daily & maximum drawdown","Funded stage","Payout requirements","Payout amounts","Resets","Interactive calculators","Before requesting a payout"],
 journeyTitle:"From evaluation to payout",journey:["Buy a 1-Step evaluation account. There is no activation fee after passing.","Reach the profit target while respecting the daily and maximum drawdown limits.","After passing, the funded account uses the funded-stage rules and profit buffer.","Meet the payout-cycle requirements, close all positions and submit a payout request."],
 journeyNames:["Purchase","Evaluation","Funded account","Payout"],
 evalTitle:"Evaluation stage",evalIntro:"Your objective is to reach the profit target for your account size while staying within the risk limits. News trading is allowed and there is no fixed time limit.",
 noConsistency:"There is no consistency rule and no minimum profitable-day requirement during evaluation. You may pass in as little as one day.",
 dailySoft:"Daily Drawdown is a soft breach: exceeding it on a single day closes your open positions for that day, but does not fail the account.",
 limitsTitle:"Account sizes and evaluation limits",account:"Account size",target:"Profit target",daily:"Daily drawdown",maxdd:"Maximum drawdown",contracts:"Contract limit (Mini / Micro)",
 ddTitle:"How End-of-Day maximum drawdown works",ddIntro:"The 1-Step Evaluation and Funded accounts use an End-of-Day (EOD) system to calculate Maximum Drawdown.",
 ddSteps:["At the end of each trading day, the system checks the account's highest closing balance.","The drawdown floor trails upward with that closing balance, up to a defined point.","When the floor reaches the initial account balance, it locks and no longer moves."],
 ddExample:"Example: on a $50,000 account, the floor starts at $48,000. If the end-of-day balance reaches $52,000, the floor trails to $50,000 and locks there. Further profits do not move it.",
 fundedTitle:"Funded stage",fundedIntro:"After funding, the focus shifts from passing an evaluation to building the profit buffer and meeting the payout-cycle rules.",
 buffer:"Profit buffer",bufferText:"The profit buffer is profit that must remain in the account before you can request a payout. It is not withdrawable. It equals the account's Maximum Drawdown.",
 lock:"Maximum drawdown lock",lockText:"When the profit buffer is reached, the drawdown floor is at the initial balance and locks permanently.",
 fundedRules:"Funded account limits",bufferCol:"Profit buffer",consistency:"Consistency rule",minDays:"Minimum profitable days",daysDetail:"(at least 0.25% profit per day)",
 newsTitle:"News trading in the funded stage",newsText:"News trading is restricted in a four-minute window: no trades are allowed from two minutes before until two minutes after high-impact news. Any profit made within the restricted window will be deducted.",dailyProfitNote:"There is no hard dollar cap on daily profit. The 40% consistency rule limits the share of total payout-cycle profit that can come from one day.",
 payoutTitle:"Payout requirements",payoutIntro:"Once the profit buffer is reached, every payout request (first and subsequent) must meet all of these conditions:",
 payoutRules:["Reach the Minimum Profit Goal for your account size in new profit above what is already in the account. This target is required for every payout cycle, not the profit buffer again.","Complete 3 Minimum Profitable Days in the current payout cycle, with at least 0.25% profit on each day.","Meet the 40% consistency rule: no single day may account for more than 40% of the payout-cycle profit. The percentage resets after every payout.","The requested payout must be at least $500 before the reward split.","Close all open positions and pass KYC and compliance checks."],
 payoutMin:"Minimum profit goal per payout cycle",payoutMaxTitle:"Maximum payout limits",firstPayout:"Maximum 1st payout",laterPayout:"Maximum 2nd+ payout",splitText:"You receive 90% of eligible profits and Finotive Futures retains 10%. The minimum payout amount is $500 before applying the split.",
 resetsTitle:"Resets",resetEval:"If you fail the Evaluation stage, you may purchase a discounted reset within 14 calendar days of the breach.",resetFunded:"If you fail a Funded Account, you may purchase a Funded Account Reset within 14 calendar days of the breach, up to 2 resets before your first payout on that account.",resetFee:"The stated reset fee is 5 times the evaluation fee for your account size. Confirm the current reset quote with Finotive before purchasing.",
 calcTitle:"Interactive calculators",consCalc:"40% consistency calculator",totalProfit:"Total payout-cycle profit ($)",bestDay:"Largest profitable day ($)",ddCalc:"EOD drawdown floor calculator",size:"Account size",eod:"Highest end-of-day balance ($)",floor:"Current drawdown floor ($)",payoutCalc:"Payout split calculator",gross:"Eligible payout before split ($)",bufferCalc:"Profit buffer calculator",bufferProfit:"Profit accumulated ($)",calcNote:"Calculators are educational estimates based on the published guide. The firm's platform and account ledger remain authoritative.",
 checklistTitle:"Before requesting a payout",checks:["The profit buffer has been reached and the drawdown floor is locked.","The new Minimum Profit Goal for this payout cycle has been reached.","At least 3 profitable days are completed in this payout cycle.","No single day represents more than 40% of payout-cycle profit.","The payout request is at least $500 before the split.","All positions are closed and KYC/compliance checks are clear."],
 sourceNote:"This page is an explanatory translation of the official Finotive Futures guide, not a replacement for the firm's terms. If the firm updates its rules, the official source takes precedence.",
 evaluation:"Evaluation",funded:"Funded",yes:"Yes",no:"No",within:"Within the 40% limit",over:"Above the 40% limit",maxDay:"Maximum permitted best day",share:"Your 90% share",firm:"Firm's 10% share",nextFloor:"Estimated next drawdown floor",locked:"The drawdown floor is locked at the initial balance.",floorMove:"The floor can only move upward, based on the highest closing balance.",bufferReached:"Profit buffer reached.",bufferRemaining:"Profit still needed to reach the buffer",checkCount:"completed",print:"Print / Save PDF",source:"Official source ↗"
},
ar:{
 eyebrow:"FINOTIVE FUTURES · دليل القواعد الرسمي",title:"تحدّي 1-Step",intro:"دليل تفاعلي يشرح مرحلة التقييم والحساب المموّل وحدود السحب وشروط طلب الأرباح.",
 highlights:[["90 / 10","تقسيم الأرباح بعد التمويل"],["دون رسوم","تفعيل الحساب المموّل"],["بلا مهلة","أكمل التقييم دون حد زمني"],["يوم واحد","يمكن اجتياز التقييم في يوم"]],
 tocTitle:"محتويات الصفحة",sections:["مسار الحساب","قواعد التقييم","أحجام الحسابات","السحب اليومي والأقصى","مرحلة التمويل","شروط السحب","مبالغ السحب","إعادة التعيين","حاسبات تفاعلية","قبل طلب الأرباح"],
 journeyTitle:"من التقييم إلى استلام الأرباح",journey:["شراء حساب تقييم 1-Step. لا توجد رسوم تفعيل بعد النجاح.","تحقيق هدف الربح مع الالتزام بحدّي السحب اليومي والأقصى.","بعد النجاح ينتقل الحساب إلى قواعد المرحلة المموّلة ومتطلبات هامش الربح.","استيفاء شروط دورة السحب، وإغلاق جميع الصفقات، ثم تقديم طلب السحب."],
 journeyNames:["شراء الحساب","التقييم","الحساب المموّل","السحب"],
 evalTitle:"مرحلة التقييم",evalIntro:"هدفك هو تحقيق هدف الربح المحدد لحجم حسابك مع الالتزام بحدود المخاطر. التداول وقت الأخبار مسموح ولا توجد مهلة زمنية ثابتة.",
 noConsistency:"لا توجد قاعدة اتساق ولا حد أدنى للأيام الرابحة في مرحلة التقييم. يمكنك اجتياز التقييم خلال يوم واحد فقط.",
 dailySoft:"السحب اليومي خرق مرن (Soft Breach): تجاوزه في يوم واحد يؤدي إلى إغلاق صفقاتك المفتوحة لذلك اليوم، لكنه لا يُسقط الحساب.",
 limitsTitle:"أحجام الحسابات وحدود التقييم",account:"حجم الحساب",target:"هدف الربح",daily:"السحب اليومي",maxdd:"السحب الأقصى",contracts:"حد العقود (Mini / Micro)",
 ddTitle:"كيف يعمل السحب الأقصى بنظام نهاية اليوم؟",ddIntro:"تستخدم حسابات تقييم 1-Step والحسابات المموّلة نظام نهاية اليوم (EOD) لحساب السحب الأقصى.",
 ddSteps:["في نهاية كل يوم تداول، يحسب النظام أعلى رصيد إغلاق وصل إليه الحساب.","يرتفع حد السحب تدريجياً تبعاً لرصيد الإغلاق، حتى يصل إلى نقطة محددة.","عندما يصل حد السحب إلى رصيد الحساب الابتدائي، يثبت ولا يتحرك بعد ذلك."],
 ddExample:"مثال: في حساب 50,000$ يبدأ الحد عند 48,000$. إذا وصل رصيد نهاية اليوم إلى 52,000$ يرتفع الحد إلى 50,000$ ويثبت هناك. الأرباح الإضافية لن تحركه.",
 fundedTitle:"مرحلة الحساب المموّل",fundedIntro:"بعد التمويل ينتقل التركيز من اجتياز التقييم إلى بناء هامش الربح واستيفاء شروط كل دورة سحب.",
 buffer:"هامش الربح (Profit Buffer)",bufferText:"هو ربح يجب أن يبقى داخل الحساب قبل السماح بطلب السحب. لا يمكن سحبه، وقيمته تساوي السحب الأقصى للحساب.",
 lock:"تثبيت السحب الأقصى",lockText:"عند بلوغ هامش الربح، يكون حد السحب عند الرصيد الابتدائي ويثبت نهائياً.",
 fundedRules:"حدود الحساب المموّل",bufferCol:"هامش الربح",consistency:"قاعدة الاتساق",minDays:"الأيام الرابحة المطلوبة",daysDetail:"(ربح لا يقل عن 0.25% في كل يوم)",
 newsTitle:"التداول وقت الأخبار في الحساب المموّل",newsText:"التداول وقت الأخبار مقيّد ضمن نافذة أربع دقائق: يمنع التداول من دقيقتين قبل الخبر عالي التأثير وحتى دقيقتين بعده. أي أرباح ناتجة خلال النافذة المحظورة سيتم خصمها.",dailyProfitNote:"لا يوجد سقف نقدي ثابت للربح اليومي. قاعدة الاتساق 40% هي التي تحدد نسبة أرباح دورة السحب التي يمكن أن تأتي من يوم واحد.",
 payoutTitle:"شروط طلب السحب",payoutIntro:"بعد بلوغ هامش الربح، يجب أن يستوفي كل طلب سحب، الأول وما بعده، جميع الشروط التالية:",
 payoutRules:["تحقيق الحد الأدنى لهدف الربح الخاص بحجم الحساب كأرباح جديدة فوق الرصيد الموجود. هذا الهدف مطلوب في كل دورة سحب، ولا يلزم إعادة بناء هامش الربح.","إكمال 3 أيام رابحة كحد أدنى في دورة السحب الحالية، على أن يحقق كل يوم ربحاً لا يقل عن 0.25%.","استيفاء قاعدة الاتساق 40%: لا يجوز أن تتجاوز أرباح يوم واحد 40% من إجمالي أرباح دورة السحب. تُعاد نسبة الاتساق إلى الصفر بعد كل عملية سحب.","يجب ألا يقل مبلغ السحب المطلوب عن 500$ قبل تقسيم الأرباح.","إغلاق جميع الصفقات المفتوحة واجتياز فحوصات KYC والامتثال."],
 payoutMin:"الحد الأدنى لهدف الربح في كل دورة سحب",payoutMaxTitle:"الحد الأقصى لمبالغ السحب",firstPayout:"الحد الأقصى للسحب الأول",laterPayout:"الحد الأقصى للسحب الثاني وما بعده",splitText:"تحصل على 90% من الأرباح المؤهلة، وتحتفظ Finotive Futures بنسبة 10%. الحد الأدنى لطلب السحب هو 500$ قبل تطبيق التقسيم.",
 resetsTitle:"إعادة التعيين (Reset)",resetEval:"إذا خسرت مرحلة التقييم، يمكنك شراء إعادة تعيين بسعر مخفّض خلال 14 يوماً تقويمياً من وقت الخرق.",resetFunded:"إذا خسرت الحساب المموّل، يمكنك شراء إعادة تعيين للحساب المموّل خلال 14 يوماً تقويمياً من الخرق، وبحد أقصى مرتين قبل أول عملية سحب من ذلك الحساب.",resetFee:"رسوم إعادة التعيين المذكورة تساوي 5 أضعاف رسوم التقييم لحجم حسابك. تأكد من السعر الحالي مباشرة من Finotive قبل الشراء.",
 calcTitle:"حاسبات تفاعلية",consCalc:"حاسبة قاعدة الاتساق 40%",totalProfit:"إجمالي أرباح دورة السحب ($)",bestDay:"أعلى ربح يومي ($)",ddCalc:"حاسبة حد السحب بنهاية اليوم",size:"حجم الحساب",eod:"أعلى رصيد إغلاق يومي ($)",floor:"حد السحب الحالي ($)",payoutCalc:"حاسبة تقسيم مبلغ السحب",gross:"مبلغ السحب قبل التقسيم ($)",bufferCalc:"حاسبة هامش الربح",bufferProfit:"الأرباح المتراكمة ($)",calcNote:"هذه الحاسبات تقديرية وتوضيحية وفق الدليل المنشور. سجل الحساب ومنصة الشركة هما المرجع النهائي.",
 checklistTitle:"قائمة التحقق قبل طلب السحب",checks:["تم بلوغ هامش الربح وأصبح حد السحب مثبتاً.","تم تحقيق هدف الربح الجديد المطلوب لدورة السحب الحالية.","تم إكمال 3 أيام رابحة على الأقل في دورة السحب الحالية.","لا يتجاوز ربح أي يوم 40% من أرباح دورة السحب.","مبلغ طلب السحب لا يقل عن 500$ قبل التقسيم.","تم إغلاق جميع الصفقات واجتياز فحوصات KYC والامتثال."],
 sourceNote:"هذه الصفحة ترجمة توضيحية لدليل Finotive Futures الرسمي وليست بديلاً عن شروط الشركة. عند تحديث القواعد، تكون الأولوية للمصدر الرسمي.",
 evaluation:"التقييم",funded:"مموّل",yes:"نعم",no:"لا",within:"ضمن حد 40%",over:"تجاوز حد 40%",maxDay:"أعلى ربح يومي مسموح",share:"حصتك 90%",firm:"حصة الشركة 10%",nextFloor:"حد السحب التالي التقديري",locked:"تم تثبيت حد السحب عند الرصيد الابتدائي.",floorMove:"لا يرتفع الحد إلا وفق أعلى رصيد إغلاق يومي.",bufferReached:"تم بلوغ هامش الربح.",bufferRemaining:"الأرباح المتبقية لبلوغ الهامش",checkCount:"مكتملة",print:"طباعة / حفظ PDF",source:"المصدر الرسمي ↗"
}
};
const ACCOUNTS=[
{size:25000,target:1200,daily:600,dd:1000,mini:2,micro:20,buffer:1000,consistency:40,days:3,minProfit:250,first:1000,later:1500},
{size:50000,target:3000,daily:1250,dd:2000,mini:4,micro:40,buffer:2000,consistency:40,days:3,minProfit:500,first:2000,later:2500},
{size:100000,target:6000,daily:2000,dd:3000,mini:6,micro:60,buffer:3000,consistency:40,days:3,minProfit:1000,first:2500,later:3000},
{size:150000,target:9000,daily:3000,dd:4500,mini:10,micro:100,buffer:4500,consistency:40,days:3,minProfit:1500,first:3000,later:3500}
];
let lang="en",selected=1;
const $=id=>document.getElementById(id);
const fmt=n=>"$"+Number(n||0).toLocaleString(lang==="ar"?"en-US":"en-US",{maximumFractionDigits:2});
const t=()=>DATA[lang];
function table(headers,rows){return '<div class="table-wrap"><table><thead><tr>'+headers.map(x=>'<th>'+x+'</th>').join("")+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>'}
function section(id,n,title,body){return '<section class="section" id="'+id+'"><h2><span class="number">'+n+'</span>'+title+'</h2>'+body+'</section>'}
function tile(title,body){return '<article class="tile"><h3>'+title+'</h3><p>'+body+'</p></article>'}
function render(){
const d=t(),a=ACCOUNTS[selected],rtl=lang==="ar";
document.documentElement.lang=lang;document.documentElement.dir=rtl?"rtl":"ltr";document.body.classList.toggle("rtl",rtl);
$("eyebrow").textContent=d.eyebrow;$("pageTitle").textContent=d.title;$("pageIntro").textContent=d.intro;$("languageToggle").textContent=rtl?"English":"العربية";$("languageToggle").setAttribute("aria-label",rtl?"Switch to English":"التبديل إلى العربية");$("printBtn").textContent=d.print;$("officialLink").textContent=d.source;$("sourceNote").textContent=d.sourceNote;
$("highlights").innerHTML=d.highlights.map(x=>'<div class="highlight"><strong>'+x[0]+'</strong><span>'+x[1]+'</span></div>').join("");
const ids=["journey","evaluation","accounts","drawdown","funded","payout","amounts","resets","calculators","checklist"];
$("toc").innerHTML='<b>'+d.tocTitle+'</b>'+d.sections.map((x,i)=>'<a href="#'+ids[i]+'">'+String(i+1).padStart(2,"0")+' · '+x+'</a>').join("");
const journey='<div class="steps">'+d.journey.map((x,i)=>'<div class="step"><b>'+(i+1)+' · '+d.journeyNames[i]+'</b><p>'+x+'</p></div>').join("")+'</div>';
const evalTable=table([d.account,d.target,d.daily,d.maxdd,d.contracts],ACCOUNTS.map(x=>[fmt(x.size),fmt(x.target),fmt(x.daily),fmt(x.dd),x.mini+" / "+x.micro]));
const ddRows=ACCOUNTS.map(x=>[fmt(x.size),fmt(x.size-x.dd),fmt(x.size),fmt(x.dd)]);
const fundedTable=table([d.account,d.daily,d.maxdd,d.bufferCol,d.consistency,d.contracts,d.minDays],ACCOUNTS.map(x=>[fmt(x.size),fmt(x.daily),fmt(x.dd),fmt(x.buffer),x.consistency+"%",x.mini+" / "+x.micro,x.days+" "+d.daysDetail]));
const payoutMin=table([d.account,d.payoutMin],ACCOUNTS.map(x=>[fmt(x.size),fmt(x.minProfit)]));
const payoutCaps=table([d.account,d.firstPayout,d.laterPayout],ACCOUNTS.map(x=>[fmt(x.size),fmt(x.first),fmt(x.later)]));
const accountPicker='<div class="selector">'+ACCOUNTS.map((x,i)=>'<button type="button" class="btn '+(selected===i?"active":"")+'" data-account="'+i+'">'+(x.size/1000)+'K</button>').join("")+'</div><div class="stats">'+[[d.target,fmt(a.target)],[d.daily,fmt(a.daily)],[d.maxdd,fmt(a.dd)],[d.bufferCol,fmt(a.buffer)],[d.minProfit,fmt(a.minProfit)],[d.contracts,a.mini+" Mini / "+a.micro+" Micro"]].map(x=>'<div class="stat"><small>'+x[0]+'</small><strong>'+x[1]+'</strong></div>').join("")+'</div>';
const calcHtml='<div class="calc-grid">'+
'<article class="tile"><h3>'+d.consCalc+'</h3><div class="field"><label for="totalProfit">'+d.totalProfit+'</label><input id="totalProfit" type="number" min="0" value="3000"></div><div class="field"><label for="bestDay">'+d.bestDay+'</label><input id="bestDay" type="number" min="0" value="900"></div><div class="result" id="consResult" aria-live="polite"></div></article>'+
'<article class="tile"><h3>'+d.ddCalc+'</h3><div class="field"><label for="ddAccount">'+d.size+'</label><select id="ddAccount">'+ACCOUNTS.map((x,i)=>'<option value="'+i+'" '+(i===selected?"selected":"")+'>'+(x.size/1000)+'K</option>').join("")+'</select></div><div class="field"><label for="eodBalance">'+d.eod+'</label><input id="eodBalance" type="number" value="'+(a.size+1000)+'"></div><div class="field"><label for="currentFloor">'+d.floor+'</label><input id="currentFloor" type="number" value="'+(a.size-a.dd)+'"></div><div class="result" id="ddResult" aria-live="polite"></div></article>'+
'<article class="tile"><h3>'+d.payoutCalc+'</h3><div class="field"><label for="gross">'+d.gross+'</label><input id="gross" type="number" min="0" value="1000"></div><div class="result" id="splitResult" aria-live="polite"></div></article>'+
'<article class="tile"><h3>'+d.bufferCalc+'</h3><div class="field"><label for="bufferAccount">'+d.size+'</label><select id="bufferAccount">'+ACCOUNTS.map((x,i)=>'<option value="'+i+'" '+(i===selected?"selected":"")+'>'+(x.size/1000)+'K</option>').join("")+'</select></div><div class="field"><label for="bufferCurrent">'+d.bufferProfit+'</label><input id="bufferCurrent" type="number" min="0" value="'+a.buffer+'"></div><div class="result" id="bufferResult" aria-live="polite"></div></article></div><p class="small">'+d.calcNote+'</p>';
const checklist='<div class="checklist" id="checkItems">'+d.checks.map(x=>'<label class="check"><input type="checkbox"><span>'+x+'</span></label>').join("")+'</div><div class="progress"><i id="progressBar"></i></div><div class="small" id="checkCount">0 / 6 '+d.checkCount+'</div>';
$("app").innerHTML=
section("journey","01",d.journeyTitle,journey)+
section("evaluation","02",d.evalTitle,'<p class="section-lead">'+d.evalIntro+'</p>'+accountPicker+'<div class="notice good">'+d.noConsistency+'</div><div class="notice warn">'+d.dailySoft+'</div>')+
section("accounts","03",d.limitsTitle,evalTable)+
section("drawdown","04",d.ddTitle,'<p class="section-lead">'+d.ddIntro+'</p><div class="steps">'+d.ddSteps.map((x,i)=>'<div class="step"><b>'+String(i+1).padStart(2,"0")+'</b><p>'+x+'</p></div>').join("")+'</div>'+table([d.account,lang==="ar"?"بداية الحد":"Initial floor",lang==="ar"?"رصيد الإغلاق عند التثبيت":"EOD balance at lock",d.maxdd],ddRows)+'<div class="notice">'+d.ddExample+'</div>')+
section("funded","05",d.fundedTitle,'<p class="section-lead">'+d.fundedIntro+'</p>'+fundedTable+'<div class="grid2">'+tile(d.buffer,d.bufferText)+tile(d.lock,d.lockText)+'</div><div class="notice danger"><b>'+d.newsTitle+': </b>'+d.newsText+'</div>')+
section("payout","06",d.payoutTitle,'<p class="section-lead">'+d.payoutIntro+'</p><div class="checklist">'+d.payoutRules.map((x,i)=>'<div class="check"><b>'+(i+1)+'.</b><span>'+x+'</span></div>').join("")+'</div><div class="notice">'+d.dailyProfitNote+'</div><div class="notice good">'+d.splitText+'</div>')+
section("amounts","07",d.payoutMaxTitle,'<h3>'+d.payoutMin+'</h3>'+payoutMin+'<h3>'+d.payoutMaxTitle+'</h3>'+payoutCaps)+
section("resets","08",d.resetsTitle,'<div class="grid2">'+tile(d.evaluation,d.resetEval)+tile(d.funded,d.resetFunded)+'</div><div class="notice warn">'+d.resetFee+'</div>')+
section("calculators","09",d.calcTitle,calcHtml)+
section("checklist","10",d.checklistTitle,checklist);
bindCalculators();bindChecklist();
}
function bindCalculators(){
const d=t();
function consistency(){
const total=Number($("totalProfit").value)||0,best=Number($("bestDay").value)||0,ratio=total>0?best/total*100:0,limit=total*.4;
$("consResult").innerHTML=total<=0?d.totalProfit+": 0":(lang==="ar"?"نسبة أفضل يوم: ":"Best day share: ")+"<strong>"+ratio.toFixed(2)+"%</strong><br>"+d.maxDay+": <b>"+fmt(limit)+"</b><br><b style='color:"+(ratio<=40?"var(--s-green)":"var(--s-red)")+"'>"+(ratio<=40?d.within:d.over)+"</b>";
}
["totalProfit","bestDay"].forEach(id=>$(id).addEventListener("input",consistency));consistency();
function drawdown(){
const x=ACCOUNTS[Number($("ddAccount").value)],eod=Number($("eodBalance").value)||x.size,current=Number($("currentFloor").value)||x.size-x.dd;
const next=Math.min(x.size,Math.max(current,eod-x.dd));
$("ddResult").innerHTML=d.nextFloor+": <strong>"+fmt(next)+"</strong><br>"+(next>=x.size?d.locked:d.floorMove);
}
["ddAccount","eodBalance","currentFloor"].forEach(id=>$(id).addEventListener("input",drawdown));drawdown();
function split(){const gross=Math.max(0,Number($("gross").value)||0);$("splitResult").innerHTML=d.share+": <strong>"+fmt(gross*.9)+"</strong><br>"+d.firm+": "+fmt(gross*.1)}
$("gross").addEventListener("input",split);split();
function buffer(){const x=ACCOUNTS[Number($("bufferAccount").value)],profit=Math.max(0,Number($("bufferCurrent").value)||0),left=Math.max(0,x.buffer-profit);$("bufferResult").innerHTML=(left===0?d.bufferReached:d.bufferRemaining+": <strong>"+fmt(left)+"</strong>")+"<br>"+(lang==="ar"?"الهامش المطلوب: ":"Required buffer: ")+fmt(x.buffer)}
["bufferAccount","bufferCurrent"].forEach(id=>$(id).addEventListener("input",buffer));buffer();
}
function bindChecklist(){
const inputs=Array.from(document.querySelectorAll("#checkItems input"));
function update(){const n=inputs.filter(x=>x.checked).length;$("progressBar").style.width=(n/inputs.length*100)+"%";$("checkCount").textContent=n+" / "+inputs.length+" "+t().checkCount}
inputs.forEach(x=>x.addEventListener("change",update));update();
}
$("languageToggle").addEventListener("click",()=>{lang=lang==="en"?"ar":"en";render()});
$("printBtn").addEventListener("click",()=>window.print());
$("app").addEventListener("click",e=>{const b=e.target.closest("[data-account]");if(b){selected=Number(b.dataset.account);render()}});
render();
})();
(() => {
"use strict";
const sizesByPlan={"challenge-one-step":[2500,5000,10000,25000,50000,100000,200000],"challenge-two-step":[2500,5000,10000,25000,50000,100000,200000],"instant-lite":[2500,5000,10000,25000,50000,100000],"instant-standard":[2500,5000,10000,25000,50000,100000],"instant-standard-solo-fx":[2500,5000,10000,25000,50000,100000],"one-step-solo-fx":[2500,5000,10000,25000,50000,100000,200000],"pro-one-step":[50000,100000,200000],"pro-two-step":[50000,100000,200000],"two-step-solo-fx":[2500,5000,10000,25000,50000,100000,200000]};
const hashOwners={"notional-volume":"challenge-one-step","floating-drawdown":"challenge-one-step","high-frequency-trading":"challenge-one-step","liquidity-abuse":"challenge-one-step","weekend-holding":"instant-standard","profit-concentration":"instant-standard"};
const dictionary={
"Challenge":"التحدّي","Instant Funding":"التمويل الفوري","Pro":"احترافي","One Step":"مرحلة واحدة","Two Step":"مرحلتان","1-Step Solo":"سولو مرحلة واحدة","Solo FX":"سولو فوركس","Standard":"قياسي","Lite":"لايت","Standard Solo":"قياسي سولو",
"Solo FX objectives":"أهداف سولو فوركس","A Forex only version of the Two Step Challenge with fewer rules. Pass Phase 1 and Phase 2, then trade the funded account.":"نسخة مخصصة للفوركس من تحدّي المرحلتين، بقواعد أقل. اجتز المرحلتين الأولى والثانية، ثم تداول على الحساب المموّل.",
"A streamlined evaluation with clear profit targets and defined risk rules.":"تقييم مبسّط بأهداف ربح واضحة وقواعد مخاطرة محددة.","Skip the evaluation and get your profits within hours of opening an account.":"تجاوز التقييم وابدأ التداول على حساب ممول مباشرة.","Pass our classic challenge and get a monthly salary on top for trading with consistency.":"اجتز التحدّي التقليدي واحصل على راتب شهري إضافي مقابل التداول بانضباط واستمرارية.",
"Show amounts for":"اعرض أحجام الحسابات","Phase 1":"المرحلة الأولى","Phase 2":"المرحلة الثانية","Funded":"الحساب المموّل","Step 1 of 2":"المرحلة 1 من 2","Step 2 of 2":"المرحلة 2 من 2",
"Profit target":"هدف الربح","Daily loss limit":"حد الخسارة اليومي","Maximum loss":"الحد الأقصى للخسارة","Max drawdown":"أقصى تراجع","Daily drawdown":"التراجع اليومي","Trading period":"مدة التداول","Minimum trading days":"الحد الأدنى لأيام التداول","Trading days":"أيام التداول","No time limit":"لا يوجد حد زمني","Unlimited":"غير محدود",
"Why Solo FX":"لماذا سولو فوركس؟","Reduced Commissions":"عمولات مخفّضة","Increased Drawdown Limits":"حدود تراجع أعلى","Rules":"القواعد","Simplifier":"تبسيط القواعد","Strike rules":"قواعد المخالفات","Floating drawdown":"التراجع العائم","Notional volume":"حجم التداول الاسمي","Good to know":"معلومات مهمة","Account reset":"إعادة ضبط الحساب","Account refresh":"تحديث الحساب",
"Daily loss":"الخسارة اليومية","Maximum drawdown":"أقصى تراجع","Hard breach":"مخالفة جسيمة","Soft breach":"مخالفة بسيطة","Hard breaches":"المخالفات الجسيمة","Soft breaches":"المخالفات البسيطة","Strike":"مخالفة","Strikes":"المخالفات","Removed":"تمت الإزالة","Recoverable":"قابل للاستعادة","What is it?":"ما المقصود؟","How it works":"كيف يعمل؟","Learn more":"اعرف المزيد","Important":"مهم","Note":"ملاحظة","Example":"مثال","Examples":"أمثلة","Allowed":"مسموح","Not allowed":"غير مسموح","Yes":"نعم","No":"لا",
"Daily":"يومي","Weekly":"أسبوعي","Monthly":"شهري","Forex only":"الفوركس فقط","All instruments":"جميع الأدوات","Trading rules":"قواعد التداول","Account size":"حجم الحساب","Account balance":"رصيد الحساب","Starting balance":"الرصيد الابتدائي","Profit split":"تقاسم الأرباح","Payout":"سحب الأرباح","Payouts":"سحوبات الأرباح","Consistency":"الاستمرارية","Consistency rule":"قاعدة الاستمرارية",
"Weekend holding":"الاحتفاظ بالصفقات خلال عطلة نهاية الأسبوع","News trading":"التداول وقت الأخبار","Copy trading":"نسخ التداول","Expert Advisors":"المستشارون الآليون","High-frequency trading":"التداول عالي التردد","Liquidity abuse":"استغلال السيولة","Profit concentration":"تركّز الأرباح","Maximum risk":"الحد الأقصى للمخاطرة","Risk management":"إدارة المخاطر","Trading objectives":"أهداف التداول","Objectives":"الأهداف","Before you start":"قبل أن تبدأ","Please note":"يرجى الانتباه","For example":"على سبيل المثال","per day":"في اليوم","per week":"في الأسبوع","calendar days":"أيام تقويمية","business days":"أيام عمل",
"Trading":"التداول","Account":"الحساب","Rules & Objectives":"القواعد والأهداف","Loading trading rules…":"جارٍ تحميل قواعد التداول…","Loading…":"جارٍ التحميل…","Unable to load this rules file. Check the local data directory.":"تعذّر تحميل ملف القواعد. تحقق من ملفات البيانات المحلية.",
"Search":"بحث","Close":"إغلاق","Open":"فتح","View":"عرض","Details":"التفاصيل","More":"المزيد","Less":"أقل","Minimum":"الحد الأدنى","Maximum":"الحد الأقصى","Target":"الهدف","Balance":"الرصيد","Equity":"حقوق الملكية","Initial":"ابتدائي","Floating":"عائم","Fixed":"ثابت","Trailing":"متتبع","Applicable":"ينطبق","Not applicable":"لا ينطبق","Reset fee":"رسوم إعادة الضبط","Free":"مجاني","Included":"مشمول",
"You can":"يمكنك","You must":"يجب عليك","You cannot":"لا يمكنك","This means":"هذا يعني","In this case":"في هذه الحالة","At any time":"في أي وقت","After":"بعد","Before":"قبل","During":"أثناء","Once":"بمجرد","days":"أيام","day":"يوم","hours":"ساعات","hour":"ساعة","minutes":"دقائق","minute":"دقيقة","profit":"الربح","loss":"الخسارة","drawdown":"التراجع","limit":"الحد","funded":"مموّل","funding":"التمويل","challenge":"التحدّي","phase":"المرحلة","Total":"الإجمالي","Current":"الحالي","Initial balance":"الرصيد الابتدائي","Maximum daily loss":"أقصى خسارة يومية","Maximum loss limit":"حد الخسارة الأقصى",
"Evaluation":"التقييم",
"Simpler":"أبسط",
"Stage Two":"المرحلة الثانية",
"The same window covers every instrument, Asian indices included.":"النافذة نفسها تشمل جميع الأدوات، بما فيها مؤشرات الأسواق الآسيوية.",
"$1,000,000 open at once":"إجمالي مراكز مفتوحة بقيمة مليون دولار في الوقت نفسه.",
"High Frequency Trading":"التداول عالي التردد","Profit by trade duration":"الأرباح حسب مدة الصفقة","Profit by position":"الأرباح حسب المركز","Top position":"المركز الأعلى ربحًا","Other positions":"بقية المراكز","24-hour UTC window":"نافذة 24 ساعة بتوقيت UTC","Restricted window":"الفترة المقيّدة","Share of total profit":"حصة الأرباح من الإجمالي","Under 2 minutes":"أقل من دقيقتين","2 minutes or more":"دقيقتان فأكثر",
"Liquidity Abuse":"إساءة استخدام السيولة",
"Profit Concentration":"تركّز الأرباح",
"Weekend Holding":"الاحتفاظ خلال عطلة نهاية الأسبوع",
"On your dashboard":"في لوحة التحكم",
"Back to $5,000":"العودة إلى 5,000 دولار",
"Back to $50,000":"العودة إلى 50,000 دولار",
"Don't get any strikes":"تجنّب تسجيل المخالفات",
"Next to the standard Two-Step":"إلى جانب خطة المرحلتين القياسية",
"Trading Limit":"حدود التداول",
"To pass":"لاجتياز التقييم",
"To start":"للبدء",
"Everything else":"كل ما عدا ذلك",
"Funded only":"للحساب المموّل فقط",
"Challenge only":"للتحدّي فقط",
"Open P&L":"الأرباح والخسائر العائمة",
"Monthly salary of $500":"راتب شهري بقيمة 500 دولار",
"On demand · up to 85% split":"عند الطلب · حصة أرباح تصل إلى 85%",
"On demand · up to 90% split":"عند الطلب · حصة أرباح تصل إلى 90%",
"On demand · up to 95% split":"عند الطلب · حصة أرباح تصل إلى 95%",
"Late night trades, 21:00 to 22:59 UTC, are not limited.":"لا توجد قيود على التداولات الليلية من 21:00 إلى 22:59 بالتوقيت العالمي UTC.",
"Quick trades are fine. No limit on profit from trades under 2 minutes.":"الصفقات السريعة مسموحة، ولا يوجد حد للأرباح الناتجة عن الصفقات التي تقل مدتها عن دقيقتين.",
"Trade as often as you like. 100 or more trades in 12 hours will not put your account under review.":"تداول بالوتيرة التي تناسبك. تنفيذ 100 صفقة أو أكثر خلال 12 ساعة لا يضع حسابك قيد المراجعة.",
"Only closed trades count. Overlapping trades on the same symbol in the same direction count as one position, and a partial close stays part of it.":"تُحتسب الصفقات المغلقة فقط. الصفقات المتداخلة على الأداة نفسها وبالاتجاه نفسه تُحسب مركزًا واحدًا، ويظل الإغلاق الجزئي جزءًا منه.",
"Under 20% of your profit may come from trades held less than 2 minutes.":"يجب ألا تتجاوز الأرباح الناتجة عن الصفقات التي تقل مدتها عن دقيقتين نسبة 20% من إجمالي أرباحك.",
"Under 20% of your profit may come from trades opened and closed 21:00 to 22:59 UTC.":"يجب ألا تتجاوز الأرباح الناتجة عن الصفقات المفتوحة والمغلقة بين 21:00 و22:59 UTC نسبة 20% من إجمالي أرباحك.",
"Under 60% of your profit may come from a single position.":"يجب ألا تتجاوز الأرباح الناتجة عن مركز واحد نسبة 60% من إجمالي أرباحك.",
"2 profitable days":"يومان رابحان",
"3 profitable days":"3 أيام رابحة",
"4 profitable days":"4 أيام رابحة",
"5 profitable days":"5 أيام رابحة",
"4 days of 0.5%":"4 أيام بنسبة 0.5%",
"3 rules off":"تعطيل 3 قواعد",
"1,200% available":"المتاح 1,200%",
"2,400% available":"المتاح 2,400%",
"Floor $4,500":"الحد الأدنى 4,500 دولار",
"Floor $4,550":"الحد الأدنى 4,550 دولار",
"Floor $4,625":"الحد الأدنى 4,625 دولار",
"Floor $4,650":"الحد الأدنى 4,650 دولار",
"Floor $4,700":"الحد الأدنى 4,700 دولار",
"Floor $45,000":"الحد الأدنى 45,000 دولار",
"Floor $46,000":"الحد الأدنى 46,000 دولار",
"Limit −$1,000":"الحد −1,000 دولار",
"Limit −$100":"الحد −100 دولار",
"Limit −$125":"الحد −125 دولار",
"Limit −$75":"الحد −75 دولار",
"Limit, 1.5% of the initial balance":"الحد: 1.5% من الرصيد الابتدائي",
"Limit, 2% of the initial balance":"الحد: 2% من الرصيد الابتدائي",
"Limit, 2.5% of the initial balance":"الحد: 2.5% من الرصيد الابتدائي",
"$1,000 open at once":"1,000 دولار كحد أقصى مفتوح في الوقت نفسه",
"$200,000 open at once":"200,000 دولار كحد أقصى مفتوح في الوقت نفسه",
"2,500 profit":"ربح 2,500 دولار",
"250 profit":"ربح 250 دولارًا",
"375 profit":"ربح 375 دولارًا",
"500 profit":"ربح 500 دولار",
"3,750 profit":"ربح 3,750 دولارًا",
"5,000 profit":"ربح 5,000 دولار",
"$150 a day":"150 دولارًا يوميًا",
"$175 a day":"175 دولارًا يوميًا",
"$200 a day":"200 دولار يوميًا",
"$225 a day":"225 دولارًا يوميًا",
"$250 a day":"250 دولارًا يوميًا",
"$100 per symbol":"100 دولار لكل أداة",
"$125 per symbol":"125 دولارًا لكل أداة",
"$75 per symbol":"75 دولارًا لكل أداة",
"$1,000 per symbol":"1,000 دولار لكل أداة",
"One strike with no warning, and that payout drops to 10%.":"مخالفة واحدة دون إنذار، وتنخفض حصة أرباح السحب إلى 10%.",
"Two Step 100 trades / 12 h":"المرحلتان: 100 صفقة / 12 ساعة",
"Two Step 20%":"المرحلتان: 20%",
"Two Step":"مرحلتان",
"One Step":"مرحلة واحدة",
"Fri 17:00":"الجمعة 17:00",
"Sun 17:00":"الأحد 17:00",
"14 days":"14 يومًا",
"Day one":"اليوم الأول",
"One window":"نافذة واحدة",
"Open P&L, all XAU/USD trades":"الأرباح والخسائر العائمة لجميع صفقات XAU/USD",
"A fresh start, same plan":"بداية جديدة بالخطة نفسها",
"Not checked on Solo FX, for the life of the account.":"لا يُفحص هذا الشرط في سولو فوركس طوال عمر الحساب.",
"Not checked on Standard Solo, for the life of the account.":"لا يُفحص هذا الشرط في ستاندرد سولو طوال عمر الحساب.",
"Not checked on 1-Step Solo, for the life of the account.":"لا يُفحص هذا الشرط في سولو بمرحلة واحدة طوال عمر الحساب.",
"Maximum daily loss":"أقصى خسارة يومية",
"Max drawdown":"أقصى تراجع",
"Daily drawdown":"التراجع اليومي",
"Open at once":"مفتوح في الوقت نفسه",
"available":"متاح",
"per symbol":"لكل أداة",
"a day":"يوميًا",
"per day":"في اليوم",
"per cycle":"لكل دورة",
"New York time":"توقيت نيويورك",
"Thin-liquidity window":"فترة انخفاض السيولة",
"A Forex only version of Instant Standard with fewer rules. Funded from day one: no challenge and no profit target.":"نسخة فوركس فقط من الخطة القياسية الفورية، بقواعد أقل. تمويل من اليوم الأول دون تحدٍّ أو هدف ربح.",
"A Forex only version of the One Step Challenge with fewer rules. Pass the evaluation, then trade the funded account.":"نسخة فوركس فقط من تحدّي المرحلة الواحدة، بقواعد أقل. اجتز التقييم ثم تداول على الحساب المموّل.",
"Instant Lite objectives":"أهداف التمويل الفوري لايت",
"Instant Standard Solo FX objectives":"أهداف القياسي الفوري سولو فوركس",
"Instant Standard objectives":"أهداف التمويل الفوري القياسي",
"One-Step Solo FX objectives":"أهداف سولو فوركس بمرحلة واحدة",
"Pro One Step objectives":"أهداف برو بمرحلة واحدة",
"Pro Two Step objectives":"أهداف برو بمرحلتين",
"Two Step objectives":"أهداف المرحلتين",
"Funded from day one: no challenge and no profit target.":"تمويل من اليوم الأول: دون تحدٍّ أو هدف ربح.",
"Funded from day one: no challenge and no profit target. Tighter limits than Standard.":"تمويل من اليوم الأول دون تحدٍّ أو هدف ربح، مع حدود أكثر صرامة من القياسي.",
"Funded from your very first trade":"حساب مموّل منذ أول صفقة",
"No evaluation":"دون تقييم",
"No target when funded":"لا يوجد هدف ربح بعد التمويل",
"Pass Stage One and Stage Two, then trade a funded account that also pays a monthly salary.":"اجتز المرحلة الأولى والثانية، ثم تداول على حساب مموّل يمنحك راتبًا شهريًا أيضًا.",
"Pass Stage One and Stage Two, then trade the funded account.":"اجتز المرحلة الأولى والثانية، ثم تداول على الحساب المموّل.",
"Pass one evaluation, then trade a funded account that also pays a monthly salary.":"اجتز تقييمًا واحدًا، ثم تداول على حساب مموّل يمنحك راتبًا شهريًا أيضًا.",
"Pass one evaluation, then trade the funded account.":"اجتز تقييمًا واحدًا، ثم تداول على الحساب المموّل.",
"After 14 days · up to 95% split":"بعد 14 يومًا · حصة أرباح تصل إلى 95%",
"On demand · up to 85% split":"عند الطلب · حصة أرباح تصل إلى 85%",
"On demand · up to 90% split":"عند الطلب · حصة أرباح تصل إلى 90%",
"On demand · up to 95% split":"عند الطلب · حصة أرباح تصل إلى 95%",
"Monthly salary of $500":"راتب شهري بقيمة 500 دولار",
"Targets 10% then 5%":"الأهداف: 10% ثم 5%",
"Minimum payout 1%":"الحد الأدنى للسحب 1%",
"5 Strikes = Account Closure":"5 مخالفات = إغلاق الحساب",
"One strike with no warning, and that payout drops to 10%.":"مخالفة واحدة دون إنذار، وتنخفض حصة أرباح السحب إلى 10%.",
"The first breach is a formal warning. After that, each breach is one strike and that payout drops to 10%.":"المخالفة الأولى إنذار رسمي. بعد ذلك، تُحتسب كل مخالفة كنقطة مخالفة وتنخفض حصة أرباح السحب إلى 10%.",
"During Funded Status, if the account experiences more than 2% floating drawdown on any symbol, a Strike will be issued, and the next payout reduced to a 10% profit split.":"أثناء حالة التمويل، إذا تجاوز التراجع العائم على أي أداة 2%، تُسجّل مخالفة وتُخفض حصة أرباح السحب التالي إلى 10%.",
"During Funded Status, if the account experiences more than 2.5% floating drawdown on any symbol, a Strike will be issued, and the next payout reduced to a 10% profit split.":"أثناء حالة التمويل، إذا تجاوز التراجع العائم على أي أداة 2.5%، تُسجّل مخالفة وتُخفض حصة أرباح السحب التالي إلى 10%.",
"Request a payout while it is active and you get one strike, and that payout drops to 10%.":"طلب السحب أثناء سريانها يؤدي إلى تسجيل مخالفة وخفض حصة أرباح ذلك السحب إلى 10%.",
"Request a payout while it is active and you get one strike, and that payout drops to 10%. In Stage One and Two it only shows in your progression report.":"طلب السحب أثناء سريانها يؤدي إلى تسجيل مخالفة وخفض حصة أرباح ذلك السحب إلى 10%. في المرحلتين الأولى والثانية تظهر في تقرير التقدم فقط.",
"Request a payout while it is active and you get one strike, and that payout drops to 10%. In the evaluation it only shows in your progression report.":"طلب السحب أثناء سريانها يؤدي إلى تسجيل مخالفة وخفض حصة أرباح ذلك السحب إلى 10%. أثناء التقييم تظهر في تقرير التقدم فقط.",
"Close non crypto trades before Friday 17:00 New York time.":"أغلق صفقات الأصول غير المشفّرة قبل الجمعة الساعة 17:00 بتوقيت نيويورك.",
"Close non crypto trades before Friday 17:00. Crypto can stay open.":"أغلق صفقات الأصول غير المشفّرة قبل الجمعة الساعة 17:00. يمكن إبقاء صفقات العملات المشفّرة مفتوحة.",
"Late night trades, 21:00 to 22:59 UTC, are not limited.":"لا توجد قيود على التداولات الليلية من 21:00 إلى 22:59 بالتوقيت العالمي UTC.",
"Quick trades are fine. No limit on profit from trades under 2 minutes.":"الصفقات السريعة مسموحة. لا يوجد حد للأرباح الناتجة عن الصفقات التي تقل مدتها عن دقيقتين.",
"Trade as often as you like. 100 or more trades in 12 hours will not put your account under review.":"تداول بالوتيرة التي تناسبك. تنفيذ 100 صفقة أو أكثر خلال 12 ساعة لا يضع حسابك قيد المراجعة.",
"Only closed trades count. Overlapping trades on the same symbol in the same direction count as one position, and a partial close stays part of it.":"تُحتسب الصفقات المغلقة فقط. الصفقات المتداخلة على الأداة نفسها وبالاتجاه نفسه تُحسب مركزًا واحدًا، ويظل الإغلاق الجزئي جزءًا منه.",
"Under 20% of your profit may come from trades held less than 2 minutes.":"يجب ألا تتجاوز الأرباح الناتجة عن الصفقات التي تقل مدتها عن دقيقتين نسبة 20% من إجمالي أرباحك.",
"Under 20% of your profit may come from trades opened and closed 21:00 to 22:59 UTC.":"يجب ألا تتجاوز الأرباح الناتجة عن الصفقات المفتوحة والمغلقة بين 21:00 و22:59 UTC نسبة 20% من إجمالي أرباحك.",
"Under 60% of your profit may come from a single position.":"يجب ألا تتجاوز الأرباح الناتجة عن مركز واحد نسبة 60% من إجمالي أرباحك.",
"The combined floating profit on each symbol may drop to −2.5% of the initial account balance.":"يمكن أن ينخفض إجمالي الربح العائم لكل أداة إلى ‎−2.5% من رصيد الحساب الابتدائي.",
"The total open volume across all open positions should not exceed 2,000% of the account balance.":"يجب ألا يتجاوز إجمالي حجم المراكز المفتوحة 2,000% من رصيد الحساب.",
"The total open volume across all open positions should not exceed 4,000% of the account balance.":"يجب ألا يتجاوز إجمالي حجم المراكز المفتوحة 4,000% من رصيد الحساب.",
"On a $5K account your open trades can add up to $200,000. A new trade that takes the total to $208,000 is a breach, even if margin allows it.":"في حساب بقيمة 5,000 دولار، يمكن أن يصل إجمالي الصفقات المفتوحة إلى 200,000 دولار. فتح صفقة ترفع الإجمالي إلى 208,000 دولار يُعد مخالفة، حتى لو سمح الهامش بذلك.",
"On a $50K account your open trades can add up to $1,000,000. A new trade that takes the total to $1,040,000 is a breach, even if margin allows it.":"في حساب بقيمة 50,000 دولار، يمكن أن يصل إجمالي الصفقات المفتوحة إلى 1,000,000 دولار. فتح صفقة ترفع الإجمالي إلى 1,040,000 دولار يُعد مخالفة، حتى لو سمح الهامش بذلك.",
"The Solo plan strips back some of the rules applied to other accounts to give a simpler trading experience. Below are the rules which are not applicable to the Solo plan:":"تخفّف خطة سولو بعض القواعد المفروضة على الحسابات الأخرى لتوفير تجربة تداول أبسط. فيما يلي القواعد غير المطبّقة على خطة سولو:",
"Broke a strike rule in your challenge? Start again from the starting balance instead of losing the account.":"هل خالفت إحدى قواعد المخالفات في التحدّي؟ ابدأ من جديد برصيد البداية بدلًا من خسارة الحساب.",
"Close to your max drawdown on a funded account? Pay once to restart it on fresh conditions.":"هل اقترب حسابك المموّل من الحد الأقصى للتراجع؟ ادفع مرة واحدة لإعادة تشغيله بشروط جديدة.",
"A fresh start, same plan":"بداية جديدة، بالخطة نفسها",
"Two ways to keep going":"طريقتان لمواصلة التداول",
"Fix it before you ask for a payout":"عالج المخالفة قبل طلب السحب",
"Best day under 25% of profit":"يجب ألا يتجاوز أفضل يوم تداول 25% من الأرباح",
"Checked once you have 10 or more closed trades in the cycle.":"يُفحص هذا الشرط عند وجود 10 صفقات مغلقة أو أكثر خلال دورة السحب.",
"Not checked on 1-Step Solo, for the life of the account.":"لا يُطبّق على حساب سولو بمرحلة واحدة طوال مدة الحساب.",
"Not checked on Solo FX, for the life of the account.":"لا يُطبّق على حساب سولو فوركس طوال مدة الحساب.",
"Not checked on Standard Solo, for the life of the account.":"لا يُطبّق على حساب ستاندرد سولو طوال مدة الحساب.",
"Forex only on MT5":"الفوركس فقط على MT5",
"All instruments":"جميع الأدوات",
"Challenge only":"للتحدّي فقط",
"Funded only":"للحساب المموّل فقط",
"One window":"نافذة واحدة",
"Thin-liquidity window":"فترة انخفاض السيولة",
"Market closed for the weekend":"إغلاق السوق خلال عطلة نهاية الأسبوع",
"Longer trades":"الصفقات الأطول",
"Trades under 2 minutes":"الصفقات التي تقل مدتها عن دقيقتين",
"Open P&L":"الأرباح والخسائر العائمة",
"Profit made in the window ·":"الأرباح المحققة خلال النافذة ·",
"Within 10% of max drawdown":"ضمن 10% من الحد الأقصى للتراجع",
"Mon":"الإثنين",
"Tue":"الثلاثاء",
"Wed":"الأربعاء",
"Thu":"الخميس",
"Fri":"الجمعة",
"Sat":"السبت",
"Sun":"الأحد",
"New York":"نيويورك",
"New York time":"توقيت نيويورك",
"UTC":"التوقيت العالمي UTC",
"Pass":"اجتياز",
"Start":"ابدأ",
"Buy":"شراء",
"Breach":"مخالفة",
"Warning":"تحذير",
"Safe":"آمن",
"Paid":"مدفوع",
"Off":"إيقاف",
"On":"تشغيل",
"N/A":"غير متاح",
"Everything else":"كل ما عدا ذلك",
"Room left":"المساحة المتبقية",
"Limit":"الحد",
"Limits":"الحدود",
"How it is measured":"طريقة الاحتساب",
"What happens":"ما الذي يحدث؟",
"When":"متى؟",
"Why":"لماذا؟",
"You get":"تحصل على",
"You leave a gold trade open past Friday 17:00 New York without the Weekend Holding add-on. Crypto trades may stay open.":"إذا أبقيت صفقة ذهب مفتوحة بعد الجمعة 17:00 بتوقيت نيويورك دون إضافة الاحتفاظ بعطلة نهاية الأسبوع، تُسجّل مخالفة. يمكن إبقاء صفقات العملات المشفّرة مفتوحة.",
"You made $2,000 this cycle and $600 (30%) came from trades opened and closed between 21:00 and 22:59 UTC. Trading the Asian session itself is fine.":"حققت 2,000 دولار في هذه الدورة، وجاء 600 دولار (30%) من صفقات فُتحت وأُغلقت بين 21:00 و22:59 UTC. التداول خلال الجلسة الآسيوية بحد ذاته مسموح.",
"You made $3,500 this cycle and $1,050 of it (30%) came from trades held under 2 minutes. Make more on longer trades to get under 20%.":"حققت 3,500 دولار في هذه الدورة، وجاء 1,050 دولارًا (30%) من صفقات استمرت أقل من دقيقتين. زد أرباح الصفقات الأطول لخفض النسبة إلى أقل من 20%.",
"You made $3,500 this cycle and $2,450 of it (70%) came from one XAUUSD buy position. Profit from other positions brings it under 60%.":"حققت 3,500 دولار في هذه الدورة، وجاء 2,450 دولارًا (70%) من مركز شراء واحد على XAUUSD. تساعد أرباح المراكز الأخرى على خفض النسبة إلى أقل من 60%.",
"profit split":"حصة الأرباح",
"to your first payout":"حتى أول عملية سحب",
"after that":"بعد ذلك",
"of profit, one position":"من الأرباح من مركز واحد",
"of profit, under 2 minutes":"من الأرباح من صفقات أقل من دقيقتين",
"of profit, 21:00 to 22:59 UTC":"من الأرباح بين 21:00 و22:59 UTC",
};
const rules=document.getElementById("rules"),langBtn=document.getElementById("language-toggle");

const cache=new Map(),pageTextCache=new Map(),inflightReads=new Map();
const MAX_FRAGMENT_CACHE=4,MAX_TEXT_CACHE=8,persistentCacheName="ffmt5-rules-v4";
const safeStorage={get(key,fallback){try{return localStorage.getItem(key)||fallback;}catch{return fallback;}},set(key,value){try{localStorage.setItem(key,value);}catch{}}};
let language=safeStorage.get("ffmt5-language","en");
if(!["en","ar"].includes(language))language="en";

let current={plan:"two-step-solo-fx",size:5000},requestId=0;
function remember(map,key,value,max){map.delete(key);map.set(key,value);while(map.size>max)map.delete(map.keys().next().value);return value;}
function hashId(){if(!location.hash)return "";try{return decodeURIComponent(location.hash.slice(1));}catch{return location.hash.slice(1);}}
const escapeRegExp=value=>value.replace(/[|\\{}()[\]^$+*?.-]/g,"\\$&");
const translationPattern=new RegExp("(?<![A-Za-z0-9])(?:"+Object.keys(dictionary).sort((a,b)=>b.length-a.length).map(escapeRegExp).join("|")+")(?![A-Za-z0-9])","g");
const translateText=value=>String(value).replace(translationPattern,match=>dictionary[match]);
let languageNodes=[],languageAttributes=[];
function registerLanguageNodes(root){
 languageNodes=[];languageAttributes=[];const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){const node=walker.currentNode,parent=node.parentElement;if(!parent||parent.closest("script,style,svg,code,pre,.site-tools"))continue;const english=node.nodeValue;if(english.trim())languageNodes.push({node,english,arabic:translateText(english)});}
 root.querySelectorAll("*").forEach(el=>{if(el.closest("script,style,svg,code,pre,.site-tools"))return;["aria-label","title","placeholder","alt"].forEach(name=>{const english=el.getAttribute(name);if(english&&english.trim())languageAttributes.push({el,name,english,arabic:translateText(english)});});});
}
function applyLanguage(){
 const ar=language==="ar";document.documentElement.lang=language;document.documentElement.dir=ar?"rtl":"ltr";rules.lang=language;rules.dir=ar?"rtl":"ltr";
 document.title=ar?"FFMT5 | قواعد وأهداف التداول":"FFMT5 | Trading Rules & Objectives";
 const description=document.querySelector('meta[name="description"]');if(description)description.content=ar?"دليل تفاعلي لقواعد التداول وأهداف الحسابات وحدود التراجع في Finotive Funding.":"Explore Finotive Funding trading rules, challenge objectives, drawdown limits and funded account conditions.";
 languageNodes.forEach(item=>{if(item.node.isConnected)item.node.nodeValue=ar?item.arabic:item.english;});
 languageAttributes.forEach(item=>{if(item.el.isConnected)item.el.setAttribute(item.name,ar?item.arabic:item.english);});
 langBtn.textContent=ar?"EN":"عربي";langBtn.title=ar?"التبديل إلى الإنجليزية":"Switch to Arabic";langBtn.setAttribute("aria-label",langBtn.title);
}
function localizeFragment(root){
 root.querySelectorAll("svg use[href]").forEach(el=>{const href=el.getAttribute("href");if(href&&href.includes("icons.svg"))el.setAttribute("href","./assets/icons.svg"+href.slice(href.indexOf("#")));});
 root.querySelectorAll("a[href]").forEach(a=>{const raw=a.getAttribute("href");if(!raw)return;try{const url=new URL(raw,location.href);if(url.pathname.endsWith("/rules")||url.pathname==="/rules"){a.dataset.localPlan=url.searchParams.get("plan")||"";a.dataset.localSize=url.searchParams.get("size")||"";a.href="#";a.removeAttribute("wire:navigate.preserve-scroll");}else if(url.hostname==="finotivefunding.com"&&url.pathname.includes("/images/"))a.href="#";}catch{}});
}
function extractBindings(root){
 root.querySelectorAll('[role="tablist"]').forEach(list=>{
  let owner=list.parentElement;
  while(owner&&root.contains(owner)&&!(/\btab\s*:/.test(owner.getAttribute("x-data")||"")))owner=owner.parentElement;
  if(owner)owner.dataset.ffTabScope="1";
  list.querySelectorAll('[role="tab"]').forEach(button=>{const expression=button.getAttribute("x-on:click")||"",match=expression.match(/tab\s*=\s*['"]([^'"]+)['"]/);if(match)button.dataset.ffTab=match[1];});
 });
 root.querySelectorAll("[x-show]").forEach(panel=>{const expression=panel.getAttribute("x-show")||"",match=expression.match(/tab\s*===?\s*['"]([^'"]+)['"]/);if(match)panel.dataset.ffShow=match[1];});
 root.querySelectorAll("[x-cloak], [x-bind\\:hidden]").forEach(el=>{if(el.hasAttribute("x-cloak")||el.hasAttribute("x-bind:hidden"))el.hidden=true;});
 root.querySelectorAll("*").forEach(el=>Array.from(el.attributes).forEach(attribute=>{if(attribute.name.startsWith("x-")||attribute.name.startsWith("wire:"))el.removeAttribute(attribute.name);}));
}
function wireRuleTooltips(root){
 const close=tooltip=>{
  const panel=tooltip.querySelector("[data-flux-tooltip-content]"),button=tooltip.querySelector("button[data-ff-rule-tooltip-trigger]");
  if(panel){panel.hidden=true;panel.style.display="none";}
  if(button)button.setAttribute("aria-expanded","false");
  tooltip.removeAttribute("data-ff-tooltip-open");
 };
 const place=tooltip=>{
  const button=tooltip.querySelector("button[data-ff-rule-tooltip-trigger]"),panel=tooltip.querySelector("[data-flux-tooltip-content]");
  if(!button||!panel)return;
  const rect=button.getBoundingClientRect(),gap=8,edge=16,width=document.documentElement.clientWidth,height=document.documentElement.clientHeight,rtl=(document.documentElement.dir||root.dir)==="rtl";
  panel.dir=rtl?"rtl":"ltr";panel.style.direction=rtl?"rtl":"ltr";
  panel.hidden=false;panel.style.display="block";panel.style.left="0px";panel.style.top="0px";
  const box=panel.getBoundingClientRect(),anchorLeft=rtl?rect.right-box.width:rect.left;
  let left=Math.max(edge,Math.min(anchorLeft,width-box.width-edge)),top=rect.bottom+gap;
  if(top+box.height>height-edge)top=rect.top-box.height-gap;
  top=Math.max(edge,Math.min(top,height-box.height-edge));
  panel.style.left=left+"px";panel.style.top=top+"px";
 };
 root.querySelectorAll('ui-tooltip[data-flux-tooltip]').forEach(tooltip=>{
  const button=tooltip.querySelector("button"),panel=tooltip.querySelector("[data-flux-tooltip-content]");
  if(!button||!panel)return;
  button.dataset.ffRuleTooltipTrigger="1";
  tooltip.classList.remove("pointer-coarse:hidden");
  tooltip.parentElement?.querySelectorAll("span[aria-label]").forEach(el=>{if(!tooltip.contains(el))el.hidden=true;});
  panel.removeAttribute("popover");panel.hidden=true;panel.style.display="none";panel.setAttribute("role","tooltip");
  panel.style.position="fixed";panel.style.zIndex="1000";panel.style.width="min(280px, calc(100vw - 32px))";panel.style.maxHeight="min(70vh, 420px)";panel.style.overflowY="auto";panel.style.pointerEvents="auto";
  if(!panel.id)panel.id="ff-solo-rules-note";
  button.type="button";button.style.touchAction="manipulation";
  button.setAttribute("aria-controls",panel.id);button.setAttribute("aria-expanded","false");
  if(button.dataset.ffRuleTooltipBound)return;
  button.dataset.ffRuleTooltipBound="1";
  button.addEventListener("click",event=>{
   event.preventDefault();
   const wasOpen=!panel.hidden;
   root.querySelectorAll('ui-tooltip[data-ff-tooltip-open]').forEach(item=>{if(item!==tooltip)close(item);});
   if(wasOpen){close(tooltip);return;}
   place(tooltip);tooltip.setAttribute("data-ff-tooltip-open","");button.setAttribute("aria-expanded","true");
  });
 });
 if(root.dataset.ffRuleTooltipBound)return;
 root.dataset.ffRuleTooltipBound="1";
 document.addEventListener("click",event=>{
  root.querySelectorAll('ui-tooltip[data-ff-tooltip-open]').forEach(tooltip=>{if(!tooltip.contains(event.target))close(tooltip);});
 });
 document.addEventListener("keydown",event=>{
  if(event.key!=="Escape")return;
  root.querySelectorAll('ui-tooltip[data-ff-tooltip-open]').forEach(tooltip=>{close(tooltip);tooltip.querySelector("button[data-ff-rule-tooltip-trigger]")?.focus();});
 });
 const reposition=()=>root.querySelectorAll('ui-tooltip[data-ff-tooltip-open]').forEach(place);
 window.addEventListener("resize",reposition,{passive:true});
 window.addEventListener("scroll",reposition,{capture:true,passive:true});
}
function wireAccordions(root){
 root.querySelectorAll(".group\\/row").forEach(row=>{
  const button=row.querySelector(":scope > button"),panel=row.querySelector(":scope > div");if(!button||!panel||button.dataset.ffBound)return;
  button.dataset.ffBound="1";button.setAttribute("type","button");const target=hashId()?document.getElementById(hashId()):null,open=row.id===hashId()||!!(target&&row.contains(target));row.dataset.open=String(open);panel.hidden=!open;button.setAttribute("aria-expanded",String(open));
  button.addEventListener("click",()=>{const next=row.dataset.open!=="true";row.dataset.open=String(next);panel.hidden=!next;button.setAttribute("aria-expanded",String(next));});
 });
}
function wireTabs(root){
 root.querySelectorAll('[role="tablist"]').forEach(list=>{
  const scope=list.closest("[data-ff-tab-scope]")||root;
  const buttons=Array.from(list.querySelectorAll('[role="tab"][data-ff-tab]')),panels=Array.from(scope.querySelectorAll("[data-ff-show]"));if(!buttons.length||!panels.length)return;
  const panelFor=value=>panels.find(panel=>panel.dataset.ffShow===value&&panel.tagName!=="SPAN");
  const activate=value=>{
   buttons.forEach(button=>{const selected=button.dataset.ffTab===value;button.setAttribute("aria-selected",String(selected));button.tabIndex=selected?0:-1;const panel=panelFor(button.dataset.ffTab);if(panel){if(!panel.id)panel.id="ff-panel-"+button.dataset.ffTab;button.setAttribute("aria-controls",panel.id);}});
   panels.forEach(panel=>{const visible=panel.dataset.ffShow===value;panel.hidden=!visible;panel.setAttribute("aria-hidden",String(!visible));if(panel===panelFor(value)){panel.setAttribute("role","tabpanel");const button=buttons.find(item=>item.dataset.ffTab===value);if(button){if(!button.id)button.id="ff-tab-"+value;panel.setAttribute("aria-labelledby",button.id);}}});
   scope._ffActivateTab=activate;if(scope===root)root._ffActivateTab=activate;
  };
  const target=hashId()?document.getElementById(hashId()):null,requested=target&&root.contains(target)?(target.closest("[data-ff-show]")?.dataset.ffShow||target.dataset.tab||target.closest(".group\\/row")?.dataset.tab||""):"",selected=buttons.find(button=>button.getAttribute("aria-selected")==="true");
  activate(buttons.some(button=>button.dataset.ffTab===requested)?requested:(selected?.dataset.ffTab||buttons[0].dataset.ffTab));
  buttons.forEach((button,index)=>{
   button.addEventListener("click",()=>activate(button.dataset.ffTab));
   button.addEventListener("keydown",event=>{const rtl=getComputedStyle(list).direction==="rtl";let next=index;if(event.key==="Home")next=0;else if(event.key==="End")next=buttons.length-1;else if(event.key==="ArrowRight")next=(index+(rtl?-1:1)+buttons.length)%buttons.length;else if(event.key==="ArrowLeft")next=(index+(rtl?1:-1)+buttons.length)%buttons.length;else return;event.preventDefault();buttons[next].focus();activate(buttons[next].dataset.ffTab);});
  });
 });
}
function revealTarget(target){
 if(!target||!target.isConnected)return;
 let panel=target.closest("[data-ff-show]");
 while(panel){
  const tab=panel.dataset.ffShow,scope=panel.closest("[data-ff-tab-scope]");
  if(tab){if(scope&&typeof scope._ffActivateTab==="function")scope._ffActivateTab(tab);else if(typeof rules._ffActivateTab==="function")rules._ffActivateTab(tab);}
  panel=panel.parentElement?.closest("[data-ff-show]")||null;
 }
 const tab=target.dataset.tab||target.closest(".group\\/row")?.dataset.tab;
 if(tab){const scope=target.closest("[data-ff-tab-scope]");if(scope&&typeof scope._ffActivateTab==="function")scope._ffActivateTab(tab);else if(typeof rules._ffActivateTab==="function")rules._ffActivateTab(tab);}
 let row=target.closest(".group\\/row");
 while(row){const button=row.querySelector(":scope > button"),panel=row.querySelector(":scope > div");if(panel){row.dataset.open="true";panel.hidden=false;button?.setAttribute("aria-expanded","true");}row=row.parentElement?.closest(".group\\/row")||null;}
 if(!document.getElementById("ff-anchor-focus-style")){const style=document.createElement("style");style.id="ff-anchor-focus-style";style.textContent=".ff-anchor-focus{outline:2px solid var(--v4-brand,#00cc88)!important;outline-offset:5px;box-shadow:0 0 0 7px color-mix(in srgb,var(--v4-brand,#00cc88) 14%,transparent);border-radius:14px;transition:outline-color .2s,box-shadow .2s}";document.head.append(style);}
 rules.querySelector(".ff-anchor-focus")?.classList.remove("ff-anchor-focus");
 if(!target.hasAttribute("tabindex"))target.setAttribute("tabindex","-1");
 const reduced=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(!target.isConnected)return;
  target.classList.add("ff-anchor-focus");
  try{target.focus({preventScroll:true});}catch{}
  const margin=parseFloat(getComputedStyle(target).scrollMarginTop)||24;
  const top=Math.max(0,window.scrollY+target.getBoundingClientRect().top-margin-12);
  window.scrollTo({top,behavior:reduced?"auto":"smooth"});
  requestAnimationFrame(()=>{if(!target.isConnected)return;const drift=target.getBoundingClientRect().top-margin-12;if(Math.abs(drift)>3)window.scrollTo({top:Math.max(0,window.scrollY+drift),behavior:"auto"});});
 }));
}
async function readRuleFile(key,url){
 if(pageTextCache.has(key))return pageTextCache.get(key);if(inflightReads.has(key))return inflightReads.get(key);
 const task=(async()=>{
  let textValue=null;
  if("caches" in window){try{const store=await caches.open(persistentCacheName),saved=await store.match(url);if(saved)textValue=await saved.text();}catch(error){console.warn("FFMT5 cache read:",error);}}
  if(textValue===null){
   const response=await fetch(url,{cache:"no-cache"});if(!response.ok)throw Error("HTTP "+response.status);textValue=await response.text();
   if("caches" in window){try{const store=await caches.open(persistentCacheName);await store.put(url,new Response(textValue,{headers:{"Content-Type":"text/html; charset=utf-8"}}));}catch(error){console.warn("FFMT5 cache write:",error);}}
  }
  remember(pageTextCache,key,textValue,MAX_TEXT_CACHE);return textValue;
 })();
 inflightReads.set(key,task);try{return await task;}finally{inflightReads.delete(key);}
}
async function warmLocalRules(plan){
 if(navigator.connection?.saveData||!sizesByPlan[plan])return;
 const sizes=sizesByPlan[plan],index=sizes.indexOf(current.size),neighbors=[sizes[index-1],sizes[index+1]].filter(Boolean);
 await Promise.all(neighbors.map(size=>{const key=plan+"/"+size,url=new URL("./data/"+encodeURIComponent(plan)+"/"+size+".html",location.href).href;return readRuleFile(key,url).catch(error=>console.warn("FFMT5 preload skipped:",key,error));}));
}
async function load(plan,size,{push=true,hash=""}={}){
 if(hash){let requested="";try{requested=decodeURIComponent(hash.slice(1));}catch{requested=hash.slice(1);}if(hashOwners[requested])plan=hashOwners[requested];}
 if(!sizesByPlan[plan])plan="two-step-solo-fx";const sizes=sizesByPlan[plan],numericSize=Number(size);size=sizes.includes(numericSize)?numericSize:(sizes.includes(5000)?5000:sizes[0]);
 const id=++requestId,key=plan+"/"+size,url="./data/"+encodeURIComponent(plan)+"/"+size+".html";rules.setAttribute("aria-busy","true");rules.querySelector(".ff-load-error")?.remove();
 try{
  let fragment=cache.get(key);
  if(!fragment){const html=await readRuleFile(key,new URL(url,location.href).href),doc=new DOMParser().parseFromString(html,"text/html");localizeFragment(doc.body);extractBindings(doc.body);fragment=doc.body;remember(cache,key,fragment,MAX_FRAGMENT_CACHE);}
  if(id!==requestId)return;const content=document.createDocumentFragment();content.append(fragment.cloneNode(true));rules.replaceChildren(content);current={plan,size};
  wireAccordions(rules);wireTabs(rules);wireRuleTooltips(rules);registerLanguageNodes(rules);applyLanguage();
  const stateUrl=new URL(location.href);stateUrl.searchParams.set("plan",plan);stateUrl.searchParams.set("size",String(size));const nextUrl=stateUrl.pathname+stateUrl.search+(hash||"");
  if(push)history.pushState({plan,size},"",nextUrl);else history.replaceState({plan,size},"",nextUrl);
  const targetId=hash?(()=>{try{return decodeURIComponent(hash.slice(1));}catch{return hash.slice(1);}})():hashId();
  if(targetId)requestAnimationFrame(()=>revealTarget(document.getElementById(targetId)));
 }catch(error){
  if(id!==requestId)return;
  console.error("FFMT5 rules load failed:",error);let notice=rules.querySelector(".ff-load-error");
  if(!notice){notice=document.createElement("p");notice.className="ff-load-error";notice.setAttribute("role","alert");rules.prepend(notice);}
  notice.textContent=language==="ar"?"تعذّر تحميل هذه القواعد. تحقق من الاتصال أو أعد المحاولة.":"These rules could not be loaded. Check the connection and try again.";
 }finally{if(id===requestId)rules.setAttribute("aria-busy","false");}
}
rules.addEventListener("click",event=>{
 const link=event.target.closest("a[data-local-plan],a[href]");if(!link)return;
 if(link.dataset.localPlan){event.preventDefault();load(link.dataset.localPlan,link.dataset.localSize?Number(link.dataset.localSize):current.size,{hash:"#rules"});return;}
 const href=link.getAttribute("href")||"";
 if(href.startsWith("#")&&href.length>1){const id=(()=>{try{return decodeURIComponent(href.slice(1));}catch{return href.slice(1);}})(),owner=hashOwners[id],target=document.getElementById(id);if(owner&&owner!==current.plan){event.preventDefault();load(owner,current.size,{hash:"#"+encodeURIComponent(id)});return;}if(target&&rules.contains(target)){event.preventDefault();history.pushState({...current},"",location.pathname+location.search+"#"+encodeURIComponent(id));revealTarget(target);}}
});
langBtn.addEventListener("click",()=>{language=language==="en"?"ar":"en";safeStorage.set("ffmt5-language",language);applyLanguage();});
window.addEventListener("popstate",()=>{const url=new URL(location.href);load(url.searchParams.get("plan")||"two-step-solo-fx",Number(url.searchParams.get("size"))||5000,{push:false,hash:url.hash});});
applyLanguage();const initial=new URL(location.href);
load(initial.searchParams.get("plan")||"two-step-solo-fx",Number(initial.searchParams.get("size"))||5000,{push:false,hash:initial.hash});
if("caches" in window)caches.delete("ffmt5-rules-v3").catch(()=>{});
const scheduleWarm=()=>warmLocalRules(current.plan);
if("requestIdleCallback" in window)requestIdleCallback(scheduleWarm,{timeout:1800});else setTimeout(scheduleWarm,900);
})();
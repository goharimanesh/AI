/* ============================================================
   جلسه ۹ — افزونه (script-plus.js)
   بخش A: پرونده دانشمندان، دیوار ویدیو، بازی‌های تاریخ
   به متغیرها و توابع script.js وابسته است: $, fit, pal, txt, plotFrame,
   simsInit, toFa, playClick, bindSlider, hexA, mulberry32, gauss, slides
   ============================================================ */
const WIKI = t => 'https://en.wikipedia.org/wiki/' + t;
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

/* ---------------- داده پرونده‌ها ---------------- */
const DOS = {
  'mcculloch-pitts': { fa:'وارن مک‌کالک و والتر پیتس', en:'Warren McCulloch (1898–1969) · Walter Pitts (1923–1969)', ini:'MP', img:'mcculloch-pitts',
    facts:['۱۹۴۳','نورون آستانه‌ای','شیکاگو ← MIT','پزشک + منطق‌دان'],
    story:['مک‌کالک پزشک و فیزیولوژیست اعصاب بود و دنبال «منطق» مغز می‌گشت. پیتس نوجوانی خودآموخته بود که مدرسه را رها کرده بود. طبق روایتی مشهور، پیتس در دوازده‌سالگی در کتابخانه‌ای که از دست قلدرهای محله به آن پناه برده بود کتاب <i>Principia Mathematica</i> راسل و وایتهد را خواند و برای راسل نامه نوشت. مک‌کالک او را به خانه خودش برد و حاصل همکاری این دو، مقاله ۱۹۴۳ شد.',
           'مقاله نشان داد شبکه‌ای از نورون‌های «همه یا هیچ» می‌تواند هر گزاره منطقی را محاسبه کند؛ جان فون نویمان در گزارش مشهور طراحی کامپیوتر EDVAC (۱۹۴۵) به همین مدل ارجاع داد. در ۱۹۵۹ هر دو در مقاله «چشم قورباغه به مغز قورباغه چه می‌گوید؟» نشان دادند شبکیه خودش استخراج ویژگی می‌کند. پیتس پس از قطع رابطه با نوربرت وینر بخش زیادی از نوشته‌هایش را سوزاند. هر دو در سال ۱۹۶۹ درگذشتند.'],
    work:'McCulloch & Pitts, "A logical calculus of the ideas immanent in nervous activity", Bull. Math. Biophys. 5:115 (1943)',
    lesson:'یک ایده ساده (جمع وزنی + آستانه) وقتی درست صورت‌بندی شود هشتاد سال دوام می‌آورد. و این ایده از همکاری یک پزشک و یک منطق‌دان آمد: میان‌رشته‌ای بودن یک مزیت است.',
    links:[['McCulloch',WIKI('Warren_Sturgis_McCulloch')],['Pitts',WIKI('Walter_Pitts')]] },
  'hebb': { fa:'دونالد هب', en:'Donald O. Hebb (1904–1985)', ini:'DH', img:'hebb', facts:['۱۹۴۹','روان‌شناس، دانشگاه مک‌گیل','مجموعه سلولی'],
    story:['روان‌شناس کانادایی که در کتاب «سازمان رفتار» (۱۹۴۹) پیشنهاد کرد: وقتی نورون A مکرراً در شلیک نورون B سهیم باشد، اتصال A به B تقویت می‌شود. به نظر او گروه‌هایی از نورون‌ها که با هم فعال می‌شوند یک «مجموعه سلولی» می‌سازند که واحد یک مفهوم یا خاطره است.',
           'عبارت مشهور «نورون‌هایی که با هم شلیک می‌کنند، به هم سیم‌کشی می‌شوند» از خود هب نیست؛ نوروساینتیست کارلا شاتز در ۱۹۹۲ ایده او را این‌گونه خلاصه کرد. شاهد تجربی ۲۴ سال بعد رسید: LTP (بلیس و لومو، ۱۹۷۳) و بعدتر STDP.'],
    work:'Hebb, The Organization of Behavior, Wiley (1949)',
    lesson:'یک فرضیه خوب می‌تواند ده‌ها سال جلوتر از آزمایش باشد. در اسلاید STDP شکل مدرن قاعده او را می‌بینید.',
    links:[['Hebb',WIKI('Donald_O._Hebb')],['Hebbian theory',WIKI('Hebbian_theory')]] },
  'rosenblatt': { fa:'فرانک روزنبلات', en:'Frank Rosenblatt (1928–1971)', ini:'FR', img:'rosenblatt', yt:'cNxadbrN_aI',
    facts:['۱۹۵۸','دانشگاه کرنل','Mark I','۴۰۰ فتوسل'],
    story:['روان‌شناس و مهندس آزمایشگاه هوانوردی کرنل. در ژوئیه ۱۹۵۸ نیروی دریایی آمریکا شبیه‌سازی Perceptron روی کامپیوتر پنج‌تنی IBM 704 را به خبرنگاران نشان داد: پس از حدود ۵۰ آزمایش، کامپیوتر یاد گرفت کارت‌هایی را که علامتشان در چپ است از کارت‌های با علامت در راست تشخیص دهد. نیویورک‌تایمز تیتر زد «مغز الکترونیکی خودش یاد می‌گیرد».',
           'Mark I یک «چشم» ۲۰×۲۰ فتوسلی (۴۰۰ پیکسل) داشت و وزن‌هایش پتانسیومترهایی بودند که موتورهای کوچک می‌چرخاندند. نخستین نمایش عمومی آن ۲۳ ژوئن ۱۹۶۰ بود و امروز در موزه اسمیتسونین نگهداری می‌شود. روزنبلات و مینسکی هر دو دانش‌آموز دبیرستان علوم برانکس بودند و بعدها دو قطب مخالف بحث شبکه عصبی شدند. روزنبلات در روز تولد ۴۳ سالگی‌اش در حادثه قایقرانی در خلیج چساپیک درگذشت؛ IEEE از ۲۰۰۴ جایزه‌ای به نام او اهدا می‌کند.'],
    work:'Rosenblatt, "The perceptron: a probabilistic model for information storage and organization in the brain", Psychol. Rev. 65:386 (1958)',
    lesson:'به او می‌گویند «۶۰ سال زودتر از زمانش» بود: ایده درست، ابزار ناکافی. شبیه‌ساز ۲ همین جلسه، قاعده یادگیری او را اجرا می‌کند.',
    links:[['Rosenblatt',WIKI('Frank_Rosenblatt')],['Mark I',WIKI('Mark_I_Perceptron')]] },
  'widrow-hoff': { fa:'برنارد ویدرو و تد هاف', en:'Bernard Widrow (1929–2025) · Marcian "Ted" Hoff (b. 1937)', ini:'WH', img:'widrow-hoff',
    facts:['۱۹۶۰','استنفورد','ADALINE / LMS','Intel 4004'],
    story:['ویدرو در تابستان ۱۹۵۶ در کارگاه دارتموث (تولد رسمی نام «هوش مصنوعی») شرکت کرد و به گفته خودش فکر «ساختن چیزی که فکر کند» دیگر رهایش نکرد. در استنفورد با اولین دانشجوی دکترایش، تد هاف، الگوریتم LMS را ساخت: وزن‌ها را با گرادیان خطای <b>پیوسته</b> به‌روز کن، نه خطای پله‌ای. ADALINE جعبه‌ای به اندازه جعبه کفش با دستگیره‌ها بود و وزن‌هایش «ممیستور» بودند: مغزی مداد گرافیتی که با آبکاری مس، رسانایی‌اش تغییر می‌کرد.',
           'LMS امروز در حذف نویز فعال هدفون‌ها، اکولایزر مودم‌ها و فیلترهای تطبیقی زنده است. تد هاف بعدها به اینتل رفت و از معماران اصلی Intel 4004 (۱۹۷۱)، اولین ریزپردازنده تجاری، شد. ویدرو در سپتامبر ۲۰۲۵ در ۹۵ سالگی درگذشت.'],
    work:'Widrow & Hoff, "Adaptive switching circuits", IRE WESCON Convention Record (1960)',
    lesson:'نزدیک‌ترین نقطه ورود برای دانشجوی مکاترونیک: LMS همان گرادیان نزولی روی یک فیلتر خطی است که در کنترل تطبیقی و پردازش سیگنال می‌بینید.',
    links:[['Widrow',WIKI('Bernard_Widrow')],['Hoff',WIKI('Marcian_Hoff')],['ADALINE',WIKI('ADALINE')]] },
  'minsky-papert': { fa:'ماروین مینسکی و سیمور پپرت', en:'Marvin Minsky (1927–2016) · Seymour Papert (1928–2016)', ini:'MP', img:'minsky-papert',
    facts:['۱۹۶۹','MIT','کتاب Perceptrons','زبان Logo'],
    story:['مینسکی در ۱۹۵۱ همراه دین ادموندز ماشین SNARC را ساخت؛ یکی از اولین شبکه‌های عصبی سخت‌افزاری با حدود ۴۰ «نورون» لامپ خلأیی. بعدها هم‌بنیان‌گذار آزمایشگاه هوش مصنوعی MIT و برنده جایزه تورینگ (۱۹۶۹) شد. پپرت ریاضی‌دان و روان‌شناس آموزشی بود و زبان برنامه‌نویسی Logo را برای آموزش کودکان ساخت.',
           'کتاب Perceptrons با دقت ریاضی نشان داد Perceptron تک‌لایه نمی‌تواند توابعی مانند XOR یا «همبند بودن» یک شکل را یاد بگیرد. نتیجه درباره تک‌لایه درست بود، اما در عمل بودجه کل حوزه شبکه عصبی را کاهش داد و به «زمستان اول» انجامید. نویسندگان در ویرایش ۱۹۸۸ به احیای شبکه‌های چندلایه پاسخ دادند.'],
    work:'Minsky & Papert, Perceptrons: An Introduction to Computational Geometry, MIT Press (1969)',
    lesson:'نقد دقیق ارزشمند است؛ اما تعمیم بیش از حد یک نتیجه منفی می‌تواند یک رشته را سال‌ها عقب بیندازد. اثبات چهارخطی XOR در اسلاید گیت‌ها خلاصه همین کتاب است.',
    links:[['Minsky',WIKI('Marvin_Minsky')],['Papert',WIKI('Seymour_Papert')],['Perceptrons (book)',WIKI('Perceptrons_(book)')]] },
  'werbos': { fa:'پاول وربوس و سپو لینای‌ما', en:'Paul Werbos (b. 1947) · Seppo Linnainmaa (b. 1945)', ini:'PW', img:'werbos',
    facts:['۱۹۷۰ / ۱۹۷۴','هلسینکی / هاروارد','مشتق‌گیری خودکار معکوس'],
    story:['لینای‌ما در پایان‌نامه کارشناسی ارشد ۱۹۷۰ در دانشگاه هلسینکی روش «حالت معکوس مشتق‌گیری خودکار» را برای تحلیل خطای گرد کردن در محاسبات عددی ارائه داد؛ بدون هیچ ربطی به شبکه عصبی. این دقیقاً همان الگوریتمی است که امروز <code>loss.backward()</code> اجرا می‌کند.',
           'وربوس در رساله دکتری هاروارد (۱۹۷۴) با عنوان <i>Beyond Regression</i> پیشنهاد کرد شبکه چندلایه با پس‌انتشار گرادیان آموزش ببیند. در زمستان هوش مصنوعی کمتر کسی شنید؛ تا اینکه ۱۹۸۶ رومل‌هارت، هینتون و ویلیامز آن را فراگیر کردند. وربوس بعدها سال‌ها مدیر برنامه در بنیاد ملی علوم آمریکا (NSF) بود.'],
    work:'Werbos, Beyond Regression: New Tools for Prediction and Analysis in the Behavioral Sciences, PhD thesis, Harvard (1974)',
    lesson:'ایده‌ها اغلب چند بار و مستقل کشف می‌شوند. ارجاع دقیق به کشف‌های اولیه بخشی از اخلاق پژوهش است.',
    links:[['Werbos',WIKI('Paul_Werbos')],['Linnainmaa',WIKI('Seppo_Linnainmaa')],['Backpropagation',WIKI('Backpropagation')]] },
  'fukushima': { fa:'کونیهیکو فوکوشیما', en:'Kunihiko Fukushima (b. 1936)', ini:'KF', img:'fukushima', facts:['۱۹۸۰','آزمایشگاه NHK','Neocognitron'],
    story:['پژوهشگر آزمایشگاه‌های علمی و فنی NHK (رادیو-تلویزیون ژاپن). در ۱۹۶۹ برای استخراج ویژگی بینایی از تابعی شبیه ReLU استفاده کرد و در ۱۹۸۰ Neocognitron را معرفی کرد: لایه‌های S (مانند سلول‌های ساده هابل و ویزل) و C (مانند سلول‌های پیچیده) به‌طور متناوب پشت سر هم.',
           'ساختار Neocognitron تقریباً همان CNN امروز بود؛ آنچه کم داشت آموزش سراسری با Backprop بود که لکان حدود یک دهه بعد اضافه کرد.'],
    work:'Fukushima, "Neocognitron", Biological Cybernetics 36:193 (1980)',
    lesson:'زنجیره کامل نوآوری: الهام زیستی (هابل و ویزل) ← معماری مهندسی (Neocognitron) ← الگوریتم آموزش (Backprop) = CNN جلسه ۱۰.',
    links:[['Fukushima',WIKI('Kunihiko_Fukushima')],['Neocognitron',WIKI('Neocognitron')]] },
  'hopfield': { fa:'جان هاپفیلد', en:'John J. Hopfield (b. 1933) — Nobel Prize in Physics 2024', ini:'JH', img:'hopfield', link:'https://www.nobelprize.org/prizes/physics/2024/hopfield/lecture/',
    facts:['۱۹۸۲','فیزیک ماده چگال','بل لبز، پرینستون، کلتک','نوبل ۲۰۲۴'],
    story:['فیزیک‌دانی که از ماده چگال به زیست‌شناسی آمد. در ۱۹۸۲ با الهام از مدل اسپین‌های مغناطیسی نشان داد شبکه‌ای از نورون‌های متقارن متصل یک «تابع انرژی» دارد و الگوهای ذخیره‌شده کمینه‌های این انرژی‌اند. نتیجه یک حافظه انجمنی است: با دیدن بخشی از یک الگو، حالت شبکه به نزدیک‌ترین الگوی ذخیره‌شده «سُر می‌خورد».',
           'این مقاله فیزیک‌دانان زیادی را وارد حوزه کرد. نوبل فیزیک ۲۰۲۴ را همراه هینتون «برای کشفیات و ابداعات بنیادینی که یادگیری ماشین با شبکه‌های عصبی مصنوعی را ممکن کرد» دریافت کرد.'],
    work:'Hopfield, "Neural networks and physical systems with emergent collective computational abilities", PNAS 79:2554 (1982)',
    lesson:'زبان «انرژی و کمینه‌سازی» مشترک فیزیک، مکانیک و هوش مصنوعی است؛ همان چیزی که در مکانیک با انرژی پتانسیل کمینه و پایداری تعادل می‌شناسید.',
    links:[['Hopfield',WIKI('John_Hopfield')],['Hopfield network',WIKI('Hopfield_network')]] },
  'rumelhart-hinton-williams': { fa:'رومل‌هارت، هینتون و ویلیامز', en:'David Rumelhart (1942–2011) · Geoffrey Hinton (b. 1947) · Ronald Williams', ini:'RHW', img:'rumelhart-hinton-williams', yt:'XDE9DjpcSdI',
    facts:['۱۹۸۶','Nature 323','UCSD / CMU / تورنتو','تورینگ ۲۰۱۸ · نوبل ۲۰۲۴'],
    story:['رومل‌هارت روان‌شناس شناختی دانشگاه کالیفرنیا سن‌دیگو و از رهبران گروه «پردازش موازی توزیع‌شده» (PDP) بود. هینتون، که نوه‌ی نوه‌ی جورج بول (پدر جبر بولی) است، دکترایش را در ۱۹۷۸ از ادینبرو گرفت و در سال‌هایی که شبکه عصبی «مرده» حساب می‌شد آن را رها نکرد. مقاله سه‌صفحه‌ای ۱۹۸۶ آن‌ها در Nature نشان داد لایه‌های پنهان با Backprop «نمایش‌های درونی» معنادار یاد می‌گیرند.',
           'هینتون بعدها با شاگردانش AlexNet (۲۰۱۲) را ساخت، جایزه تورینگ ۲۰۱۸ و نوبل فیزیک ۲۰۲۴ را گرفت و در ۲۰۲۳ از گوگل جدا شد تا آزادانه درباره خطرات هوش مصنوعی سخن بگوید. جایزه رومل‌هارت امروز از معتبرترین جایزه‌های علوم شناختی است.'],
    work:'Rumelhart, Hinton & Williams, "Learning representations by back-propagating errors", Nature 323:533 (1986)',
    lesson:'پافشاری علمی: هینتون نزدیک به سه دهه روی ایده‌ای کار کرد که جریان اصلی کنارش گذاشته بود.',
    links:[['Rumelhart',WIKI('David_Rumelhart')],['Hinton',WIKI('Geoffrey_Hinton')],['Nobel lecture','https://www.nobelprize.org/prizes/physics/2024/hinton/lecture/']] },
  'lecun': { fa:'یان لکان', en:'Yann LeCun (b. 1960) — Turing Award 2018', ini:'YL', img:'lecun', yt:'FwFduRA_L6Q',
    facts:['۱۹۸۹–۱۹۹۸','Bell Labs','LeNet · MNIST','FAIR'],
    story:['متولد ۱۹۶۰ در فرانسه؛ پسادکتری را نزد هینتون در تورنتو گذراند و از ۱۹۸۸ به Bell Labs رفت. با ترکیب ایده Neocognitron و Backprop، شبکه کانولوشنی را برای خواندن کد پستی آموزش داد (۱۹۸۹). LeNet-5 (۱۹۹۸) در سامانه‌های خواندن چک به کار رفت و بخش قابل توجهی از چک‌های آمریکا را می‌خواند. پایگاه داده MNIST که هنوز «سلام دنیا»ی یادگیری عمیق است از کارهای گروه اوست.',
           'او بنیان‌گذار آزمایشگاه پژوهشی FAIR در فیس‌بوک/متا (۲۰۱۳) و استاد دانشگاه نیویورک است. در پایان ۲۰۲۵ متا را ترک کرد تا شرکت AMI Labs را برای ساخت «مدل‌های جهان» راه بیندازد.'],
    work:'LeCun et al., "Gradient-based learning applied to document recognition", Proc. IEEE 86:2278 (1998)',
    lesson:'ایده خوب + کاربرد واقعی (چک بانکی) = اثبات ارزش، حتی در زمستان هوش مصنوعی.',
    links:[['LeCun',WIKI('Yann_LeCun')],['LeNet',WIKI('LeNet')]] },
  'bengio': { fa:'یوشوا بنجیو', en:'Yoshua Bengio (b. 1964) — Turing Award 2018', ini:'YB', img:'bengio', facts:['دانشگاه مونترال','Mila','گرادیان محوشونده'],
    story:['استاد دانشگاه مونترال و بنیان‌گذار مؤسسه Mila. در ۱۹۹۴ نشان داد یادگیری وابستگی‌های بلندمدت با گرادیان نزولی دشوار است (گرادیان محوشونده؛ شبیه‌ساز ۴)، در ۲۰۰۳ مدل زبانی عصبی با «بردار کلمه» را معرفی کرد و با گلورو در ۲۰۱۰ مقداردهی Xavier را که در کدهای MATLAB همین جلسه هم استفاده شده.',
           'از پراستنادترین دانشمندان جهان است و در سال‌های اخیر تمرکز زیادی بر ایمنی هوش مصنوعی دارد.'],
    work:'Bengio, Simard & Frasconi, "Learning long-term dependencies with gradient descent is difficult", IEEE TNN 5:157 (1994)',
    lesson:'تحلیل دقیق «چرا کار نمی‌کند» راه را برای راه‌حل‌ها (LSTM، ReLU، مقداردهی اصولی) باز کرد.',
    links:[['Bengio',WIKI('Yoshua_Bengio')]] },
  'hochreiter-schmidhuber': { fa:'سپ هوخرایتر و یورگن اشمیدهوبر', en:'Sepp Hochreiter (b. 1967) · Jürgen Schmidhuber (b. 1963)', ini:'HS', img:'hochreiter-schmidhuber', facts:['۱۹۹۱ / ۱۹۹۷','دانشگاه فنی مونیخ','LSTM'],
    story:['هوخرایتر در پایان‌نامه دیپلم ۱۹۹۱ در دانشگاه فنی مونیخ، با راهنمایی اشمیدهوبر، مشکل گرادیان محوشونده را تحلیل کرد. در ۱۹۹۷ هر دو LSTM را با «سلول حافظه» و «دروازه‌ها» معرفی کردند.',
           'تا پیش از Transformer، LSTM موتور ترجمه ماشینی و تشخیص گفتار گوشی‌های هوشمند بود. هوخرایتر در ۲۰۲۴ نسخه به‌روز xLSTM را ارائه داد.'],
    work:'Hochreiter & Schmidhuber, "Long short-term memory", Neural Computation 9:1735 (1997)',
    lesson:'برای داده‌های ارتعاش و حسگر (سری زمانی) LSTM هنوز رقیب جدی است؛ در جلسات بعد می‌بینید.',
    links:[['Hochreiter',WIKI('Sepp_Hochreiter')],['Schmidhuber',WIKI('J%C3%BCrgen_Schmidhuber')],['LSTM',WIKI('Long_short-term_memory')]] },
  'feifei-li': { fa:'فی‌فی لی', en:'Fei-Fei Li (b. 1976)', ini:'FL', img:'feifei-li', facts:['۲۰۰۹','ImageNet','استنفورد'],
    story:['متولد ۱۹۷۶ در چین؛ در نوجوانی به آمریکا مهاجرت کرد و هم‌زمان با تحصیل فیزیک در پرینستون در خشکشویی خانواده کار می‌کرد. وقتی بیشتر پژوهشگران دنبال الگوریتم بهتر بودند، او گفت گلوگاه «داده» است.',
           'ImageNet با بیش از ۱۴ میلیون تصویر برچسب‌خورده و با کمک کار جمعی آنلاین ساخته شد. مسابقه سالانه آن صحنه پیروزی AlexNet در ۲۰۱۲ بود؛ لحظه‌ای که آغاز عصر یادگیری عمیق نامیده می‌شود. او استاد استنفورد و نویسنده کتاب <i>The Worlds I See</i> (۲۰۲۳) است.'],
    work:'Deng, Dong, Socher, Li, Li & Fei-Fei, "ImageNet: A large-scale hierarchical image database", CVPR (2009)',
    lesson:'داده به اندازه الگوریتم «علم» است. در پایان‌نامه شما هم کیفیت و حجم داده آزمایشگاهی اغلب مهم‌تر از معماری شبکه است.',
    links:[['Fei-Fei Li',WIKI('Fei-Fei_Li')],['ImageNet',WIKI('ImageNet')]] },
  /* ----- علوم اعصاب ----- */
  'golgi': { fa:'کامیلو گلژی', en:'Camillo Golgi (1843–1926) — Nobel Prize 1906', ini:'CG', img:'golgi', facts:['۱۸۷۳','ایتالیا','واکنش سیاه'],
    story:['پزشک ایتالیایی که در آشپزخانه محل کارش در یک بیمارستان کوچک آزمایشگاه ساخت و در ۱۸۷۳ روش «واکنش سیاه» را کشف کرد: بافت سخت‌شده با دی‌کرومات پتاسیم را در نیترات نقره می‌گذاشت. جادوی روش این بود که فقط درصد کمی از نورون‌ها، اما به‌طور <b>کامل</b>، رنگ می‌گرفتند؛ پس می‌شد تک‌تک درخت‌های دندریتی را جدا دید.',
           'گلژی معتقد بود نورون‌ها با هم یک شبکه پیوسته می‌سازند (نظریه رتیکولار). نوبل ۱۹۰۶ را با کاخال، که با روش خود او خلافش را ثابت کرده بود، مشترک گرفت. اندامک «دستگاه گلژی» در سلول هم به نام اوست.'],
    work:'Golgi, "Sulla struttura della sostanza grigia del cervello", Gazzetta Medica Italiana (1873)',
    lesson:'یک ابزار اندازه‌گیری جدید یک علم جدید می‌سازد؛ همان کاری که GPU برای یادگیری عمیق کرد.',
    links:[['Golgi',WIKI('Camillo_Golgi')]] },
  'cajal': { fa:'سانتیاگو رامون ای کاخال', en:'Santiago Ramón y Cajal (1852–1934) — Nobel Prize 1906', ini:'RC', img:'cajal', facts:['۱۸۸۸','اسپانیا','دکترین نورون','نقاش'],
    story:['در کودکی می‌خواست نقاش شود و پدرش او را به سمت پزشکی برد. با بهبود روش گلژی هزاران نقاشی دقیق از بافت عصبی کشید که هنوز در کتاب‌های درسی چاپ می‌شوند.',
           'دو اصل او پایه علوم اعصاب نوین است: <b>دکترین نورون</b> (هر نورون سلولی مجزاست) و <b>قانون قطبش دینامیک</b> (جهت سیگنال: دندریت ← جسم سلولی ← آکسون). این دقیقاً همان جریان «رو به جلو» در MLP است.'],
    work:'Ramón y Cajal, Textura del sistema nervioso del hombre y de los vertebrados (1899–1904)',
    lesson:'مشاهده دقیق و ثبت منظم داده (نقاشی!) پیش‌نیاز هر نظریه است.',
    links:[['Cajal',WIKI('Santiago_Ram%C3%B3n_y_Cajal')],['Neuron doctrine',WIKI('Neuron_doctrine')]] },
  'sherrington': { fa:'چارلز شرینگتون', en:'Charles S. Sherrington (1857–1952) — Nobel Prize 1932', ini:'CS', img:'sherrington', facts:['۱۸۹۷','بریتانیا','سیناپس','بازداری'],
    story:['فیزیولوژیست بریتانیایی که در ۱۸۹۷ برای محل اتصال دو نورون واژه synapse (به یونانی «به هم بستن») را پیشنهاد کرد. با مطالعه رفلکس‌ها نشان داد وقتی یک ماهیچه منقبض می‌شود، ماهیچه مخالف به‌طور فعال <b>مهار</b> می‌شود (عصب‌دهی متقابل).',
           'در کتاب «عمل یکپارچه دستگاه عصبی» (۱۹۰۶) نورون را «جمع‌کننده» ورودی‌های تحریکی و بازدارنده معرفی کرد. نوبل ۱۹۳۲ را با ادگار ادریان، کاشف کدگذاری نرخ شلیک، گرفت.'],
    work:'Sherrington, The Integrative Action of the Nervous System (1906)',
    lesson:'وزن منفی در شبکه مصنوعی ریشه در کشف بازداری شرینگتون دارد.',
    links:[['Sherrington',WIKI('Charles_Scott_Sherrington')]] },
  'lapicque': { fa:'لویی لاپیک', en:'Louis Lapicque (1866–1952)', ini:'LL', img:'lapicque', facts:['۱۹۰۷','فرانسه','مدار RC'],
    story:['فیزیولوژیست فرانسوی که در ۱۹۰۷ با تحریک الکتریکی عصب پای قورباغه، غشای سلول را مانند یک خازن و مقاومت موازی مدل کرد: بار جمع می‌شود تا ولتاژ به آستانه برسد، سپس «شلیک» و بازنشانی.',
           'این همان مدل Integrate-and-Fire است که هنوز در شبکه‌های عصبی اسپایکی و تراشه‌های نورومورفیک استفاده می‌شود. اسلاید «از اسپایک تا فعال‌سازی» آن را شبیه‌سازی می‌کند.'],
    work:'Lapicque, "Recherches quantitatives sur l’excitation électrique des nerfs traitée comme une polarisation", J. Physiol. Pathol. Gén. 9:620 (1907)',
    lesson:'مدار RC درس مدارهای الکتریکی، اولین مدل ریاضی یک نورون بود!',
    links:[['Lapicque',WIKI('Louis_Lapicque')],['Integrate-and-fire',WIKI('Biological_neuron_model')]] },
  'hodgkin-huxley': { fa:'آلن هاجکین و اندرو هاکسلی', en:'Alan Hodgkin (1914–1998) · Andrew Huxley (1917–2012) — Nobel 1963', ini:'HH', img:'hodgkin-huxley', facts:['۱۹۳۹ / ۱۹۵۲','کمبریج و پلیموث','ماهی مرکب','کلمپ ولتاژ'],
    story:['در ۱۹۳۹ با الکترودی که داخل آکسون غول‌پیکر ماهی مرکب (قطر تا حدود یک میلی‌متر) فرو کردند، اولین ثبت داخل‌سلولی پتانسیل عمل را انجام دادند و دیدند ولتاژ از صفر هم بالاتر می‌رود. جنگ جهانی دوم کار را متوقف کرد: هاجکین روی رادار و هاکسلی روی سامانه‌های آتشبار کار کرد.',
           'پس از جنگ با روش «کلمپ ولتاژ» (یک سیستم کنترل فیدبک!) جریان‌های سدیم و پتاسیم را جدا اندازه گرفتند و در ۱۹۵۲ در پنج مقاله، مدل کامل را ارائه دادند. مدل آن‌ها وجود کانال‌های یونی «دروازه‌دار» را پیش‌بینی کرد، دهه‌ها پیش از آنکه کانال‌ها مستقیماً دیده شوند.'],
    work:'Hodgkin & Huxley, "A quantitative description of membrane current and its application to conduction and excitation in nerve", J. Physiol. 117:500 (1952)',
    lesson:'الگوی کامل مدل‌سازی مهندسی: آزمایش کنترل‌شده ← شناسایی پارامتر ← معادله دیفرانسیل ← پیش‌بینی پدیده جدید. همان کاری که در پایان‌نامه شناسایی سیستم انجام می‌دهید.',
    links:[['Hodgkin',WIKI('Alan_Hodgkin')],['Huxley',WIKI('Andrew_Huxley')],['HH model',WIKI('Hodgkin%E2%80%93Huxley_model')]] },
  'hubel-wiesel': { fa:'دیوید هابل و تورستن ویزل', en:'David Hubel (1926–2013) · Torsten Wiesel (b. 1924) — Nobel 1981', ini:'HW', img:'hubel-wiesel', yt:'8VdFf3egwfg', facts:['۱۹۵۹','جانز هاپکینز ← هاروارد','قشر بینایی V1'],
    story:['۲۵ سال همکاری. روایت مشهور خودشان: ساعت‌ها نقطه‌های نورانی به چشم حیوان نشان می‌دادند و نورون پاسخی نمی‌داد؛ ناگهان وقتی اسلاید شیشه‌ای را در پروژکتور جا می‌انداختند، سایه لبه آن (یک خط مایل) نورون را به شلیک درآورد.',
           'نتیجه: نورون‌های قشر بینایی به <b>لبه‌هایی با جهت مشخص</b> پاسخ می‌دهند (سلول ساده) و برخی به جابه‌جایی آن لبه حساس نیستند (سلول پیچیده). آن‌ها همچنین نشان دادند بینایی در یک «دوره بحرانی» در کودکی شکل می‌گیرد.'],
    work:'Hubel & Wiesel, "Receptive fields of single neurones in the cat’s striate cortex", J. Physiol. 148:574 (1959)',
    lesson:'لایه اول یک CNN آموزش‌دیده دقیقاً فیلترهای لبه جهت‌دار یاد می‌گیرد، یعنی همان سلول‌های ساده! در جلسه ۱۰ می‌بینید.',
    links:[['Hubel',WIKI('David_H._Hubel')],['Wiesel',WIKI('Torsten_Wiesel')]] },
  'kandel': { fa:'اریک کندل', en:'Eric Kandel (b. 1929) — Nobel Prize 2000', ini:'EK', img:'kandel', facts:['دهه ۱۹۶۰–۲۰۰۰','Aplysia','حافظه'],
    story:['در ۱۹۲۹ در وین متولد شد و در نه سالگی پس از الحاق اتریش به آلمان نازی همراه خانواده‌اش گریخت. به جای مغز پیچیده پستانداران، حلزون دریایی Aplysia را انتخاب کرد که حدود ۲۰ هزار نورون بزرگ دارد.',
           'نشان داد یادگیری‌های ساده (عادی‌شدن و حساس‌شدن) با تغییر قدرت سیناپس‌ها ثبت می‌شوند و حافظه بلندمدت به ساخت پروتئین جدید و رشد سیناپس‌های تازه نیاز دارد. کتاب «در جست‌وجوی حافظه» (۲۰۰۶) زندگی‌نامه علمی اوست.'],
    work:'Kandel, "The molecular biology of memory storage: a dialogue between genes and synapses", Science 294:1030 (2001)',
    lesson:'انتخاب یک «سیستم مدل ساده» راز پژوهش خوب است؛ همان کاری که ما با XOR و شبکه ۲–۲–۱ می‌کنیم.',
    links:[['Kandel',WIKI('Eric_Kandel')]] },
};

/* ---------------- مودال پرونده ---------------- */
(function(){
  const box=document.createElement('div'); box.className='dossier'; box.id='dossier';
  box.innerHTML='<div class="dosBox"><button class="dosClose" title="بستن">✕</button><div id="dosBody"></div></div>';
  document.body.appendChild(box);
  const close=()=>{ box.classList.remove('open'); $('dosBody').innerHTML=''; };
  box.querySelector('.dosClose').onclick=close;
  box.addEventListener('click',e=>{ if(e.target===box) close(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') close(); });
  window.openDossier=function(key){
    const d=DOS[key]; if(!d) return;
    const img=`images/people/${d.img}.jpg`;
    $('dosBody').innerHTML=`
      <div class="dosTop">
        <div class="dosPhoto" data-ini="${d.ini}"><img src="${img}" alt="${esc(d.fa)}" onload="this.parentNode.classList.add('has')" onerror="this.remove()"><span class="fname">${img}</span></div>
        <div>
          <h3>${d.fa}</h3><div class="en">${d.en}</div>
          <div class="dosFacts">${d.facts.map(f=>`<span class="pill">${f}</span>`).join('')}</div>
          ${d.story.map((p,i)=>`<div class="dosSec">${i===0?'<h5>زندگی و زمانه</h5>':'<h5>کار و میراث</h5>'}<p>${p}</p></div>`).join('')}
        </div>
      </div>
      <div class="dosSec"><h5>اثر کلیدی</h5><p class="ltr" style="text-align:left;font-size:13px;color:var(--muted)">${d.work}</p></div>
      <div class="dosLesson">🎓 <b>درس برای دانشجو:</b> ${d.lesson}</div>
      ${d.yt?`<div class="dosVid"><div class="vidCard" data-yt="${d.yt}" data-local="videos/${d.img}.mp4"><h4>🎬 ویدیوی مرتبط</h4><div class="vidFrame"></div></div></div>`:''}
      <div class="dosLinks">${(d.links||[]).map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">↗ ${l[0]}</a>`).join('')}${d.link?`<a href="${d.link}" target="_blank" rel="noopener">↗ Nobel lecture</a>`:''}</div>`;
    box.classList.add('open'); initVideoCards(box); playClick();
  };
  document.querySelectorAll('.person[data-key]').forEach(p=>p.addEventListener('click',()=>openDossier(p.dataset.key)));
})();

/* ---------------- کارت‌های ویدیو: محلی ← آپارات ← یوتیوب ---------------- */
function initVideoCards(root){
  (root||document).querySelectorAll('.vidCard').forEach(card=>{
    if(card.dataset.ready) return; card.dataset.ready='1';
    const fr=card.querySelector('.vidFrame'); if(!fr) return;
    const yt=card.dataset.yt, st=+(card.dataset.start||0), local=card.dataset.local, ap=card.dataset.aparat, link=card.dataset.link;
    const ytUrl=yt?`https://www.youtube.com/watch?v=${yt}${st?'&t='+st+'s':''}`:null;
    const mm=st?` — شروع از ${toFa(Math.floor(st/60))}:${String(st%60).padStart(2,'0')}`:'';
    const ph=document.createElement('div'); ph.className='vidPh';
    ph.innerHTML=`<div class="big">▶</div><div class="row">
        ${ap?'<button class="btnMini" data-a="ap">پخش از آپارات</button>':''}
        ${yt?'<button class="btnMini" data-a="yt">پخش از YouTube</button>':''}
        ${ytUrl?`<a class="btnMini" href="${ytUrl}" target="_blank" rel="noopener">↗ باز کردن در تب جدید</a>`:''}
        ${link?`<a class="btnMini" href="${link}" target="_blank" rel="noopener">↗ صفحه رسمی ویدیو</a>`:''}
      </div><small>${mm?'<span class="vidSeg">بخش پیشنهادی'+mm+'</span><br>':''}فایل محلی پیدا نشد: <span class="ltr">${local||'—'}</span><br>برای کلاس بدون اینترنت آزاد، فایل را با همین نام در پوشه videos بگذارید.</small>`;
    fr.appendChild(ph);
    ph.querySelectorAll('button').forEach(b=>b.onclick=()=>{
      const a=b.dataset.a; let src='';
      if(a==='yt') src=`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0${st?'&start='+st:''}`;
      if(a==='ap') src=`https://www.aparat.com/video/video/embed/videohash/${ap}/vt/frame`;
      fr.innerHTML=`<iframe src="${src}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`; playClick(); });
    if(local){
      const v=document.createElement('video'); v.controls=true; v.preload='metadata';
      v.src=local+(st?'#t='+st:'');
      v.addEventListener('loadedmetadata',()=>{ fr.innerHTML=''; fr.appendChild(v); },{once:true});
      v.addEventListener('error',()=>{},{once:true});
      v.load();
    }
  });
}
simsInit.videos=()=>initVideoCards(slides[currentSlide]);

/* ---------------- بازی ترتیب زمانی ---------------- */
(function(){
  const list=$('ch_list'); if(!list) return;
  let order=[], sel=-1, dragI=-1, score=0, rounds=0;
  const pool=()=>{ const ev=window.TL_EVENTS||[]; const set=(document.querySelector('input[name=chSet]:checked')||{}).value||'ann';
    return ev.filter(e=> set==='all'?true:(set==='neuro'?e[1]===0:e[1]>0)); };
  function deal(){
    const P=pool(), years=new Set(); const pick=[]; const r=[...P].sort(()=>Math.random()-0.5);
    for(const e of r){ if(!years.has(e[0])){ years.add(e[0]); pick.push(e); } if(pick.length===6) break; }
    order=pick.sort(()=>Math.random()-0.5); sel=-1; render(false); $('ch_msg').innerHTML='۶ رویداد تصادفی. از قدیم‌ترین (بالا) تا جدیدترین (پایین) مرتب کنید.'; }
  function render(rev){
    list.innerHTML='';
    order.forEach((e,i)=>{ const c=document.createElement('div'); c.className='chCard'+(rev?' reveal':'')+(i===sel?' sel':''); c.draggable=true;
      c.innerHTML=`<span class="chIdx">${toFa(i+1)}</span><span class="chYr">${e[0]}</span><span class="chT"><b>${e[2]}</b> — ${e[3]}</span><span class="chBtns"><button data-d="-1">▲</button><button data-d="1">▼</button></span>`;
      c.querySelectorAll('button').forEach(b=>b.onclick=ev=>{ ev.stopPropagation(); const j=i+(+b.dataset.d); if(j<0||j>=order.length) return; [order[i],order[j]]=[order[j],order[i]]; render(false); playClick(); });
      c.onclick=()=>{ if(sel<0){ sel=i; render(false);} else { [order[sel],order[i]]=[order[i],order[sel]]; sel=-1; render(false); playClick(); } };
      c.addEventListener('dragstart',()=>{ dragI=i; c.classList.add('dragging'); });
      c.addEventListener('dragend',()=>c.classList.remove('dragging'));
      c.addEventListener('dragover',ev=>ev.preventDefault());
      c.addEventListener('drop',ev=>{ ev.preventDefault(); if(dragI<0||dragI===i) return; const it=order.splice(dragI,1)[0]; order.splice(i,0,it); dragI=-1; render(false); playClick(); });
      list.appendChild(c); });
  }
  $('ch_check').onclick=()=>{
    const sorted=[...order].sort((a,b)=>a[0]-b[0]); let ok=0;
    render(true);
    [...list.children].forEach((c,i)=>{ const good=order[i][0]===sorted[i][0]; c.classList.add(good?'ok':'bad'); if(good) ok++; });
    score+=ok; rounds++;
    $('ch_msg').innerHTML=`<b>${toFa(ok)} از ۶</b> در جای درست. مجموع: ${toFa(score)} از ${toFa(rounds*6)}. ${ok===6?'🌟 عالی!':'کارت‌های قرمز را با سال‌هایشان دوباره ببینید.'}`; playClick(); };
  $('ch_new').onclick=()=>{ deal(); playClick(); };
  document.querySelectorAll('input[name=chSet]').forEach(r=>r.onchange=deal);
  simsInit.chrono=()=>{ if(!order.length) deal(); };
})();

/* ---------------- من کیستم؟ ---------------- */
(function(){
  const box=$('who_clues'); if(!box) return;
  const W=[
    ['فرانک روزنبلات',['یک روان‌شناس بودم، نه مهندس برق.','ماشین من ۴۰۰ «چشم» فتوسلی داشت.','وزن‌هایم پتانسیومترهایی بودند که موتور می‌چرخاند؛ Perceptron مال من است.']],
    ['والتر پیتس',['هرگز مدرک دانشگاهی نگرفتم.','در نوجوانی به برتراند راسل نامه نوشتم.','با یک پزشک، اولین مدل ریاضی نورون را در ۱۹۴۳ نوشتیم.']],
    ['جفری هینتون',['نوه‌ی نوه‌ی پدر جبر بولی هستم.','در ۲۰۲۳ از یک شرکت بزرگ فناوری جدا شدم تا آزادانه حرف بزنم.','۱۹۸۶ با رومل‌هارت و ویلیامز Backprop را فراگیر کردیم.']],
    ['برنارد ویدرو',['در کارگاه دارتموث ۱۹۵۶ حضور داشتم.','وزن‌هایم مغزی مداد آبکاری‌شده بودند.','با تد هاف الگوریتم LMS و ADALINE را ساختیم.']],
    ['ماروین مینسکی',['در ۱۹۵۱ با لامپ خلأ یک ماشین عصبی ساختم.','هم‌مدرسه‌ای روزنبلات بودم.','کتاب ۱۹۶۹ من و همکارم به زمستان اول انجامید.']],
    ['سانتیاگو رامون ای کاخال',['در کودکی می‌خواستم نقاش شوم.','با روش رنگ‌آمیزی رقیبم، نظریه او را رد کردم.','گفتم مغز از سلول‌های جدا ساخته شده: دکترین نورون.']],
    ['اندرو هاکسلی',['در جنگ جهانی دوم روی سامانه‌های آتشبار کار کردم.','با ماشین‌حساب دستی، معادله دیفرانسیل حل کردم.','با همکارم مدل پتانسیل عمل در آکسون ماهی مرکب را نوشتیم.']],
    ['جان هاپفیلد',['فیزیک‌دان ماده چگال هستم.','شبکه من یک «تابع انرژی» دارد که کمینه‌هایش خاطره‌اند.','نوبل فیزیک ۲۰۲۴ را مشترک گرفتم.']],
    ['یان لکان',['در Bell Labs کار می‌کردم.','شبکه من چک‌های بانکی را می‌خواند.','پدر شبکه‌های کانولوشنی (LeNet) شناخته می‌شوم.']],
    ['دیوید هابل',['کانادایی متولد ویندزور، انتاریو هستم.','سایه لبه یک اسلاید شیشه‌ای کشف بزرگم را رقم زد.','با همکار سوئدی‌ام سلول‌های ساده و پیچیده قشر بینایی را یافتیم.']],
    ['فی‌فی لی',['در نوجوانی در خشکشویی خانواده کار می‌کردم.','گفتم گلوگاه، داده است نه الگوریتم.','ImageNet را ساختم.']],
    ['دونالد هب',['روان‌شناس کانادایی دانشگاه مک‌گیل بودم.','از «مجموعه‌های سلولی» حرف زدم.','گفتم اتصال نورون‌هایی که با هم فعال‌اند قوی‌تر می‌شود.']],
  ];
  let cur=-1, shown=1, score=0, done=false, deck=[], opts=[];
  const clues=()=>W[cur][1].slice(0,shown).map((c,i)=>`<div class="whoClue">سرنخ ${toFa(i+1)}: ${c}</div>`).join('');
  function next(){
    if(!deck.length) deck=[...W.keys()].sort(()=>Math.random()-0.5);
    cur=deck.pop(); shown=1; done=false;
    const name=W[cur][0], others=W.map(w=>w[0]).filter(n=>n!==name).sort(()=>Math.random()-0.5).slice(0,3);
    opts=[name,...others].sort(()=>Math.random()-0.5);
    box.innerHTML=clues();
    const o=$('who_opts'); o.innerHTML='';
    opts.forEach(n=>{ const b=document.createElement('button'); b.textContent=n; b.onclick=()=>{ if(done) return; done=true;
        const right=n===name, pts=right?4-shown:0; score+=pts;
        o.querySelectorAll('button').forEach(x=>{ if(x.textContent===name) x.classList.add('right'); });
        if(!right) b.classList.add('wrong');
        shown=3; box.innerHTML=clues();
        $('who_msg').innerHTML=(right?`✅ درست! +${toFa(pts)}`:`❌ پاسخ: <b>${name}</b>`)+` — امتیاز کل: <b>${toFa(score)}</b>`; playClick(); };
      o.appendChild(b); });
  }
  $('who_more').onclick=()=>{ if(!done&&shown<3){ shown++; box.innerHTML=clues(); playClick(); } };
  $('who_next').onclick=()=>{ next(); playClick(); };
  next();
})();

/* ============================================================
   بخش B: شبیه‌سازهای زیستی
   ============================================================ */
const NS_SVG='http://www.w3.org/2000/svg';

/* ---------------- B1. آناتومی تعاملی ---------------- */
(function(){
  const svg=$('anatSvg'); if(!svg) return;
  const INFO={
    dendrite:{fa:'دندریت',en:'Dendrite',fn:'شاخه‌های ورودی که سیگنال‌های هزاران نورون دیگر را دریافت و به سمت جسم سلولی هدایت می‌کنند. پتانسیل‌های کوچک ورودی در طول مسیر کمی تضعیف می‌شوند (کابل نشتی).',num:'تا هزاران شاخه؛ طول کل درخت تا چند میلی‌متر',ann:'ورودی‌های $x_i$ (هر شاخه = چند ورودی)',eng:'گذرگاه داده (bus) با تلفات'},
    spine:{fa:'خار دندریتی',en:'Dendritic spine',fn:'برآمدگی‌های ریز روی دندریت که محل بیشتر سیناپس‌های تحریکی‌اند. با یادگیری بزرگ و کوچک یا ساخته و حذف می‌شوند.',num:'قطر ~۰٫۵–۲ µm؛ هزاران عدد روی یک نورون هرمی',ann:'محل فیزیکی «وزن» $w_i$؛ اندازه خار ≈ قدرت اتصال',eng:'پتانسیومتر قابل تنظیم'},
    soma:{fa:'جسم سلولی (سوما)',en:'Soma',fn:'مرکز متابولیک سلول. پتانسیل‌های رسیده از همه دندریت‌ها اینجا در فضا و زمان <b>جمع</b> می‌شوند.',num:'قطر ~۴ تا ۱۰۰ میکرومتر',ann:'جمع‌کننده $z=\\sum w_ix_i+b$',eng:'گره جمع (summing junction) در بلوک‌دیاگرام کنترل'},
    nucleus:{fa:'هسته',en:'Nucleus',fn:'DNA و ماشین ساخت پروتئین. برای حافظه بلندمدت، سیناپس‌ها به پروتئین‌های تازه‌ای نیاز دارند که با دستور هسته ساخته می‌شوند (کار کندل).',num:'قطر ~۵–۲۰ µm',ann:'ندارد! (شاید شبیه «کد» تعریف معماری)',eng:'—'},
    hillock:{fa:'تپه آکسونی',en:'Axon hillock / initial segment',fn:'محل تصمیم: چگالی کانال‌های سدیم اینجا بیشترین است. اگر ولتاژ از آستانه (حدود −۵۵ mV) بگذرد، پتانسیل عمل آغاز می‌شود.',num:'آستانه ~۱۵ mV بالاتر از استراحت',ann:'تابع فعال‌سازی $f(z)$ — آستانه = $-b$',eng:'مقایسه‌گر (comparator) با هیسترزیس'},
    axon:{fa:'آکسون',en:'Axon',fn:'کابل خروجی که پتانسیل عمل را بدون تضعیف (با بازسازی فعال) تا پایانه‌ها می‌برد.',num:'قطر ~۰٫۲–۲۰ µm (ماهی مرکب تا ~۱ mm)؛ طول تا حدود ۱ متر',ann:'خروجی $y$ که به لایه بعد می‌رود',eng:'خط انتقال با تکرارکننده (repeater)'},
    myelin:{fa:'غلاف میلین',en:'Myelin sheath',fn:'عایق چربی که سلول‌های گلیال (الیگودندروسیت در مغز، شوان در اعصاب محیطی) دور آکسون می‌پیچند. ظرفیت خازنی را کم و سرعت را تا ده‌ها برابر زیاد می‌کند. تخریب آن در بیماری MS است.',num:'سرعت تا ~۱۲۰ m/s در برابر ~۱ m/s بدون میلین',ann:'ندارد؛ در شبکه مصنوعی انتقال آنی است',eng:'عایق کابل کواکسیال'},
    node:{fa:'گره رانویه',en:'Node of Ranvier',fn:'فاصله‌های کوچک بدون میلین با کانال‌های سدیم فراوان. پتانسیل عمل از یک گره به گره بعد «می‌پرد» (هدایت جهشی).',num:'طول ~۱ µm؛ فاصله گره‌ها ~۰٫۲–۲ mm',ann:'—',eng:'تقویت‌کننده‌های میانی خط انتقال'},
    terminal:{fa:'پایانه آکسون',en:'Axon terminal (bouton)',fn:'انشعاب‌های انتهایی که هر کدام با یک نورون دیگر سیناپس می‌سازند. یک نورون می‌تواند به هزاران نورون دیگر خروجی دهد.',num:'<span class="ltr">10³–10⁴</span> پایانه',ann:'اتصال خروجی یک نورون به همه نورون‌های لایه بعد (fan-out)',eng:'خروجی چندگانه (fan-out)'},
    synapse:{fa:'سیناپس شیمیایی',en:'Chemical synapse',fn:'شکاف ۲۰–۴۰ نانومتری بین پایانه و نورون بعدی. سیگنال الکتریکی به شیمیایی (نوروترنسمیتر) و دوباره به الکتریکی تبدیل می‌شود. تحریکی (گلوتامات) یا بازدارنده (GABA).',num:'تأخیر ~۰٫۵ ms؛ <span class="ltr">~10¹⁴–10¹⁵</span> سیناپس در مغز',ann:'وزن $w_{ij}$ با علامت (+ تحریکی، − بازدارنده)',eng:'بهره قابل تنظیم (variable gain)'},
  };
  const P=['dendrite','spine','soma','nucleus','hillock','axon','myelin','node','terminal','synapse'];
  // ساخت شکل
  const ax0=300, ax1=740, ay=175, segW=58, gap=12;
  let h=`<defs><radialGradient id="anSoma" cx="45%" cy="40%"><stop offset="0" stop-color="#c4b5fd"/><stop offset="1" stop-color="#7c3aed"/></radialGradient></defs>`;
  // dendrites
  const dend=['M150 175 Q110 130 70 90','M95 112 Q70 105 40 115','M150 175 Q100 170 45 180','M75 178 Q55 160 30 150','M150 180 Q110 230 70 270','M100 235 Q75 250 50 245','M165 150 Q150 100 140 55','M160 205 Q150 260 150 310'];
  h+=`<g class="part" data-part="dendrite" stroke="#4dd4ff" stroke-width="7" fill="none" stroke-linecap="round">${dend.map((d,i)=>`<path d="${d}" stroke-width="${i%2?4:7}"/>`).join('')}</g>`;
  h+=`<g class="part" data-part="spine" fill="#4dd4ff">${[[88,104],[60,98],[112,170],[66,179],[90,253],[147,75],[152,285],[46,248]].map(p=>`<circle cx="${p[0]}" cy="${p[1]-6}" r="5"/>`).join('')}</g>`;
  h+=`<ellipse class="part" data-part="soma" cx="190" cy="178" rx="62" ry="52" fill="url(#anSoma)" stroke="#a78bfa" stroke-width="3"/>`;
  h+=`<circle class="part" data-part="nucleus" cx="180" cy="172" r="20" fill="#4c1d95" stroke="#ddd6fe" stroke-width="2"/><circle cx="185" cy="168" r="6" fill="#ddd6fe" pointer-events="none"/>`;
  h+=`<path class="part" data-part="hillock" d="M248 158 Q275 168 300 171 L300 179 Q275 182 248 198 Z" fill="#f5c76a" stroke="#f59e0b" stroke-width="2"/>`;
  h+=`<line class="part" data-part="axon" x1="300" y1="${ay}" x2="${ax1}" y2="${ay}" stroke="#f5c76a" stroke-width="6"/>`;
  let my='', nd='';
  for(let x=ax0+gap; x+segW<ax1-10; x+=segW+gap){ my+=`<rect x="${x}" y="${ay-13}" width="${segW}" height="26" rx="12"/>`; nd+=`<rect x="${x+segW+1}" y="${ay-5}" width="${gap-2}" height="10" rx="2"/>`; }
  h+=`<g class="part" data-part="myelin" id="anMyelin" fill="rgba(255,255,255,.82)" stroke="#e5e7eb" stroke-width="1.5">${my}</g>`;
  h+=`<g class="part" data-part="node" fill="#ff7e93">${nd}</g>`;
  h+=`<g class="part" data-part="terminal" stroke="#f5c76a" stroke-width="4" fill="#f5c76a" stroke-linecap="round"><path d="M${ax1} ${ay} Q790 ${ay} 830 125" fill="none"/><path d="M${ax1} ${ay} L840 ${ay}" fill="none"/><path d="M${ax1} ${ay} Q790 ${ay} 830 225" fill="none"/><circle cx="838" cy="120" r="10"/><circle cx="850" cy="${ay}" r="10"/><circle cx="838" cy="230" r="10"/></g>`;
  // synapse inset
  h+=`<g class="part" data-part="synapse"><circle cx="760" cy="320" r="68" fill="rgba(3,6,16,.55)" stroke="#a8bcd4" stroke-dasharray="5 4" stroke-width="1.5"/>
      <path d="M705 300 Q760 255 815 300 L815 312 L705 312 Z" fill="#f5c76a" opacity=".85"/>
      ${[[735,292],[752,282],[770,286],[788,293],[760,300]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff7d6" stroke="#b45309"/>`).join('')}
      <path d="M705 330 L815 330 L815 342 Q760 385 705 342 Z" fill="#4dd4ff" opacity=".85"/>
      ${[740,760,780].map(x=>`<rect x="${x-4}" y="326" width="8" height="6" fill="#0e7490"/>`).join('')}
      <line x1="838" y1="230" x2="790" y2="262" stroke="#a8bcd4" stroke-dasharray="3 3"/></g>`;
  const L=[['dendrite',60,60,'دندریت'],['spine',20,135,'خار'],['soma',190,250,'جسم سلولی'],['nucleus',180,145,'هسته'],['hillock',275,140,'تپه آکسونی'],['axon',520,220,'آکسون'],['myelin',400,145,'میلین'],['node',470,215,'گره رانویه'],['terminal',870,95,'پایانه'],['synapse',760,400,'سیناپس (بزرگ‌نمایی)']];
  h+=L.map(l=>`<text class="lbl" data-for="${l[0]}" x="${l[1]}" y="${l[2]}" text-anchor="middle">${l[3]}</text>`).join('');
  h+=`<g id="anFx"></g>`;
  svg.innerHTML=h;
  let quiz=false, target=null, qScore=0, qN=0, myelinOn=true;
  const info=$('an_info');
  function show(k){
    svg.querySelectorAll('.part').forEach(e=>e.classList.toggle('sel',e.dataset.part===k));
    svg.querySelectorAll('.lbl').forEach(e=>e.classList.toggle('sel',e.dataset.for===k));
    const d=INFO[k];
    info.innerHTML=`<h4>${d.fa}</h4><div class="en">${d.en}</div><p style="font-size:14px;margin-top:6px">${d.fn}</p>
      <div class="row"><b>اندازه / عدد</b><span>${d.num}</span></div>
      <div class="row"><b>تشبیه مهندسی</b><span>${d.eng}</span></div>
      <div class="ann">🔁 <b>معادل در نورون مصنوعی:</b> ${d.ann}</div>`;
    if(window.MathJax&&MathJax.typesetPromise) MathJax.typesetPromise([info]).catch(()=>{});
  }
  function ask(){
    target=P[Math.floor(Math.random()*P.length)];
    svg.querySelectorAll('.part').forEach(e=>e.classList.toggle('sel',e.dataset.part===target));
    const opts=[target,...P.filter(p=>p!==target).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
    info.innerHTML=`<h4>🎯 حالت آزمون</h4><p>بخش درخشان کدام است؟</p><div class="whoOpts">${opts.map(o=>`<button data-o="${o}">${INFO[o].fa}</button>`).join('')}</div><div class="stepInfo" style="margin-top:10px">امتیاز: ${toFa(qScore)} از ${toFa(qN)}</div>`;
    info.querySelectorAll('button').forEach(b=>b.onclick=()=>{ qN++; const ok=b.dataset.o===target; if(ok) qScore++;
      info.querySelectorAll('button').forEach(x=>{ if(x.dataset.o===target) x.classList.add('right'); }); if(!ok) b.classList.add('wrong'); playClick();
      setTimeout(ask,900); });
  }
  svg.querySelectorAll('.part').forEach(e=>e.addEventListener('click',ev=>{ ev.stopPropagation(); if(quiz) return; show(e.dataset.part); playClick(); }));
  $('an_quiz').onclick=()=>{ quiz=!quiz; svg.classList.toggle('quiz',quiz); $('an_quiz').innerHTML=quiz?'<i data-lucide="x"></i> خروج از آزمون':'<i data-lucide="help-circle"></i> حالت آزمون'; lucide.createIcons(); if(quiz) ask(); else show('soma'); playClick(); };
  $('an_myelin').onclick=()=>{ myelinOn=!myelinOn; $('anMyelin').style.opacity=myelinOn?1:0.08; $('an_msg').innerHTML=myelinOn?'با میلین: اسپایک از گره به گره <b>می‌پرد</b> (هدایت جهشی) — سریع.':'بدون میلین (مثل بیماری MS یا آکسون‌های بی‌میلین): اسپایک باید <b>پیوسته</b> در طول غشا بازسازی شود — بسیار کندتر.'; playClick(); };
  // انیمیشن اسپایک
  let anim=null;
  $('an_fire').onclick=()=>{
    if(anim) cancelAnimationFrame(anim);
    const fx=$('anFx'); fx.innerHTML=''; playClick();
    const dots=[[70,90],[40,180],[70,270],[140,55]].map(p=>{ const c=document.createElementNS(NS_SVG,'circle'); c.setAttribute('r',6); c.setAttribute('fill','#5ee8a8'); fx.appendChild(c); return {c,x0:p[0],y0:p[1]}; });
    const spike=document.createElementNS(NS_SVG,'circle'); spike.setAttribute('r',9); spike.setAttribute('fill','#ff7e93'); spike.setAttribute('opacity',0); fx.appendChild(spike);
    const soma=svg.querySelector('[data-part=soma]'), hill=svg.querySelector('[data-part=hillock]');
    const nodes=[]; for(let x=ax0+gap; x+segW<ax1-10; x+=segW+gap) nodes.push(x+segW+gap/2);
    nodes.unshift(300); nodes.push(ax1);
    const t0=performance.now();
    const step=now=>{
      const t=(now-t0)/1000;
      // ۱) ورودی‌ها به سمت سوما (0 تا 0.8 ثانیه)
      const a=Math.min(1,t/0.8);
      dots.forEach(d=>{ d.c.setAttribute('cx',d.x0+(190-d.x0)*a); d.c.setAttribute('cy',d.y0+(178-d.y0)*a); d.c.setAttribute('opacity',1-0.7*a); });
      soma.style.filter=t>0.6&&t<1.1?'drop-shadow(0 0 14px #5ee8a8)':'';
      hill.style.filter=t>0.9&&t<1.2?'drop-shadow(0 0 14px #ff7e93)':'';
      // ۲) اسپایک در آکسون
      if(t>1.0){
        spike.setAttribute('opacity',1);
        const T=myelinOn?0.9:3.2, u=Math.min(1,(t-1.0)/T); let x;
        if(myelinOn){ const k=u*(nodes.length-1), i=Math.floor(k), f=k-i; const ff=f<0.75?0:(f-0.75)/0.25; x=i>=nodes.length-1?nodes[nodes.length-1]:nodes[i]+(nodes[i+1]-nodes[i])*ff; }
        else x=300+(ax1-300)*u;
        spike.setAttribute('cx',x); spike.setAttribute('cy',ay);
        if(u>=1){ spike.setAttribute('opacity',0); svg.querySelector('[data-part=synapse]').style.filter='drop-shadow(0 0 14px #f5c76a)';
          setTimeout(()=>{ svg.querySelector('[data-part=synapse]').style.filter=''; fx.innerHTML=''; },700);
          $('an_msg').innerHTML=`اسپایک در ${myelinOn?'<b>~۰٫۹ ثانیه انیمیشن</b> (جهشی)':'<b>~۳٫۲ ثانیه انیمیشن</b> (پیوسته)'} به پایانه رسید. در واقعیت آکسون یک متری با میلین در حدود ${myelinOn?'۱۰ میلی‌ثانیه':'۱ ثانیه'}.`; anim=null; return; }
      }
      anim=requestAnimationFrame(step);
    };
    anim=requestAnimationFrame(step);
  };
  show('soma');
  simsInit.anat=()=>{};
})();

/* ---------------- B2. آزمایشگاه یون ---------------- */
(function(){
  const cv=$('io_canvas'); if(!cv) return;
  const Ki=140, Nai=15, Clo=110, Cli=10, pCl=0.45;
  const ko=bindSlider('io_ko',v=>v.toFixed(1),draw), nao=bindSlider('io_nao',v=>v.toFixed(0),draw),
        pna=bindSlider('io_pna',v=>Math.pow(10,v).toFixed(3),draw), T=bindSlider('io_T',v=>v.toFixed(0),draw);
  document.querySelectorAll('[data-ip]').forEach(b=>b.onclick=()=>{
    const p=b.dataset.ip; if(p==='rest'){ko.value=5;nao.value=145;pna.value=-1.398;}
    if(p==='peak'){ko.value=5;nao.value=145;pna.value=1.301;}
    if(p==='hyperK'){ko.value=15;nao.value=145;pna.value=-1.398;}
    [ko,nao,pna].forEach(e=>e.dispatchEvent(new Event('input'))); playClick(); });
  function draw(){
    const Pp=pal(), {ctx,W,H}=fit(cv);
    const RTF=8.314*(+T.value+273.15)/96485*1000; // mV
    const Ko=+ko.value, Nao=+nao.value, PNa=Math.pow(10,+pna.value);
    const EK=RTF*Math.log(Ko/Ki), ENa=RTF*Math.log(Nao/Nai), ECl=-RTF*Math.log(Clo/Cli);
    const Vm=RTF*Math.log((Ko+PNa*Nao+pCl*Cli)/(Ki+PNa*Nai+pCl*Clo));
    // نیمه چپ: غشا
    const mx=W*0.56, top=26, mid=H*0.5;
    txt(ctx,'بیرون سلول',mx/2,14,Pp.muted,12,'center',700); txt(ctx,'درون سلول',mx/2,H-10,Pp.muted,12,'center',700);
    ctx.fillStyle=hexA(Pp.gold,.25); ctx.fillRect(10,mid-12,mx-20,24);
    ctx.fillStyle=hexA(Pp.gold,.6); for(let x=30;x<mx-20;x+=70){ ctx.fillRect(x,mid-14,14,28); }
    txt(ctx,'غشا + کانال‌ها',mx-60,mid,Pp.text,10.5,'center',700);
    const rnd=mulberry32(7);
    const dots=(n,y0,y1,col,lab)=>{ ctx.fillStyle=col; for(let i=0;i<n;i++){ const x=14+rnd()*(mx-28), y=y0+rnd()*(y1-y0); ctx.beginPath(); ctx.arc(x,y,2.6,0,7); ctx.fill(); } };
    const sc=c=>Math.round(4*Math.sqrt(c));
    dots(sc(Ko),top,mid-16,Pp.violet); dots(sc(Nao),top,mid-16,Pp.gold); dots(sc(Clo),top,mid-16,Pp.green);
    dots(sc(Ki),mid+16,H-22,Pp.violet); dots(sc(Nai),mid+16,H-22,Pp.gold); dots(sc(Cli),mid+16,H-22,Pp.green);
    [['K⁺',Pp.violet],['Na⁺',Pp.gold],['Cl⁻',Pp.green]].forEach((l,i)=>{ ctx.fillStyle=l[1]; ctx.beginPath(); ctx.arc(20+i*60,mid+34,5,0,7); ctx.fill(); txt(ctx,l[0],34+i*60,mid+34,Pp.text,11,'left',700,'JetBrains Mono'); });
    // نیمه راست: خط کش ولتاژ
    const x0=mx+40, y=v=>top+ (70-v)/(170)*(H-top-20);
    ctx.strokeStyle=Pp.muted; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(x0,y(70)); ctx.lineTo(x0,y(-100)); ctx.stroke();
    for(let v=-100;v<=60;v+=20){ ctx.beginPath(); ctx.moveTo(x0-5,y(v)); ctx.lineTo(x0+5,y(v)); ctx.stroke(); txt(ctx,v+'',x0-10,y(v),Pp.muted2,10,'right',500,'JetBrains Mono'); }
    txt(ctx,'mV',x0,top-12,Pp.muted,11,'center',700,'JetBrains Mono');
    const mark=(v,col,lab)=>{ v=Math.max(-100,Math.min(70,v)); ctx.strokeStyle=col; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(x0+6,y(v)); ctx.lineTo(x0+40,y(v)); ctx.stroke(); txt(ctx,lab,x0+46,y(v),col,11.5,'left',800,'JetBrains Mono'); };
    mark(ENa,Pp.gold,'E_Na'); mark(EK,Pp.violet,'E_K'); mark(ECl,Pp.green,'E_Cl');
    const vv=Math.max(-100,Math.min(70,Vm)); ctx.fillStyle=Pp.red; ctx.beginPath(); ctx.moveTo(x0-2,y(vv)); ctx.lineTo(x0-16,y(vv)-8); ctx.lineTo(x0-16,y(vv)+8); ctx.fill();
    txt(ctx,'V_m = '+Vm.toFixed(1),x0+110,y(vv)+(Math.abs(vv-EK)<8?16:0),Pp.red,13,'left',900,'JetBrains Mono');
    $('io_ek').textContent=EK.toFixed(1)+' mV'; $('io_ena').textContent='+'+ENa.toFixed(1)+' mV'; $('io_ecl').textContent=ECl.toFixed(1)+' mV'; $('io_vm').textContent=Vm.toFixed(1)+' mV';
    let msg;
    if(PNa>1) msg='<b>اوج پتانسیل عمل:</b> وقتی کانال‌های سدیم باز می‌شوند، نفوذپذیری Na از K بیشتر می‌شود و ولتاژ به سمت E<sub>Na</sub> (مثبت) می‌رود. GHK مانند یک «میانگین وزنی» است و وزن‌ها نفوذپذیری‌ها هستند!';
    else if(Ko>10) msg='<b>هایپرکالمی:</b> با بالا رفتن پتاسیم خارج سلول، E<sub>K</sub> و در نتیجه V<sub>m</sub> مثبت‌تر می‌شوند؛ سلول‌های قلب ممکن است تحریک‌پذیری غیرعادی پیدا کنند. یکی از دلایلی که پتاسیم خون بالا خطرناک است.';
    else msg='<b>حالت استراحت:</b> غشا در استراحت عمدتاً به K⁺ نفوذپذیر است، پس V<sub>m</sub> نزدیک E<sub>K</sub> اما کمی بالاتر از آن است (حدود −۶۵ تا −۷۰ mV). این ولتاژ «بایاس» نورون است.';
    $('io_info').innerHTML=msg;
  }
  simsInit.ion=draw;
})();

/* ---------------- B3. هاجکین–هاکسلی ---------------- */
function hhRates(V){
  const an=Math.abs(V+55)<1e-7?0.1:0.01*(V+55)/(1-Math.exp(-(V+55)/10)), bn=0.125*Math.exp(-(V+65)/80);
  const am=Math.abs(V+40)<1e-7?1:0.1*(V+40)/(1-Math.exp(-(V+40)/10)), bm=4*Math.exp(-(V+65)/18);
  const ah=0.07*Math.exp(-(V+65)/20), bh=1/(1+Math.exp(-(V+35)/10));
  return [an,bn,am,bm,ah,bh];
}
function hhSim(Ifun,T,opt={}){
  const dt=0.01, N=Math.round(T/dt), gNa=opt.ttx?0:120, gK=opt.tea?0:36, gL=0.3, ENa=50, EK=-77, EL=-54.387;
  let V=-65; let [an,bn,am,bm,ah,bh]=hhRates(V); let n=an/(an+bn), m=am/(am+bm), h=ah/(ah+bh);
  const every=opt.every||10, out={t:[],V:[],m:[],h:[],n:[],INa:[],IK:[],I:[]}; const spikes=[]; let above=false;
  for(let k=0;k<N;k++){
    const t=k*dt; [an,bn,am,bm,ah,bh]=hhRates(V);
    const INa=gNa*m*m*m*h*(V-ENa), IK=gK*n*n*n*n*(V-EK), IL=gL*(V-EL), I=Ifun(t);
    if(k%every===0){ out.t.push(t); out.V.push(V); out.m.push(m); out.h.push(h); out.n.push(n); out.INa.push(INa); out.IK.push(IK); out.I.push(I); }
    V+=dt*(I-INa-IK-IL);
    n+=dt*(an*(1-n)-bn*n); m+=dt*(am*(1-m)-bm*m); h+=dt*(ah*(1-h)-bh*h);
    if(V>0&&!above){ spikes.push(t); above=true; } if(V<-30) above=false;
  }
  out.spikes=spikes; return out;
}
(function(){
  if(!$('hh_v')) return;
  let proto='pulse';
  const Is=bindSlider('hh_I',v=>v.toFixed(1),draw), Ds=bindSlider('hh_d',v=>v.toFixed(1),draw), Gs=bindSlider('hh_gap',v=>v.toFixed(1),draw);
  btnGroup('hh_proto','p',p=>{ proto=p; if(p==='step'&&+Is.value>15){} draw(); });
  ['hh_ttx','hh_tea','hh_cur'].forEach(id=>$(id).onchange=draw);
  function draw(){
    const P=pal(), I0=+Is.value, d=+Ds.value, gap=+Gs.value, T=100;
    const If={pulse:t=>t>=5&&t<5+d?I0:0, pair:t=>(t>=5&&t<5+d)||(t>=5+gap&&t<5+gap+d)?I0:0, step:t=>t>=5?I0:0, ramp:t=>t>=5?I0*(t-5)/(T-5):0}[proto];
    const r=hhSim(If,T,{ttx:$('hh_ttx').checked,tea:$('hh_tea').checked});
    // نمودار ولتاژ
    { const {ctx,W,H}=fit($('hh_v')), area={x:44,y:22,w:W-56,h:H-70};
      const {X,Y}=plotFrame(ctx,area,[0,T],[-90,60],P,{gx:20,gy:30});
      txt(ctx,'V(t) [mV]',area.x+4,10,P.text,12,'left',700);
      ctx.strokeStyle=hexA(P.muted2,.6); ctx.setLineDash([4,4]); ctx.beginPath(); ctx.moveTo(X(0),Y(-55)); ctx.lineTo(X(T),Y(-55)); ctx.stroke(); ctx.setLineDash([]);
      txt(ctx,'≈ آستانه',X(T)-4,Y(-55)-8,P.muted2,10,'right',600);
      ctx.strokeStyle=P.cyan; ctx.lineWidth=2.4; ctx.beginPath(); r.t.forEach((t,i)=>{ const x=X(t), y=Y(Math.max(-90,Math.min(60,r.V[i]))); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke();
      const iy0=H-14, sc=Math.max(1,I0); ctx.strokeStyle=P.gold; ctx.lineWidth=2; ctx.beginPath(); r.t.forEach((t,i)=>{ const x=X(t), y=iy0-r.I[i]/sc*20; i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke();
      txt(ctx,'I_ext',area.x-6,iy0-10,P.gold,10,'right',700,'JetBrains Mono');
      txt(ctx,'t [ms]',X(T),iy0-26,P.muted2,10,'right',600,'JetBrains Mono');
    }
    // نمودار دروازه‌ها یا جریان‌ها
    { const {ctx,W,H}=fit($('hh_g')), area={x:48,y:22,w:W-60,h:H-56}, cur=$('hh_cur').checked;
      if(!cur){ const {X,Y}=plotFrame(ctx,area,[0,T],[0,1],P,{gx:20,gy:0.25});
        [['m',P.red,'m (فعال‌سازی Na)'],['h',P.green,'h (غیرفعال‌سازی Na)'],['n',P.violet,'n (فعال‌سازی K)']].forEach((g,j)=>{ ctx.strokeStyle=g[1]; ctx.lineWidth=2.2; ctx.beginPath(); r.t.forEach((t,i)=>{ const x=X(t),y=Y(r[g[0]][i]); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke(); ctx.fillStyle=g[1]; ctx.fillRect(area.x+10+j*120,H-12,12,4); txt(ctx,g[2],area.x+26+j*120,H-10,P.text,10.5,'left',600); });
        txt(ctx,'دروازه‌ها (احتمال باز بودن)',area.x+4,10,P.text,12,'left',700);
      } else {
        const mx=Math.max(50,...r.INa.map(Math.abs),...r.IK.map(Math.abs)); const lim=Math.ceil(mx/100)*100||100;
        const {X,Y}=plotFrame(ctx,area,[0,T],[-lim,lim],P,{gx:20,gy:lim/2});
        [['INa',P.gold,'I_Na (رو به داخل، منفی)'],['IK',P.violet,'I_K (رو به بیرون، مثبت)']].forEach((g,j)=>{ ctx.strokeStyle=g[1]; ctx.lineWidth=2.2; ctx.beginPath(); r.t.forEach((t,i)=>{ const x=X(t),y=Y(r[g[0]][i]); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke(); ctx.fillStyle=g[1]; ctx.fillRect(area.x+10+j*170,H-12,12,4); txt(ctx,g[2],area.x+26+j*170,H-10,P.text,10.5,'left',600); });
        txt(ctx,'جریان‌های یونی [µA/cm²]',area.x+4,10,P.text,12,'left',700);
      }
    }
    const ns=r.spikes.length, pk=Math.max(...r.V);
    let f='—'; if(ns>=3){ const isi=r.spikes[ns-1]-r.spikes[ns-2]; f=(1000/isi).toFixed(0)+' Hz'; }
    $('hh_n').textContent=toFa(ns); $('hh_peak').textContent=pk.toFixed(1)+' mV'; $('hh_f').textContent=f;
    let st, info;
    if($('hh_ttx').checked){ st='بی‌اسپایک'; info='<b>TTX</b> (سم ماهی بادکنکی) کانال‌های سدیم را می‌بندد؛ بدون جریان رو به داخل Na⁺، هیچ پتانسیل عملی ساخته نمی‌شود و غشا فقط مثل یک مدار RC پاسخ می‌دهد. به همین دلیل این سم کشنده است.'; }
    else if($('hh_tea').checked){ st=ns?'اسپایک پهن':'—'; info='<b>TEA</b> کانال‌های پتاسیم را می‌بندد؛ ولتاژ بالا می‌رود اما بازگشت (repolarization) بسیار کند می‌شود. نقش K⁺ «ترمز» و بازنشانی است.'; }
    else if(proto==='pair'){ st=ns>=2?'دو اسپایک':'دومی حذف شد'; info=ns>=2?`فاصله ${toFa(gap)} ms کافی بود تا دروازه h بازیابی شود و اسپایک دوم ایجاد شود.`:`اسپایک دوم حذف شد: در <b>دوره تحریک‌ناپذیری</b> دروازه h (غیرفعال‌سازی سدیم) هنوز بسته است (نمودار سبز). فاصله را بیشتر از حدود ۱۴ ms کنید. همین پدیده سقف نرخ شلیک را تعیین می‌کند.`; }
    else if(proto==='step'){ st=ns>2?'شلیک تکراری':(ns?'یک اسپایک':'زیر آستانه'); info=ns>2?`با جریان پیوسته، نورون مثل یک <b>نوسان‌ساز</b> با فرکانس ${f} شلیک می‌کند. جریان را تغییر دهید: فرکانس با جریان بالا می‌رود. این «منحنی f–I» در اسلاید بعد همان تابع فعال‌سازی است.`:'جریان پیوسته را از حدود 6.3 µA/cm² بیشتر کنید تا شلیک تکراری شروع شود. در مدل HH فرکانس به‌طور ناگهانی از صفر به حدود ۵۰ هرتز می‌پرد (نورون نوع II).'; }
    else if(proto==='ramp'){ st=ns?`${toFa(ns)} اسپایک`:'—'; info='جریان شیب‌دار: نورون ابتدا ساکت است و پس از گذر از آستانه شروع به شلیک می‌کند؛ فاصله اسپایک‌ها کوتاه‌تر می‌شود.'; }
    else { st=ns?'همه یا هیچ ✓':'زیر آستانه'; info=ns?'<b>همه یا هیچ:</b> دامنه جریان را زیاد کنید؛ ارتفاع اسپایک تقریباً ثابت می‌ماند (حدود +۴۰ mV). اطلاعات در «وجود» و «زمان» اسپایک است، نه اندازه آن.':'زیر آستانه: ولتاژ کمی بالا رفت و برگشت. برای پالس ۱ ms، آستانه حدود 6.5 µA/cm² است. پالس بلندتر به جریان کمتری نیاز دارد.'; }
    $('hh_st').textContent=st; $('hh_info').innerHTML=info;
  }
  simsInit.hh=draw;
})();

/* ---------------- B4. LIF و منحنی f–I ---------------- */
(function(){
  if(!$('lf_v')) return;
  const EL=-65, Vth=-50, Vr=-65, R=10;
  const Is=bindSlider('lf_I',v=>v.toFixed(2),draw), ts=bindSlider('lf_t',v=>v.toFixed(0),()=>{cache=null;draw();}),
        rs=bindSlider('lf_r',v=>v.toFixed(1),()=>{cache=null;draw();}), ns=bindSlider('lf_n',v=>v.toFixed(2),()=>{cache=null;draw();});
  ['lf_hh','lf_relu','lf_sig'].forEach(id=>$(id).onchange=draw);
  let cache=null, hhCurve=null;
  const fA=(I,tau,tr)=>{ const ri=R*I; return ri<=Vth-EL?0:1000/(tr+tau*Math.log(ri/(ri-(Vth-EL)))); };
  function simLIF(I,tau,tr,sig,T,seed){
    const dt=0.05, rnd=mulberry32(seed||3); let V=EL, ref=0, spikes=[], tr_=[], vv=[];
    for(let k=0;k*dt<T;k++){ const t=k*dt;
      if(ref>0){ ref-=dt; V=Vr; } else { V+=dt/tau*(-(V-EL)+R*I)+(sig>0?R*sig*Math.sqrt(dt/tau)*gauss(rnd):0);
        if(V>=Vth){ spikes.push(t); V=Vr; ref=tr; } }
      if(k%4===0){ tr_.push(t); vv.push(V); } }
    return {t:tr_,V:vv,spikes};
  }
  function curve(){
    const tau=+ts.value, tr=+rs.value, sig=+ns.value; const pts=[];
    for(let i=0;i<=40;i++){ const I=i*10/40; let f;
      if(sig>0){ const r=simLIF(I,tau,tr,sig,1000,11+i); f=r.spikes.length; } else f=fA(I,tau,tr);
      pts.push([I,f]); }
    return pts;
  }
  function hhFI(){ const pts=[]; for(let i=0;i<=40;i+=1){ const r=hhSim(t=>t>=0?i:0,300,{every:1000}); const s=r.spikes.filter(t=>t>50); pts.push([i/4, s.length>=2?(s.length-1)/((s[s.length-1]-s[0])/1000):0]); } return pts; }
  function draw(){
    const P=pal(), I=+Is.value, tau=+ts.value, tr=+rs.value, sig=+ns.value;
    if(!cache) cache=curve();
    // ولتاژ در زمان
    { const {ctx,W,H}=fit($('lf_v')), area={x:44,y:22,w:W-56,h:H-50};
      const r=simLIF(I,tau,tr,sig,200,5);
      const {X,Y}=plotFrame(ctx,area,[0,200],[-70,-40],P,{gx:50,gy:10});
      txt(ctx,'V(t) [mV] — LIF',area.x+4,10,P.text,12,'left',700);
      ctx.strokeStyle=hexA(P.red,.7); ctx.setLineDash([5,4]); ctx.beginPath(); ctx.moveTo(X(0),Y(Vth)); ctx.lineTo(X(200),Y(Vth)); ctx.stroke(); ctx.setLineDash([]);
      txt(ctx,'V_th',X(200)-4,Y(Vth)-9,P.red,10.5,'right',700,'JetBrains Mono');
      ctx.strokeStyle=P.cyan; ctx.lineWidth=2; ctx.beginPath(); r.t.forEach((t,i)=>{ const x=X(t),y=Y(Math.max(-70,Math.min(-40,r.V[i]))); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke();
      ctx.strokeStyle=P.gold; ctx.lineWidth=2; r.spikes.forEach(t=>{ ctx.beginPath(); ctx.moveTo(X(t),Y(Vth)); ctx.lineTo(X(t),area.y); ctx.stroke(); });
      txt(ctx,'t [ms]',X(200),H-8,P.muted2,10,'right',600,'JetBrains Mono');
    }
    // منحنی f–I
    { const {ctx,W,H}=fit($('lf_fi')), area={x:48,y:26,w:W-60,h:H-60};
      let fmaxPlot=Math.max(100,...cache.map(p=>p[1])); if($('lf_hh').checked){ if(!hhCurve) hhCurve=hhFI(); fmaxPlot=Math.max(fmaxPlot,...hhCurve.map(p=>p[1])); }
      fmaxPlot=Math.ceil(fmaxPlot/50)*50;
      const {X,Y}=plotFrame(ctx,area,[0,10],[0,fmaxPlot],P,{gx:2,gy:fmaxPlot/4});
      txt(ctx,'نرخ شلیک f [Hz] بر حسب I [nA]',area.x+4,12,P.text,12,'left',700);
      const line=(pts,col,w,dash)=>{ ctx.save(); ctx.beginPath(); ctx.rect(area.x,area.y,area.w,area.h); ctx.clip(); ctx.strokeStyle=col; ctx.lineWidth=w; ctx.setLineDash(dash||[]); ctx.beginPath(); pts.forEach((p,i)=>{ const x=X(p[0]),y=Y(p[1]); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); };
      if($('lf_hh').checked&&hhCurve){ line(hhCurve,P.green,2,[2,3]); for(let k=10;k<=40;k+=10) txt(ctx,k+'',X(k/4),area.y+9,P.green,9.5,'center',600,'JetBrains Mono'); txt(ctx,'HH: µA/cm² ↑',area.x+area.w-4,area.y+22,P.green,9.5,'right',700,'JetBrains Mono'); }
      line(cache,P.cyan,3);
      const Ith=(Vth-EL)/R;
      const fitPts=cache.filter(p=>p[0]>Ith); let k=0; if(fitPts.length){ let sxy=0,sxx=0; fitPts.forEach(p=>{ const u=p[0]-Ith; sxy+=u*p[1]; sxx+=u*u; }); k=sxy/sxx; }
      if($('lf_relu').checked) line(cache.map(p=>[p[0],k*Math.max(0,p[0]-Ith)]),P.gold,2,[6,5]);
      let best=null;
      if($('lf_sig').checked){ const fm=Math.max(...cache.map(p=>p[1]));
        for(let A=fm*0.8;A<=fm*2.5;A+=fm*0.1) for(let c=1;c<=8;c+=0.25) for(let s=0.3;s<=4;s+=0.1){ let e=0; cache.forEach(p=>{ const d=A*sgm((p[0]-c)/s)-p[1]; e+=d*d; }); if(!best||e<best.e) best={A,c,s,e}; }
        line(cache.map(p=>[p[0],best.A*sgm((p[0]-best.c)/best.s)]),P.pink,2,[3,3]); }
      const fNow=sig>0?simLIF(I,tau,tr,sig,1000,9).spikes.length:fA(I,tau,tr);
      ctx.fillStyle=P.red; ctx.beginPath(); ctx.arc(X(I),Y(Math.min(fmaxPlot,fNow)),6,0,7); ctx.fill();
      let lx=area.x+8; [['LIF',P.cyan],[$('lf_relu').checked?'ReLU':'',P.gold],[$('lf_sig').checked?'Sigmoid':'',P.pink],[$('lf_hh').checked?'HH':'',P.green]].forEach(l=>{ if(!l[0]) return; ctx.fillStyle=l[1]; ctx.fillRect(lx,H-14,14,4); txt(ctx,l[0],lx+18,H-12,P.text,11,'left',700,'JetBrains Mono'); lx+=70; });
      $('lf_ith').textContent=Ith.toFixed(2)+' nA'; $('lf_f').textContent=fNow.toFixed(1)+' Hz'; $('lf_fmax').textContent=tr>0?(1000/tr).toFixed(0)+' Hz':'∞';
      $('lf_eq').textContent=`f ≈ ${k.toFixed(0)}·ReLU(I − ${Ith.toFixed(1)})`;
    }
  }
  simsInit.lif=draw;
})();

/* ---------------- B5. سیناپس و STDP ---------------- */
(function(){
  const svg=$('synSvg'); if(!svg) return;
  let step=0, ex=true, w=0.5, hist=[0.5];
  const STEP=[
    'یک <b>پتانسیل عمل</b> به پایانه آکسون (بالا) می‌رسد. تا اینجا پیام الکتریکی است.',
    'ولتاژ بالا کانال‌های <b>کلسیم</b> وابسته به ولتاژ را باز می‌کند و ⁺Ca² وارد پایانه می‌شود.',
    'کلسیم باعث می‌شود <b>وزیکول‌ها</b> (کیسه‌های حاوی نوروترنسمیتر) با غشا ادغام شوند و محتوای خود را در شکاف ۲۰–۴۰ نانومتری رها کنند. تعداد وزیکول‌های آزادشده بخشی از «وزن» است.',
    'مولکول‌ها به <b>گیرنده‌ها</b>ی نورون بعدی می‌چسبند و کانال‌های یونی آن را باز می‌کنند. تعداد گیرنده‌ها بخش دیگر «وزن» است و در LTP زیاد می‌شود.',
    null];
  function render(){
    const P=pal(), col=ex?P.green:P.red;
    let h=`<rect x="0" y="0" width="460" height="300" fill="none"/>
      <path d="M90 20 L370 20 L370 100 Q230 150 90 100 Z" fill="${hexA(P.gold,.35)}" stroke="${P.gold}" stroke-width="2"/>
      <text x="150" y="40" text-anchor="middle" class="lbl" style="fill:${P.text};font-weight:800">پایانه پیش‌سیناپسی</text>
      <path d="M90 175 Q230 140 370 175 L370 250 L90 250 Z" fill="${hexA(P.cyan,.3)}" stroke="${P.cyan}" stroke-width="2"/>
      <text x="230" y="238" text-anchor="middle" class="lbl" style="fill:${P.text};font-weight:800">دندریت پس‌سیناپسی</text>`;
    const ves=[[150,70],[195,78],[240,82],[285,76],[320,66],[175,55],[265,55]];
    ves.forEach((v,i)=>{ const fused=step>=2&&i<4; const cx=fused?v[0]:v[0], cy=fused?118+(i%2)*2:v[1];
      h+=`<circle cx="${cx}" cy="${cy}" r="11" fill="${fused?'none':hexA(P.gold,.25)}" stroke="${P.gold}" stroke-width="2" ${fused?'stroke-dasharray="3 3"':''}/>`;
      if(!fused) for(let j=0;j<4;j++) h+=`<circle cx="${cx-4+(j%2)*8}" cy="${cy-3+(j>1?6:0)}" r="2" fill="${col}"/>`; });
    if(step>=1){ for(let i=0;i<6;i++) h+=`<text x="${120+i*45}" y="${108+(i%2)*8}" style="fill:${P.violet};font:700 11px JetBrains Mono">Ca²⁺</text>`; h+=`<rect x="100" y="96" width="14" height="10" fill="${P.violet}"/><rect x="346" y="96" width="14" height="10" fill="${P.violet}"/>`; }
    if(step>=2){ const rr=mulberry32(2); for(let i=0;i<34;i++){ const x=130+rr()*200, y=step>=3?150+rr()*6:122+rr()*26; h+=`<circle cx="${x}" cy="${y}" r="2.6" fill="${col}"/>`; } }
    [150,200,250,300].forEach(x=>{ h+=`<rect x="${x-9}" y="${158-(x===200||x===250?4:0)}" width="18" height="9" rx="2" fill="${step>=3?col:hexA(P.muted,.6)}"/>`; });
    if(step===0) h+=`<circle cx="320" cy="14" r="8" fill="${P.red}"><animate attributeName="cy" values="0;60;0" dur="1.4s" repeatCount="indefinite"/></circle>`;
    // trace PSP
    if(step>=4){ const y0=285, s=ex?-1:1; let d=`M20 ${y0}`; for(let t=0;t<=100;t++){ const v=t<10?0:28*((Math.exp(-(t-10)/30)-Math.exp(-(t-10)/6))); d+=` L${20+t*4} ${y0+s*v}`; }
      h+=`<path d="${d}" fill="none" stroke="${col}" stroke-width="2.5"/><text x="440" y="${y0-4}" text-anchor="end" direction="ltr" style="fill:${col};font:800 12px Vazirmatn">${ex?'EPSP (+)':'IPSP (−)'}</text>`; }
    svg.innerHTML=h;
    $('syn_info').innerHTML=STEP[step]||(ex?'یون‌های ⁺Na وارد می‌شوند و یک <b>EPSP</b> (پتانسیل پس‌سیناپسی تحریکی) چند میلی‌ولتی ایجاد می‌شود: <b>وزن مثبت</b>. یک EPSP تنها کافی نیست؛ ده‌ها EPSP هم‌زمان لازم است تا نورون به آستانه برسد = جمع وزنی.':'GABA کانال‌های ⁻Cl را باز می‌کند و یک <b>IPSP</b> ولتاژ را پایین‌تر می‌برد: <b>وزن منفی</b>. بازداری برای جلوگیری از فعالیت بیش از حد (مثل صرع) حیاتی است.');
  }
  document.querySelectorAll('#syn_steps button').forEach(b=>b.onclick=()=>{ document.querySelectorAll('#syn_steps button').forEach(x=>x.classList.remove('on')); b.classList.add('on'); step=+b.dataset.s; render(); playClick(); });
  document.querySelectorAll('input[name=synType]').forEach(r=>r.onchange=()=>{ ex=r.value==='ex'; render(); });
  // STDP
  const dts=bindSlider('sd_dt',v=>v.toFixed(0),drawS), rs=bindSlider('sd_r',v=>v.toFixed(2),drawS), tsS=bindSlider('sd_t',v=>v.toFixed(0),drawS);
  const Ap=0.01; const dW=dt=>{ const tau=+tsS.value, Am=Ap*(+rs.value); return dt>0?Ap*Math.exp(-dt/tau):(dt<0?-Am*Math.exp(dt/tau):0); };
  function drawS(){
    const P=pal(), {ctx,W,H}=fit($('sd_canvas')), split=W*0.62, area={x:42,y:24,w:split-56,h:H-52};
    const lim=0.012, {X,Y}=plotFrame(ctx,area,[-60,60],[-lim,lim],P,{gx:20,gy:0.006,labels:false});
    for(let x=-60;x<=60;x+=20) txt(ctx,x+'',X(x),area.y+area.h+12,P.muted2,10,'center',500,'JetBrains Mono');
    txt(ctx,'Δt = t_post − t_pre [ms]',area.x+area.w/2,H-8,P.muted2,10,'center',600,'JetBrains Mono');
    txt(ctx,'Δw',area.x-8,area.y+4,P.muted,11,'right',700,'JetBrains Mono');
    ctx.fillStyle=hexA(P.green,.12); ctx.fillRect(X(0),area.y,area.w/2,area.h/2); ctx.fillStyle=hexA(P.red,.1); ctx.fillRect(area.x,Y(0),area.w/2,area.h/2);
    txt(ctx,'LTP: پیش قبل از پس',X(30),area.y+12,P.green,11,'center',700); txt(ctx,'LTD: پس قبل از پیش',X(-30),area.y+area.h-10,P.red,11,'center',700);
    ctx.strokeStyle=P.cyan; ctx.lineWidth=2.6; ctx.beginPath(); for(let i=-600;i<=-1;i++){ const t=i/10,x=X(t),y=Y(dW(t)); i===-600?ctx.moveTo(x,y):ctx.lineTo(x,y);} ctx.stroke();
    ctx.beginPath(); for(let i=1;i<=600;i++){ const t=i/10,x=X(t),y=Y(dW(t)); i===1?ctx.moveTo(x,y):ctx.lineTo(x,y);} ctx.stroke();
    const dt=+dts.value; ctx.fillStyle=P.gold; ctx.beginPath(); ctx.arc(X(dt),Y(dW(dt)),7,0,7); ctx.fill();
    // weight history
    const a2={x:split+30,y:24,w:W-split-44,h:H-52};
    const {X:X2,Y:Y2}=plotFrame(ctx,a2,[0,Math.max(60,hist.length-1)],[0,1],P,{gx:30,gy:0.25});
    txt(ctx,'w پس از هر جفت',a2.x,12,P.text,11.5,'left',700);
    ctx.strokeStyle=P.gold; ctx.lineWidth=2.2; ctx.beginPath(); hist.forEach((v,i)=>{ const x=X2(i),y=Y2(v); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.stroke();
    $('sd_dw').textContent=(dW(dt)>=0?'+':'')+dW(dt).toFixed(4); $('sd_w').textContent=w.toFixed(3);
    $('sd_int').textContent=dt>0?'تقویت (علّی)':(dt<0?'تضعیف (ضدعلّی)':'بدون تغییر');
  }
  $('sd_pair').onclick=()=>{ const dt=+dts.value; let k=0; playClick();
    const run=()=>{ for(let j=0;j<3&&k<60;j++,k++){ w=Math.max(0,Math.min(1,w+dW(dt)*(dt>0?(1-w)*2:w*2))); hist.push(w); } drawS(); if(k<60) requestAnimationFrame(run); };
    run(); };
  $('sd_reset').onclick=()=>{ w=0.5; hist=[0.5]; drawS(); playClick(); };
  render();
  simsInit.stdp=()=>{ render(); drawS(); };
})();

/* ============================================================
   بخش C: ابزارهای MATLAB از صفر
   ============================================================ */
/* ---------- کتابخانه کوچک ماتریس (آرایه‌ای از سطرها) ---------- */
const Mx={
  of:(a)=>a.map(r=>r.slice()),
  size:A=>[A.length,A[0].length],
  mul:(A,B)=>{ const n=A.length,m=B[0].length,k=B.length; const C=[]; for(let i=0;i<n;i++){ const r=new Array(m).fill(0); for(let j=0;j<m;j++){ let s=0; for(let t=0;t<k;t++) s+=A[i][t]*B[t][j]; r[j]=s; } C.push(r); } return C; },
  T:A=>A[0].map((_,j)=>A.map(r=>r[j])),
  ew:(A,B,f)=>A.map((r,i)=>r.map((v,j)=>f(v, typeof B==='number'?B:B[B.length===1?0:i][B[0].length===1?0:j]))),
  map:(A,f)=>A.map(r=>r.map(f)),
  sum2:A=>A.map(r=>[r.reduce((s,v)=>s+v,0)]),
  mean:A=>{ let s=0,n=0; A.forEach(r=>r.forEach(v=>{s+=v;n++;})); return s/n; },
};
const add=(A,B)=>Mx.ew(A,B,(a,b)=>a+b), sub=(A,B)=>Mx.ew(A,B,(a,b)=>a-b), had=(A,B)=>Mx.ew(A,B,(a,b)=>a*b), scl=(k,A)=>Mx.map(A,v=>k*v);
const sigm=z=>1/(1+Math.exp(-z));
function matHTML(A,d=4){
  if(typeof A==='number') return `<span>${(+A).toFixed(d)}</span>`;
  const [r,c]=Mx.size(A); if(r===1&&c===1) return `<span>${A[0][0].toFixed(d)}</span>`;
  return `<span class="mat" style="grid-template-columns:repeat(${c},auto)">${A.flat().map(v=>`<span>${Math.abs(v)<5e-13?'0':v.toFixed(d)}</span>`).join('')}</span>`;
}
function matStr(A,d=4){ if(typeof A==='number') return A.toFixed(d); return A.map(r=>'   '+r.map(v=>v.toFixed(d).padStart(d+4)).join(' ')).join('\n'); }
function mLit(A,d){ // متن ماتریس به سبک MATLAB
  const f=v=>{ let s=(+v.toFixed(d)).toString(); return s==='-0'?'0':s; };
  if(A.length===1) return '['+A[0].map(f).join(' ')+']';
  return '['+A.map(r=>r.map(f).join(' ')).join('; ')+']';
}

/* ---------------- M1. ماشین ابعاد ---------------- */
(function(){
  const arch=$('dm_arch'); if(!arch) return;
  function run(){
    const a=arch.value.split(/[,\s،]+/).map(Number).filter(v=>v>0&&Number.isInteger(v)), N=Math.max(1,parseInt($('dm_N').value)||1), row=$('dm_conv').value==='row';
    const tb=$('dm_table');
    if(a.length<2){ tb.innerHTML='<tr><td class="fa">حداقل دو عدد وارد کنید</td></tr>'; return; }
    const S=(r,c)=>row?`${c}×${r}`:`${r}×${c}`;
    let h=`<thead><tr><th class="fa">لایه</th><th>W</th><th>b</th><th>Z, A</th><th>δ = dZ</th><th>dW</th><th class="fa">خط MATLAB</th></tr></thead><tbody>`;
    h+=`<tr><td class="fa">ورودی</td><td>—</td><td>—</td><td>X: ${S(a[0],N)}</td><td>—</td><td>—</td><td class="code">${row?'X  % N x n0 (each row = sample)':'X  % n0 x N (each col = sample)'}</td></tr>`;
    let tot=0;
    for(let l=1;l<a.length;l++){ const nin=a[l-1],nout=a[l]; tot+=(nin+1)*nout;
      h+=`<tr><td class="fa">${l===a.length-1?'خروجی':'پنهان '+toFa(l)}</td><td>${nout}×${nin}</td><td>${nout}×1</td><td>${S(nout,N)}</td><td>${S(nout,N)}</td><td>${nout}×${nin}</td><td class="code">${row?`Z${l} = A${l-1}*W${l}.' + b${l}.';`:`Z${l} = W${l}*A${l-1} + b${l};`}</td></tr>`; }
    h+=`</tbody>`; tb.innerHTML=h.replace(/A0/g,'X');
    $('dm_note').innerHTML=`مجموع پارامترها: <b>${toFa(tot)}</b>. ${row?'در قرارداد سطری (trainnet) ضرب‌ها ترانهاده می‌شوند؛ مراقب جای <code>\'</code> باشید.':'قانون طلایی: در <code>dW = dZ*A\'</code> تعداد ستون‌های dZ (یعنی N) با تعداد سطرهای A\' برابر است و حذف می‌شود؛ پس dW دقیقاً هم‌اندازه W است.'}`;
  }
  ['dm_arch','dm_N','dm_conv'].forEach(id=>$(id).addEventListener('input',run)); $('dm_conv').addEventListener('change',run);
  run(); simsInit.dims=()=>{};
})();

/* ---------------- M2. دیباگر خط‌به‌خط ---------------- */
(function(){
  const codeBox=$('dbg_code'); if(!codeBox) return;
  const DATA={ ex8:{X:[[1],[0]],T:[[1]]}, xor:{X:[[0,0,1,1],[0,1,0,1]],T:[[0,1,1,0]]} };
  const K=s=>`<span class="k">${s}</span>`, C=s=>`<span class="c">${s}</span>`;
  let mode='ex8', eta=0.5, EPOCHS=100;
  const P=[
    {h:()=>C('% Session 9 — 2-2-1 network, sigmoid, MSE, batch GD')},
    {h:()=>mode==='ex8'?'X = [1; 0];          T = 1;':'X = [0 0 1 1; 0 1 0 1];  T = [0 1 1 0];', run:w=>{ w.X=Mx.of(DATA[mode].X); w.T=Mx.of(DATA[mode].T); }, why:'داده: هر <b>ستون</b> یک نمونه است. در مثال ۸ فقط یک نمونه داریم (X ستونی 2×1)؛ در XOR چهار ستون (2×4).'},
    {h:()=>'W1 = [0.5 -0.4; 0.3 0.8];  b1 = [0.1; -0.2];', run:w=>{ w.W1=[[0.5,-0.4],[0.3,0.8]]; w.b1=[[0.1],[-0.2]]; }, why:'وزن‌های لایه پنهان: W1 ابعاد (۲ نورون پنهان × ۲ ورودی) دارد و b1 یک بردار <b>ستونی</b> است (با <code>;</code>).'},
    {h:()=>'W2 = [0.7 -0.6];          b2 = 0.05;', run:w=>{ w.W2=[[0.7,-0.6]]; w.b2=[[0.05]]; }, why:'وزن‌های لایه خروجی: W2 ابعاد (۱ خروجی × ۲ نورون پنهان).'},
    {h:()=>`eta = ${eta};  epochs = ${EPOCHS};  N = size(X,2);`, run:w=>{ w.eta=[[eta]]; w.epochs=[[EPOCHS]]; w.N=[[w.X[0].length]]; }, why:'<code>size(X,2)</code> تعداد ستون‌ها = تعداد نمونه‌هاست. تقسیم گرادیان بر N باعث می‌شود η به تعداد داده وابسته نباشد.'},
    {h:()=>'sig = @(z) 1 ./ (1 + exp(-z));', run:w=>{ w.sig='@(z)1./(1+exp(-z))'; }, why:'تابع ناشناس (anonymous). عملگرهای نقطه‌دار <code>./</code> یعنی عنصربه‌عنصر؛ پس روی ماتریس هم کار می‌کند.'},
    {h:()=>K('for')+' ep = 1:epochs', loop:'start', run:w=>{ w.ep=[[(w.ep?w.ep[0][0]:0)+1]]; }, why:'شروع یک دوره (epoch): یک Forward و یک Backward روی <b>همه</b> داده‌ها.'},
    {h:()=>'    Z1 = W1*X + b1;', run:w=>{ w.Z1=add(Mx.mul(w.W1,w.X),w.b1); }, why:'تجمیع خطی لایه پنهان. <code>b1</code> (2×1) به‌طور خودکار در همه N ستون تکرار می‌شود (implicit expansion).', ex8:'مثال ۸: z = [0.6; 0.1]'},
    {h:()=>'    A1 = sig(Z1);', run:w=>{ w.A1=Mx.map(w.Z1,sigm); }, why:'فعال‌سازی لایه پنهان، عنصربه‌عنصر.', ex8:'مثال ۸: h = [0.6457; 0.5250]'},
    {h:()=>'    Z2 = W2*A1 + b2;', run:w=>{ w.Z2=add(Mx.mul(w.W2,w.A1),w.b2); }, why:'تجمیع خطی خروجی: (1×2)·(2×N) = 1×N.', ex8:'مثال ۸: z² = 0.1870'},
    {h:()=>'    Y  = sig(Z2);', run:w=>{ w.Y=Mx.map(w.Z2,sigm); }, why:'خروجی شبکه برای همه نمونه‌ها.', ex8:'مثال ۸: y = 0.5466'},
    {h:()=>'    L  = mean(0.5*(Y - T).^2)   '+C('% no semicolon → prints'), run:(w,out)=>{ w.L=[[Mx.mean(Mx.map(sub(w.Y,w.T),v=>0.5*v*v))]]; out(`L =\n    ${w.L[0][0].toFixed(4)}`); }, why:'تابع خطا. چون انتهای خط <code>;</code> ندارد، MATLAB مقدار را در Command Window چاپ می‌کند.', ex8:'مثال ۸: L = 0.1028'},
    {h:()=>'    dZ2 = (Y - T) .* Y .* (1 - Y) / N;', run:w=>{ w.dZ2=scl(1/w.N[0][0],had(had(sub(w.Y,w.T),w.Y),Mx.map(w.Y,v=>1-v))); }, why:'δ لایه خروجی = (y − t)·σ′(z). مشتق سیگموید را با خود خروجی می‌نویسیم: <code>Y.*(1-Y)</code>.', ex8:'مثال ۸: δ² = −0.11236'},
    {h:()=>"    dW2 = dZ2 * A1';   db2 = sum(dZ2, 2);", run:w=>{ w.dW2=Mx.mul(w.dZ2,Mx.T(w.A1)); w.db2=Mx.sum2(w.dZ2); }, why:'گرادیان وزن = «خطای خروجی نورون» × «ورودی آن» (ترانهاده). <code>sum(·,2)</code> جمع روی نمونه‌ها (ستون‌ها).', ex8:'مثال ۸: ∂L/∂w² = [−0.0725 −0.0590]'},
    {h:()=>"    dZ1 = (W2' * dZ2) .* A1 .* (1 - A1);", run:w=>{ w.dZ1=had(had(Mx.mul(Mx.T(w.W2),w.dZ2),w.A1),Mx.map(w.A1,v=>1-v)); }, why:'پس‌انتشار: خطا با <b>ترانهاده</b> W2 به عقب برمی‌گردد و در مشتق فعال‌سازی لایه پنهان ضرب می‌شود.', ex8:'مثال ۸: δ¹ = [−0.01799; 0.01681]'},
    {h:()=>"    dW1 = dZ1 * X';    db1 = sum(dZ1, 2);", run:w=>{ w.dW1=Mx.mul(w.dZ1,Mx.T(w.X)); w.db1=Mx.sum2(w.dZ1); }, why:'گرادیان لایه اول. در مثال ۸ ستون دوم صفر است چون x₂ = 0.'},
    {h:()=>'    W1 = W1 - eta*dW1;  b1 = b1 - eta*db1;', run:w=>{ w.W1=sub(w.W1,scl(eta,w.dW1)); w.b1=sub(w.b1,scl(eta,w.db1)); }, why:'به‌روزرسانی گرادیان نزولی لایه اول.', ex8:'مثال ۸: W1[1,1] = 0.5090'},
    {h:()=>'    W2 = W2 - eta*dW2;  b2 = b2 - eta*db2;', run:w=>{ w.W2=sub(w.W2,scl(eta,w.dW2)); w.b2=sub(w.b2,scl(eta,w.db2)); }, why:'به‌روزرسانی لایه دوم. یک تکرار کامل شد.', ex8:'مثال ۸: w² = [0.7363 −0.5705]، b₂ = 0.1062'},
    {h:()=>K('end'), loop:'end', why:'پایان حلقه: اگر ep < epochs برمی‌گردیم به ابتدای حلقه.'},
    {h:()=>'disp(round(Y, 4))', run:(w,out)=>{ out('   '+w.Y[0].map(v=>v.toFixed(4)).join('   ')); }, why:'نمایش خروجی نهایی.'},
  ];
  const START=P.findIndex(p=>p.loop==='start'), END=P.findIndex(p=>p.loop==='end');
  let ws={}, pc=1, hist=[], prev={}, cmd=[], quiet=false, quietN=0, lastOut='';
  const out=s=>{ if(quiet){ quietN++; lastOut=s; return; } cmd.push(s); if(cmd.length>60) cmd.shift(); };
  function snapshot(){ return {ws:JSON.parse(JSON.stringify(ws)),pc,cmd:cmd.slice()}; }
  function exec1(){
    if(pc>=P.length) return false;
    if(!quiet){ hist.push(snapshot()); if(hist.length>400) hist.shift(); prev=JSON.parse(JSON.stringify(ws)); }
    const p=P[pc];
    if(p.loop==='start'){ if(!ws.X){ return false; } }
    if(p.run) p.run(ws,out);
    if(p.loop==='end'){ pc = ws.ep[0][0]<EPOCHS ? START : END+1; }
    else pc++;
    if(P[pc]&&!P[pc].run&&!P[pc].loop) pc++;
    return true;
  }
  function reset(){ ws={}; pc=1; hist=[]; prev={}; cmd=['>> run session9_debug']; render(); }
  function render(){
    codeBox.innerHTML=P.map((p,i)=>`<div class="mLine${i===pc?' cur':''}${i<pc&&i>0?' done':''}"><span class="ln">${i+1}</span><span>${p.h()}</span></div>`).join('');
    const cur=codeBox.querySelector('.cur'); if(cur) cur.scrollIntoView({block:'nearest'});
    const keys=Object.keys(ws);
    $('dbg_ws').innerHTML=keys.length?keys.map(k=>{ const v=ws[k], changed=JSON.stringify(v)!==JSON.stringify(prev[k]);
      const sz=typeof v==='string'?'1×1 function_handle':`${v.length}×${v[0].length} double`;
      return `<tr class="${changed?'chg':''}"><td class="nm">${k}</td><td class="sz">${sz}</td><td>${typeof v==='string'?v:matHTML(v)}</td></tr>`; }).join(''):'<tr><td colspan="3" style="font-family:Vazirmatn">Workspace خالی است — «خط بعد» را بزنید.</td></tr>';
    const c=$('dbg_cmd'); c.textContent=cmd.join('\n'); c.scrollTop=c.scrollHeight;
    const p=P[Math.min(pc,P.length-1)], last=P[hist.length?hist[hist.length-1].pc:0];
    const show=last&&last.why?last:p;
    $('dbg_explain').innerHTML=pc>=P.length?'✅ برنامه تمام شد. خروجی در Command Window. برای XOR خروجی باید به [0 1 1 0] نزدیک شده باشد؛ با η = 0.5 یا 2 امتحان کنید و ببینید چرا ۳۰۰۰ تکرار کافی نیست (فلات گرادیان).':
      `<b>خط ${toFa(hist.length?hist[hist.length-1].pc+1:1)} ${hist.length?'اجرا شد':''}:</b> ${show.why||''}${mode==='ex8'&&show.ex8&&(!ws.ep||ws.ep[0][0]===1)?` <span class="pill" style="color:var(--gold)">${show.ex8}</span>`:''}${ws.ep?` — دوره <b>${toFa(ws.ep[0][0])}</b> از ${toFa(EPOCHS)}`:''}`;
  }
  $('dbg_next').onclick=()=>{ exec1(); render(); playClick(); };
  $('dbg_prev').onclick=()=>{ const s=hist.pop(); if(s){ ws=s.ws; pc=s.pc; cmd=s.cmd; prev=hist.length?hist[hist.length-1].ws:{}; } render(); playClick(); };
  $('dbg_iter').onclick=()=>{ if(!ws.ep){ while(pc<=START) exec1(); } let g=0; do{ exec1(); g++; } while(pc!==START+1&&pc<P.length&&g<40); render(); playClick(); };
  $('dbg_1000').onclick=()=>{ if(!ws.ep){ while(pc<=START) exec1(); }
    quiet=true; quietN=0; let g=0; while(pc<P.length-1&&g<200000){ exec1(); g++; if(hist.length>50) hist.splice(0,hist.length-50); }
    quiet=false; prev={}; if(quietN){ cmd.push('... (L در '+toFa(quietN)+' تکرار چاپ شد؛ آخرین:)'); cmd.push(lastOut); }
    if(pc===P.length-1) exec1();
    render(); playClick(); };
  $('dbg_reset').onclick=()=>{ reset(); playClick(); };
  document.querySelectorAll('input[name=dbgData]').forEach(r=>r.onchange=()=>{ mode=r.value; if(mode==='xor'){ eta=5; EPOCHS=3000; } else { eta=0.5; EPOCHS=100; } $('dbg_eta').value=String(eta); reset(); });
  $('dbg_eta').onchange=()=>{ eta=+$('dbg_eta').value; reset(); };
  reset(); simsInit.dbg=render;
})();

/* ---------------- M3. بررسی گرادیان ---------------- */
(function(){
  if(!$('gc_table')) return;
  const x=[1,0], t=1;
  const th0=[0.5,0.3,-0.4,0.8, 0.1,-0.2, 0.7,-0.6, 0.05]; // W1(:) ستونی، b1، W2، b2
  const names=['W1(1,1)','W1(2,1)','W1(1,2)','W1(2,2)','b1(1)','b1(2)','W2(1)','W2(2)','b2'];
  const unpack=th=>({W1:[[th[0],th[2]],[th[1],th[3]]],b1:[th[4],th[5]],W2:[th[6],th[7]],b2:th[8]});
  function loss(th){ const p=unpack(th); const h=[0,1].map(i=>sigm(p.W1[i][0]*x[0]+p.W1[i][1]*x[1]+p.b1[i])); const y=sigm(p.W2[0]*h[0]+p.W2[1]*h[1]+p.b2); return 0.5*(y-t)*(y-t); }
  function bp(th,bug){ const p=unpack(th); const z=[0,1].map(i=>p.W1[i][0]*x[0]+p.W1[i][1]*x[1]+p.b1[i]); const h=z.map(sigm);
    const y=sigm(p.W2[0]*h[0]+p.W2[1]*h[1]+p.b2); let e=y-t; if(bug==='sign') e=-e;
    const d2=e*y*(1-y);
    const dh=i=> bug==='nosig'?1:(bug==='onz'?z[i]*(1-z[i]):h[i]*(1-h[i]));
    const d1=[0,1].map(i=>p.W2[i]*d2*dh(i));
    return [d1[0]*x[0],d1[1]*x[0],d1[0]*x[1],d1[1]*x[1], d1[0],d1[1], d2*h[0],d2*h[1], d2]; }
  function num(th,eps){ return th.map((_,k)=>{ const a=th.slice(), b=th.slice(); a[k]+=eps; b[k]-=eps; return (loss(a)-loss(b))/(2*eps); }); }
  const rel=(g,n)=>{ let d=0,a=0,b=0; g.forEach((v,i)=>{ d+=(v-n[i])**2; a+=v*v; b+=n[i]*n[i]; }); return Math.sqrt(d)/Math.max(1e-300,Math.sqrt(a)+Math.sqrt(b)); };
  const es=bindSlider('gc_eps',v=>'1e'+v.toFixed(2),draw);
  document.querySelectorAll('input[name=gcBug]').forEach(r=>r.onchange=draw);
  function draw(){
    const bug=(document.querySelector('input[name=gcBug]:checked')||{}).value||'none', eps=Math.pow(10,+es.value);
    const g=bp(th0,bug), n=num(th0,eps), r=rel(g,n);
    $('gc_table').innerHTML=`<thead><tr><th>param</th><th>backprop</th><th>numeric</th><th>rel. err</th></tr></thead><tbody>`+names.map((nm,i)=>{ const re=Math.abs(g[i]-n[i])/Math.max(1e-14,Math.abs(g[i])+Math.abs(n[i])); const z=Math.abs(g[i])<1e-14&&Math.abs(n[i])<1e-10;
      return `<tr><td>${nm}</td><td>${g[i].toFixed(8)}</td><td>${n[i].toFixed(8)}</td><td class="${z||re<1e-6?'good':'bad'}">${z?'0 (x₂=0)':re.toExponential(1)}</td></tr>`; }).join('')+`</tbody>`;
    // نمودار خطا بر حسب ε
    const P=pal(), {ctx,W,H}=fit($('gc_canvas')), area={x:52,y:26,w:W-66,h:H-58};
    const pts=[]; for(let e=-12;e<=-1;e+=0.25){ const rr=rel(g,num(th0,Math.pow(10,e))); pts.push([e,Math.log10(Math.max(1e-16,rr))]); }
    const {X,Y}=plotFrame(ctx,area,[-12,-1],[-12,0],P,{gx:1,gy:2,labels:false});
    for(let e=-12;e<=-1;e+=2) txt(ctx,'1e'+e,X(e),area.y+area.h+12,P.muted2,10,'center',500,'JetBrains Mono');
    for(let v=-12;v<=0;v+=2) txt(ctx,'1e'+v,area.x-6,Y(v),P.muted2,10,'right',500,'JetBrains Mono');
    txt(ctx,'خطای نسبی r بر حسب ε (log–log)',area.x+4,12,P.text,12,'left',700);
    ctx.fillStyle=hexA(P.green,.1); ctx.fillRect(area.x,Y(-7),area.w,Y(-12)-Y(-7)); txt(ctx,'ناحیه «درست»',area.x+area.w-6,Y(-11),P.green,11,'right',700);
    ctx.strokeStyle=bug==='none'?P.cyan:P.red; ctx.lineWidth=2.6; ctx.beginPath(); pts.forEach((p,i)=>{ const xx=X(p[0]),yy=Y(Math.max(-12,p[1])); i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy); }); ctx.stroke();
    ctx.fillStyle=P.gold; ctx.beginPath(); ctx.arc(X(+es.value),Y(Math.max(-12,Math.log10(Math.max(1e-16,r)))),6,0,7); ctx.fill();
    txt(ctx,'ε (log)',X(-1),H-6,P.muted2,10,'right',600,'JetBrains Mono');
    let msg=`خطای نسبی کل: <b class="ltr">${r.toExponential(2)}</b> — `;
    if(bug!=='none') msg+=`<span style="color:var(--red)">باگ پیدا شد!</span> ${bug==='nosig'?'گرادیان لایه پنهان بدون σ′ حدوداً ۴ برابر بزرگ‌تر است (چون σ′ ≤ 0.25). ردیف‌های قرمز دقیقاً پارامترهای آسیب‌دیده‌اند؛ لایه خروجی سبز مانده.':bug==='onz'?'این باگ رایج‌ترین اشتباه است: <code>Z1.*(1-Z1)</code> به جای <code>A1.*(1-A1)</code>. کد اجرا می‌شود و حتی Loss ممکن است کم شود!':'علامت خطا برعکس است: همه گرادیان‌ها قرینه‌اند و شبکه به سمت افزایش Loss حرکت می‌کند.'}`;
    else if(+es.value>-3) msg+='ε خیلی بزرگ: خطای <b>برشی</b> (truncation) تفاضل مرکزی ~ε² غالب است.';
    else if(+es.value<-9) msg+='ε خیلی کوچک: خطای <b>گرد کردن</b> ممیز شناور (~10⁻¹⁶/ε) غالب است. منحنی V شکل را ببینید.';
    else msg+='✅ Backprop درست است. بهترین ε حدود 1e-5 تا 1e-6 است.';
    $('gc_info').innerHTML=msg;
  }
  simsInit.gc=draw;
})();

/* ---------------- M5. آزمایشگاه داده → MATLAB ---------------- */
(function(){
  const cv=$('lab_canvas'); if(!cv) return;
  let mode='cls', cls=1, pts=[], seed=3, net=null, hist=[], ep=0, timer=null, result=null;
  const hS=bindSlider('lab_h',v=>v.toFixed(0),()=>{ initNet(); draw(); }), eS=bindSlider('lab_eta',v=>v.toFixed(2),null), epS=bindSlider('lab_ep',v=>v.toFixed(0),null);
  $('lab_act').onchange=()=>{ initNet(); draw(); };
  const PRE={cls:{xor:'XOR (چهار خوشه)',rings:'دو حلقه',moons:'دو ماه',lin:'خطی جداپذیر'},reg:{spring:'فنر غیرخطی',sine:'سینوسی',step:'پله نرم'}};
  function fillPreset(){ $('lab_preset').innerHTML='<option value="">— انتخاب —</option>'+Object.entries(PRE[mode]).map(([k,v])=>`<option value="${k}">${v}</option>`).join(''); }
  const r3=v=>Math.round(v*1000)/1000;
  function preset(k){
    const r=mulberry32(17+k.length); const g=()=>gauss(r); pts=[];
    if(k==='xor') [[-.5,-.5,0],[.5,.5,0],[-.5,.5,1],[.5,-.5,1]].forEach(c=>{ for(let i=0;i<8;i++) pts.push([r3(c[0]+.13*g()),r3(c[1]+.13*g()),c[2]]); });
    if(k==='rings') for(let i=0;i<40;i++){ const a=2*Math.PI*r(), inn=i%2===0, rr=inn?.3*r():.6+.25*r(); pts.push([r3(rr*Math.cos(a)),r3(rr*Math.sin(a)),inn?1:0]); }
    if(k==='moons') for(let i=0;i<40;i++){ const a=Math.PI*r(), up=i%2===0; const x=up?Math.cos(a)*.55-.2:.2-Math.cos(a)*.55, y=up?Math.sin(a)*.55-.1:.1-Math.sin(a)*.55; pts.push([r3(x+.05*g()),r3(y+.05*g()),up?1:0]); }
    if(k==='lin') for(let i=0;i<30;i++){ const x=2*r()-1, y=2*r()-1; pts.push([r3(x),r3(y),y>0.4*x+0.1?1:0]); }
    if(k==='spring') for(let i=0;i<15;i++){ const x=-0.9+1.8*i/14; pts.push([r3(x),r3(0.5*x+0.45*Math.pow(x,3)/0.73+0.03*g())]); }
    if(k==='sine') for(let i=0;i<20;i++){ const x=-0.95+1.9*i/19; pts.push([r3(x),r3(0.75*Math.sin(3*x)+0.05*g())]); }
    if(k==='step') for(let i=0;i<20;i++){ const x=-0.95+1.9*i/19; pts.push([r3(x),r3(0.7*Math.tanh(6*x)+0.04*g())]); }
    initNet(); draw();
  }
  $('lab_preset').onchange=e=>{ if(e.target.value) preset(e.target.value); playClick(); };
  document.querySelectorAll('input[name=labMode]').forEach(rb=>rb.onchange=()=>{ mode=rb.value; pts=[]; fillPreset(); $('lab_c1').style.display=$('lab_c0').style.display=mode==='cls'?'':'none'; preset(mode==='cls'?'xor':'sine'); });
  $('lab_c1').onclick=()=>{ cls=1; $('lab_c1').classList.add('on'); $('lab_c0').classList.remove('on'); };
  $('lab_c0').onclick=()=>{ cls=0; $('lab_c0').classList.add('on'); $('lab_c1').classList.remove('on'); };
  cv.addEventListener('click',e=>{ const rc=cv.getBoundingClientRect(); const x=r3(((e.clientX-rc.left)/rc.width)*2-1), y=r3(1-((e.clientY-rc.top)/rc.height)*2);
    pts.push(mode==='cls'?[x,y,cls]:[x,y]); result=null; hist=[]; ep=0; draw(); playClick(); });
  cv.addEventListener('contextmenu',e=>{ e.preventDefault(); if(mode!=='cls') return; const rc=cv.getBoundingClientRect(); pts.push([r3(((e.clientX-rc.left)/rc.width)*2-1),r3(1-((e.clientY-rc.top)/rc.height)*2),1-cls]); draw(); });
  function initNet(){
    const H=+hS.value, nin=mode==='cls'?2:1, rnd=mulberry32(seed*97+H), act=$('lab_act').value;
    const s1=act==='relu'?Math.sqrt(2/nin):Math.sqrt(2/(nin+H)), s2=Math.sqrt(2/(H+1)), r4=v=>Math.round(v*1e4)/1e4;
    net={H,nin,act,W1:Array.from({length:H},()=>Array.from({length:nin},()=>r4(gauss(rnd)*s1))),b1:Array.from({length:H},()=>[r4(act==='relu'?0.1:0)]),W2:[Array.from({length:H},()=>r4(gauss(rnd)*s2))],b2:[[0]]};
    net.init=JSON.parse(JSON.stringify({W1:net.W1,b1:net.b1,W2:net.W2,b2:net.b2})); hist=[]; ep=0; result=null;
    $('lab_p').textContent=toFa((nin+1)*H+H+1);
  }
  const fA=(z,a)=>a==='tanh'?Math.tanh(z):a==='relu'?(z>0?z:0):sigm(z);
  const dA=(z,y,a)=>a==='tanh'?1-y*y:a==='relu'?(z>0?1:0):y*(1-y);
  function data(){ const X=mode==='cls'?[pts.map(p=>p[0]),pts.map(p=>p[1])]:[pts.map(p=>p[0])]; const T=[pts.map(p=>mode==='cls'?p[2]:p[1])]; return {X,T}; }
  function forward(n,X){ const Z1=add(Mx.mul(n.W1,X),n.b1), A1=Mx.map(Z1,z=>fA(z,n.act)), Z2=add(Mx.mul(n.W2,A1),n.b2), Y=mode==='cls'?Mx.map(Z2,sigm):Z2; return {Z1,A1,Y}; }
  function epoch(n,X,T,eta){
    const N=X[0].length, {Z1,A1,Y}=forward(n,X); let L, dZ2;
    if(mode==='cls'){ const Yc=Mx.map(Y,v=>Math.min(Math.max(v,1e-12),1-1e-12)); L=-Mx.mean(Mx.ew(Yc,T,(y,t)=>t*Math.log(y)+(1-t)*Math.log(1-y))); dZ2=scl(1/N,sub(Y,T)); }
    else { L=Mx.mean(Mx.map(sub(Y,T),v=>v*v)); dZ2=scl(2/N,sub(Y,T)); }
    const dW2=Mx.mul(dZ2,Mx.T(A1)), db2=Mx.sum2(dZ2);
    const back=Mx.mul(Mx.T(n.W2),dZ2), dZ1=back.map((r,i)=>r.map((v,j)=>v*dA(Z1[i][j],A1[i][j],n.act)));
    const dW1=Mx.mul(dZ1,Mx.T(X)), db1=Mx.sum2(dZ1);
    n.W1=sub(n.W1,scl(eta,dW1)); n.b1=sub(n.b1,scl(eta,db1)); n.W2=sub(n.W2,scl(eta,dW2)); n.b2=sub(n.b2,scl(eta,db2));
    return {L,Y};
  }
  function metric(){ if(!pts.length) return '—'; const {X,T}=data(), {Y}=forward(net,X);
    if(mode==='cls'){ let ok=0; Y[0].forEach((y,i)=>{ if((y>0.5?1:0)===T[0][i]) ok++; }); return (100*ok/Y[0].length).toFixed(1)+'%'; }
    return 'RMSE '+Math.sqrt(Mx.mean(Mx.map(sub(Y,T),v=>v*v))).toFixed(4); }
  function stop(){ if(timer){ cancelAnimationFrame(timer); timer=null; } $('lab_train').innerHTML='<i data-lucide="play"></i> آموزش'; lucide.createIcons(); }
  $('lab_train').onclick=()=>{
    if(timer){ stop(); return; }
    if(pts.length<2){ $('lab_L').textContent='داده کم است'; return; }
    Object.assign(net,JSON.parse(JSON.stringify(net.init))); hist=[]; ep=0;
    const {X,T}=data(), eta=+eS.value, E=+epS.value, per=Math.max(20,Math.round(E/120));
    $('lab_train').innerHTML='<i data-lucide="pause"></i> توقف'; lucide.createIcons();
    const run=()=>{ for(let k=0;k<per&&ep<E;k++){ const r=epoch(net,X,T,eta); ep++; if(ep===1||ep%Math.max(1,Math.round(E/400))===0||ep===E) hist.push(r.L); if(ep===1) result={L1:r.L}; if(ep===E){ result.LE=r.L; result.E=E; result.eta=eta; } }
      draw(); if(ep<E) timer=requestAnimationFrame(run); else { timer=null; stop(); } };
    run(); playClick(); };
  $('lab_reinit').onclick=()=>{ seed++; initNet(); draw(); playClick(); };
  $('lab_clear').onclick=()=>{ pts=[]; initNet(); draw(); playClick(); };
  function draw(){
    const P=pal(), {ctx,W,H}=fit(cv); const X=x=>(x+1)/2*W, Y=y=>(1-y)/2*H;
    ctx.strokeStyle=hexA(P.muted2,.25); ctx.lineWidth=1; for(let v=-1;v<=1.001;v+=0.5){ ctx.beginPath(); ctx.moveTo(X(v),0); ctx.lineTo(X(v),H); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0,Y(v)); ctx.lineTo(W,Y(v)); ctx.stroke(); }
    if(mode==='cls'){
      if(ep>0){ const G=46, cw=W/G, ch=H/G, Xg=[[],[]]; for(let i=0;i<G;i++) for(let j=0;j<G;j++){ Xg[0].push(-1+(j+.5)*2/G); Xg[1].push(1-(i+.5)*2/G); }
        const Yg=forward(net,Xg).Y[0]; Yg.forEach((p,k)=>{ const i=Math.floor(k/G), j=k%G; ctx.fillStyle=hexA(p>0.5?P.cyan:P.red,0.12+0.5*Math.abs(p-0.5)); ctx.fillRect(j*cw,i*ch,cw+1,ch+1); }); }
      pts.forEach(p=>{ ctx.fillStyle=p[2]?P.cyan:P.red; ctx.strokeStyle='#fff'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(X(p[0]),Y(p[1]),6,0,7); ctx.fill(); ctx.stroke(); });
      txt(ctx,'کلیک = کلاس انتخاب‌شده · کلیک راست = کلاس مخالف',W/2,H-10,P.muted2,10.5,'center',600);
    } else {
      if(ep>0){ const xs=[[]]; for(let i=0;i<=200;i++) xs[0].push(-1+2*i/200); const ys=forward(net,xs).Y[0]; ctx.strokeStyle=P.gold; ctx.lineWidth=2.6; ctx.beginPath(); xs[0].forEach((x,i)=>{ const yy=Y(Math.max(-1.2,Math.min(1.2,ys[i]))); i?ctx.lineTo(X(x),yy):ctx.moveTo(X(x),yy); }); ctx.stroke(); }
      pts.forEach(p=>{ ctx.fillStyle=P.cyan; ctx.strokeStyle='#fff'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.arc(X(p[0]),Y(p[1]),5.5,0,7); ctx.fill(); ctx.stroke(); });
      txt(ctx,'کلیک = افزودن نقطه (x, y)',W/2,H-10,P.muted2,10.5,'center',600);
    }
    lossChart($('lab_loss'),[{name:mode==='cls'?'BCE':'MSE',data:hist,color:P.cyan}],P,{title:'Loss (full-batch GD) — همان عدد در MATLAB',xmax:ep});
    $('lab_n').textContent=toFa(pts.length); $('lab_e').textContent=toFa(ep); $('lab_L').textContent=hist.length?hist[hist.length-1].toFixed(6):'—'; $('lab_acc').textContent=ep?metric():'—';
  }
  function code(){
    const {X,T}=data(); const act=net.act, cls_=mode==='cls', I=net.init, E=result?result.E:+epS.value, eta=result?result.eta:+eS.value;
    const wrap=(A)=>'[ '+A.map(r=>{ const parts=[]; for(let i=0;i<r.length;i+=10) parts.push(r.slice(i,i+10).map(v=>(+v.toFixed(3)).toString()).join(' ')); return parts.join(' ...\n      '); }).join(' ;\n      ')+' ]';
    const actLine=act==='tanh'?'A1 = tanh(Z1);':act==='relu'?'A1 = max(0, Z1);':'A1 = sig(Z1);';
    const dLine=act==='tanh'?'(1 - A1.^2)':act==='relu'?'(Z1 > 0)':'A1 .* (1 - A1)';
    const d=new Date().toISOString().slice(0,10);
    return `%% my_network.m — ساخته‌شده در آزمایشگاه داده جلسه ۹ (${d})
% ${cls_?'طبقه‌بندی 2-'+net.H+'-1 ، خروجی sigmoid ، خطای BCE':'رگرسیون 1-'+net.H+'-1 ، خروجی خطی ، خطای MSE'} ، لایه پنهان ${act}
% Full-batch gradient descent — دقیقاً همان الگوریتم مرورگر
clear; clc; close all;

%% داده (هر ستون یک نمونه) — N = ${X[0].length}
X = ${wrap(X)};
T = ${wrap(T)};

%% وزن‌های اولیه (همان مقادیر مرورگر)
W1 = ${mLit(I.W1,4)};
b1 = ${mLit(I.b1,4)};
W2 = ${mLit(I.W2,4)};
b2 = ${(+I.b2[0][0].toFixed(4))};

eta = ${eta};  epochs = ${E};  N = size(X, 2);
sig = @(z) 1 ./ (1 + exp(-z));
Lhist = zeros(epochs, 1);

for ep = 1:epochs
    Z1 = W1*X + b1;   ${actLine}
    Z2 = W2*A1 + b2;  ${cls_?'Y  = sig(Z2);':'Y  = Z2;            % خروجی خطی'}
${cls_?`    Yc = min(max(Y, 1e-12), 1 - 1e-12);
    Lhist(ep) = -mean(T.*log(Yc) + (1-T).*log(1-Yc));
    dZ2 = (Y - T) / N;`:`    Lhist(ep) = mean((Y - T).^2);
    dZ2 = 2*(Y - T) / N;`}
    dW2 = dZ2 * A1';   db2 = sum(dZ2, 2);
    dZ1 = (W2' * dZ2) .* ${dLine};
    dW1 = dZ1 * X';    db1 = sum(dZ1, 2);
    W1 = W1 - eta*dW1;  b1 = b1 - eta*db1;
    W2 = W2 - eta*dW2;  b2 = b2 - eta*db2;
end
fprintf('loss(1)   = %.6f   (browser: ${result?result.L1.toFixed(6):'?'})\\n', Lhist(1));
fprintf('loss(end) = %.6f   (browser: ${result?result.LE.toFixed(6):'?'})\\n', Lhist(end));
${cls_?`fprintf('train accuracy = %.1f%%\\n', 100*mean((Y > 0.5) == T));`:`fprintf('train RMSE = %.4f\\n', sqrt(mean((Y - T).^2)));`}

%% نمودارها
figure('Color','w');
subplot(1,2,1); semilogy(Lhist, 'LineWidth', 1.6); grid on; xlabel('epoch'); ylabel('loss');
subplot(1,2,2); hold on; grid on;
${cls_?`[g1, g2] = meshgrid(linspace(-1, 1, 150));
G = [g1(:)'; g2(:)'];
Z = W1*G + b1;  ${actLine.replace('Z1','Z').replace('A1 =','H =')}
P = sig(W2*H + b2);
contourf(g1, g2, reshape(P, size(g1)), 20, 'LineColor', 'none'); colorbar;
contour(g1, g2, reshape(P, size(g1)), [0.5 0.5], 'k', 'LineWidth', 2);
scatter(X(1,:), X(2,:), 50, T, 'filled', 'MarkerEdgeColor', 'k'); axis equal tight;`:`xx = linspace(-1, 1, 300);
Z = W1*xx + b1;  ${actLine.replace('Z1','Z').replace('A1 =','H =')}
plot(X, T, 'ko', 'MarkerFaceColor', 'c'); plot(xx, W2*H + b2, 'r-', 'LineWidth', 2);
xlabel('x'); ylabel('y'); legend('data', 'MLP');`}
`;
  }
  const showCode=()=>{ const c=code(); $('lab_code').textContent=c; $('lab_code').classList.add('show'); return c; };
  $('lab_export').onclick=()=>{ if(!pts.length) return; showCode(); if(!result) $('lab_code').textContent='% ابتدا «آموزش» را بزنید تا Loss مرجع مرورگر هم در کد نوشته شود.\n'+$('lab_code').textContent; playClick(); };
  $('lab_dl').onclick=()=>{ if(!pts.length) return; const c=showCode(); const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([c],{type:'text/plain;charset=utf-8'})); a.download='my_network.m'; document.body.appendChild(a); a.click(); a.remove(); playClick(); };
  $('lab_copy').onclick=()=>{ if(!pts.length) return; const c=showCode(); navigator.clipboard&&navigator.clipboard.writeText(c); $('lab_copy').innerHTML='<i data-lucide="check"></i> کپی شد'; lucide.createIcons(); setTimeout(()=>{ $('lab_copy').innerHTML='<i data-lucide="copy"></i> کپی کد'; lucide.createIcons(); },1500); };
  fillPreset(); preset('xor');
  simsInit.lab=draw;
})();

/* ---------------- M6. تمرین بی‌نهایت ---------------- */
(function(){
  if(!$('pr_fields')) return;
  let Q=null, score=0, tries=0;
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const w1=()=>Math.round((Math.random()*2-1)*10)/10||0.1;
  function gen(){
    const lvl=+((document.querySelector('input[name=prLvl]:checked')||{}).value||1);
    const q={lvl,act:lvl===3?'tanh':'sigmoid',x:[pick([1,0.5,0,-0.5,-1,0.2,0.8]),pick([1,0.5,0,-0.5,-1,0.4])],t:pick([0,1]),
      W1:[[w1(),w1()],[w1(),w1()]],b1:[w1(),w1()],w2:[w1(),w1()],b2:w1()};
    const f=q.act==='tanh'?Math.tanh:sigm, df=a=>q.act==='tanh'?1-a*a:a*(1-a);
    const z1=[0,1].map(i=>q.W1[i][0]*q.x[0]+q.W1[i][1]*q.x[1]+q.b1[i]), h=z1.map(f);
    const z2=q.w2[0]*h[0]+q.w2[1]*h[1]+q.b2, y=sigm(z2), L=0.5*(y-q.t)**2;
    const d2=(y-q.t)*y*(1-y), d1=[0,1].map(i=>d2*q.w2[i]*df(h[i]));
    q.ans={z11:z1[0],z12:z1[1],h1:h[0],h2:h[1],z2,y,L,d2,gw21:d2*h[0],gw22:d2*h[1],gb2:d2,d11:d1[0],d12:d1[1],gW11:d1[0]*q.x[0],gW22:d1[1]*q.x[1]};
    q.fields=['z11','z12','h1','h2','z2','y','L'].concat(lvl>=2?['d2','gw21','gw22','gb2','d11','d12','gW11','gW22']:[]);
    return q;
  }
  const LBL={z11:'z¹₁',z12:'z¹₂',h1:'h₁ = f(z¹₁)',h2:'h₂ = f(z¹₂)',z2:'z²',y:'y = σ(z²)',L:'L = ½(y−t)²',d2:'δ² = ∂L/∂z²',gw21:'∂L/∂w²₁',gw22:'∂L/∂w²₂',gb2:'∂L/∂b₂',d11:'δ¹₁',d12:'δ¹₂',gW11:'∂L/∂W¹₁₁',gW22:'∂L/∂W¹₂₂'};
  function render(){
    const q=Q, fa=q.act==='tanh'?'tanh':'سیگموید';
    $('pr_problem').innerHTML=`<b>داده:</b> <span class="ltr">x = (${q.x[0]}, ${q.x[1]})</span>، هدف <span class="ltr">t = ${q.t}</span><br>
      <b>لایه پنهان (${fa}):</b> <span class="ltr">W¹ = [${q.W1[0].join(', ')}; ${q.W1[1].join(', ')}]</span>، <span class="ltr">b¹ = (${q.b1.join(', ')})</span><br>
      <b>خروجی (سیگموید):</b> <span class="ltr">w² = (${q.w2.join(', ')})</span>، <span class="ltr">b₂ = ${q.b2}</span><br>
      <b>خطا:</b> <span class="ltr">L = ½(y − t)²</span>${q.lvl>=2?` &nbsp;|&nbsp; مشتق ${fa}: <span class="ltr">${q.act==='tanh'?'1 − h²':'h(1 − h)'}</span>`:''}`;
    $('pr_fields').innerHTML=q.fields.map(k=>`<div class="prField" data-k="${k}"><label>${LBL[k]}</label><input inputmode="decimal" autocomplete="off"><div class="ans"></div></div>`).join('');
    $('pr_solution').classList.remove('show'); $('pr_code').classList.remove('show');
    const s=$('pr_fig'); const W=q.W1, c=(x,y,r,cl)=>`<circle cx="${x}" cy="${y}" r="${r}" class="f-${cl}Soft s-${cl}" stroke-width="2.5"/>`, tw=(x,y,v)=>`<text x="${x}" y="${y}" class="t-w" text-anchor="middle">${v}</text>`;
    s.innerHTML=`<g stroke-width="2"><line x1="70" y1="70" x2="210" y2="70" class="s-gold"/><line x1="70" y1="70" x2="210" y2="185" class="s-gold"/><line x1="70" y1="185" x2="210" y2="70" class="s-gold"/><line x1="70" y1="185" x2="210" y2="185" class="s-gold"/><line x1="210" y1="70" x2="350" y2="128" class="s-gold"/><line x1="210" y1="185" x2="350" y2="128" class="s-gold"/></g>
      ${tw(140,60,W[0][0])}${tw(105,118,W[1][0])}${tw(170,118,W[0][1])}${tw(140,205,W[1][1])}${tw(285,90,q.w2[0])}${tw(285,178,q.w2[1])}
      ${c(70,70,22,'cyan')}${c(70,185,22,'cyan')}${c(210,70,26,'violet')}${c(210,185,26,'violet')}${c(350,128,28,'green')}
      <text x="70" y="75" class="t-m" text-anchor="middle">${q.x[0]}</text><text x="70" y="190" class="t-m" text-anchor="middle">${q.x[1]}</text>
      <text x="210" y="32" class="t-s" text-anchor="middle">h₁ (b=${q.b1[0]})</text><text x="210" y="232" class="t-s" text-anchor="middle">h₂ (b=${q.b1[1]})</text>
      <text x="350" y="133" class="t-m" text-anchor="middle">y</text><text x="350" y="178" class="t-s" text-anchor="middle">b=${q.b2}</text><text x="410" y="133" class="t-s s-redT" text-anchor="end">t=${q.t}</text>`;
  }
  function check(){
    let ok=0; const n=Q.fields.length;
    document.querySelectorAll('#pr_fields .prField').forEach(el=>{ const k=el.dataset.k, v=parseFloat(el.querySelector('input').value.replace(/[٫,]/,'.').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace('−','-')), a=Q.ans[k];
      const good=isFinite(v)&&Math.abs(v-a)<=0.002+0.005*Math.abs(a); el.classList.toggle('ok',good); el.classList.toggle('bad',!good); el.querySelector('.ans').textContent=good?'✓':(isFinite(v)?'✗':''); if(good) ok++; });
    tries++; if(ok===n) score++;
    $('pr_msg').innerHTML=`<b>${toFa(ok)} از ${toFa(n)}</b> درست. ${ok===n?'🌟 کامل!':'برای فیلدهای قرمز «راه‌حل» را ببینید.'} — مسائل کامل حل‌شده: ${toFa(score)} از ${toFa(tries)}`; playClick(); }
  function solution(){
    const q=Q,a=q.ans,f4=v=>(Math.abs(v)<5e-5?0:v).toFixed(4), fn=q.act==='tanh'?'tanh':'σ';
    let s=`<ol class="steps">
      <li>$z^1_1=(${q.W1[0][0]})(${q.x[0]})+(${q.W1[0][1]})(${q.x[1]})+(${q.b1[0]})=\\mathbf{${f4(a.z11)}}$ &nbsp;→&nbsp; $h_1=${fn}(${f4(a.z11)})=\\mathbf{${f4(a.h1)}}$</li>
      <li>$z^1_2=(${q.W1[1][0]})(${q.x[0]})+(${q.W1[1][1]})(${q.x[1]})+(${q.b1[1]})=\\mathbf{${f4(a.z12)}}$ &nbsp;→&nbsp; $h_2=\\mathbf{${f4(a.h2)}}$</li>
      <li>$z^2=(${q.w2[0]})(${f4(a.h1)})+(${q.w2[1]})(${f4(a.h2)})+(${q.b2})=\\mathbf{${f4(a.z2)}}$ &nbsp;→&nbsp; $y=\\sigma(z^2)=\\mathbf{${f4(a.y)}}$</li>
      <li>$L=\\tfrac12(${f4(a.y)}-${q.t})^2=\\mathbf{${f4(a.L)}}$</li>`;
    if(q.lvl>=2) s+=`<li>$\\delta^2=(y-t)\\,y(1-y)=(${f4(a.y-q.t)})(${f4(a.y)})(${f4(1-a.y)})=\\mathbf{${f4(a.d2)}}$</li>
      <li>$\\partial L/\\partial w^2_1=\\delta^2h_1=\\mathbf{${f4(a.gw21)}}$، $\\partial L/\\partial w^2_2=\\delta^2h_2=\\mathbf{${f4(a.gw22)}}$، $\\partial L/\\partial b_2=\\mathbf{${f4(a.gb2)}}$</li>
      <li>$\\delta^1_1=\\delta^2w^2_1\\,f'(h_1)=(${f4(a.d2)})(${q.w2[0]})(${f4(q.act==='tanh'?1-a.h1*a.h1:a.h1*(1-a.h1))})=\\mathbf{${f4(a.d11)}}$</li>
      <li>$\\delta^1_2=\\delta^2w^2_2\\,f'(h_2)=(${f4(a.d2)})(${q.w2[1]})(${f4(q.act==='tanh'?1-a.h2*a.h2:a.h2*(1-a.h2))})=\\mathbf{${f4(a.d12)}}$</li>
      <li>$\\partial L/\\partial W^1_{11}=\\delta^1_1x_1=\\mathbf{${f4(a.gW11)}}$، $\\partial L/\\partial W^1_{22}=\\delta^1_2x_2=\\mathbf{${f4(a.gW22)}}$</li>`;
    s+='</ol>';
    const el=$('pr_solution'); el.innerHTML=s; el.classList.add('show');
    document.querySelectorAll('#pr_fields .prField').forEach(f=>f.querySelector('.ans').textContent=(Math.abs(Q.ans[f.dataset.k])<5e-5?0:Q.ans[f.dataset.k]).toFixed(4));
    if(window.MathJax&&MathJax.typesetPromise) MathJax.typesetPromise([el]).catch(()=>{}); playClick(); }
  function mcode(){
    const q=Q, f=q.act==='tanh'?'tanh':'sig';
    const c=`% بررسی تمرین — همه مقادیر را در Command Window ببینید
sig = @(z) 1 ./ (1 + exp(-z));
x  = [${q.x[0]}; ${q.x[1]}];   t = ${q.t};
W1 = [${q.W1[0].join(' ')}; ${q.W1[1].join(' ')}];   b1 = [${q.b1[0]}; ${q.b1[1]}];
W2 = [${q.w2.join(' ')}];   b2 = ${q.b2};
z1 = W1*x + b1,   h = ${f}(z1)
z2 = W2*h + b2,   y = sig(z2)
L  = 0.5*(y - t)^2
d2  = (y - t)*y*(1 - y)
gW2 = d2*h'
d1  = (W2'*d2) .* ${q.act==='tanh'?'(1 - h.^2)':'h.*(1 - h)'}
gW1 = d1*x'`;
    const el=$('pr_code'); el.textContent=c; el.classList.add('show'); playClick(); }
  $('pr_new').onclick=()=>{ Q=gen(); render(); playClick(); };
  $('pr_check').onclick=check; $('pr_sol').onclick=solution; $('pr_mat').onclick=mcode;
  document.querySelectorAll('input[name=prLvl]').forEach(r=>r.onchange=()=>{ Q=gen(); render(); });
  Q=gen(); render(); simsInit.prac=()=>{};
})();

/* ---------- راه‌اندازی نهایی ---------- */
lucide.createIcons();
initVideoCards(document);

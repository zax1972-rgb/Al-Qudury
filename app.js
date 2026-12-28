"use strict";
const VER=(document.currentScript.src.split('?v=')[1]||'');
const $=(s,e=document)=>e.querySelector(s),main=$('#main'),nav=$('#nav'),reader=$('#reader'),sheet=$('#sheet');
const IM={A:['Abu Hanifah','أبو حنيفة','d. 150 AH','ت 150هـ'],Y:['Abu Yusuf','أبو يوسف','d. 182 AH','ت 182هـ'],M:['Muhammad','محمد','al-Shaybani, d. 189 AH','الشيباني ت 189هـ'],Z:['Zufar','زفر','d. 158 AH','ت 158هـ']};
const OT={S:["Al-Shafi'i",'الشافعي'],K:['Malik','مالك']};
const FILL={A:'#457b67',Y:'#4b70a2',M:'#a5544d',Z:'#ecda8f'};
const SH=p=>'https://shamela.ws/book/124336/'+(p-10),SCAN=p=>`https://archive.org/details/Mukhtasar-Al-Quduri/page/n${p+2}/mode/1up`,HID='https://zax1972-rgb.github.io/Al-Hidaayah/';
const T={
 en:{search:'Search the issues',langs:['English','العربية','Both'],menu:'Chapters',conts:'All the issues',book:'Read al-Quduri',lane:"Lane's Lexicon",about:'About',openall:'Open all chapters',closeall:'Close all chapters',fcont:'Find an issue',issues:'issues',cmp:'Issues explained',all:'Every ruling in the book',filter:'Filter the rulings',hid:'Daleel and other views, from al-Hidayah',dshow:'Open all the daleel',dhide:'Close all the daleel',qshow:"Show al-Quduri's words",qhide:"Hide al-Quduri's words",note:"Al-Marghinani's note",oth:'Other schools, as al-Hidayah reports them',add:'Views al-Hidayah adds',dl:'Daleel',only:'Only where the imams differ',page:'Page',none:'No issue matches those words. Try one word, or search inside the book from “Read al-Quduri”.',pick:'Turn on at least one imam at the top to see his view.',fail:'This could not be loaded. Check your internet connection and try again.',prev:'Previous chapter',next:'Next chapter',pp:'Previous page',np:'Next page',close:'Close book',sham:'Shamela',scan:'Scanned page',hn:'These are the rulings of the book in its own words. The page button opens each one in its place.',all4:'The Hanafi ruling',inbook:'Search the whole book in Arabic',go:'Search',jump:'Go',found:'Pages found',busy:'Reading the book…',nof:'Nothing found in the book.',more:'Showing the first 80 pages.',big:'Larger text',small:'Smaller text',nosay:'No separate view is noted here for',tap:"Tap any Arabic word for its meaning in Lane's Lexicon.",link:'Link to this issue',eng:'English translation, about p.',openh:'Open this issue in the al-Hidayah compendium',inst:'Install to use offline',isize:'Downloads the whole book and lexicon to this device, about 7 MB.',saving:'Saving for offline use',keep:'Keep this page open until it finishes.',ready:'Saved. It now works without the internet.',ofail:'The download stopped. Check your internet connection and free space, then try again.',ios:'To add it to your Home Screen, tap Share, then “Add to Home Screen”. Open it from there once while you are online.',and:'To add it to your home screen, open the browser menu and choose “Install app” or “Add to Home screen”.',pc:'To add it as an app, use the install icon in the address bar, or the browser menu.',vis:'visitors to this website',vis1:'visitor to this website',test:'Test yourself',rev:'Test and revise',tall:'Test all',tq:'Quick test of 10',tweak:'Test the weak ones',tintro:'Answer each question, then see the ruling and its page. An issue you miss joins your weak list, and leaves it after two right answers in a row.',choose:'Choose the right answer',who:'Whose view is this?',held:'What did IMAM hold?',dk:"I don't know",right:'Right',wrong:'Not quite',dkv:'Here is the answer',nq:'Next question',fin:'See my results',stop:'Stop and see results',qof:'Question I of N',score:'You got R of N',bysec:'By section',weak:'Weak issues to revise',noweak:'No weak issues in this test.',again:'Test these again',anew:'New test',tback:'Back to the chapter',known:'known',weakw:'weak',untested:'not tested',local:'Results are kept only in this browser on this device.',clear:'Clear all results',sure:'Tap again to clear everything',wk:'To revise: you missed this in a test',allweak:'Test all my weak issues',none0:'No tests taken yet. Choose a chapter to begin.',perf:'All right. Nothing to revise from this test.',tch:'Choose a chapter'},
 ar:{search:'ابحث في المسائل',langs:['English','العربية','معًا'],menu:'الكتب',conts:'فهرس المسائل',book:'قراءة مختصر القدوري',lane:'معجم لين',about:'عن الموسوعة',openall:'فتح جميع الكتب',closeall:'إغلاق الجميع',fcont:'ابحث عن مسألة',issues:'مسألة',cmp:'المسائل المشروحة',all:'جميع مسائل الكتاب',filter:'تصفية المسائل',hid:'الأدلة والأقوال الأخرى من الهداية',dshow:'فتح جميع الأدلة',dhide:'إغلاق جميع الأدلة',qshow:'إظهار نص القدوري',qhide:'إخفاء نص القدوري',note:'تنبيه صاحب الهداية',oth:'المذاهب الأخرى كما نقلها صاحب الهداية',add:'أقوال زادها صاحب الهداية',dl:'الدليل',only:'ما اختلف فيه الأئمة فقط',page:'الصفحة',none:'لا توجد مسألة بهذه الكلمات. جرب كلمة واحدة، أو ابحث في نص الكتاب من صفحة «قراءة مختصر القدوري».',pick:'اختر إمامًا واحدًا على الأقل من الأعلى.',fail:'تعذر التحميل. تحقق من الاتصال ثم حاول مرة أخرى.',prev:'الكتاب السابق',next:'الكتاب التالي',pp:'الصفحة السابقة',np:'الصفحة التالية',close:'إغلاق الكتاب',sham:'الشاملة',scan:'الصفحة المصورة',hn:'هذه مسائل الكتاب بلفظه، وزر الصفحة يفتح كل مسألة في موضعها.',all4:'مذهب الحنفية',inbook:'ابحث في الكتاب كله',go:'بحث',jump:'انتقال',found:'عدد الصفحات',busy:'جارٍ البحث في الكتاب…',nof:'لا توجد نتائج في الكتاب.',more:'تظهر أول 80 صفحة.',big:'تكبير الخط',small:'تصغير الخط',nosay:'لم يُذكر هنا قول مستقل لـ',tap:'اضغط على أي كلمة عربية لمعناها في معجم لين.',link:'رابط هذه المسألة',eng:'الترجمة الإنجليزية، نحو ص',openh:'افتح هذه المسألة في موسوعة الهداية',vis:'عدد زوار الموقع',vis1:'عدد زوار الموقع',test:'اختبر نفسك',rev:'الاختبار والمراجعة',tall:'اختبار الجميع',tq:'اختبار سريع من 10',tweak:'اختبار المسائل الضعيفة',tintro:'أجب عن كل سؤال ثم انظر الحكم وموضعه في الكتاب. والمسألة التي تخطئ فيها تضاف إلى قائمة المراجعة، وتخرج منها بعد إجابتين صحيحتين متتاليتين.',choose:'اختر الجواب الصحيح',who:'لمن هذا القول؟',held:'ما قول IMAM؟',dk:'لا أعرف',right:'أحسنت، جواب صحيح',wrong:'ليس صحيحًا',dkv:'إليك الجواب',nq:'السؤال التالي',fin:'عرض نتيجتي',stop:'أنهِ واعرض النتيجة',qof:'السؤال I من N',score:'أصبت في R من N',bysec:'بحسب الأبواب',weak:'مسائل ضعيفة للمراجعة',noweak:'لا توجد مسائل ضعيفة في هذا الاختبار.',again:'أعد اختبار هذه المسائل',anew:'اختبار جديد',tback:'العودة إلى الكتاب',known:'متقنة',weakw:'ضعيفة',untested:'لم تختبر',local:'تُحفظ النتائج في هذا المتصفح على هذا الجهاز فقط.',clear:'مسح جميع النتائج',sure:'اضغط مرة أخرى لمسح الكل',wk:'للمراجعة: أخطأت فيها في الاختبار',allweak:'اختبر جميع مسائلي الضعيفة',none0:'لم تُجرِ أي اختبار بعد. اختر كتابًا للبدء.',perf:'إجاباتك كلها صحيحة، ولا شيء للمراجعة من هذا الاختبار.',tch:'اختر كتابًا',inst:'ثبّته للاستخدام دون إنترنت',isize:'يحفظ الكتاب والمعجم كاملين على هذا الجهاز، نحو 7 ميغابايت.',saving:'جارٍ الحفظ للاستخدام دون إنترنت',keep:'أبقِ هذه الصفحة مفتوحة حتى ينتهي الحفظ.',ready:'تم الحفظ، ويعمل الآن دون إنترنت.',ofail:'توقف التنزيل. تحقق من الاتصال والمساحة المتاحة ثم حاول مرة أخرى.',ios:'لإضافته إلى الشاشة الرئيسية اضغط «مشاركة» ثم «إضافة إلى الشاشة الرئيسية»، وافتحه منها مرة وأنت متصل بالإنترنت.',and:'لإضافته إلى الشاشة الرئيسية افتح قائمة المتصفح واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',pc:'لإضافته تطبيقًا استخدم رمز التثبيت في شريط العنوان أو قائمة المتصفح.'}};
const IC={tah:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11zM9 14a3 3 0 0 0 3 3',sal:'M5 21V11c0-4 4-5 7-8 3 3 7 4 7 8v10zM9 21v-7a3 3 0 0 1 6 0v7',zak:'M4 8c0-4 11-4 11 0s-11 4-11 0zM4 8v5c0 4 11 4 11 0V8M9 16v2c0 4 11 4 11 0v-5c0-2-2-3-5-3',saw:'M19 15A8 8 0 1 1 10 4a7 7 0 0 0 9 11zM17 4l.8 2.2L20 7l-2.2.8L17 10l-.8-2.2L14 7l2.2-.8z',haj:'M4 7l8-4 8 4v11l-8 3-8-3zM4 7l8 3 8-3M12 10v11M4 11l8 3 8-3',udh:'M7 9a3 3 0 0 1 5-2 3 3 0 0 1 5 2 3 3 0 0 1 0 6H8a3 3 0 0 1-1-6zM9 15v5M16 15v5M17 10l4-1-1 4-2 1',dhb:'M4 20L20 4c0 7-4 11-9 11zM7 17l3 3',syd:'M3 12c4-6 10-6 14-1l4-4v10l-4-4c-4 5-10 5-14-1zM8 11h.01',aym:'M7 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v8-4a1.5 1.5 0 0 1 3 0v5c0 5-3 7-6 7-4 0-5-2-8-7-1-2 1-3 2-2z',buy:'M12 4v16M7 20h10M5 7h14M5 7l-3 7h6zM19 7l-3 7h6zM2 14c1 3 5 3 6 0M16 14c1 3 5 3 6 0',srf:'M4 8h14l-3-3M20 16H6l3 3',rhn:'M8 11a4 4 0 1 1 0 .1zM15 12h7M19 12v4M22 12v3',shr:'M9 11a3 3 0 1 0 0-.1zM3 20c0-7 12-7 12 0M16 5a3 3 0 0 1 0 6M17 14c3 0 4 3 4 6',ija:'M12 3a9 9 0 1 0 .1 0zM12 7v5l4 2',gha:'M3 11l9-7 9 7M6 9v11h12V9M10 20v-6h4v6',waq:'M12 21c0-5 0-8-1-11M11 10C8 6 5 6 3 8c3-1 5 0 8 2M11 10C9 5 11 3 14 3c-2 2-3 4-3 7M11 10c4-3 8-2 9 1-3-2-6-2-9-1M6 21h12',was:'M12 3v6M5 15v-3h14v3M12 9v6M9 3h6M3 15h4v5H3zM10 15h4v5h-4zM17 15h4v5h-4z',nik:'M9 9a6 6 0 1 0 .1 0zM15 9a6 6 0 1 1-1 11M12 4l3-2 3 2-3 4z',tal:'M12 21v-7M12 14C12 9 6 10 5 4M12 14c0-5 6-4 7-10M3 6l2-3 3 2M16 5l3-2 2 3',rad:'M12 20C5 15 3 12 3 9a4 4 0 0 1 9-2 4 4 0 0 1 9 2c0 3-2 6-9 11z',jin:'M8 20L4 16a3 3 0 0 1 0-4l8-8a3 3 0 0 1 4 0l4 4a3 3 0 0 1 0 4l-8 8a3 3 0 0 1-4 0zM9 12h.01M12 9h.01M12 15h.01M15 12h.01M12 12h.01',hud:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12h6',siy:'M6 21V3M6 4c5-2 7 3 13 1v9c-6 2-8-3-13-1',qad:'M13 4l6 6M10 7l6 6M11 6l6 6M13 10L4 19M12 21h9',itq:'M9 12a4 4 0 0 1-4 4 4 4 0 0 1 0-8M15 12a4 4 0 0 0 4 4 4 4 0 0 0 0-8M12 4V2M8 5L7 3M16 5l1-2',sar:'M6 11V8a6 6 0 0 1 12 0v3M4 11h16v10H4zM12 15v3',doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',hib:'M4 10h16v11H4zM3 6h18v4H3zM12 6v15M12 6C8 6 7 2 9 2s3 2 3 4c0-2 1-4 3-4s1 4-3 4',muz:'M12 21V9M12 13C8 13 6 10 6 7c4 0 6 2 6 6M12 11c0-4 2-6 6-6 0 4-2 6-6 6M5 21h14',ash:'M7 3h10l-1 9a4 4 0 0 1-8 0zM12 16v5M8 21h8',krh:'M12 3a9 9 0 1 0 .1 0zM5.6 5.6l12.8 12.8',mwt:'M3 20h18M5 20l5-9 4 5 2-3 4 7M17 7h.01M17 4a3 3 0 1 0 .1 0',khu:'M12 3a5 5 0 1 0 .1 0zM12 13v8M9 18h6',laq:'M10 4a6 6 0 1 0 .1 0zM15 15l6 6',hjr:'M12 3a9 9 0 1 0 .1 0zM7 12h10'};
const AL={muk:'itq',wal:'shr',mzn:'buy',ibq:'itq',kaf:'doc',wak:'shr',slh:'doc',iqr:'doc',mdr:'srf',haw:'srf',wad:'sar',ari:'hib',shf:'gha',maf:'laq',ila:'aym',zih:'tal',naf:'gha',qis:'was',ikr:'hjr',shd:'aym',daw:'qad',diy:'buy',bug:'siy',far:'was'};
const PART=[['Worship','العبادات','tah sal zak saw haj'],['Trade and property','المعاملات','buy ija shr mdr shf rhn hjr muz mwt'],['Contracts and trusts','العقود والأمانات','iqr wak kaf haw slh hib waq wad ari gha'],['Marriage and family','الأحوال الشخصية','nik rad tal ila zih naf'],['Injuries and penalties','الجنايات والحدود','jin diy hud sar ash'],['Food, sacrifice and oaths','الذبائح والأيمان والحظر والإباحة','syd udh aym krh'],['Judges and courts','القضاء','qad shd daw qis ikr'],['War and rebels','السير والبغاة','siy bug'],['Bequests and inheritance','الوصايا والفرائض','was far'],['Foundlings and the missing','اللقيط والمفقود والخنثى','laq maf khu'],['Slavery in classical law','أحكام الرق','itq muk wal mzn ibq']];
const svg=(d,k='ic')=>`<svg class="${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,icon=i=>svg(IC[AL[i]||i]||IC.doc);
const BK='M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14',LS='M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',OUT='M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',INF='M12 3a9 9 0 1 0 .1 0zM12 11v5M12 8h.01',LX='M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6',LK='M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1',XX='M6 6l12 12M18 6L6 18',TS='M9 4h6v3H9zM9 5H5v16h14V5h-4M8 14l3 3 5-6',BA='M15 5l-7 7 7 7';
let D,CH=[],M={},st={lang:'both',on:'AYMZ',d:false,q:true,fs:0};
try{Object.assign(st,JSON.parse(localStorage.getItem('qfiqh')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('qfiqh',JSON.stringify(st))}catch(e){}};
const ar=()=>st.lang==='ar',t=k=>T[ar()?'ar':'en'][k];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tw=(en,a)=>(st.lang!=='ar'?`<span>${esc(en)}</span>`:'')+(st.lang!=='en'?`<span lang="ar">${esc(a)}</span>`:'');
const one=(en,a)=>ar()?`<span lang="ar">${esc(a)}</span>`:`<span>${esc(en)}</span>`;
const both=k=>tw(T.en[k],T.ar[k]),lab=k=>one(T.en[k],T.ar[k]);
const base=s=>s.replace(/[\u064b-\u0655\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي');
const norm=s=>base(s.toLowerCase()).replace(/['’‘`-]/g,'');
const cache={},get=u=>cache[u]||(cache[u]=fetch(u+'?v='+VER).then(r=>r.ok?r:fetch(u),()=>fetch(u)).then(r=>{if(!r.ok)throw Error(u);return r.json()}).catch(e=>{delete cache[u];throw e}));
const count=c=>c.babs.reduce((a,b)=>a+b.m.length,0);
const L=()=>ar()?' lang="ar"':'';
const refs=m=>{const p=D.pg[m.k];return `<div class="refs"><a class="ref"${L()} href="#p-${m.k}-${m.a}-${m.z}">${svg(BK,'bk')}${ar()?'القدوري ص':'Al-Quduri p.'} <bdi>${p}</bdi></a><a class="ref"${L()} target="_blank" rel="noopener" href="${SCAN(p)}">${svg(OUT,'bk')}${t('scan')}</a>${m.e?`<span class="ref no"${L()}>${t('eng')} <bdi>${m.e}</bdi></span>`:''}<a class="ref" href="#m-${m.id}" aria-label="${t('link')}" title="${t('link')}">${svg(LK,'bk')}</a></div>`};

// every Arabic word outside a link or button becomes tappable
const AW=/[\u0621-\u0655\u0670\u0671\u0640]+/g;
function wrap(root){
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;return p.closest('a,button,summary,select,option,.w,.kd,.refs')||!(p.closest('[lang=ar],.ent'))||!/[\u0621-\u064a]/.test(n.data)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),N=[];
 while(tw.nextNode())N.push(tw.currentNode);
 for(const n of N){const f=document.createDocumentFragment();let i=0;for(const m of n.data.matchAll(AW)){if(m.index>i)f.append(n.data.slice(i,m.index));const w=document.createElement('i');w.className='w';w.textContent=m[0];f.append(w);i=m.index+m[0].length}if(i<n.data.length)f.append(n.data.slice(i));if(n.parentElement.matches('h2>:nth-child(2)')){const x=document.createElement('span');x.append(f);n.replaceWith(x)}else n.replaceWith(f)}
}

function chrome(){
 const h=document.documentElement;h.lang=ar()?'ar':'en';h.dir=ar()?'rtl':'ltr';document.body.classList.remove('lang1','lang2');document.body.classList.add(st.lang==='both'?'lang2':'lang1');
 $('.brand').innerHTML=ar()?'<span lang="ar">موسوعة الفقه الحنفي</span><small lang="ar">من مختصر القدوري</small>':'<span>Hanafi Fiqh Compendium</span><small>from Mukhtasar al-Quduri</small>';
 $('#q').placeholder=t('search');$('#q').setAttribute('aria-label',t('search'));$('#menu b').textContent=t('menu');
 $('#lang').innerHTML=['en','ar','both'].map((l,i)=>`<button data-l="${l}" aria-pressed="${st.lang===l}">${t('langs')[i]}</button>`).join('');
 $('#schools').innerHTML=Object.entries(IM).map(([k,v])=>`<button class="sw ${k}" data-s="${k}" aria-pressed="${st.on.includes(k)}">${ar()?v[1]:v[0]}</button>`).join('');
}
function drawNav(cur){
 const C=i=>CH.find(c=>c.id===i),at=x=>x===cur?' aria-current="page"':'';document.body.dataset.page=cur||'home';
 nav.innerHTML=[['contents',LS,'conts'],['book',BK,'book'],['lane',LX,'lane'],['rev',TS,'rev']].map(x=>`<a class="ct" href="#${x[0]}"${at(x[0])}>${svg(x[1])}${lab(x[2])}</a>`).join('')+PART.map(p=>`<h2>${one(p[0],p[1])}</h2>`+p[2].split(' ').map(C).map(c=>`<a href="#c-${c.id}"${at(c.id)}>${icon(c.id)}${one(c.en,c.ar)}<small>${count(c)}</small></a>`).join('')).join('')+
 `<h2>${one('More','المزيد')}</h2><a href="#about"${at('about')}>${svg(INF)}${lab('about')}</a>`;
 const o=$('[aria-current]',nav);if(o&&nav.scrollHeight>nav.clientHeight)nav.scrollTop=Math.max(0,o.offsetTop-nav.clientHeight/2);
}
const banner=(i,en,a,sub)=>`<div class="ban"><span class="med">${i}</span><div><h1>${tw(en,a)}</h1>${sub?`<p>${sub}</p>`:''}</div></div>`;
const duo=(en,a)=>st.lang==='both'?`<div class="duo"><p>${esc(en)}</p><p lang="ar">${esc(a)}</p></div>`:ar()?`<p lang="ar">${esc(a)}</p>`:`<p>${esc(en)}</p>`;
const KIND={H:['Hadith','حديث'],A:['The Companions and early Muslims','أثر'],R:['Reasoning','تعليل'],I:['Consensus','إجماع']};
function kind(k){if(k[0]!=='Q')return `<span class="kd">${one(...KIND[k])}</span>`;const [a,b]=k.slice(1).split(':');return `<a class="kd q" target="_blank" rel="noopener" href="https://quran.com/${+a}/${+b}">${one("Qur'an",'القرآن')} <bdi>${+a}:${+b}</bdi></a>`}
const opened=new Set();
const names=(w,i)=>[...w].map(x=>(IM[x]||OT[x])[i]);
const join=(w,l)=>{const n=names(w,l?1:0);return l?n.join(' و'):n.length<3?n.join(' and '):n.slice(0,-1).join(', ')+' and '+n.at(-1)};
const two=(en,a)=>`<div class="two">${ar()?'':`<p>${esc(en)}</p>`}${st.lang==='en'?'':`<p lang="ar">${esc(a)}</p>`}</div>`;
const vw=(n,en,a)=>`<div class="vw"><b>${one(...n)}</b>${two(en,a)}</div>`;
// what al-Hidayah adds on the same issue
function hidayah(m){
 if(!m.h)return '';let h='';
 if(m.add)h+=`<h5>${lab('add')}</h5>`+m.add.map(o=>vw([join(o[0],0),join(o[0],1)],o[1],o[2])).join('');
 const G=new Map();for(const e of m.ev||[]){G.has(e[0])||G.set(e[0],[]);G.get(e[0]).push(e)}
 for(const [w,l] of G)h+=`<h5>${lab('dl')}${w==='*'?'':': '+one(join(w,0),join(w,1))}</h5>`+l.map(e=>`<div class="ev">${kind(e[1])}${ar()?'':`<p>${esc(e[2])}</p>`}${st.lang==='en'?'':`<blockquote lang="ar">${esc(e[6])}</blockquote>`}<a class="ref"${L()} target="_blank" rel="noopener" href="${HID}#p-${e[3]}-${e[4]}-${e[5]}">${svg(OUT,'bk')}${ar()?'الهداية':'Al-Hidayah'} <bdi>${D.hpg[e[3]].join('/')}</bdi></a></div>`).join('');
 if(m.oth)h+=`<h5>${lab('oth')}</h5>`+m.oth.map(o=>vw(OT[o[0]],o[1],o[2])).join('');
 if(m.note)h+=`<h5>${lab('note')}</h5>`+two(m.note[0],m.note[1]);
 if(!h)return '';
 return `<details class="hid" data-k="${m.id}-h"${st.d||opened.has(m.id+'-h')?' open':''}><summary>${lab('hid')}</summary><div>${h}<p><a class="ref"${L()} target="_blank" rel="noopener" href="${HID}#m-${m.h}">${svg(OUT,'bk')}${t('openh')}</a></p></div></details>`;
}
function cells(m){
 const O=m.ops.filter(o=>o[0]==='*'||[...o[0]].some(x=>st.on.includes(x))),n=O.length;
 let h=n?`<div class="cells" style="--n:${n};--n2:${Math.min(2,n)}">`+O.map(o=>{const w=o[0],all=w==='*',mx=!all&&w.length>1;
  return `<section class="cell ${all?'X':w[0]}${mx?' m2':''}"${mx?` style="--g:${[...w].filter(x=>x!=='Z'||w.length<2).map(x=>FILL[x]).join(',')+(w.replace('Z','').length<2?','+FILL[w.replace('Z','')]:'')}"`:''}><h4>${all?both('all4'):tw(join(w,0),join(w,1))}</h4>${duo(o[1],o[2])}</section>`}).join('')+`</div>`:`<p class="note" style="padding:12px 16px">${t('pick')}</p>`;
 const said=m.ops.map(o=>o[0]).join(''),miss=said.includes('*')?[]:['A','Y','M'].filter(x=>!said.includes(x)&&st.on.includes(x));
 if(miss.length)h+=`<p class="nosay"${L()}>${ar()?t('nosay')+join(miss.join(''),1):t('nosay')+' '+join(miss.join(''),0)}.</p>`;
 return h+`<div class="iss">${st.q?`<blockquote lang="ar">${esc(m.q)}</blockquote>`:''}${refs(m)}</div>`+hidayah(m);
}
const masala=m=>`<article class="mas" id="i-${m.id}"><h3>${tw(m.en,m.ar)}</h3>${isWeak(m.id)?`<p class="wk"${L()}>${t('wk')}</p>`:''}${cells(m)}</article>`;
document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k&&!st.d)e.target.open?opened.add(k):opened.delete(k)},true);
const btn=(a,v,l)=>`<button class="btn" data-a="${a}" aria-pressed="${v}">${l}</button>`;
const tools=()=>btn('q',st.q,t(st.q?'qhide':'qshow'))+btn('d',st.d,t(st.d?'dhide':'dshow'));
const hint=()=>`<p class="hint"><span${L()}>${t('tap')}</span></p>`;
function home(){
 drawNav('');const n=D.issues.length,d=D.issues.filter(m=>m.ops[0][0]!=='*').length;
 main.innerHTML=`<div class="hero"><h1><span lang="ar">موسوعة الفقه الحنفي</span>${ar()?'':"<span>Abu Hanifah and his students side by side, from Mukhtasar al-Quduri</span>"}</h1>
 <div class="arches">${Object.entries(IM).map(([k,v])=>`<button class="arch ${k}" data-s="${k}" aria-pressed="${st.on.includes(k)}"><i></i><span>${ar()?'':`<strong>${v[0]}</strong>`}${st.lang==='en'?'':`<strong lang="ar">${v[1]}</strong>`}<small${L()}>${(ar()?v[3]:v[2]).replace(', ',',<br>')}</small></span></button>`).join('')}</div>
 <p>${one(`${n} issues explained, ${d} of them where the imams differ, and ${D.nr.toLocaleString('en')} rulings in the book's own words. Tap an arch to show or hide that imam.`,`${n} مسألة مشروحة، منها ${d} مسألة اختلف فيها الأئمة، و${D.nr} مسألة بلفظ الكتاب. اضغط على المحراب لإظهار قول الإمام أو إخفائه.`)}</p>${ar()?hint():`<div class="hint"><span>Tap any Arabic word for its meaning in Lane's Lexicon. Try:</span> <span lang="ar">الطهارة</span></div>`}
 <div><a class="cta" href="#contents">${svg(LS)}${lab('conts')}</a> <a class="cta" href="#book">${svg(BK)}${lab('book')}</a> <a class="cta" href="#rev">${svg(TS)}${lab('test')}</a></div><div id="off"></div></div>`+
 PART.map(p=>`<h2>${tw(p[0],p[1])}</h2><div class="home">${p[2].split(' ').map(i=>CH.find(c=>c.id===i)).map(c=>`<a href="#c-${c.id}"><span class="med">${icon(c.id)}</span><span class="nm">${tw(c.en,c.ar)}</span></a>`).join('')}</div>`).join('')+'<p id="vis" hidden></p>';drawOff();drawVis();
}
// chapter tests and the weak list
let PR={};try{PR=JSON.parse(localStorage.getItem('qfiqh-test')||'{}')||{}}catch(e){}
const savePR=()=>{try{localStorage.setItem('qfiqh-test',JSON.stringify(PR))}catch(e){}};
// PR[id]=[times right, times wrong, right in a row, last tested]
const isWeak=i=>!!PR[i]&&PR[i][1]>0&&PR[i][2]<2,isKnown=i=>!!PR[i]&&!isWeak(i);
const idsOf=c=>c.babs.flatMap(b=>b.m),weakOf=c=>idsOf(c).filter(isWeak);
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let QZ=null,run1=null;
function question(m){
 const e=QZ[m.id];if(e)return {id:m.id,p:'choose',o:mix(e.map((x,i)=>({en:x[0],ar:x[1],ok:!i})))};
 if(m.ops[0][0]==='*'){const y=/^Yes/.test(m.ops[0][1]);return {id:m.id,p:'choose',o:[{en:'Yes',ar:'نعم',ok:y},{en:'No',ar:'لا',ok:!y}]}}
 const V=m.ops,v=V[Math.floor(Math.random()*V.length)];
 if(V.length>1&&Math.random()<.6)return {id:m.id,p:'held',w:v[0],o:mix(V.map(x=>({en:x[1],ar:x[2],ok:x===v})))};
 // other names: the groups in this issue first, never one that could also be right
 const all=[...new Set([...V.map(x=>x[0]),'A','YM','M','AY','Y','AM'])].filter(w=>w!==v[0]&&(V.length>1?![...w].every(x=>v[0].includes(x)):![...w].some(x=>v[0].includes(x))));
 return {id:m.id,p:'who',say:[v[1],v[2]],o:mix([v[0],...all.slice(0,2)].map(w=>({en:join(w,0),ar:join(w,1),ok:w===v[0]})))};
}
async function startTest(key,ids){
 try{QZ=QZ||await get('quiz.json')}catch(e){main.innerHTML=`<p class="note">${t('fail')}</p>`;return}
 run1={key,ids,i:0,Q:mix(ids).map(i=>question(M[i])),done:false};paint();
}
const paint=()=>{drawTest();wrap(main);scrollTo(0,0);const h=$('#tq');h&&h.focus({preventScroll:true})};
const title=k=>{const c=CH.find(c=>c.id===k);return c?[icon(k),c.en,c.ar]:[svg(TS),T.en.weak,T.ar.weak]};
const pct=(k,w,n)=>`<span class="br3" role="img" aria-label="${k} ${t('known')}, ${w} ${t('weakw')}, ${n-k-w} ${t('untested')}"><i style="width:${k/n*100}%"></i><i class="b" style="width:${w/n*100}%"></i></span>`;
const tally=(k,w,n)=>`<small${L()}>${k} ${t('known')}, ${w} ${t('weakw')}${n-k-w?`, ${n-k-w} ${t('untested')}`:''}</small>`;
const bars=c=>`<div class="sec">${c.babs.map(b=>{const n=b.m.length,k=b.m.filter(isKnown).length,w=b.m.filter(isWeak).length;return `<div><div class="tw">${tw(b.en,b.ar)}</div>${pct(k,w,n)}${tally(k,w,n)}</div>`}).join('')}</div>`;
const wlist=ids=>`<ul class="wl">${ids.map(i=>`<li><a href="#m-${i}">${tw(M[i].en,M[i].ar)}</a></li>`).join('')}</ul>`;
const tbtn=(k,l)=>`<button class="cta" data-t="${k}">${l}</button>`;
function testPage(k){
 const c=CH.find(c=>c.id===k);if(!c&&k!=='weak')return revise();drawNav(c?k:'rev');
 if(run1&&run1.key===k)return drawTest();
 const ids=c?idsOf(c):D.issues.map(m=>m.id).filter(isWeak),w=ids.filter(isWeak);if(!ids.length)return revise();
 main.innerHTML=banner(...title(k),`${ids.length} ${t('issues')}`)+`<p class="note"${L()} style="margin-top:18px">${t('tintro')}</p><div class="tbs">${tbtn('all',`${t('tall')} ${ids.length}`)}${ids.length>12?tbtn('ten',t('tq')):''}${c&&w.length?tbtn('weak',`${t('tweak')} (${w.length})`):''}</div>`+(c&&ids.some(i=>PR[i])?`<h2>${both('bysec')}</h2>${bars(c)}`:'')+(w.length?`<h2>${both('weak')}</h2>${wlist(w)}`:'')+`<p class="note"${L()}>${t('local')}</p>`;
}
function pick(k,n){
 const c=CH.find(c=>c.id===k),ids=c?idsOf(c):D.issues.map(m=>m.id).filter(isWeak);
 if(n==='weak')return ids.filter(isWeak);if(n!=='ten')return ids;
 const rank=i=>!PR[i]?0:isWeak(i)?1:2;return mix(ids).sort((a,b)=>rank(a)-rank(b)||((PR[a]||[])[3]||0)-((PR[b]||[])[3]||0)).slice(0,10);
}
function drawTest(){
 const R=run1,q=R.Q[R.i];if(R.done)return drawResult();
 const m=M[q.id],c=CH.find(c=>c.id===m.ch),A=q.a!==undefined,good=A&&q.a>=0&&q.o[q.a].ok;
 const ask=q.p==='held'?[T.en.held.replace('IMAM',join(q.w,0)),T.ar.held.replace('IMAM',join(q.w,1))]:[T.en[q.p],T.ar[q.p]];
 const on0=st.on;st.on='AYMZ';const ans=A?cells(m):'';st.on=on0;
 main.innerHTML=`<div class="qh"><span${L()}>${t('qof').replace('I',R.i+1).replace('N',R.Q.length)}</span><button class="btn" data-t="stop">${t('stop')}</button></div><progress class="qp" max="${R.Q.length}" value="${R.i+(A?1:0)}" aria-hidden="true"></progress>
 <section class="qz"><p class="und">${one(c.en,c.ar)}</p><h1 id="tq" tabindex="-1">${tw(m.en,m.ar)}</h1>${q.say?`<blockquote class="say">${tw(q.say[0],q.say[1])}</blockquote>`:''}<p class="ask">${tw(...ask)}</p>
 <div class="opts">${q.o.map((o,i)=>`<button data-o="${i}"${A?' disabled':''} class="${A?(o.ok?'ok':i===q.a?'no':'dim'):''}">${A&&(o.ok||i===q.a)?svg(o.ok?OK:XX):'<b aria-hidden="true"></b>'}<span class="tw">${tw(o.en,o.ar)}</span></button>`).join('')}</div>
 ${A?`<div class="vd ${good?'g':'x'}" role="status"><strong${L()}>${t(good?'right':q.a<0?'dkv':'wrong')}</strong><button class="cta" data-t="next">${t(R.i+1<R.Q.length?'nq':'fin')}</button></div>`:`<button class="btn dk" data-o="-1">${t('dk')}</button>`}</section>${A?`<article class="mas">${ans}</article>`:''}`;
}
function answer(i){
 const q=run1.Q[run1.i];if(q.a!==undefined)return;q.a=i;const ok=i>=0&&q.o[i].ok,p=PR[q.id]||[0,0,0,0];
 PR[q.id]=[p[0]+ok,p[1]+!ok,ok?p[2]+1:0,Math.floor(Date.now()/1000)];savePR();
 drawTest();wrap(main);const n=$('[data-t=next]');n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'});
}
function drawResult(){
 const R=run1,A=R.Q.filter(q=>q.a!==undefined),g=A.filter(q=>q.a>=0&&q.o[q.a].ok),bad=A.filter(q=>!g.includes(q)).map(q=>q.id),c=CH.find(c=>c.id===R.key),n=A.length;
 const sec=new Map();for(const q of A){const ch=CH.find(c=>c.id===M[q.id].ch),b=ch.babs.find(b=>b.m.includes(q.id)),k=c?b:ch;sec.has(k)||sec.set(k,[0,0]);const s=sec.get(k);s[1]++;if(g.includes(q))s[0]++}
 main.innerHTML=banner(...title(R.key),'')+`<div class="res"><strong><bdi>${n?Math.round(g.length/n*100):0}%</bdi></strong><p id="tq" tabindex="-1"${L()}>${t('score').replace('R',g.length).replace('N',n)}</p></div>
 <div class="tbs">${bad.length?tbtn('redo',`${t('again')} (${bad.length})`):''}${tbtn('new',t('anew'))}${c?`<a class="btn" href="#c-${c.id}">${t('tback')}</a>`:''}<a class="btn" href="#rev">${t('rev')}</a></div>`+
 (n?`<h2>${both('bysec')}</h2><div class="sec">${[...sec].sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([b,s])=>`<div><div class="tw">${tw(b.en,b.ar)}</div><span class="br3" aria-hidden="true"><i style="width:${s[0]/s[1]*100}%"></i><i class="b" style="width:${100-s[0]/s[1]*100}%"></i></span><small><bdi>${s[0]} / ${s[1]}</bdi></small></div>`).join('')}</div>`+(bad.length?`<h2>${both('weak')}</h2>${wlist(bad)}`:`<p class="note"${L()}>${t('perf')}</p>`):'');
}
function revise(){
 drawNav('rev');const w=D.issues.filter(m=>isWeak(m.id)).length,any=Object.keys(PR).some(i=>M[i]);
 const row=c=>{const I=idsOf(c),k=I.filter(isKnown).length,x=weakOf(c).length;return {c,x,k,s:k+x,h:`<div><div class="tw">${tw(c.en,c.ar)}</div>${pct(k,x,I.length)}${tally(k,x,I.length)}<a class="btn" href="#t-${c.id}" aria-label="${esc(t('test')+': '+(ar()?c.ar:c.en))}">${t('test')}</a></div>`}},R=CH.map(row),tried=R.filter(r=>r.s).sort((a,b)=>b.x/b.s-a.x/a.s||b.x-a.x);
 main.innerHTML=banner(svg(TS),T.en.rev,T.ar.rev,any?`${w} ${t('weakw')}`:'')+`<p class="note"${L()} style="margin-top:18px">${t(any?'tintro':'none0')}</p>${w?`<div class="tbs"><a class="cta" href="#t-weak">${svg(TS)}${t('allweak')} (${w})</a></div>`:''}`+
 (tried.length?`<h2>${tw('Your chapters, weakest first','كتبك، الأضعف أولًا')}</h2><div class="sec ch3">${tried.map(r=>r.h).join('')}</div>`:'')+
 (w?`<h2>${both('weak')}</h2>${CH.filter(c=>weakOf(c).length).map(c=>`<h3 class="wh">${tw(c.en,c.ar)}</h3>${wlist(weakOf(c))}`).join('')}`:'')+
 `<h2>${both('tch')}</h2><div class="sec ch3">${R.filter(r=>!r.s).map(r=>r.h).join('')}</div><p class="note"${L()}>${t('local')}</p>${any?`<button class="btn" data-t="clear">${t('clear')}</button>`:''}`;
}
document.addEventListener('click',e=>{const o=e.target.closest('[data-o]');if(o&&run1){answer(+o.dataset.o);return}
 const b=e.target.closest('[data-t]');if(!b)return;const k=b.dataset.t,key=location.hash.slice(3);
 if(k==='next'){run1.i+1<run1.Q.length?run1.i++:run1.done=true;paint()}
 else if(k==='stop'){if(run1.Q.some(q=>q.a!==undefined)){run1.done=true;paint()}else{run1=null;route(true);scrollTo(0,0)}}
 else if(k==='redo')startTest(run1.key,run1.Q.filter(q=>q.a!==undefined&&!(q.a>=0&&q.o[q.a].ok)).map(q=>q.id));
 else if(k==='new'){run1=null;route(true);scrollTo(0,0)}
 else if(k==='clear'){if(b.dataset.sure){PR={};run1=null;savePR();route(true)}else{b.dataset.sure=1;b.textContent=t('sure')}}
 else startTest(key,pick(key,k))});
// visitor counter (GoatCounter, no cookies). Each browser is counted once, and only on the live website
const GC='https://zax1972.goatcounter.com',GP='/Al-Qudury/visitors',LIVE=/\.github\.io$/.test(location.hostname);
let seen='';
function drawVis(){const e=$('#vis');if(!e||!seen)return;const n=`<bdi>${esc(seen)}</bdi>`,l=`<span${L()}>${t(seen==='1'?'vis1':'vis')}</span>`;e.innerHTML='<span aria-hidden="true">👁️</span> '+(ar()?`${l}: ${n}`:`${n} ${l}`);e.hidden=false}
function visitors(){
 if(!LIVE||!navigator.onLine)return;
 // GoatCounter keeps each answer for hours, so the start date (always before the site opened) changes every half hour to get a fresh one
 const from=new Date(Date.UTC(2026,11,20)-Math.floor(Date.now()/18e5)%48*864e5).toISOString().slice(0,10),mine=()=>{try{return localStorage.getItem('qfiqh-counted')}catch(e){}};
 fetch(GC+'/counter/'+encodeURIComponent(GP)+'.json?start='+from).then(r=>r.ok?r.json():null).then(j=>{const n=j&&j.count&&j.count!=='0'?String(j.count):mine()?'1':'';if(n){seen=n;drawVis()}}).catch(()=>{});
 try{if(localStorage.getItem('qfiqh-counted')||navigator.webdriver)return;localStorage.setItem('qfiqh-try','1');localStorage.removeItem('qfiqh-try')}catch(e){return}
 window.goatcounter={no_onload:true};const g=document.createElement('script');g.async=true;g.src='https://gc.zgo.at/count.js';g.dataset.goatcounter=GC+'/count';
 g.onload=()=>{try{const w=window.goatcounter;if(w.filter&&w.filter())return;w.count({path:GP,title:'Al-Quduri compendium: visitors',no_session:true});localStorage.setItem('qfiqh-counted','1');if(!seen){seen='1';drawVis()}}catch(e){}};
 document.head.append(g);
}
// install and offline copy
const DL='M12 4v11M7 11l5 5 5-5M5 20h14',OK='M5 12l5 5 9-10',CN='quduri-'+VER;
const alone=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
const canOff='serviceWorker' in navigator&&'caches' in window;
let off={s:'',n:0,how:false},ask=null;
function drawOff(){
 const b=$('#off');if(!b||!canOff)return;
 const how=off.how&&!ask&&!alone()?`<p${L()}>${t(/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1?'ios':/Android/.test(navigator.userAgent)?'and':'pc')}</p>`:'';
 if(off.s==='busy'){let p=$('progress',b);if(!p){b.innerHTML=`<p role="status"${L()}>${t('saving')} <bdi class="pc"></bdi></p><progress max="100" aria-label="${t('saving')}"></progress><p${L()}>${t('keep')}</p>${how}`;p=$('progress',b)}p.value=off.n;$('.pc',b).textContent=off.n+'%';return}
 const done=off.s==='done';
 b.innerHTML=(done?`<p role="status" class="okk"${L()}>${svg(OK)}<span>${t('ready')}</span></p>`:'')+(off.s==='fail'?`<p role="alert"${L()}>${t('ofail')}</p>`:'')+(done&&(alone()||off.how&&!ask)?'':`<button class="cta" data-off>${svg(DL)}${lab('inst')}</button>`)+(done||off.s==='fail'?'':`<p${L()}>${t('isize')}</p>`)+how;
}
async function saveAll(quiet){
 if(off.s==='busy'||off.s==='done')return;
 if(!quiet){off.s='busy';off.n=0;drawOff()}
 try{
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  const c=await caches.open(CN);await lane();
  const v='?v='+VER,seq=(n,f)=>[...Array(n).keys()].map(f),A='amiri-',P='ibm-plex-sans-';
  const U=['app.js'+v,'style.css'+v,'data.json'+v,'quiz.json'+v,'lane/words.json'+v,'manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png',
   ...['arabic-400','arabic-700','latin-400','latin-700'].map(x=>`fonts/${A}${x}-normal.woff2`),...['arabic-arabic-400','arabic-arabic-600','latin-400','latin-600'].map(x=>`fonts/${P}${x}-normal.woff2`),
   ...seq(Math.ceil(D.pg.length/D.chunk),i=>`book/${i}.json${v}`),...CH.map(x=>`rulings/${x.id}.json${v}`),...seq(1+Math.max(...LW.p.map(x=>x[0])),i=>`lane/${i}.json${v}`)];
  let i=0,n=0;const job=async()=>{while(i<U.length){const u=U[i++];if(!await c.match(u)){const r=await fetch(u);if(!r.ok)throw Error(u);await c.put(u,r)}n++;const q=Math.floor(n*100/(U.length+1));if(!quiet&&q!==off.n){off.n=q;drawOff()}}};
  await Promise.all([1,2,3,4,5,6].map(job));
  // the page itself goes in last, so a half-finished copy is never opened
  const r=await fetch('index.html'+v,{cache:'no-cache'}),h=await r.text();if(!r.ok||!h.includes('app.js'+v))throw Error('index');
  await c.put('index.html',new Response(h,{headers:{'Content-Type':'text/html; charset=utf-8'}}));
  for(const k of await caches.keys())if(k.startsWith('quduri-')&&k!==CN)await caches.delete(k);
  off.s='done';
 }catch(e){off.s=quiet?'':'fail'}
 drawOff();
}
async function initOff(){
 if(!canOff)return;
 try{await navigator.serviceWorker.register('sw.js')}catch(e){}
 try{const k=(await caches.keys()).filter(x=>x.startsWith('quduri-'));
  if(k.includes(CN)&&await (await caches.open(CN)).match('index.html')){off.s='done';drawOff()}
  else if(navigator.onLine&&alone())saveAll();
  else if(navigator.onLine&&k.length)saveAll(true);
 }catch(e){}
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;drawOff()});
addEventListener('appinstalled',()=>{ask=null;off.how=false;drawOff()});
document.addEventListener('click',e=>{if(!e.target.closest('[data-off]'))return;
 if(ask){const a=ask;ask=null;a.prompt();a.userChoice.then(x=>{if(x.outcome!=='accepted'){off.how=true;drawOff()}}).catch(()=>{})}else off.how=true;
 off.s==='done'?drawOff():saveAll()});
let cOpen=null,only=false;
function contents(){
 drawNav('contents');if(!cOpen)cOpen=new Set(innerWidth>900?CH.map(c=>c.id):['tah']);
 main.innerHTML=banner(svg(LS),T.en.conts,T.ar.conts,`${D.issues.length} ${t('issues')}`)+`<div class="bar"><input class="fld" id="cf" type="search" style="flex:1 1 220px;width:auto;min-width:0" placeholder="${t('fcont')}" aria-label="${t('fcont')}"><button class="btn" id="op"></button><button class="btn" id="pf" aria-pressed="${only}">${t('only')}</button></div><div id="cl"></div>`;
 const lb=()=>{$('#op').textContent=cOpen.size===CH.length?t('closeall'):t('openall')};
 const draw=()=>{const w=norm($('#cf').value).split(/\s+/).filter(Boolean),flt=w.length||only,hit=(m,c)=>(!only||m.ops[0][0]!=='*')&&w.every(x=>norm([m.en,m.ar,c.en,c.ar].join(' ')).includes(x));
  $('#cl').innerHTML=PART.map(p=>{const h=p[2].split(' ').map(i=>CH.find(c=>c.id===i)).map(c=>{let k=0;
   const body=c.babs.map(b=>{const l=b.m.map(i=>M[i]).map(m=>{const no=++k;return hit(m,c)?`<li><a href="#m-${m.id}"><b>${no}</b>${tw(m.en,m.ar)}</a></li>`:''}).join('');return l?`<h4>${tw(b.en,b.ar)}</h4><ul>${l}</ul>`:''}).join('');
   return body&&`<details class="ch" data-c="${c.id}"${flt||cOpen.has(c.id)?' open':''}><summary>${icon(c.id)}${tw(c.en,c.ar)}</summary>${body}<a class="go" href="#c-${c.id}">${one('Open this chapter','فتح هذا الكتاب')}</a><a class="go" href="#t-${c.id}">${lab('test')}</a></details>`}).join('');return h&&`<h2>${tw(p[0],p[1])}</h2><div class="chs">${h}</div>`}).join('')||`<p class="note">${t('none')}</p>`;wrap($('#cl'))};
 draw();lb();$('#cf').oninput=draw;
 $('#op').onclick=()=>{cOpen=new Set(cOpen.size===CH.length?[]:CH.map(c=>c.id));draw();lb()};
 $('#pf').onclick=e=>{only=!only;e.currentTarget.setAttribute('aria-pressed',only);draw()};
 $('#cl').addEventListener('toggle',e=>{const c=e.target.dataset.c;if(!c||$('#cf').value||only)return;e.target.open?cOpen.add(c):cOpen.delete(c);lb()},true);
}
let tab='cmp';
function chapter(id){
 const ix=CH.findIndex(x=>x.id===id),c=CH[ix];if(!c)return home();drawNav(id);
 const go=(i,l,k)=>{const x=CH[i];return x?`<a class="${k}" href="#c-${x.id}"><small>${t(l)}</small>${one(x.en,x.ar)}</a>`:'<span></span>'};
 main.innerHTML=banner(icon(id),c.en,c.ar,`${count(c)} ${t('issues')}, ${c.nr} ${ar()?'مسألة بلفظ الكتاب':"rulings in the book's words"}`)+`<a class="cta tst" href="#t-${id}">${svg(TS)}${lab('test')}${weakOf(c).length?`<small>${weakOf(c).length} ${t('weakw')}</small>`:''}</a>`+hint()+`<div class="bar"><div class="seg tabs"><button data-tab="cmp" aria-pressed="${tab==='cmp'}">${t('cmp')}</button><button data-tab="all" aria-pressed="${tab==='all'}">${t('all')}</button></div>${tab==='cmp'?tools():''}</div>${tab==='cmp'&&c.babs.length>1?`<div class="chips">${c.babs.map((x,i)=>`<button data-bab="${i}">${one(x.en,x.ar)}</button>`).join('')}</div>`:''}<div id="body"></div><div class="pn">${go(ix-1,'prev','pv')}${go(ix+1,'next','nx')}</div>`;
 const b=$('#body');
 if(tab==='cmp')b.innerHTML=c.babs.map((x,i)=>`<h2 id="bab${i}">${tw(x.en,x.ar)}</h2>`+x.m.map(i=>masala(M[i])).join('')).join('');else rulings(c,b);
}
const pbtn=(k,a,z)=>`<a href="#p-${k}-${a}-${z}" aria-label="${t('page')} ${D.pg[k]}">${ar()?'ص':'p.'} ${D.pg[k]}</a>`;
async function rulings(c,b){
 b.innerHTML=`<p class="note"${L()}>${t('hn')}</p><input class="fld" id="hf" lang="ar" type="search" aria-label="${t('filter')}" placeholder="${t('filter')}" style="margin:0 0 16px"><div class="toc rs X"></div>`;const bx=$('.toc',b);let l;
 try{l=await get(`rulings/${c.id}.json`)}catch(e){bx.innerHTML=`<p class="note">${t('fail')}</p>`;return}
 const draw=f=>{f=norm(f.trim());bx.innerHTML=l.map(([h,R])=>{const g=R.filter(x=>norm(x[3]).includes(f));return g.length?`<section><h3><span lang="ar">${esc(h)}</span> <small style="color:inherit">${g.length}</small></h3><ol class="rl">${g.map(x=>`<li><span lang="ar">${esc(x[3])}</span>${pbtn(x[0],x[1],x[2])}</li>`).join('')}</ol></section>`:''}).join('')||`<p class="note">${t('nof')}</p>`;wrap(bx)};
 draw('');$('#hf').oninput=e=>draw(e.target.value);
}
function results(q){
 const w=norm(q).split(/\s+/).filter(Boolean);drawNav('');
 const h=D.issues.filter(m=>{const c=CH.find(x=>x.id===m.ch),s=norm([m.en,m.ar,c.en,c.ar,...m.ops.flatMap(o=>[o[1],o[2]])].join(' '));return w.every(x=>s.includes(x))});
 const sc=m=>w.filter(x=>norm(m.en+' '+m.ar).includes(x)).length;h.sort((a,b)=>sc(b)-sc(a));
 document.body.dataset.page='search';main.innerHTML=`<h1 class="plain">${h.length} ${t('issues')}</h1><div class="bar">${tools()}</div>`+(h.length?h.slice(0,60).map(masala).join(''):`<p class="note">${t('none')}</p>`);
}
function book(){
 drawNav('book');
 main.innerHTML=banner(svg(BK),'Mukhtasar al-Quduri','مختصر القدوري')+`<div class="note" style="margin-top:18px">${ar()?'':"<p>By Abu al-Husayn Ahmad al-Quduri (d. 428 AH), the short matn that al-Hidayah later built on. The whole Arabic text is here.</p>"}${st.lang==='en'?'':'<p lang="ar">تأليف أبي الحسين أحمد بن محمد القدوري (ت 428هـ)، وهو من المتون التي بنى عليها صاحب الهداية كتابه. والكتاب هنا بنصه الكامل.</p>'}</div>${hint()}
 <form class="bar" id="bs"><input class="fld" lang="ar" style="flex:1 1 200px;width:auto;min-width:0" name="w" aria-label="${t('inbook')}" placeholder="${t('inbook')}"><button class="btn">${t('go')}</button></form><div id="res"></div>
 <div class="toc X"><section style="grid-column:1/-1"><h3>${tw('Chapters','الكتب')}</h3><ol style="max-height:none;columns:2 300px">${CH.map(c=>`<li><a href="#p-${c.rg[0]}">${tw(c.en,c.ar)}<small>${D.pg[c.rg[0]]}</small></a></li>`).join('')}</ol></section></div>`;
 $('#bs').onsubmit=e=>{e.preventDefault();inside(new FormData(e.target).get('w'),$('#res'))};
}
const flat=p=>p.map(x=>x[0]==='\u0001'?x.slice(1):x).join('\n');
let run=0;
async function inside(w,box){
 w=base(w.trim()).replace(/\s+/g,' ');if(w.length<2)return;const me=++run;box.innerHTML=`<p class="note" role="status">${t('busy')}</p>`;
 try{const h=[];let n=0;const N=Math.ceil(D.pg.length/D.chunk);
  for(let i=0;i<N;i+=8){const pk=await Promise.all([...Array(Math.min(8,N-i)).keys()].map(x=>get(`book/${i+x}.json`)));if(me!==run)return;
   pk.forEach((ps,j)=>ps.forEach((p,y)=>{const f=flat(p),m=[];if(!base(f).includes(w))return;let b='';for(let q=0;q<f.length;q++){const c=base(f[q]);if(c){b+=c;m.push(q)}}const at=b.indexOf(w);if(at>=0){n++;if(h.length<80)h.push([(i+j)*D.chunk+y,f,m[at],m[at+w.length-1]+1])}}))}
  box.innerHTML=n?`<div class="toc X" style="margin-bottom:26px;grid-template-columns:1fr"><section><h3>${t('found')}: ${n}</h3>${n>80?`<p class="note" style="padding:0 14px">${t('more')}</p>`:''}<ol class="rl">${h.map(([k,f,a,z])=>{const s=Math.max(0,f.lastIndexOf(' ',Math.max(0,a-50)));return `<li><span lang="ar">${esc(f.slice(s,a))}<mark>${esc(f.slice(a,z))}</mark>${esc(f.slice(z,z+80).replace(/\S*$/,''))}</span>${pbtn(k,a,z)}</li>`}).join('')}</ol></section></div>`:`<p class="note" role="status">${t('nof')}</p>`;wrap(box);
 }catch(e){box.innerHTML=`<p class="note" role="status">${t('fail')}</p>`}
}

// Lane's Lexicon
let LW,LB,LRB,LP;
const bare=s=>s.replace(/[\u064b-\u0655\u0670\u0640]/g,'').replace(/ٱ/g,'ا');
const lane=()=>LP||(LP=get('lane/words.json').then(d=>{LW=d;LB=new Map();LRB=new Map();for(const w in d.w){const b=base(w);LB.has(b)||LB.set(b,w)}d.r.forEach((r,i)=>LRB.has(base(r))||LRB.set(base(r.replace(/^ء/,'أ')),i))}).catch(e=>{LP=null;throw e}));
const PRE=['','و','ف','ب','ل','ك','ال','وال','فال','بال','كال','لل','ولل','س'],SUF=['','ه','ها','هم','هما','ا','ة','ت','ون','ين','ان','ات','وا','ي','نا','ك','تم','ن','ته','تها'];
function find(w){
 w=bare(w);const W=LW.w;if(w in W)return W[w];const b=base(w);if(LB.has(b))return W[LB.get(b)];
 let best=null;for(const p of PRE)for(const s of SUF){if(!p&&!s||!b.startsWith(base(p))||!b.endsWith(base(s)))continue;const m=b.slice(p.length,s?-s.length:undefined);if(m.length<2)continue;for(const x of [m,'ال'+m,m+'ه'])if(LB.has(x)){const sc=m.length*2-(x!==m);if(!best||sc>best[0])best=[sc,W[LB.get(x)]]}}
 return best?best[1]:LRB.has(b)?[LRB.get(b),-1]:null;
}
const rname=i=>[...LW.r[i].replace(/^ء/,'أ')].join(' ');
const ltx=s=>esc(s).replace(/&lt;(\/?)i&gt;/g,'<$1i>').replace(/&amp;(\w+;)/g,'&$1');
function gist(s){
 const i=s.indexOf('<i>');if(i<0)return '';
 let x=s.slice(i,i+900).replace(/<[^>]*$/,'').replace(/<[^>]*>/g,'').replace(/\([^()]*\)/g,'').replace(/\[[^\[\]]*\]/g,m=>/[\u0600-\u06ff]/.test(m)?'':m.slice(1,-1)).replace(/[\u0600-\u06ff↓‡†]+/g,'').replace(/\s+/g,' ').replace(/ ([,;:.])/g,'$1').replace(/[,;:]([,;:.])/g,'$1').trim();
 const cb=x.indexOf(']'),ob=x.indexOf('[');if(cb>2&&(ob<0||ob>cb))x=x.slice(0,cb);x=x.replace(/[\[\]]/g,'');const m=x.match(/^.{14,}?[;:.](?=\s|$)/);x=(m?m[0]:x).replace(/[;:.,\s]+(?:(?:inf|aor|lit|Ex|syn|pl|see|i|e|q|v)[;:.,\s]*)*$/,'');return x.length>150?x.slice(0,150).replace(/\s\S*$/,'')+'…':x;
}
let hist=[],lxN=0;
// draws one result into a box: [root, headword or -1, other root, note]
async function entry(box,v,full){
 const me=++lxN;box.dataset.n=me;
 if(typeof v==='string'){box.innerHTML=`<p class="gist">${v?esc(v):''}</p><p class="note" style="margin:0">${v?"This brief meaning is not from Lane's Lexicon. ":''}No entry there was matched to this word.</p>`;return}
 if(!v){box.innerHTML="<p class=\"note\" style=\"margin:0\">No entry in Lane's Lexicon was matched to this word.</p>";return}
 box.innerHTML=`<p class="note" style="margin:0">Opening Lane's Lexicon…</p>`;let R;
 try{const [c,i]=LW.p[v[0]];R=(await get(`lane/${c}.json`))[i]}catch(e){if(+box.dataset.n===me)box.innerHTML=`<p class="note">${T.en.fail}</p>`;return}
 if(+box.dataset.n!==me)return;
 const e=v[1]>=0&&R[v[1]],g=e&&gist(e[1]),alt=v[2]>=0&&v[2]!==undefined?v[2]:-1;
 box.innerHTML=(v[3]>=0?`<p class="use"><small>In fiqh</small>${esc(LW.t[v[3]])}</p>`:'')+(g?`<p class="gist"><small>In short</small>${esc(g)}</p>`:'')+
 (e?`<h3><small>Lane's Lexicon</small><bdi>${esc(e[0])}</bdi></h3><div class="ent">${ltx(e[1])}</div>`:`<p class="note" style="margin:0 0 6px">This root is in Lane's Lexicon, but no single headword was matched. Choose one below.</p>`)+
 (alt>=0?`<button class="btn" data-r="${alt}">Or from the root&nbsp;<bdi style="font:1.2rem Amiri">${esc(rname(alt))}</bdi></button>`:'')+
 `<details${e?'':' open'}><summary>All ${R.length} entries of this root</summary><ul>${R.map((x,i)=>`<li><button data-e="${i}"${i===v[1]?' aria-current="true"':''}><b>${esc(x[0])}</b><span>${esc(gist(x[1]).slice(0,80))}</span></button></li>`).join('')}</ul></details>`;
 const en=$('.ent',box);if(en){wrap(en);if(!full&&en.scrollHeight>380){en.classList.add('cut');en.insertAdjacentHTML('afterend','<button class="btn" data-more>Read the whole entry</button>')}}
 box.onclick=x=>{const b=x.target.closest('button');if(!b)return;const d=b.dataset;
  if('more' in d){$('.ent',box).classList.remove('cut');b.remove()}
  else if(d.e||d.r){const n=d.e?[v[0],+d.e,-1,+d.e===v[1]?v[3]:-1]:[+d.r,-1];if(box.closest('#sheet'))show(box.dataset.w,n,true);else entry(box,n)}};
}
async function show(w,v,push){
 if(sheet.hidden)hist=[];
 try{await lane()}catch(e){v=''}
 if(LW&&v===undefined)v=find(w);
 if(push!==null)hist.push([w,v]);
 const r=v&&typeof v!=='string';
 sheet.hidden=false;document.body.classList.add('sh');
 sheet.innerHTML=`<div class="hd">${hist.length>1?`<button data-x="back" aria-label="Back">${svg(BA)}</button>`:''}<b lang="ar">${esc(bare(w))}</b><span aria-live="polite">${r?`Root <bdi lang="ar">${esc(rname(v[0]))}</bdi>`:"Lane's Lexicon"}</span><button data-x="close" aria-label="Close the lexicon">${svg(XX)}</button></div><div class="lx" tabindex="0" data-w="${esc(w)}"></div>`;
 if(!LW){$('.lx',sheet).innerHTML=`<p class="note">${T.en.fail}</p>`;return}
 return entry($('.lx',sheet),v);
}
const hideLane=()=>{sheet.hidden=true;hist=[];document.body.classList.remove('sh');document.querySelectorAll('.w.on').forEach(x=>x.classList.remove('on'))};
document.addEventListener('click',e=>{
 const x=e.target.closest('[data-x]');if(x){if(x.dataset.x==='close')hideLane();else{hist.pop();const h=hist.at(-1);show(h[0],h[1],null)}return}
 const w=e.target.closest('.w');if(!w||String(getSelection()).trim())return;
 const inn=w.closest('#sheet');if(!inn){hist=[];document.querySelectorAll('.w.on').forEach(x=>x.classList.remove('on'));w.classList.add('on')}
 show(w.textContent,undefined).then(()=>{if(inn||innerWidth>640)return;const b=w.getBoundingClientRect(),s=sheet.getBoundingClientRect().top;if(b.bottom>s-12){const by=b.bottom-s+70,l=w.closest('.leaf');(l||window).scrollBy({top:by,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}});
});
function lanePage(){
 drawNav('lane');
 main.innerHTML=banner(svg(LX),"Lane's Lexicon",'معجم لين')+`<div class="note" style="margin-top:18px"><p>Edward William Lane's Arabic-English Lexicon (1863 to 1893). Type a word from the book, or a three-letter root.</p></div>
 <form class="bar" id="lf"><input class="fld" lang="ar" style="flex:1 1 200px;width:auto;min-width:0" name="w" autocomplete="off" aria-label="Arabic word or root" placeholder="${ar()?'كلمة أو جذر':'Arabic word or root'}"><button class="btn">${ar()?'بحث':'Look up'}</button></form><div class="lx pg" id="lr" hidden style="direction:ltr;text-align:left"></div>
 <h2>${one('How to read an entry','كيف تقرأ المدخل')}</h2><div class="note" style="direction:ltr;text-align:left"><p>Lane gives every meaning he found, oldest first, so the fiqh sense can come late in the entry. For the main fiqh terms a short “In fiqh” line is added above it; that line is not Lane's. “See 1” means the first form of the verb, and the letters in brackets name his sources:</p>
 <ul class="abbr">${[['S','al-Sihah'],['K','al-Qamus'],['TA','Taj al-ʿArus'],['L','Lisan al-ʿArab'],['Msb','al-Misbah al-Munir'],['Mgh','al-Mughrib, a lexicon of fiqh terms'],['T','Tahdhib al-Lughah'],['M','al-Muhkam'],['A','Asas al-Balaghah'],['Kur','the Qurʾan'],['aor.','present tense'],['inf. n.','verbal noun (masdar)'],['pl.','plural'],['syn.','a word of the same meaning'],['q. v.','look up that word'],['voce','under the entry of'],['‡','a figurative use']].map(x=>`<li><b>${x[0]}</b> ${x[1]}</li>`).join('')}</ul></div>`;
 $('#lf').onsubmit=async e=>{e.preventDefault();const w=new FormData(e.target).get('w').trim(),b=$('#lr');if(!w)return;b.hidden=false;
  try{await lane()}catch(x){b.innerHTML=`<p class="note">${t('fail')}</p>`;return}
  const bs=base(w.replace(/\s/g,''));b.dataset.w=w;entry(b,bs.length<4&&LRB.has(bs)&&!(bare(w) in LW.w)?[LRB.get(bs),-1]:find(w.split(/\s+/)[0]))};
}
function about(){
 drawNav('about');const n=D.issues.length,e=D.issues.reduce((a,m)=>a+(m.ev||[]).length,0),hn=D.issues.filter(m=>m.h).length;
 main.innerHTML=banner(svg(INF),'About this compendium','عن هذه الموسوعة')+(ar()?'':`<div class="note"><p>It explains ${n} issues of Hanafi law from one book, the Mukhtasar of Abu al-Husayn al-Quduri (d. 428 AH), and sets the views of Abu Hanifah, Abu Yusuf and Muhammad al-Shaybani side by side. Zufar is rarely named in this book. Where al-Quduri gives one ruling without a dispute, it is shown once as the Hanafi ruling. The other tab in each chapter lists every ruling in the book's own Arabic, ${D.nr.toLocaleString('en')} in all; a program separated them, so a few may be cut short.</p>
 <p><b>The summaries were written by an AI, Claude,</b> in Arabic and English, from the linked passages. They are not al-Quduri's words and no scholar has checked them. They are study notes, not fatwas, and the view later Hanafis rely on may differ. Ask a qualified scholar before acting on a ruling or teaching it.</p>
 <p><b>The tests</b> cover all ${n} issues, and Claude wrote the questions and the wrong answers too. Results stay in the browser on the device and are not sent anywhere.</p>
 <p><b>The visitor count</b> on the home page uses GoatCounter, without cookies. Each browser is counted once. What you read or search is not sent.</p>
 <p>Al-Quduri gives almost no daleel. For ${hn} issues, the daleel, extra views and other schools are taken from al-Hidayah and link to the <a href="${HID}">al-Hidayah compendium</a>, ${e} pieces of daleel in all. A hadith quoted there is not made sound by being quoted.</p>
 <p><b>Lane's Lexicon.</b> A program chose which entry each Arabic word opens. Most matches were not checked by hand, so some words open a neighbouring entry; the list under each entry shows the rest of the root. Lane died before finishing, so his entries for the last letters, from ق on, are much shorter, and some words have none.</p>
 <p><b>The Arabic text</b> is the al-Maktabah al-Shamilah copy of the Dar al-Kutub al-ʿIlmiyyah edition (1418/1997), through the <a href="https://github.com/OpenITI">OpenITI corpus</a>, CC BY-NC-SA 4.0, for non-commercial use. ${D.nf} typing mistakes in it were corrected, against the scan or by plain sense. Page numbers are those of the printed book, and “Scanned page” opens the same page on the Internet Archive.</p>
 <p>“English translation, about p.” points to the page in the e-book of Tahir Mahmood Kiani's translation. It was matched by a program and may be a page or two out. The translation is under copyright, so none of it is copied here.</p>
 <p>The chapters on penalties, war and slavery describe classical law as the book records it.</p></div>`)+
 (st.lang==='en'?'':`<div class="note" lang="ar"><p>تشرح هذه الموسوعة ${n} مسألة من الفقه الحنفي من كتاب واحد هو مختصر أبي الحسين القدوري (ت 428هـ)، وتعرض أقوال أبي حنيفة وأبي يوسف ومحمد متجاورة، ويقل ذكر زفر في هذا الكتاب. وما ذكره القدوري دون خلاف عُرض مرة واحدة على أنه مذهب الحنفية. وفي كل كتاب تبويب آخر يجمع مسائله بلفظ المصنف، وعددها ${D.nr}، وقد فُصلت آليًّا فقد يكون بعضها ناقصًا.</p>
 <p>الخلاصات كتبها الذكاء الاصطناعي (Claude) من المواضع المحال إليها، وليست من كلام القدوري، ولم يراجعها أحد من أهل العلم. وهي للدراسة لا للفتوى، فاسأل عالمًا مؤهلًا قبل العمل بها أو تدريسها.</p>
 <p>وأسئلة الاختبارات وأجوبتها الخاطئة من كتابة الذكاء الاصطناعي أيضًا، وتبقى النتائج في المتصفح على الجهاز ولا ترسل إلى أحد.</p>
 <p>وعدد الزوار في الصفحة الرئيسية من خدمة GoatCounter دون ملفات ارتباط، ويُحسب كل متصفح مرة واحدة، ولا يُرسل ما تقرؤه أو تبحث عنه.</p>
 <p>والأدلة وأقوال المذاهب الأخرى مأخوذة من الهداية في ${hn} مسألة. وربط الكلمات بمعجم لين آلي، فقد تفتح الكلمة مدخلًا مجاورًا، ومداخل الحروف الأخيرة من القاف فما بعدها مختصرة لأن المؤلف مات قبل إتمامها.</p>
 <p>والنص من المكتبة الشاملة عن طبعة دار الكتب العلمية (1418هـ)، وصُحح فيه ${D.nf} خطأ مطبعيًّا. وأبواب الحدود والسير والرق تصف الفقه القديم كما دوّنه الكتاب.</p></div>`);
}
// the book, page by page
let back='#home',lastFocus;
async function openPage(k,s,e){
 const N=D.pg.length;if(!(k>=0&&k<N))return location.replace('#book');
 if(reader.hidden)lastFocus=document.activeElement;const want=location.hash;let pg;
 try{pg=(await get(`book/${Math.floor(k/D.chunk)}.json`))[k%D.chunk]}catch(x){pg=null}
 if(location.hash!==want)return;
 reader.hidden=false;reader.style.setProperty('--fs',st.fs||0);document.body.style.overflow='hidden';
 const p=D.pg[k];let body='',o=0;
 if(pg)body=pg.map(x=>{const hd=x[0]==='\u0001',y=hd?x.slice(1):x,a=o;o+=y.length+1;
   const q=[Math.max(0,s-a),Math.min(y.length,e-a)],h=s>=0&&q[1]>q[0]?`${esc(y.slice(0,q[0]))}<mark>${esc(y.slice(q[0],q[1]))}</mark>${esc(y.slice(q[1]))}`:esc(y);
   return hd?`<h3>${h}</h3>`:`<p>${h}</p>`}).join('');
 else body=`<p>${t('fail')}</p>`;
 reader.setAttribute('aria-label',ar()?'مختصر القدوري':'Mukhtasar al-Quduri');
 reader.innerHTML=`<header><button class="btn" data-a="close">${t('close')}</button><div class="ttl">${one('Mukhtasar al-Quduri','مختصر القدوري')}<small>${t('page')} ${p}</small></div><div class="seg"><button data-fs="-1" aria-label="${t('small')}">A−</button><button data-fs="1" aria-label="${t('big')}">A+</button></div><a class="btn" target="_blank" rel="noopener" href="${SCAN(p)}">${t('scan')}</a><a class="btn" target="_blank" rel="noopener" href="${SH(p)}">${t('sham')}</a></header>
 <div class="leaf" tabindex="0"><article lang="ar"><p class="key"><span${L()}>${t('tap')}</span></p>${body}<div class="fol">${p}</div></article></div>
 <footer><button class="btn" data-go="${k-1}" ${k?'':'disabled'}>${t('pp')}</button><form class="bar" style="margin:0"><label>${t('page')} <input name="p" inputmode="numeric" value="${p}"></label><button class="btn">${t('jump')}</button></form><button class="btn" data-go="${k+1}" ${k<N-1?'':'disabled'}>${t('np')}</button></footer>`;
 reader.querySelectorAll('article>:not(.key)').forEach(wrap);
 const leaf=$('.leaf',reader),mk=$('mark',reader);leaf.focus({preventScroll:true});if(mk)leaf.scrollTop=mk.getBoundingClientRect().top-leaf.getBoundingClientRect().top-90;
 reader.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>location.replace('#p-'+b.dataset.go));
 $('form',reader).onsubmit=e=>{e.preventDefault();const p=parseInt(new FormData(e.target).get('p').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)))||0;let z=0;D.pg.forEach((x,i)=>{if(x<=p)z=i});location.replace('#p-'+z)};
}
let shown=null;
function route(keep){
 const h=location.hash.slice(1),y=scrollY;nav.classList.remove('open');$('#shade').hidden=true;$('#menu').setAttribute('aria-expanded','false');hideLane();
 if(h.startsWith('p-')&&!keep){if(shown===null){shown=back='#book';book();wrap(main)}const a=h.split('-').slice(1).map(Number);return openPage(a[0],a.length>2?a[1]:-1,a[2]||0)}
 const was=!reader.hidden;reader.hidden=true;reader.innerHTML='';document.body.style.overflow='';
 if(was&&!keep&&location.hash===shown){lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true});return}
 if(!keep){if(run1&&run1.done&&h==='t-'+run1.key&&shown!==location.hash)run1=null;if(shown!==location.hash)tab='cmp';shown=back=location.hash||'#home'}
 if($('#q').value.trim().length>1&&keep)results($('#q').value);
 else if(h.startsWith('m-')&&M[h.slice(2)]){const m=M[h.slice(2)];drawNav(m.ch);const c=CH.find(x=>x.id===m.ch);main.innerHTML=`<div class="bar"><a class="btn" href="#c-${c.id}">${one('All of '+c.en,'جميع '+c.ar)}</a>${tools()}</div>${hint()}`+masala(m)}
 else if(h.startsWith('c-'))chapter(h.slice(2));
 else if(h.startsWith('t-'))testPage(h.slice(2));
 else ({contents,book,lane:lanePage,about,rev:revise}[h]||home)();
 wrap(main);scrollTo(0,keep?y:0);
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.l){st.lang=d.l;save();chrome();route(true)}
 else if(d.s){st.on=Object.keys(IM).filter(s=>s===d.s?!st.on.includes(s):st.on.includes(s)).join('');save();chrome();route(true)}
 else if(d.a==='close')location.hash=back;
 else if(d.a){st[d.a]=!st[d.a];if(d.a==='d'&&!st.d)opened.clear();save();route(true)}
 else if(d.tab){tab=d.tab;route(true)}
 else if(d.fs){st.fs=Math.max(-2,Math.min(5,(st.fs||0)+ +d.fs));save();reader.style.setProperty('--fs',st.fs)}
 else if(d.bab)$('#bab'+d.bab).scrollIntoView({block:'start'});
 else if(b.id==='menu'){const o=nav.classList.toggle('open');$('#shade').hidden=!o;b.setAttribute('aria-expanded',o)}
});
const shut=()=>{nav.classList.remove('open');$('#shade').hidden=true;$('#menu').setAttribute('aria-expanded','false')};
$('#shade').onclick=shut;
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!sheet.hidden)hideLane();else if(!reader.hidden)location.hash=back;else shut()}
 if(!reader.hidden&&e.key==='Tab'){const f=[...reader.querySelectorAll('button:not(:disabled),a,input,[tabindex]'),...(sheet.hidden?[]:sheet.querySelectorAll('button,summary,[tabindex]'))],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
let tm;$('#q').oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>route(true),180)};
nav.addEventListener('click',e=>{const a=e.target.closest('a');if(a){$('#q').value='';if(a.getAttribute('href')===location.hash)route()}});
main.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&!a.getAttribute('href').startsWith('#p-'))$('#q').value=''});
addEventListener('hashchange',()=>route());
chrome();
get('data.json').then(d=>{D=d;CH=d.chapters;M=Object.fromEntries(d.issues.map(x=>[x.id,x]));route();initOff();visitors()}).catch(()=>{main.innerHTML=`<p class="note">${t('fail')}</p>`});

{
  // Everything that may change later is here: links, price list, scenes and questions.
  // The message a visitor's WhatsApp opens with. Change the price here and in index.html (#price).
  const ORDER = 'Fixxxo Share 20$\n1100 جنيه مصري';
  const LINKS = {
    download: 'https://drive.google.com/drive/folders/1yKOGQNR347JGIAxy3UJVMV4KC6ubQyv8',
    whatsapp: 'https://wa.me/201124825067?text=' + encodeURIComponent(ORDER),
    feedback: {ar: "https://wa.me/201124825067?text="+encodeURIComponent("تجربتي مع Fixxxo Share كانت "), en: "https://wa.me/201124825067?text=My%20experience%20with%20Fixxxo%20Share%20was%20"},
    buy: 'https://wa.me/201124825067?text=' + encodeURIComponent(ORDER),
    reseller: 'https://wa.me/201124825067?text=' + encodeURIComponent('Hi, I want to become a Fixxxo reseller'),
    telegram: 'https://t.me/+ITNEx6EZ0lk1NDdk',
    staticip: 'static-ip/',
  };
  // Label, caption, customer's line, technician's line, next action.
  const PORT = [
    {ar:['الرسالة','العميل بيطلب مساعدة من الفني.','الموبايل بيهنّج بعد التحديث، ممكن تساعدني؟','أكيد! هبعتلك عنوان الاتصال.','ابعت الـ IP'],en:['Help','The customer asks for help.','My phone freezes after updating. Can you help?','Sure! I’ll send my address.','Send IP']},
    {right:true,ar:['العنوان','العميل يكتب العنوان في برنامج العميل ويدوس اتصال.','تمام، كتبت العنوان.','اكتب العنوان ده','وصّل USB'],en:['Address','Enter the address in the client app and press Connect.','Got it. Address entered!','Enter this address','Plug in USB']},
    {ar:['التوصيل','البرنامج بينقل اتصال الـ USB لجهاز الفني.','وصّلت الموبايل بالكمبيوتر.','ظهر عندي! سيب الكابل مكانه.','ابدأ الإصلاح'],en:['Connect','The USB connection reaches the technician’s PC.','I plugged it into my PC.','I see it! Keep it plugged in.','Start repair']},
    {right:true,ar:['الإصلاح','الفني بيستخدم أدوات الصيانة على جهازه.','تمام، هستنى.','بصلّح مشكلة التحديث دلوقتي.','خلّص الإصلاح'],en:['Repair','The technician uses local repair tools.','Okay, I’ll wait.','Fixing the update issue now.','Finish repair']},
    {right:true,ar:['التجربة','الفني أنهى الجلسة والعميل بيجرّب الموبايل.','ثانية واحدة، هجرّبه.','خلصت! افصل الكابل وجرّب.','جرّب الموبايل'],en:['Test','The session ends. The customer tests the phone.','One second, let me try.','Done! Unplug it and test.','Test phone']},
    {ar:['النجاح','الموبايل اشتغل والاتنين مبسوطين.','اشتغل من غير تهنيج! تسلم إيدك.','مبروك يا باشا!','شوف إرسال البوكس'],en:['Success','The phone works again. Two happy faces.','No more freezing! Thanks!','Glad it worked!','See a box sent']}
  ];
  // The other direction: the technician's box works at the customer's.
  const BOX = [
    {ar:['الطلب','العميل محتاج بوكس مش عنده.','محتاج البوكس بتاعك نص ساعة، ينفع؟','البوكس متوصل عندي، خد العنوان.','ابعت الـ IP'],en:['Request','The customer needs a box they do not have.','Can I use your box for half an hour?','It’s plugged in here. I’ll send my address.','Send IP']},
    {right:true,ar:['العنوان','العميل يختار «سحب بوكس» ويكتب عنوانك.','تمام، كتبته وبتصل.','اكتب العنوان ده','اسحب البوكس'],en:['Address','The customer picks “Receive a box” and enters the address.','Typed it. Connecting now.','Enter this address','Take the box']},
    {ar:['السحب','البوكس بيظهر على كمبيوتر العميل، وبينطفي عند الفني.','دوست سحب، ووصلني.','تمام، معاك 30 دقيقة.','ابدأ الشغل'],en:['Take','The box appears on the customer’s PC and is off at the technician’s.','I pressed Take. It’s here.','Great, you have 30 minutes.','Start working']},
    {ar:['الشغل','العميل شغال ببرنامج البوكس على جهازه.','شغال بيه دلوقتي.','لو الوقت قرب يخلص، دوس ⁦+15⁩','خلّص الشغل'],en:['Work','The customer runs the box’s software on their own PC.','Working with it now.','Running out of time? Press +15.','Finish']},
    {ar:['الإرجاع','العميل يدوس إرجاع، والبوكس يرجع متاح لغيره.','خلصت ورجّعت البوكس.','رجع عندي، شكرًا!','جرّب الموبايل'],en:['Return','The customer presses Return. The box is free for others.','Finished. I returned the box.','It’s back here, thanks!','Test phone']},
    {ar:['النجاح','الموبايل اشتغل، والبوكس ما اتحركش من مكانه.','الموبايل اشتغل، تسلم!','في أي وقت يا باشا!','شوف سحب البورت'],en:['Success','The phone works, and the box never left its desk.','The phone works. Thank you!','Any time!','See a port taken']}
  ];
  let mode = 'port', SCENES = PORT;
  const GETS = [['Take ports and send boxes, both included', 'سحب البورتات وإرسال البوكسات، الاتنين معاك'], ['One permanent address', 'عنوان واحد ثابت'], ['Several customers at the same time', 'أكتر من عميل في نفس الوقت'], ['Both programs, in English and Arabic', 'البرنامجين، بالعربي والإنجليزي'], ['Move to a new PC by yourself, twice a month', 'تنقل اشتراكك لكمبيوتر جديد بنفسك، مرتين في الشهر']];
  const FAQ = [
    ['Does the customer need a subscription or an API key?', 'No. The customer only opens the client program and types your address, in both directions.', 'العميل محتاج اشتراك أو API Key؟', 'لأ. العميل بيفتح برنامجه ويكتب عنوانك بس، في الاتجاهين.'],
    ['Will my service tool see the phone?', 'The phone appears in Windows as a USB device, so most tools treat it like one that is plugged in. Some tools refuse to work while a USB sharing program is running, so try yours on a test phone first.', 'الأداة اللي بشتغل بيها هتشوف الموبايل؟', 'الموبايل بيظهر في ويندوز كجهاز USB، فأغلب الأدوات بتتعامل معاه كأنه متوصل. فيه أدوات بترفض تشتغل طول ما فيه برنامج مشاركة USB مفتوح، فجرّب أداتك على موبايل تجارب الأول.'],
    ['How long can a session last?', 'The address runs for 60 minutes at a time. Press Extend 60 minutes and it goes on without cutting anyone off. A box stays with a customer for 30 minutes. The customer can fill the time up to 30 again, and you can give more. When it runs out the box comes back by itself, so add time before a flash that is still running.', 'الجلسة تفضل قد إيه؟', 'العنوان بيشتغل 60 دقيقة في المرة. دوس «مدّ 60 دقيقة» ويكمّل من غير ما يقطع على حد. البوكس بيفضل مع العميل 30 دقيقة، والعميل يقدر يرجّع الوقت لحد 30 تاني، وإنت تقدر تديله أكتر. لما الوقت يخلص البوكس بيرجع لوحده، فزوّد الوقت لو لسه فيه تفليش شغال.'],
    ['Does it depend on internet speed?', 'Yes. Everything the tool sends travels over both lines, so large files take longer than on a direct cable. Use a stable connection for flashing.', 'سرعة النت بتفرق؟', 'أيوه. كل اللي الأداة بتبعته بيعدّي على النت عند الطرفين، فالملفات الكبيرة بتاخد وقت أطول من الكابل المباشر. استخدم نت ثابت في التفليش.'],
    ['What gets installed on the PCs?', 'For taking ports, the free USBip driver. For sending boxes, the free usbipd-win. Both are built in. The customer gets the one their choice needs the first time. The program never restarts Windows by itself, and tells you if a restart is needed.', 'إيه اللي بيتثبت على الأجهزة؟', 'لسحب البورت: تعريف USBip المجاني. ولإرسال البوكس: usbipd-win المجاني. الاتنين جوه البرنامج، والعميل بيتثبت عنده اللي يخص اختياره أول مرة. البرنامج مش بيعمل ريستارت لوحده، ولو محتاجه بيقولك.'],
    ['Will my box work at the customer\'s PC?', 'Windows there sees it like a box that is plugged in, and smart card readers, which many dongles are, can be shared. The customer needs the box\'s driver and software. Some software refuses shared devices, so try yours once first, and check that your box\'s licence allows remote use.', 'البوكس بتاعي هيشتغل عند العميل؟', 'الويندوز عنده بيشوفه كأنه متوصل بجهازه، وقارئ الكروت كمان بيتشارك، ودونجلات كتير بتبقى قارئ كروت. العميل محتاج تعريف البوكس وبرنامجه عنده. فيه برامج بترفض الأجهزة المتشاركة، فجرّب البوكس مرة الأول، وراجع إن ترخيصه بيسمح باستخدامه عن بُعد.'],
    ['Can I use the box while a customer has it?', 'No. A USB device works on one PC at a time, so it is off at yours until it comes back. Press Take back to end it at any moment.', 'أقدر أستخدم البوكس وهو مع العميل؟', 'لأ. جهاز الـ USB بيشتغل على كمبيوتر واحد بس، فبيبقى مطفي عندك لحد ما يرجع. وتقدر تدوس «سحب» وترجّعه في أي لحظة.'],
    ['I used Fixxxo Share Receiver before. Do I still need it?', 'No. The client program 1.0 does both jobs. Send your customers the new one.', 'كنت بستخدم Fixxxo Share Receiver، لسه محتاجه؟', 'لأ. برنامج العميل 1.0 بيعمل الاتنين. ابعت لعملائك النسخة الجديدة.'],
    ['Can I see the customer\'s other USB devices?', 'Phones, disks and similar devices, yes. What was plugged in before the connection is under an arrow below the customer\'s name, and connects only when you pick it. The mouse, keyboard, camera, card reader and network never show up. The customer ends everything by closing the program.', 'هشوف باقي أجهزة الـ USB عند العميل؟', 'الموبايلات والهاردات واللي زيهم، أيوه. اللي كان متوصل قبل الاتصال بتلاقيه في سهم تحت اسم العميل، ومش بيتوصل غير لما تختاره. الماوس والكيبورد والكاميرا وقارئ الكروت والشبكة مش بيظهروا. والعميل ينهي كل حاجة لما يقفل البرنامج.'],
  ];

  const $ = (id) => document.getElementById(id), root = document.documentElement, story = $('story');
  const el = (tag, text) => { const e = document.createElement(tag); if (text) e.textContent = text; return e; };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = 'en', scene = 0, timer = 0, playing = !calm, seen = false;
  try { lang = localStorage.getItem('lang') || ''; } catch { lang = ''; }
  if (lang !== 'ar' && lang !== 'en') lang = navigator.language.startsWith('ar') ? 'ar' : 'en';

  for (const e of document.querySelectorAll('[data-ar]')) e.dataset.en = e.textContent;
  for (const e of document.querySelectorAll('[data-ar-alt]')) e.dataset.enAlt = e.alt;
  SCENES.forEach((_, i) => { const li = el('li'), b = el('button'); b.type = 'button'; b.append(el('b', String(i + 1)), el('span')); b.onclick = () => { manual(i); }; li.append(b); $('scenes').append(li); });
  const steps = [...$('scenes').querySelectorAll('button')];

  const viewer = $('viewer');
  let side = 'client', resume = false;
  // The program screen each side shows in each scene: nobody is connected before the phone arrives or after the session ends.
  const SCREENS = {port: [['c1','c1','c2','c3','c4','c4'], ['t0','t0','t1','t1','t0','t0']], box: [['choose','r1','r3','r3','r2','r2'], ['x0','x0','x1','x1','x0','x0']]};
  const shot = (name) => 'img/' + name + '-' + lang + '.webp';
  function renderScreens() {
    const client = shot(SCREENS[mode][0][scene]), tech = shot(SCREENS[mode][1][scene]);
    $('clientDisplay').setAttribute('href',client);
    $('techDisplay').setAttribute('href',tech);
    if (!viewer.open) return;
    $('preview').src = side === 'tech' ? tech : client;
    $('screenTitle').textContent = side === 'tech' ? (lang === 'ar' ? 'شاشة الفني' : 'Technician') : (lang === 'ar' ? 'شاشة العميل' : 'Customer');
    $('preview').alt = $('screenTitle').textContent;
    $('count').textContent = (scene+1) + ' / ' + SCENES.length;
    $('caption').textContent = SCENES[scene][lang][1];
  }
  for (const button of document.querySelectorAll('[data-view]')) {
    const display = $(button.dataset.view + 'Display');
    display.onclick = button.onclick = () => {
      side = button.dataset.view;
      resume = playing;
      playing = false;
      viewer.showModal();
      go(scene);

    };
  }
  $('prev').onclick = () => go((scene + SCENES.length - 1) % SCENES.length);
  $('next').onclick = () => go((scene + 1) % SCENES.length);
  $('closeScreen').onclick = () => viewer.close();
  viewer.onclose = () => { playing = resume; go(scene); };
  viewer.onclick = e => { if(e.target === viewer && !viewer.matches(':hover')) viewer.close(); };

  const duration = 6800;
  let remaining = duration, started = 0, stopped = false;
  function dialogue() {
    const lines = SCENES[scene][lang];
    $('tell').textContent = lines[1];
    $('act').textContent = lines[4];
    $('chat').replaceChildren();
    for (const n of [2,3]) {
      const box = el('div');
      box.className = n === 2 ? 'customer' : 'technician';
      if ((n === 3) !== !!SCENES[scene].right) box.classList.add('reply');
      box.append(el('span',lines[n]));
      if (scene === 1 && n === 3) box.append(el('bdi','198.51.100.20:32253'));
      $('chat').append(box);
    }
    $('party').replaceChildren();
    if (scene === 5) for(let i=0;i<36;i++){
      const bit = el('i');
      bit.style.cssText = 'left:'+((i*37)%100)+'%;animation-delay:'+(i%11)*.15+'s;background:'+['#ffa500','#8251fc','#07be83','#fa5587'][i%4];
      $('party').append(bit);
    }
  }
  function schedule(){
    clearTimeout(timer);
    if (playing && seen && !viewer.open) {
      started = performance.now();
      timer = setTimeout(()=>scene === SCENES.length - 1 ? turn(mode === 'port' ? 'box' : 'port') : go(scene+1),remaining);
    } else started = 0;
    story.classList.toggle('paused',!playing);
    story.classList.toggle('freeze',stopped || viewer.open || !seen);
    $('play').setAttribute('aria-label',playing ? (lang==='ar'?'إيقاف مؤقت':'Pause') : (lang==='ar'?'تشغيل':'Play'));
  }
  function hold(){
    if(started) remaining = Math.max(50,remaining-performance.now()+started);
    started = 0;
  }
  function manual(i){ playing=false; go(i); }
  function go(i){
    scene=i; remaining=duration; stopped=false;
    story.className=['s1','s2','s3','s4','finished','s5'][i]+' '+mode;
    renderScreens(); dialogue();
    steps.forEach((b,n)=>{if(n===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
    schedule();
  }
  // The two stories follow each other; the buttons above the picture pick one.
  function turn(to){
    mode = to; SCENES = to === 'port' ? PORT : BOX;
    for (const b of document.querySelectorAll('[data-mode]')) b.setAttribute('aria-pressed', b.dataset.mode === to);
    label(); go(0);
  }
  function label(){
    steps.forEach((b, i) => { b.lastChild.textContent = SCENES[i][lang][0]; });
    for (const name of new Set(SCREENS[mode].flat())) { const i = new Image(); i.src = shot(name); kept.push(i); }
  }
  for (const b of document.querySelectorAll('[data-mode]')) b.onclick = () => { playing = !calm; turn(b.dataset.mode); };
  $('act').onclick=()=>{ if(scene===5){playing=!calm;turn(mode==='port'?'box':'port');}else manual(scene+1); };
  $('play').onclick=()=>{hold(); playing=!playing; stopped=!playing; schedule();};
  const watch = new IntersectionObserver(([e])=>{
    if(e.isIntersecting===seen)return;
    hold(); seen=e.isIntersecting; schedule();
  });
  
  const kept = [];   // Loaded ahead, so a scene never starts with an empty screen.
  function speak(next) {
    document.querySelectorAll(".matrix td").forEach(cell => {const th=cell.closest("table").rows[0].cells[cell.cellIndex];cell.dataset.title=next==="ar" ? th.dataset.ar || th.textContent : th.dataset.en || th.textContent;});
    lang = next; root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    for (const e of document.querySelectorAll('[data-ar]')) e.textContent = e.dataset[lang];
    for (const e of document.querySelectorAll('[data-ar-alt]')) e.alt = lang === 'ar' ? e.dataset.arAlt : e.dataset.enAlt;
    for (const e of document.querySelectorAll('[data-shot]')) e.src = 'img/' + e.dataset.shot + '-' + lang + '.webp';
    for (const e of document.querySelectorAll('[data-link]')) { const to = LINKS[e.dataset.link]; e.href = to[lang] || to; e.target = '_blank'; e.rel = 'noopener'; }
    label();
    $('gets').replaceChildren(...GETS.map((g) => { const li = el('li'); li.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'; li.append(el('span', g[lang === 'ar' ? 1 : 0])); return li; }));
    $('questions').replaceChildren(...FAQ.map((f) => { const d = el('details'), at = lang === 'ar' ? 2 : 0; d.append(el('summary', f[at]), el('p', f[at + 1])); return d; }));
    $('lang').textContent = lang === 'ar' ? 'English' : 'العربية'; $('lang').lang = lang === 'ar' ? 'en' : 'ar'; $('menu').setAttribute('aria-label', lang === 'ar' ? 'القائمة' : 'Menu');
    renderScreens(); dialogue(); hold(); schedule();
  }
  const menu = (open) => { $('nav').classList.toggle('open', open); $('menu').setAttribute('aria-expanded', open); };
  $('menu').onclick = () => menu(!$('nav').classList.contains('open'));
  $('nav').onclick = (e) => { if (e.target.closest('a')) menu(false); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape') menu(false); });
  $('lang').onclick = () => { speak(lang === 'ar' ? 'en' : 'ar'); try { localStorage.setItem('lang', lang); } catch { /* Private window: the choice lasts for this visit. */ } };
  speak(lang); turn('port'); watch.observe($('stage'));
}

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
  const SCENES = [
    {ar:['الرسالة','العميل بيطلب مساعدة من الفني.','الموبايل بيهنّج بعد التحديث، ممكن تساعدني؟','أكيد! هبعتلك عنوان الاتصال.','ابعت الـ IP'],en:['Help','The customer asks for help.','My phone freezes after updating. Can you help?','Sure! I’ll send my address.','Send IP']},
    {right:true,ar:['العنوان','العميل يكتب العنوان في برنامج العميل ويدوس اتصال.','تمام، كتبت العنوان.','اكتب العنوان ده','وصّل USB'],en:['Address','Enter the address in the client app and press Connect.','Got it. Address entered!','Enter this address','Plug in USB']},
    {ar:['التوصيل','البرنامج بينقل اتصال الـ USB لجهاز الفني.','وصّلت الموبايل بالكمبيوتر.','ظهر عندي! سيب الكابل مكانه.','ابدأ الإصلاح'],en:['Connect','The USB connection reaches the technician’s PC.','I plugged it into my PC.','I see it! Keep it plugged in.','Start repair']},
    {right:true,ar:['الإصلاح','الفني بيستخدم أدوات الصيانة على جهازه.','تمام، هستنى.','بصلّح مشكلة التحديث دلوقتي.','خلّص الإصلاح'],en:['Repair','The technician uses local repair tools.','Okay, I’ll wait.','Fixing the update issue now.','Finish repair']},
    {right:true,ar:['التجربة','الفني أنهى الجلسة والعميل بيجرّب الموبايل.','ثانية واحدة، هجرّبه.','خلصت! افصل الكابل وجرّب.','جرّب الموبايل'],en:['Test','The session ends. The customer tests the phone.','One second, let me try.','Done! Unplug it and test.','Test phone']},
    {ar:['النجاح','الموبايل اشتغل والاتنين مبسوطين.','اشتغل من غير تهنيج! تسلم إيدك.','مبروك يا باشا!','إعادة القصة'],en:['Success','The phone works again. Two happy faces.','No more freezing! Thanks!','Glad it worked!','Replay']}
  ];
  const GETS = [['One permanent address', 'عنوان واحد ثابت'], ['Several customers at the same time', 'أكتر من عميل في نفس الوقت'], ['Both programs, in English and Arabic', 'البرنامجين، بالعربي والإنجليزي'], ['Move to a new PC by yourself, twice a month', 'تنقل اشتراكك لكمبيوتر جديد بنفسك، مرتين في الشهر']];
  const FAQ = [
    ['Does the customer need a subscription or an API key?', 'No. The customer only opens the small program and types your address.', 'العميل محتاج اشتراك أو API Key؟', 'لأ. العميل بيفتح البرنامج الصغير ويكتب عنوانك بس.'],
    ['Will my service tool see the phone?', 'The phone appears in Windows as a USB device, so most tools treat it like one that is plugged in. Some tools refuse to work while a USB sharing program is running, so try yours on a test phone first.', 'الأداة اللي بشتغل بيها هتشوف الموبايل؟', 'الموبايل بيظهر في ويندوز كجهاز USB، فأغلب الأدوات بتتعامل معاه كأنه متوصل. فيه أدوات بترفض تشتغل طول ما فيه برنامج مشاركة USB مفتوح، فجرّب أداتك على موبايل تجارب الأول.'],
    ['How long can a session last?', 'The address runs for 60 minutes at a time. Press Extend 60 minutes and it goes on without cutting anyone off.', 'الجلسة تفضل قد إيه؟', 'العنوان بيشتغل 60 دقيقة في المرة. دوس «مدّ 60 دقيقة» ويكمّل من غير ما يقطع على حد.'],
    ['Does it depend on internet speed?', 'Yes. Everything the tool sends travels over both lines, so large files take longer than on a direct cable. Use a stable connection for flashing.', 'سرعة النت بتفرق؟', 'أيوه. كل اللي الأداة بتبعته بيعدّي على النت عند الطرفين، فالملفات الكبيرة بتاخد وقت أطول من الكابل المباشر. استخدم نت ثابت في التفليش.'],
    ['What gets installed on my PC?', 'The free USBip driver, which is built in. One click installs it the first time. The program never restarts Windows by itself, and tells you if a restart is needed.', 'إيه اللي بيتثبت على جهازي؟', 'تعريف USBip المجاني، وهو موجود جوه البرنامج وبيتثبت بضغطة أول مرة. البرنامج مش بيعمل ريستارت لوحده، ولو محتاجه بيقولك.'],
    ['Can I share a device from my PC with the customer?', 'Yes, with Fixxxo Share Receiver on the customer\'s PC. The device does not work on your PC while it is shared, and the customer needs its driver. Card readers, which many dongles are, cannot be shared, and some programs refuse shared devices.', 'ينفع أشارك جهاز من عندي للعميل؟', 'أيوه، ببرنامج Fixxxo Share Receiver عند العميل. طول ما الجهاز متشارك مش هيشتغل عندك، والعميل محتاج تعريفه متثبت عنده. قارئ الكروت مش بيتشارك، ودونجلات كتير بتبقى قارئ كروت، وفيه برامج بترفض الأجهزة المتشاركة.'],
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
  const CLIENT = ['c1','c1','c2','c3','c4','c4'], TECH = ['t0','t0','t1','t1','t0','t0'];
  const shot = (name) => 'img/' + name + '-' + lang + '.webp';
  function renderScreens() {
    const client = shot(CLIENT[scene]), tech = shot(TECH[scene]);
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
      timer = setTimeout(()=>go((scene+1)%SCENES.length),remaining);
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
    story.className=['s1','s2','s3','s4','finished','s5'][i];
    renderScreens(); dialogue();
    steps.forEach((b,n)=>{if(n===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
    schedule();
  }
  $('act').onclick=()=>{ if(scene===5){playing=true;go(0);}else manual(scene+1); };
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
    steps.forEach((b, i) => { b.lastChild.textContent = SCENES[i][lang][0]; });
    $('gets').replaceChildren(...GETS.map((g) => { const li = el('li'); li.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'; li.append(el('span', g[lang === 'ar' ? 1 : 0])); return li; }));
    $('questions').replaceChildren(...FAQ.map((f) => { const d = el('details'), at = lang === 'ar' ? 2 : 0; d.append(el('summary', f[at]), el('p', f[at + 1])); return d; }));
    $('lang').textContent = lang === 'ar' ? 'English' : 'العربية'; $('lang').lang = lang === 'ar' ? 'en' : 'ar'; $('menu').setAttribute('aria-label', lang === 'ar' ? 'القائمة' : 'Menu');
    for (const name of new Set([...CLIENT, ...TECH])) { const i = new Image(); i.src = shot(name); kept.push(i); }
    renderScreens(); dialogue(); hold(); schedule();
  }
  const menu = (open) => { $('nav').classList.toggle('open', open); $('menu').setAttribute('aria-expanded', open); };
  $('menu').onclick = () => menu(!$('nav').classList.contains('open'));
  $('nav').onclick = (e) => { if (e.target.closest('a')) menu(false); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape') menu(false); });
  $('lang').onclick = () => { speak(lang === 'ar' ? 'en' : 'ar'); try { localStorage.setItem('lang', lang); } catch { /* Private window: the choice lasts for this visit. */ } };
  speak(lang); go(0); watch.observe($('stage'));
}

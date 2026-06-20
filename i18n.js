const languages = {
  zh: {
    title: "张世源 | 个人主页", description: "张世源的个人主页：在日本从事半导体测试，热爱足球、健身、摄影与旅行。",
    nav: ["关于", "经历", "联系"], chat: "一起聊聊", available: "Working in Japan", location: "河南郑州",
    hero: ['你好，我是<br><span class="accent-word">张世源</span>。', "目前在日本从事半导体测试工作。保持学习，认真生活，也持续探索职业与人生的更多可能。", "了解我的经历", "更多关于我", "向下探索"],
    marquee: ["半导体测试", "足球", "摄影", "旅行"], sections: ["关于我", "我的关键词", "摄影作品", "足球教练之路", "资质与兴趣"],
    about: ['脚踏实地工作，<br>也对未来<span>保持开放。</span>', "我出生于 2000 年 1 月，2026 年 4 月毕业后开始在日本工作，目前从事半导体测试。未来无论留在日本、回国发展，还是进入外企，我都希望持续积累专业能力与国际化经验。", "工作之外，我喜欢健身、足球、摄影和旅行。我持有 JFA C级足球教练证，也希望用运动与镜头记录更多真实、有趣的时刻。", "联系我"],
    stats: ["职业生涯起点", "JFA 足球教练证", "日本语能力考试", "IT Passport"], filters: ["全部", "职业", "生活"],
    projects: [["半导体测试", "日本 · 职业起点 · 2026"], ["足球与执教", "JFA C级足球教练资格"], ["摄影与旅行", "观察世界 · 记录生活"], ["AI 与编程", "持续学习 · 探索应用"]],
    photography: ['在快门落下之前，<br><span>先认真看见。</span>', ["01 / 飞翔", "02 / 江之岛", "03 / 樱花", "04 / 春日"], ["蓝天下飞翔的鸟", "雨天江之岛的海岸与鸟", "树干之间的樱花", "柔光中的春日花朵"]],
    gallery: ['从热爱足球，<br>到学习如何<span>带好一支球队。</span>', "2025 年完成 JFA 公认 C级教练养成讲习会。训练、交流与团队协作，让足球成为我持续学习和连接他人的方式。", ["训练与实践", "JFA 公认 C级教练修了证", "课程伙伴", "因足球而相遇"], "在 Instagram 查看更多摄影作品", ["JFA足球教练课程训练合影", "张世源的JFA公认C级教练修了证", "足球教练课程成员交流合影", "足球教练课程成员合影"]],
    services: [["职业与学习", "从半导体测试开始积累工程经验，持续关注技术、品质与国际化职业发展。"], ["足球与健身", "持有 JFA C级足球教练证，在训练、团队协作与运动中保持专注和行动力。"], ["摄影与旅行", "喜欢走进不同的城市与风景，用镜头记录旅途、生活和人与人之间的瞬间。"], ["AI 与编程", "关注人工智能与编程工具，在持续学习中探索它们解决实际问题和提升效率的可能。"]],
    phone: ["去旅行", "探索少有人知的远方"], idea: "欢迎访问我的主页", contact: '很高兴认识你，<br><span>期待与你交流。</span>', footer: "© 2026 张世源. 保持学习，认真生活。",
    aria: ["返回首页", "主导航", "语言选择", "抽象个人头像插画", "项目筛选", "返回顶部"]
  },
  ja: {
    title: "張世源 | パーソナルサイト", description: "日本で半導体テストに携わる張世源のパーソナルサイト。サッカー、筋力トレーニング、写真、旅行が好きです。",
    nav: ["私について", "経験", "お問い合わせ"], chat: "話してみる", available: "日本で勤務中", location: "中国・河南省鄭州市",
    hero: ['はじめまして、<br><span class="accent-word">張世源</span>です。', "現在、日本で半導体テストの仕事に携わっています。学び続け、日々を大切にしながら、仕事と人生の新しい可能性を探しています。", "経験を見る", "私について詳しく", "スクロールして見る"],
    marquee: ["半導体テスト", "サッカー", "写真", "旅行"], sections: ["私について", "私を表すキーワード", "写真作品", "サッカー指導への道", "資格と興味"],
    about: ['着実に仕事に取り組み、<br>未来の可能性に<span>心を開く。</span>', "2000年1月生まれ。2026年4月に卒業し、日本で社会人生活をスタートしました。現在は半導体テストに携わっています。日本での継続勤務、中国への帰国、外資系企業への挑戦など、どの道でも専門性と国際的な経験を積み続けたいと考えています。", "仕事以外では、筋力トレーニング、サッカー、写真、旅行が好きです。JFA公認C級コーチ資格を保有し、スポーツと写真を通じて日々の印象的な瞬間を記録しています。", "お問い合わせ"],
    stats: ["社会人生活のスタート", "JFA公認サッカーC級コーチ", "日本語能力試験", "ITパスポート"], filters: ["すべて", "キャリア", "ライフ"],
    projects: [["半導体テスト", "日本 · キャリアスタート · 2026"], ["サッカーと指導", "JFA公認C級コーチ資格"], ["写真と旅行", "世界を見つめ · 日々を記録する"], ["AI・プログラミング", "学び続ける · 活用を探る"]],
    photography: ['シャッターを切る前に、<br><span>まず、よく見る。</span>', ["01 / 飛翔", "02 / 江ノ島", "03 / 桜", "04 / 春"], ["青空を飛ぶ鳥", "雨の日の江ノ島の海岸と鳥", "木の幹の間から見える桜", "柔らかな光に包まれた春の花"]],
    gallery: ['サッカーへの情熱から、<br><span>チームを導く学び</span>へ。', "2025年にJFA公認C級コーチ養成講習会を修了しました。トレーニング、対話、チームワークを通じて、サッカーは学び続け、人とつながる大切な場になっています。", ["トレーニングと実践", "JFA公認C級コーチ修了証", "講習会の仲間", "サッカーがつないだ出会い"], "Instagramでもっと写真作品を見る", ["JFAサッカー指導者講習会の集合写真", "張世源のJFA公認C級コーチ修了証", "サッカー指導者講習会メンバーとの交流", "サッカー指導者講習会メンバーの集合写真"]],
    services: [["仕事と学び", "半導体テストからエンジニアとしての経験を積み、技術、品質、国際的なキャリアについて学び続けています。"], ["サッカーとトレーニング", "JFA公認C級コーチ資格を持ち、トレーニングやチームワークを通じて集中力と行動力を磨いています。"], ["写真と旅行", "さまざまな街や風景を訪れ、旅や暮らし、人と人との間に生まれる瞬間を写真に残すことが好きです。"], ["AI・プログラミング", "AIとプログラミングツールに関心を持ち、実際の課題解決や効率向上につながる活用方法を学び続けています。"]],
    phone: ["旅に出よう", "まだ知られていない場所へ"], idea: "ご訪問ありがとうございます", contact: 'お会いできて嬉しいです。<br><span>ぜひお話ししましょう。</span>', footer: "© 2026 張世源. 学び続け、毎日を大切に。",
    aria: ["ホームへ戻る", "メインナビゲーション", "言語を選択", "人物を表現した抽象イラスト", "制作実績を絞り込む", "ページ上部へ戻る"]
  },
  en: {
    title: "ZHANG SHIYUAN | Personal Website", description: "The personal website of Zhang Shiyuan, a semiconductor test professional in Japan who enjoys football, fitness, photography, and travel.",
    nav: ["About", "Experience", "Contact"], chat: "Let's talk", available: "Working in Japan", location: "Zhengzhou, China",
    hero: ['Hi, I’m<br><span class="accent-word">ZHANG SHIYUAN</span>.', "I currently work in semiconductor testing in Japan. I keep learning, live with intention, and stay open to new possibilities in both my career and life.", "Explore my experience", "More about me", "Scroll to explore"],
    marquee: ["Semiconductor Testing", "Football", "Photography", "Travel"], sections: ["About me", "What defines me", "Photography", "My coaching journey", "Qualifications & interests"],
    about: ['Building my career with focus,<br>while staying <span>open to the future.</span>', "Born in January 2000, I graduated in April 2026 and began my career in Japan, where I now work in semiconductor testing. Whether I remain in Japan, return to China, or join a global company, I aim to keep building technical expertise and international experience.", "Outside work, I enjoy fitness, football, photography, and travel. I hold a JFA C-Level Football Coach licence and enjoy capturing meaningful moments through both sport and photography.", "Contact me"],
    stats: ["career starting point", "JFA C-Level Coach", "Japanese proficiency", "IT Passport"], filters: ["All", "Career", "Life"],
    projects: [["Semiconductor Testing", "Japan · Career Start · 2026"], ["Football & Coaching", "JFA C-Level Coach Licence"], ["Photography & Travel", "See the world · Capture the moment"], ["AI & Programming", "Keep learning · Explore applications"]],
    photography: ['Before pressing the shutter,<br><span>take the time to see.</span>', ["01 / Flight", "02 / Enoshima", "03 / Sakura", "04 / Spring"], ["A bird flying across a blue sky", "The coast and a bird on a rainy day in Enoshima", "Cherry blossoms framed by tree trunks", "Spring blossoms in soft light"]],
    gallery: ['From loving the game<br>to learning how to <span>lead a team.</span>', "I completed the JFA C-Level Coach training course in 2025. Through practice, dialogue, and teamwork, football has become a way for me to keep learning and connecting with people.", ["Training & practice", "JFA C-Level Coach certificate", "Course teammates", "Connected through football"], "View more photography on Instagram", ["Group photo at a JFA football coaching course", "Zhang Shiyuan's JFA C-Level Coach certificate", "Football coaching course members gathering", "Group photo with football coaching course members"]],
    services: [["Career & Learning", "I am building my engineering experience in semiconductor testing while learning about technology, quality, and international career development."], ["Football & Fitness", "As a JFA C-Level qualified coach, I develop focus and initiative through training, coaching, and teamwork."], ["Photography & Travel", "I enjoy discovering new cities and landscapes, capturing moments from journeys, everyday life, and human connection."], ["AI & Programming", "I am exploring AI and programming tools, with a focus on practical problem-solving and improving everyday efficiency."]],
    phone: ["Go explore", "Discover places beyond the usual map"], idea: "Welcome to my website", contact: 'It’s great to meet you.<br><span>Let’s stay in touch.</span>', footer: "© 2026 ZHANG SHIYUAN. Keep learning, live fully.",
    aria: ["Back to home", "Main navigation", "Choose language", "Abstract portrait illustration", "Filter projects", "Back to top"]
  }
};

function fill(selector, values, html = false) {
  document.querySelectorAll(selector).forEach((el, index) => {
    if (values[index] !== undefined) el[html ? "innerHTML" : "textContent"] = values[index];
  });
}

function switchLanguage(lang) {
  const t = languages[lang] || languages.zh;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
  document.title = t.title;
  document.querySelector('meta[name="description"]').content = t.description;
  fill("nav a", t.nav);
  document.querySelector(".header-cta").innerHTML = `${t.chat} <span>↗</span>`;
  document.querySelector(".hero .eyebrow").innerHTML = `<span class="status-dot"></span> ${t.available}`;
  document.querySelector(".card-location").innerHTML = `<span>⌖</span> ${t.location}`;
  document.querySelector("h1").innerHTML = t.hero[0];
  document.querySelector(".hero-intro").textContent = t.hero[1];
  document.querySelector(".hero-actions .button").innerHTML = `${t.hero[2]} <span>↓</span>`;
  document.querySelector(".hero-actions .text-link").innerHTML = `${t.hero[3]} <span>↗</span>`;
  document.querySelector(".hero-foot > span").textContent = t.hero[4];
  fill(".marquee-track span", [...t.marquee, ...t.marquee]);
  document.querySelectorAll(".section-label").forEach((el, i) => el.innerHTML = `<span>0${i + 1}</span> ${t.sections[i]}`);
  document.querySelector(".about h2").innerHTML = t.about[0];
  fill(".about-copy p", t.about.slice(1, 3));
  document.querySelector(".about-copy .text-link").innerHTML = `${t.about[3]} <span>↗</span>`;
  fill(".stats p", t.stats); fill(".filters button", t.filters); fill(".phone b, .phone small", t.phone);
  document.querySelectorAll(".project").forEach((el, i) => { el.querySelector("h3").textContent = t.projects[i][0]; el.querySelector(".project-meta p").textContent = t.projects[i][1]; el.querySelector("a").setAttribute("aria-label", t.projects[i][0]); });
  document.querySelector(".photo-heading h2").innerHTML = t.photography[0];
  fill(".journal-shot span", t.photography[1]);
  document.querySelectorAll(".journal-shot img").forEach((image, i) => image.alt = t.photography[2][i]);
  document.querySelector(".gallery-heading h2").innerHTML = t.gallery[0];
  document.querySelector(".gallery-heading p").textContent = t.gallery[1];
  fill(".football-photo figcaption", t.gallery[2].map((caption, i) => `<span>0${i + 1}</span> ${caption}`), true);
  document.querySelector(".instagram-card p").textContent = t.gallery[3];
  document.querySelectorAll(".football-photo img").forEach((image, i) => image.alt = t.gallery[4][i]);
  document.querySelectorAll(".service-row").forEach((el, i) => { el.querySelector("h3").textContent = t.services[i][0]; el.querySelector("p").textContent = t.services[i][1]; });
  document.querySelector(".contact .eyebrow").innerHTML = `<span class="status-dot"></span> ${t.idea}`;
  document.querySelector(".contact h2").innerHTML = t.contact;
  document.querySelector("footer p").textContent = t.footer;
  [".logo", "nav", ".language-switcher", ".hero-visual", ".filters", "#backToTop"].forEach((selector, i) => document.querySelector(selector).setAttribute("aria-label", t.aria[i]));
  document.querySelectorAll(".language-switcher button").forEach(button => { const active = button.dataset.lang === lang; button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active)); });
  localStorage.setItem("portfolio-language", lang);
}

const savedLang = localStorage.getItem("portfolio-language");
const browserLang = navigator.language.toLowerCase();
switchLanguage(savedLang || (browserLang.startsWith("ja") ? "ja" : browserLang.startsWith("en") ? "en" : "zh"));
document.querySelectorAll(".language-switcher button").forEach(button => button.addEventListener("click", () => switchLanguage(button.dataset.lang)));

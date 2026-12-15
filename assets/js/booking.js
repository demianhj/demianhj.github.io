/* ---------- 1. 语言切换 ---------- */
const STR = {
  zh: {
    title: "预约 · Book a meeting",
    role: "选择会议时长与时段 · 在线",
    intro: "先选择会议时长（15 或 30 分钟），再挑一个对你方便的时段。下面的日历会实时显示我的空闲时间，确认后你会收到带视频链接的日历邀请。",
    foot: "空闲时间由 Google 日历实时同步",
    back: "← 返回主页"
  },
  en: {
    title: "Book a meeting",
    role: "Pick duration & time · Online",
    intro: "Choose a meeting length (15 or 30 min), then pick a time that works for you. The calendar below shows my live availability. You'll get a calendar invite with a video link once confirmed.",
    foot: "Availability synced live from Google Calendar",
    back: "← Back to homepage"
  }
};

function setLang(lang) {
  lang = Object.hasOwn(STR, lang) ? lang : "zh";
  const s = STR[lang];
  document.documentElement.lang = lang === "zh" ? "zh" : "en";
  document.title = s.title;
  document.getElementById("t-role").textContent = s.role;
  document.getElementById("t-intro").textContent = s.intro;
  document.getElementById("t-foot").textContent = s.foot;
  document.getElementById("t-back").textContent = s.back;
  for (const button of document.querySelectorAll("[data-lang]")) {
    const active = button.dataset.lang === lang;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  }
  try {
    localStorage.setItem("bookingLang", lang);
  } catch {
    // Language switching also works when browser storage is unavailable.
  }
}

/* ---------- 2. Cal.com 内嵌 ---------- */
/* 官方 embed 脚本 */
(function (C, A, L) {
  let p = function (a, ar) { a.q.push(ar); };
  let d = C.document;
  C.Cal = C.Cal || function () {
    let cal = C.Cal; let ar = arguments;
    if (!cal.loaded) {
      cal.ns = {}; cal.q = cal.q || [];
      d.head.appendChild(d.createElement("script")).src = A;
      cal.loaded = true;
    }
    if (ar[0] === L) {
      const api = function () { p(api, arguments); };
      const namespace = ar[1];
      api.q = api.q || [];
      if (typeof namespace === "string") {
        cal.ns[namespace] = cal.ns[namespace] || api;
        p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]);
      } else p(cal, ar);
      return;
    }
    p(cal, ar);
  };
})(window, "https://app.cal.com/embed/embed.js", "init");

Cal("init", { origin: "https://cal.com" });

/* 指向整个用户主页（不带会议类型），访客可自由选择时长 */
const CAL_LINK = "junwen-h-y39uce";

let savedLang = "zh";
try {
  savedLang = localStorage.getItem("bookingLang") || "zh";
} catch {
  // Keep the default when browser storage is unavailable.
}

for (const button of document.querySelectorAll("[data-lang]")) {
  button.addEventListener("click", () => setLang(button.dataset.lang));
}

/* 不指定 timeZone —— Cal.com 会自动按访客所在地设默认时区，
   访客也可用日历内置的时区下拉框自行更改 */
Cal("inline", {
  elementOrSelector: "#my-cal-inline",
  calLink: CAL_LINK,
  layout: "month_view",
  config: {
    theme: "light",
    layout: "month_view"
  }
});

Cal("ui", {
  hideEventTypeDetails: false,
  layout: "month_view"
});

setLang(savedLang);

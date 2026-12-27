(function () {
  "use strict";
  var hdr = document.getElementById("hdr");
  if (hdr) {
    var onScroll = function () {
      hdr.classList.toggle("scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }
  document.querySelectorAll(".faq-trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      if (!item) return;
      var open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  var textEls = document.querySelectorAll("[data-i18n]");
  var htmlEls = document.querySelectorAll("[data-i18n-html]");
  var EN_TEXT = {};
  var EN_HTML = {};

  textEls.forEach(function (el) {
    var k = el.getAttribute("data-i18n");
    if (!(k in EN_TEXT)) EN_TEXT[k] = el.textContent;
  });
  htmlEls.forEach(function (el) {
    var k = el.getAttribute("data-i18n-html");
    if (!(k in EN_HTML)) EN_HTML[k] = el.innerHTML;
  });

  var RU = {
    "nav.features": "Модули",
    "nav.faq": "Вопросы",
    "nav.api": "Lua API",
    "cta.get": "Скачать",
    "cta.explore": "Модули",

    "hero.sub": "Бесплатное опенсорс мод-меню на базе Geode SDK: 40+ функций, TAS-бот и открытый LuaJIT API",

    "features.tag": "Модули",
    "card.fx.t": "Игровой набор",
    "card.fx.d": "40+ модулей для практики, редактора и прохождений — хитбоксы, байпасы, StartPos и косметика.",
    "card.bot.t": "Macrobot",
    "card.bot.d": "Покадровый TAS-бот. Записывай, воспроизводи и выверяй ввод с точностью до одного кадра.",
    "card.lua.t": "Lua API",
    "card.lua.d": "Изолированный LuaJIT для создания собственных модулей и запуска скриптов сообщества.",

    "faq.tag": "Вопросы",
    "faq.title": "Частые вопросы",
    "faq.q1": "Как установить мод через Geode?",
    "faq.a1": "Откройте Geometry Dash, перейдите в меню Geode, нажмите Download, найдите Neverhook в поиске и нажмите Install. После установки перезапустите игру.",
    "faq.q2": "Мод бесплатный?",
    "faq.q3": "Игра вылетает после установки, что делать?",
    "faq.a3": "Убедитесь, что установлены последние версии Geometry Dash и Geode. Если вылеты продолжаются, отключите другие моды для проверки конфликтов или напишите на Discord-сервер разработчика.",
    "faq.q4": "Где найти сохранённые макросы и повторы?",
    "faq.q5": "Как добавить горячие клавиши?",
    "faq.a5": "В меню мода найдите нужную функцию и нажмите по ней правой кнопкой мыши или используйте кнопку настроек рядом, чтобы назначить клавишу.",

    "footer.note": "Независимое мод-меню на Geode. Не связано с RobTop Games."
  };

  var RU_HTML = {
    "hero.title": "Полный контроль<br /><span>над Geometry Dash</span>",
    "features.title": "Для игры, записи <span>и своих скриптов</span>",
    "faq.sub": "Столкнулись с вылетом или конфликтом? Зайдите в <a href=\"https://discord.gg/VYVAVB2pT9\" target=\"_blank\" rel=\"noopener\">Discord</a> и откройте тему в канале для баг-репортов или создайте Issue на <a href=\"https://github.com/DeMaxi1337/Neverhook/issues\" target=\"_blank\" rel=\"noopener\">GitHub</a>.<br /><br />Опытным разработчикам всегда рады в Pull Request на <a href=\"https://github.com/DeMaxi1337/Neverhook\" target=\"_blank\" rel=\"noopener\">GitHub</a>.",
    "faq.a2": "Да, Neverhook полностью бесплатен, имеет открытый исходный код и всегда будет оставаться таким. Все функции модификации доступны каждому пользователю без платных подписок, премиум-версий и скрытых ограничений. Мы придерживаемся принципов открытости и доступности программного обеспечения. Каждый может ознакомиться с исходным кодом, предложить улучшения или внести свой вклад в развитие проекта. Если вы хотите поддержать разработку, оказать добровольную финансовую поддержку можно на <a href=\"https://boosty.to/demaxi1337\" target=\"_blank\" rel=\"noopener\">Boosty</a>.",
    "faq.a4": "Макросы и данные сохраняются в <code>geode/mods/</code> или в папке мода внутри каталога сохранений Geometry Dash (<code>%localappdata%\\GeometryDash</code> на Windows).",
    "faq.a5": "В меню мода найдите нужную функцию и нажмите по ней правой кнопкой мыши или используйте кнопку настроек рядом, чтобы назначить клавишу."
  };

  var langSwitch = document.getElementById("lang-switch");

  function applyLang(lang) {
    var ru = lang === "ru";
    document.documentElement.setAttribute("lang", lang);
    textEls.forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      el.textContent = ru && RU[k] != null ? RU[k] : EN_TEXT[k];
    });
    htmlEls.forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      el.innerHTML = ru && RU_HTML[k] != null ? RU_HTML[k] : EN_HTML[k];
    });
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-lang") === lang);
    });
    if (langSwitch) langSwitch.setAttribute("data-active", lang);
    try {
      localStorage.setItem("nh-lang", lang);
    } catch (e) {}
  }

  if (langSwitch) {
    var clearPress = function () { langSwitch.classList.remove("is-pressing"); };
    langSwitch.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      langSwitch.classList.add("is-pressing");
    });
    window.addEventListener("pointerup", clearPress);
    window.addEventListener("pointercancel", clearPress);
    window.addEventListener("blur", clearPress);
  }

  document.querySelectorAll(".lang-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      applyLang(b.getAttribute("data-lang"));
    });
  });

  var saved = "en";
  try {
    saved = localStorage.getItem("nh-lang") || "en";
  } catch (e) {}
  applyLang(saved);
})();

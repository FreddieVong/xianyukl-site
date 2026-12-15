/* Chinese New Year 2027 look. Loaded by the small script at the top of the page only from 20 Jan to 21 Feb 2027, 6am KL time.
   Both words and look follow the date: closed Fri 5 to Sun 7 Feb, open again Mon 8 Feb.
   Preview any time: ?look=cny, or ?look=cny&day=2027-02-06 for one day. Safe to delete after 21 Feb 2027.
   Pictures: Microsoft Fluent Emoji (MIT, see LICENSE-fluent-emoji.txt). */
(function () {
  var H = document.documentElement, slot = document.getElementById("ny");
  if (!slot || slot.firstChild) return;
  var P = "/assets/holiday/";

  // A night runs past midnight, so the day changes at 6am KL time.
  var day = new Date(Date.now() + 2 * 36e5).toISOString().slice(0, 10), q = /[?&]day=(2027-\d\d-\d\d)/.exec(location.search);
  if (H.getAttribute("data-look") === "cny") day = q ? q[1] : "2027-01-22";
  var left = Math.round((Date.parse("2027-02-04") - Date.parse(day)) / 864e5) + 1; // nights still open before the break, tonight included
  var nap = day >= "2027-02-05" && day < "2027-02-08";

  var zhOnly = slot.getAttribute("data-lang") === "zh";
  function two(en, zh) { return zhOnly ? zh : '<span class="i-en">' + en + '</span><span class="i-zh" lang="zh">' + zh + "</span>"; }
  var line = day >= "2027-02-09" ? two("We’re open again!", "照常营业，欢迎回来！")
    : day === "2027-02-08" ? two("Open again tonight from 5pm", "今晚5点起，照常营业！")
    : nap ? two("We’re resting. Back on 8 Feb.", "休息中，初三（8日）见！")
    : left === 1 ? two("Last night before our break", "今晚是休息前最后一晚")
    : left <= 5 ? two("Last " + left + " nights before our break", "休息前，最后 " + left + " 晚")
    : two("Closed 5 to 7 Feb. Back on 8 Feb.", "2月5至7日休息，初三见！");
  var hi = two("Happy Chinese <br>New Year", "新年快乐");

  var css = document.createElement("style");
  css.textContent =
    ".ny,.ny *{box-sizing:border-box}.ny{position:relative;overflow:hidden;text-align:center}.ny p{margin:0}.ny img{display:block;width:100%;height:auto}" +
    ".ny .hi{font-weight:700;letter-spacing:-.01em}.ny .pill{display:inline-flex;align-items:center;border-radius:999px;font-weight:600;font-size:15px;line-height:1.3}" +
    ".ny.wait .mv{animation-play-state:paused}.ny.off *{animation-play-state:paused}" +
    ".ny{--w:1.9s;--n:5;height:276px;background:#d42a0c;color:#fff}" +
    ".ny .str{position:absolute;left:0;top:0;width:100%;height:64px}" +
    ".ny .lt{transform-box:fill-box;transform-origin:50% 0;animation:ny-sway 4.5s ease-in-out var(--d) infinite alternate}" +
    ".ny .hi{position:relative;z-index:2;padding-top:66px;font-size:30px;line-height:1.12}.ny.zh .hi{font-size:36px;letter-spacing:.02em}" +
    ".ny .pill{position:relative;z-index:2;min-height:40px;margin-top:12px;padding:6px 18px;background:#fff;color:var(--ink,#1f1714)}" +
    ".ny .hill{position:absolute;left:0;bottom:-1px;width:100%;height:44px;z-index:3}" +
    ".ny .pt{position:absolute;top:-24px;z-index:1;animation:ny-fall linear infinite}" +
    ".ny .sheep{position:absolute;bottom:19px;z-index:4;animation:ny-walk var(--w) linear var(--d) both}" +
    ".ny .sheep i{display:block;transform-origin:50% 100%;animation:ny-hop .38s ease-in-out var(--d) var(--n) both,ny-rest 7s ease-in-out calc(var(--d) + 3.4s) infinite}" +
    ".ny .sheep i img{filter:drop-shadow(0 3px 3px rgba(60,10,10,.16))}" +
    ".ny .s1{left:22px;width:62px;--d:0s}.ny .s2{left:92px;width:56px;--d:.18s}.ny .s3{left:156px;width:38px;--d:.42s}" +
    ".ny .z{position:absolute;right:-6%;top:-19%;width:34%!important;filter:brightness(0) invert(1);animation:ny-z 3.2s ease-in-out infinite}.ny .s2 .z{animation-delay:-1.2s}.ny .s3 .z{animation-delay:-2.1s}" +
    ".ny.nap .sheep,.ny.nap .sheep i{animation:none}" +
    "@media(min-width:760px){.ny{--w:2.66s;--n:7;height:310px}.ny .hi{font-size:46px;padding-top:74px}.ny.zh .hi{font-size:54px}.ny .hi br{display:none}.ny .pill{font-size:17px}" +
      ".ny .s1{left:calc(50% - 330px);width:86px}.ny .s2{left:calc(50% - 236px);width:78px}.ny .s3{left:calc(50% - 150px);width:54px}}" +
    "@keyframes ny-sway{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}" +
    "@keyframes ny-fall{from{transform:translate3d(0,0,0) rotate(0)}to{transform:translate3d(var(--x),350px,0) rotate(220deg)}}" +
    "@keyframes ny-walk{from{transform:translateX(100vw)}to{transform:none}}" +
    "@keyframes ny-hop{0%,100%{transform:none}45%{transform:translateY(-9px) rotate(-3deg)}}" +
    "@keyframes ny-rest{0%,86%,100%{transform:none}90%{transform:translateY(-11px) rotate(-3deg)}94%{transform:none}97%{transform:translateY(-5px)}}" +
    "@keyframes ny-z{0%{opacity:0;transform:translate(-4px,8px) scale(.7)}35%,70%{opacity:1}100%{opacity:0;transform:translate(5px,-7px) scale(1.05)}}" +
    "@media(prefers-reduced-motion:reduce){.ny *{animation:none!important}.ny .pt{display:none}}" +
    "html.cny .btn:not(.btn-line),html.cny a.cta{background:#d42a0c}html.cny .sec-label::before{background:#d42a0c}html.cny .xmas-bar{display:none}";
  document.head.appendChild(css);

  // A string of lanterns that fits the screen.
  function lanterns(W) {
    var gap = W >= 760 ? 120 : 78, n = Math.ceil(W / gap), s = '<svg class="str" viewBox="0 0 ' + W + ' 64" focusable="false">', p = "M0 4", i;
    for (i = 0; i < n; i++) p += "Q" + (i * gap + gap / 2) + " 24 " + (i + 1) * gap + " 4";
    s += '<path d="' + p + '" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>';
    for (i = 0; i < n; i++) s += '<g transform="translate(' + (i * gap + gap / 2) + " 14) scale(" + (i % 2 ? .82 : 1) + ')"><g class="lt" style="--d:-' + (i * .9 % 4).toFixed(1) + 's"><path d="M0 0v6" stroke="#fff" stroke-opacity=".7" stroke-width="1.5"/><rect x="-6" y="5" width="12" height="4" rx="1.5" fill="#fff"/><ellipse cy="20" rx="16" ry="12.5" fill="#ff5a4f"/><path d="M-6.5 8.7Q-11 20 -6.5 31.3M6.5 8.7Q11 20 6.5 31.3M0 8V32" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.3"/><rect x="-6" y="31" width="12" height="4" rx="1.5" fill="#fff"/><path d="M-3 35v8M0 35v10M3 35v8" stroke="#fff" stroke-opacity=".85" stroke-width="1.4" stroke-linecap="round"/></g></g>';
    return s + "</svg>";
  }
  function sheep(n, pic) { return '<div class="sheep mv s' + n + '"><i class="mv"><img alt="" src="' + P + pic + '.webp"></i>' + (nap ? '<img class="z" alt="" src="' + P + 'zzz.webp">' : "") + "</div>"; }
  var petals = "", i, size;
  for (i = 0; i < (innerWidth >= 760 ? 16 : 9); i++) {
    size = 11 + i * 7 % 12;
    petals += '<div class="pt" style="left:' + (i * 37 + 9) % 100 + "%;width:" + size + "px;--x:" + (i % 2 ? 1 : -1) * (14 + i * 5 % 30) + "px;animation-duration:" + (8 + i * 1.3 % 6).toFixed(1) + "s;animation-delay:-" + (i * 2.1).toFixed(1) + 's"><img alt="" src="' + P + 'cherry-blossom.webp"></div>';
  }
  var band = document.createElement("section");
  band.className = "ny wait" + (nap ? " nap" : "");
  band.setAttribute("aria-label", zhOnly ? "新年快乐" : "Happy Chinese New Year");
  band.innerHTML = '<div class="lts" aria-hidden="true"></div><div aria-hidden="true">' + petals + '</div><p class="hi">' + hi + '</p><p class="pill">' + line + "</p>" +
    '<div aria-hidden="true"><svg class="hill" viewBox="0 0 390 44" preserveAspectRatio="none" focusable="false"><path d="M0 30Q60 8 140 20T290 18T390 12V44H0Z" fill="#fff"/></svg>' + sheep(1, "ram") + sheep(2, "ewe") + sheep(3, "ewe") + "</div>";
  function lang() { band.classList.toggle("zh", zhOnly || H.classList.contains("zh")); }
  lang(); if (window.MutationObserver) new MutationObserver(lang).observe(H, { attributes: true, attributeFilter: ["class"] });
  slot.appendChild(band); slot.style.minHeight = slot.style.background = "";
  var drawn = 0;
  function string() { var W = band.clientWidth; if (W && W !== drawn) { drawn = W; band.querySelector(".lts").innerHTML = lanterns(W); } }
  string(); addEventListener("resize", string);

  // Text shows at once. The pictures start moving together once they have arrived.
  function start() { band.classList.remove("wait"); }
  var left2 = 0; [].forEach.call(band.querySelectorAll("img"), function (i) { if (!i.complete) { left2++; i.onload = i.onerror = function () { if (!--left2) start(); }; } });
  if (!left2) start(); else setTimeout(start, 2000);
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { band.classList.toggle("off", !e[0].isIntersecting); }).observe(band);
})();

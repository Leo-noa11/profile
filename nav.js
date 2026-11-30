// 全ページ共通のナビゲーション。リンクを変えたいときはここだけ直す。
(() => {
  const LINKS = [
    ["index.html", "home"],
    ["games.html", "games &amp; tournaments"],
    ["streamers.html", "streamers &amp; pros"],
    ["artists.html", "artists &amp; creators"],
    ["about.html", "about me"],
  ];

  const nav = document.getElementById("site-nav");
  if (!nav) return;

  nav.innerHTML = `
    <div class="logo-area">
      <img src="aikon.png" alt="Leo Logo" class="nav-icon">
      <span class="logo-text">LEO</span>
    </div>
    <ul>
      ${LINKS.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("")}
    </ul>
  `;
})();

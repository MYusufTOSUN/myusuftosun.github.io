/* Dil değiştirme.
 *
 * İki dil de sayfada duruyor; CSS biri hariç hepsini gizliyor. Böylece geçiş
 * anında oluyor, ağdan bir şey gelmiyor ve JavaScript kapalıysa sayfa yine
 * (Türkçesiyle) okunabiliyor.
 *
 * html[lang] da güncelleniyor — ekran okuyucu ve tarayıcı çevirisi buna bakar.
 */
(function () {
  "use strict";

  var ANAHTAR = "dil";
  var DILLER = ["tr", "en"];
  var kok = document.documentElement;

  var BASLIK = {
    tr: "Muhammed Yusuf TOSUN",
    en: "Muhammed Yusuf TOSUN"
  };
  var ACIKLAMA = {
    tr: "Bilgisayar mühendisliği öğrencisi. Sergi teknolojisi ve yapay zekâ üzerine çalışıyorum. Konya.",
    en: "Computer engineering student. I work on exhibition technology and machine learning. Konya, Türkiye."
  };

  function gecerli(d) {
    return DILLER.indexOf(d) !== -1 ? d : null;
  }

  function baslangicDili() {
    var kayitli;
    try { kayitli = localStorage.getItem(ANAHTAR); } catch (e) { /* gizli sekme */ }
    if (gecerli(kayitli)) return kayitli;

    // Tercih yoksa tarayıcıya sor. Türkçe değilse İngilizce daha güvenli.
    var tarayici = (navigator.language || "tr").slice(0, 2).toLowerCase();
    return tarayici === "tr" ? "tr" : "en";
  }

  function uygula(dil, kaydet) {
    kok.setAttribute("data-dil", dil);
    kok.setAttribute("lang", dil);
    document.title = BASLIK[dil];

    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", ACIKLAMA[dil]);

    var dugmeler = document.querySelectorAll("[data-set-dil]");
    for (var i = 0; i < dugmeler.length; i++) {
      var d = dugmeler[i];
      d.setAttribute("aria-pressed", d.getAttribute("data-set-dil") === dil ? "true" : "false");
    }

    if (kaydet) {
      try { localStorage.setItem(ANAHTAR, dil); } catch (e) { /* yoksay */ }
    }
  }

  document.addEventListener("click", function (e) {
    var d = e.target.closest ? e.target.closest("[data-set-dil]") : null;
    if (!d) return;
    uygula(d.getAttribute("data-set-dil"), true);
  });

  uygula(baslangicDili(), false);

  var yil = document.getElementById("yil");
  if (yil) yil.textContent = new Date().getFullYear();
})();

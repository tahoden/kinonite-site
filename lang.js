// Dil: önce kayıtlı seçim, yoksa tarayıcının dili (Türkçe değilse İngilizce)
(function () {
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var lang = saved || ((navigator.language || "").toLowerCase().indexOf("tr") === 0 ? "tr" : "en");
  document.documentElement.lang = lang;
})();

function toggleLang() {
  var next = document.documentElement.lang === "tr" ? "en" : "tr";
  document.documentElement.lang = next;
  try { localStorage.setItem("lang", next); } catch (e) {}
}

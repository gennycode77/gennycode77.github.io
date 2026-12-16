// Pagina di un link condiviso da Radio GeGe, per chi non ha l'app (con l'app il link si apre
// direttamente in Radio GeGe e questa pagina non si vede).
// Parametri: r/?id=&n=&s= (radio), p/?f=&n=&w= (podcast), m/?n=&yt= (brano).
(function () {
  var q = new URLSearchParams(location.search);
  var tipo = location.pathname.replace(/^\/+/, "").split("/")[0];
  var nome = q.get("n") || "";
  var titoli = { r: "Radio", p: "Podcast", m: "Brano" };
  var web = { r: q.get("s"), p: q.get("w"), m: q.get("yt") }[tipo];
  var etichette = { r: "Ascolta sul sito della radio", p: "Apri il podcast", m: "Apri su YouTube" };

  function sicuro(u) { return u && /^https?:\/\//i.test(u) ? u : null; }
  function el(id) { return document.getElementById(id); }

  el("tipo").textContent = titoli[tipo] || "Link";
  el("nome").textContent = nome || "Radio GeGe";
  document.title = (nome ? nome + " · " : "") + "Radio GeGe";

  // Apre l'app se è installata (Chrome su Android capisce gli indirizzi «intent:»), altrimenti
  // porta alla pagina di Radio GeGe su Google Play.
  var play = "https://play.google.com/store/apps/details?id=com.gennaro.myradioita";
  var app = "intent://" + tipo + "/" + location.search +
    "#Intent;scheme=radiogege;S.browser_fallback_url=" + encodeURIComponent(play) + ";end";
  el("apri").href = /android/i.test(navigator.userAgent) ? app : play;

  var link = sicuro(web);
  if (!link && tipo === "p" && nome) link = "https://podcasts.apple.com/search?term=" + encodeURIComponent(nome);
  if (!link && tipo === "m" && nome) link = "https://www.youtube.com/results?search_query=" + encodeURIComponent(nome);
  if (link) {
    el("web").href = link;
    el("web").textContent = etichette[tipo] || "Apri";
  } else {
    el("web").style.display = "none";
  }
  el("play").href = play;
})();

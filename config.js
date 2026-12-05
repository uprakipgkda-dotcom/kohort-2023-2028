/**
 * config.js — e-Praktikum v2.1.0
 * IPG Kampus Darulaman · Unit Praktikum
 * Dikemas kini: 2026-12-05
 *
 * FAIL INI SAHAJA yang perlu diubah apabila URL API atau Sheet bertukar.
 * Jangan tulis URL API di dalam admin.html / borang.html.
 */

window.KONFIG = {

  /* ============================================================
     1. URL DEPLOYMENT APPS SCRIPT
     ------------------------------------------------------------
     Mesti berakhir dengan /exec (bukan /dev).
     Deployment mesti: Execute as = Me, Who has access = Anyone.
     ============================================================ */
  API_URL: "https://script.google.com/macros/s/AKfycbxvvquIAfsvnPCMDiEVJgPynNJ5B87s0eh_nooW7dyCRPnhcFQVTMAnpUGdwzq2oTAAaw/exec",

  /* ============================================================
     2. KUNCI ADMIN (pilihan)
     ------------------------------------------------------------
     Isi HANYA jika code.gs anda menyemak parameter "kunci".
     Jika code.gs tidak menyemak kunci, biarkan kosong "".
     Nilai ini mesti SAMA dengan KUNCI_ADMIN dalam code.gs.
     ============================================================ */
  KUNCI: "",

  /* ============================================================
     3. ID GOOGLE SHEET
     ------------------------------------------------------------
     Untuk rujukan & paparan. admin.html tidak menggunakannya
     secara langsung — code.gs yang membaca sheet ini.
     ============================================================ */
  SHEET_ID: "1W1_xiYOMB43SHPAd-TiQenGnHcG1FyXBnF8Z2GU9tTc",

  /* ============================================================
     4. URL SHEET PENUH (untuk pautan "Buka Sheet" jika perlu)
     ============================================================ */
  SHEET_URL: "https://docs.google.com/spreadsheets/d/1W1_xiYOMB43SHPAd-TiQenGnHcG1FyXBnF8Z2GU9tTc/edit?usp=sharing",

  /* ============================================================
     5. VERSI PAPARAN
     ============================================================ */
  VERSI: "2026.12.05",

  /* ============================================================
     6. TETAPAN MASA & SEGERAK
     ------------------------------------------------------------
     autoSegerakMs : berapa kerap admin.html tarik data pusat
     debounceTolakMs: berapa lama tunggu sebelum hantar penempatan
     ============================================================ */
  autoSegerakMs: 60000,     // 60 saat
  debounceTolakMs: 1500,    // 1.5 saat

  /* ============================================================
     7. TETAPAN KUOTA LALAI
     ------------------------------------------------------------
     Jika sheet "tetapan" tiada nilai, ini digunakan.
     ============================================================ */
  SLOT_LALAI: {
    muridPerSlot: 200,
    min: 2,
    max: 5
  },

  /* ============================================================
     8. LOKASI ASAS
     ------------------------------------------------------------
     Digunakan apabila pelajar tiada latitud/longitud.
     ============================================================ */
  LOKASI_ASAS: {
    lat: 6.2434879,
    lon: 100.4326264,
    nama: "IPG Kampus Darulaman"
  }

};

/* ============================================================
   PEMBANTU (tidak perlu diubah)
   ------------------------------------------------------------
   Fungsi ini digunakan oleh admin.html & borang.html untuk
   membina URL aksi dengan betul.
   ============================================================ */

/* Bina URL aksi GET/POST dengan kunci (jika ada) */
window.urlAksi = function(aksi){
  var api = window.KONFIG.API_URL || "";
  if(!api) return "";
  var url = api + "?aksi=" + encodeURIComponent(aksi);
  if(window.KONFIG.KUNCI){
    url += "&kunci=" + encodeURIComponent(window.KONFIG.KUNCI);
  }
  return url;
};

/* Semak sama ada API dikonfigurasi */
window.apiSedia = function(){
  var api = window.KONFIG.API_URL || "";
  return api.indexOf("http") === 0 && api.indexOf("/exec") >= 0;
};

/* Papar versi ringkas untuk konsol */
(function(){
  try{
    var api = window.KONFIG.API_URL || "";
    var hos = "tiada";
    try{ hos = new URL(api).host; }catch(_){}
    console.log(
      "%c[e-Praktikum]%c config.js dimuat · versi " + window.KONFIG.VERSI +
      " · API: " + hos + " · Kunci: " + (window.KONFIG.KUNCI ? "ya" : "tidak"),
      "background:#1e40af;color:#fff;padding:2px 6px;border-radius:4px",
      "color:#333"
    );
  }catch(_){}
})();
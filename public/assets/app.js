
/* ==========================================================================================
   PENGATURAN WEBSITE
   ========================================================================================== */

/* 1) WHATSAPP SEKOLAH — format 62..., tanpa +, spasi, atau tanda hubung */
var WA = { nomor: "6281911423816" };                                  // 0819-1142-3816

/* Marketing: School Tour, Book School Visit, Free Trial Class & Pop Up Class */
var WA_KUNJUNGAN = { nama: "Ms. Walianna", nomor: "6281911423816" };  // 0819-1142-3816
/* PIC Pop Up Class — mengalahkan isi Sheet Pop Up (kosongkan nama & nomor untuk kembali memakai PIC dari Sheet) */
var PIC_POPUP = { nama: "Ms. Walianna", nomor: "6281911423816" };

/* 2) MEDIA SOSIAL — kosongkan link ("") untuk menyembunyikan */
var SOSMED = [
  { jenis: "instagram", nama: "Instagram", akun: "@petraschooljkt",    link: "https://www.instagram.com/petraschooljkt/" },
  { jenis: "facebook",  nama: "Facebook",  akun: "Petra Alpha School", link: "https://www.facebook.com/PetraAlphaSchool/" },
  { jenis: "youtube",   nama: "YouTube",   akun: "Petra Alpha School", link: "https://www.youtube.com/@petraalphaschool4609" },
  { jenis: "tiktok",    nama: "TikTok",    akun: "",                   link: "" }
];

/* 3) LINK LAIN */
var FORM_PENDAFTARAN = "https://docs.google.com/forms/d/1s30f_IET52ai-9O95ICC3tx2I0O_awXS6_Ug82hA-ZY/viewform";
var GOOGLE_MAPS      = "https://maps.app.goo.gl/cCg5ZWwPuYW3g4JV8";

/* 4) FOTO — link gambar atau gambar yang disisipkan (data:image/...). Kosong = ilustrasi. */
var FOTO = {
  beranda: "foto/w-gedung-lapangan.jpg", profil: "foto/w-taman-tengah.jpg", rumahPintar: "foto/rp-kelas-1.jpg",
  tk: "foto/w-tk-bersama.jpg", sd: "foto/w-sd-main.jpg", smp: "foto/v-smp-kelas.jpg", sma: "foto/w-sma-lab.jpg",
  fasilitas: {          // nama fasilitas : foto
    "Ruang kelas": "foto/w-tk-kelas.jpg",
    "Perpustakaan": "foto/v-perpus-4.jpg",
    "Area bermain PG & TK": "foto/w-taman-bermain.jpg",
    "Kelas bahasa": "foto/v-kelas-interaktif.jpg",
    "Lapangan serbaguna": "foto/w-gedung-lapangan.jpg",
    "Kegiatan olahraga": "foto/w-lapangan-main.jpg",
    "Ruang robotik & komputer": "foto/w-lab.jpg",
    "Ruang seni & dance": "foto/v-musik-keyboard.jpg",
    "Area seni": "foto/v-tk-seni.jpg",
    "Petugas keamanan": "foto/v-satpam.jpg"
  },
  galeri: [             // [foto, [keterangan Indonesia, English]]
    ["foto/w-tk-guru.jpg", ["Guru mendampingi murid TK", "A teacher guiding a Kindergarten pupil"]],
    ["foto/w-sd-main.jpg", ["Bermain bersama di lapangan", "Playing together on the court"]],
    ["foto/w-tk-bersama.jpg", ["Ceria di kelas TK", "Happy moments in Kindergarten"]],
    ["foto/w-sma-lab.jpg", ["Belajar di lab komputer", "Learning in the computer lab"]],
    ["foto/w-taman-tengah.jpg", ["Taman di tengah gedung TK", "Garden in the heart of the Kindergarten"]],
    ["foto/w-tk-mewarnai.jpg", ["Mewarnai dan berkarya di TK", "Colouring and creating in Kindergarten"]],
    ["foto/w-koding.jpg", ["Belajar koding di layar interaktif", "Coding on the interactive screen"]],
    ["foto/w-tk-depan.jpg", ["Berani tampil di depan kelas", "Speaking up in front of the class"]],
    ["foto/w-gedung-lapangan.jpg", ["Gedung dan lapangan Petra Alpha", "Petra Alpha campus and court"]],
    ["foto/w-doa.jpg", ["Doa bersama", "Praying together"]],
    ["foto/w-tk-kelompok.jpg", ["Belajar dalam kelompok kecil", "Learning in small groups"]],
    ["foto/w-lapangan-main.jpg", ["Waktu bermain murid SD", "Primary playtime"]],
    ["foto/w-cerita-boneka.jpg", ["Mendengarkan cerita boneka", "Puppet story time"]],
    ["foto/w-taman-bermain.jpg", ["Taman bermain PG & TK", "Playgroup & Kindergarten playground"]],
    ["foto/w-sd-kelas.jpg", ["Murid SD di ruang kelas", "Primary pupils in class"]],
    ["foto/w-sains.jpg", ["Belajar sains lewat bermain", "Learning science through play"]],
    ["foto/w-lab.jpg", ["Lab komputer & robotik", "Computer & robotics lab"]],
    ["foto/tk-kegiatan-full.jpg", ["Murid TK belajar merawat ikan", "Kindergarten pupils caring for their fish"]],
    ["foto/v-tk-menulis.jpg", ["Belajar menulis di kelas TK", "Learning to write in Kindergarten"]],
    ["foto/sd-buku-full.jpg", ["Buku pelajaran berbahasa Inggris di SD", "English-language textbooks in Primary"]],
    ["foto/v-perpus-4.jpg", ["Membaca bersama di perpustakaan", "Reading together in the library"]],
    ["foto/v-musik-gitar.jpg", ["Ruang musik: gitar", "Music room: guitar"]],
    ["foto/v-sains-interaktif.jpg", ["Simulasi sains di layar interaktif", "Science simulation on the interactive screen"]],
    ["foto/v-buku-phonics.jpg", ["Buku Phonics & Science untuk TK", "Phonics & Science books for Kindergarten"]],
    ["foto/v-kelas-ceria.jpg", ["Murid aktif bertanya di kelas", "Students speaking up in class"]],
    ["foto/v-musik-keyboard.jpg", ["Ruang musik: keyboard", "Music room: keyboard"]],
    ["foto/v-tk-seni.jpg", ["Karya seni murid TK", "Kindergarten artwork"]],
    ["foto/v-kelas-interaktif.jpg", ["Presentasi dengan layar interaktif", "Presenting on the interactive screen"]],
    ["foto/v-musik-bass.jpg", ["Ruang musik: bass", "Music room: bass guitar"]],
    ["foto/v-aula.jpg", ["Aula sekolah", "School hall"]],
    ["foto/tk-kunjungan-full.jpg", ["Kunjungan belajar murid TK", "Kindergarten learning trip"]],
    ["foto/sd-kelas-full.jpg", ["Proyek tanaman murid kelas 2 SD", "Grade 2 plant project"]],
    ["foto/lorong-taman-full.jpg", ["Lorong kelas dengan taman", "Garden corridor between classrooms"]],
    ["foto/paskibra-full.jpg", ["Tim Paskibra Petra Alpha", "Petra Alpha flag-raising team"]],
    ["foto/wisuda-full.jpg", ["Wisuda Petra Alpha School 2026", "Petra Alpha School Graduation 2026"]],
    ["foto/murid-smp-sma-full.jpg", ["Murid SMP & SMA Petra Alpha", "Petra Alpha junior & senior high students"]],
    ["foto/guru-full.jpg", ["Guru dan staf Petra Alpha", "Petra Alpha teachers and staff"]],
    ["foto/retret-full.jpg", ["Retret murid: Grow to be a Godly Generation", "Student retreat: Grow to be a Godly Generation"]],
    ["foto/paskibra-tim-full.jpg", ["Paskibra bersama guru", "Flag-raising team with teachers"]],
    ["foto/lorong-taman-3-full.jpg", ["Taman di tengah sekolah", "Garden in the heart of the school"]],
    ["foto/smp-seragam-full.jpg", ["Seragam SMP Petra Alpha", "Petra Alpha junior high uniform"]]
  ],
  galeriRumahPintar: [
    ["foto/rp-kelas-1.jpg", ["Kelas Rumah Pintar setiap Sabtu", "Rumah Pintar class every Saturday"]],
    ["foto/rp-makan-1.jpg", ["Berbagi makanan dan minuman untuk anak-anak", "Sharing food and drinks with the children"]],
    ["foto/rp-kelas-3.jpg", ["Kakak pengajar mendampingi anak-anak belajar", "Volunteer teachers guiding the children"]],
    ["foto/rp-kelas-2.jpg", ["Belajar bersama di ruang kelas Petra", "Learning together in a Petra classroom"]],
    ["foto/rp-anak-anak.jpg", ["Anak-anak dari lingkungan sekitar sekolah", "Children from our neighbourhood"]],
    ["foto/rp-kelas-4.jpg", ["Latihan menulis dan berhitung", "Practising writing and maths"]],
    ["foto/rp-makan-2.jpg", ["Kepedulian untuk keluarga sekitar", "Caring for families around us"]]
  ],

  /* Foto latar di bagian atas setiap halaman & di menu.
     umum   : foto sekolah umum (gedung, halaman, kelas). Otomatis dibagi ke semua halaman.
     halaman: foto khusus per halaman, contoh { "keunggulan": "foto/kelas.jpg", "fas-olahraga": "foto/lapangan.jpg" } */
  umum: ["foto/w-gedung-lapangan.jpg", "foto/w-taman-tengah.jpg", "foto/w-lapangan-main.jpg"],
  halaman: {
    "keunggulan": "foto/guru.jpg", "testimoni": "foto/w-tk-guru.jpg", "video": "foto/v-aula.jpg", "galeri": "foto/w-sd-main.jpg",
    "bahasa-inggris": "foto/sd-buku.jpg", "mandarin": "foto/w-tk-depan.jpg", "keterampilan": "foto/v-musik-keyboard.jpg",
    "jalur-smp-sma": "foto/murid-smp-sma.jpg", "ekskul": "foto/v-musik-gitar.jpg",
    "pendaftaran": "foto/w-tk-bersama.jpg", "alur": "foto/w-gedung-lapangan.jpg", "kunjungan": "foto/w-taman-tengah.jpg",
    "faq": "foto/w-tk-kelompok.jpg", "kontak": "foto/w-gedung-lapangan.jpg", "absensi-digital": "foto/lab-komputer.jpg",
    "pop-up-class": "foto/tk-kunjungan.jpg", "biaya": "foto/w-tk-mewarnai.jpg", "karier": "foto/guru.jpg", "rumah-pintar": "foto/rp-kelas-1.jpg",
    "fas-belajar": "foto/v-perpus-4.jpg", "fas-olahraga": "foto/w-lapangan-main.jpg", "fas-kreatif": "foto/v-musik-bass.jpg", "fas-layanan": "foto/v-satpam.jpg", "keamanan": "foto/v-satpam.jpg", "iman": "foto/retret.jpg"
  }
};

/* 4b) TAMPILAN AWAL (layar penuh)
   Pilih salah satu, urutan prioritas: video > youtube > foto.
   video  : nama file video MP4 di folder yang sama, contoh "hero.mp4" (disarankan, 15–30 detik, tanpa suara, < 15 MB)
   youtube: link YouTube untuk latar (diputar tanpa suara, berulang)
   foto   : beberapa foto yang bergantian dengan efek zoom pelan
   cerita : link YouTube untuk tombol "Tonton video sekolah" (boleh berbeda dari latar) */
/* 4c) LOGO SEKOLAH — nama file logo (PNG transparan, persegi), contoh "logo.png". Kosongkan = huruf P. */
var LOGO = "logo-petra.png";

var HERO = { video: "media/hero-v4.mp4", videoHP: "media/hero-v4-hp.mp4", poster: "foto/hero-v4.jpg", youtube: "", foto: [], cerita: "media/tur-sekolah.mp4" };

/* 5) DATA SEKOLAH (tampil di Profil & Why Petra) */
var SEKOLAH = {
  berdiri: "1985",
  akreditasi: "A", akreditasiJenjang: "TK, SD & SMA",
  npsn: [["SD Petra", "20109068"], ["SMA Petra", "20104430"]],
  portalOrangTua: "https://petra-alpha-school-1.onrender.com/"   // link Portal Petra (murid, guru, orang tua, admin)
};

/* 6) MISI SEKOLAH — [Bahasa Indonesia, English] */
var MISI = [
  ["Menyelenggarakan pendidikan Nasional Plus yang berkualitas dari Playgroup sampai SMA.", "Provide quality National Plus education from Playgroup to Senior High."],
  ["Membekali murid dengan kemampuan bahasa Inggris dan Mandarin untuk bersaing di tingkat global.", "Equip students with English and Mandarin to thrive in a global world."],
  ["Membentuk karakter yang berintegritas, disiplin, dan peduli terhadap sesama.", "Build character grounded in integrity, discipline and care for others."],
  ["Mengembangkan keterampilan, kreativitas, dan jiwa kepemimpinan setiap murid.", "Develop every student’s skills, creativity and leadership."]
];

/* 7) JAJARAN PIMPINAN — isi nama untuk ditampilkan; foto boleh dikosongkan */
var JAJARAN = [
  { jabatan: ["Ketua Yayasan", "Foundation Chair"],            nama: "", foto: "" },
  { jabatan: ["Kepala Sekolah PG & TK", "Principal, Early Years"], nama: "", foto: "" },
  { jabatan: ["Kepala Sekolah SD", "Principal, Primary"],       nama: "", foto: "" },
  { jabatan: ["Kepala Sekolah SMP", "Principal, Junior High"],  nama: "", foto: "" },
  { jabatan: ["Kepala Sekolah SMA", "Principal, Senior High"],  nama: "", foto: "" }
];

/* 8) TESTIMONI ORANG TUA
   a) Ditulis admin langsung di sini: { nama, peran:[ID,EN], isi, bintang:1-5 }
   b) Otomatis dari Google Form: isi TESTIMONI_FORM (link formulir untuk orang tua)
      dan TESTIMONI_SHEET_CSV (link CSV dari Google Sheet hasil formulir, lewat
      File > Share > Publish to web > CSV). Hanya baris yang kolom terakhirnya "Ya" yang tampil. */
var TESTIMONI = [
  // { nama: "Ibu Maria", peran: ["Orang tua murid SD kelas 3", "Parent, Grade 3"], isi: "Tulis testimoni di sini.", bintang: 5 },
];
var TESTIMONI_FORM = "";
var TESTIMONI_SHEET_CSV = "";

/* 9) VIDEO — upload ke YouTube (boleh "Tidak publik"/Unlisted), lalu tempel link-nya.
   kategori: "tutorial" | "kegiatan" | "rumah-pintar" */
var VIDEO = [
  { judul: ["Tur Sekolah Petra Alpha", "Petra Alpha School Tour"], kategori: "kegiatan", file: "media/tur-sekolah.mp4" },
  { judul: ["Natal 2026 di Petra Alpha", "Christmas 2026 at Petra Alpha"], kategori: "kegiatan", file: "media/natal-2026.mp4", portrait: true },
  { judul: ["Hormat bendera, versi TK", "Flag ceremony, Kindergarten style"], kategori: "kegiatan", file: "media/upacara-tk.mp4", portrait: true },
  { judul: ["66 CCTV & Live Class di Petra Connect", "66 CCTV & Live Class on Petra Connect"], kategori: "kegiatan", file: "media/petra-connect.mp4", portrait: true },
  { judul: ["Suasana kelas Rumah Pintar", "Inside a Rumah Pintar class"], kategori: "rumah-pintar", file: "media/rumah-pintar.mp4", portrait: true },
  // { judul: ["Cara masuk ke dashboard orang tua", "How to log in to the parent dashboard"], kategori: "tutorial", youtube: "https://youtu.be/XXXXXXXXXXX" },
];

/* 10) RUMAH PINTAR */
var RUMAH_PINTAR = {
  tujuan: [
    ["Memberikan kesempatan belajar bagi anak-anak di lingkungan sekitar sekolah.", "Give children in our neighbourhood the opportunity to learn."],
    ["Membantu anak memperkuat kemampuan dasar seperti membaca, menulis, dan berhitung.", "Help children strengthen basic skills such as reading, writing and maths."],
    ["Menanamkan kepedulian dan jiwa melayani pada murid dan guru Petra Alpha.", "Grow compassion and a heart to serve in Petra Alpha students and teachers."],
    ["Membangun hubungan yang baik antara sekolah dan masyarakat sekitar.", "Build strong relationships between the school and the community."]
  ]
};
/* 11) POP UP CLASS
   Cara termudah: kelola dari Google Sheet (tab "Info" & "Jadwal"), lalu tempel link CSV-nya di bawah.
   Website otomatis mengikuti isi Sheet. Data di bawah ini dipakai kalau link Sheet masih kosong. */
var POPUP_API        = "https://script.google.com/macros/s/AKfycbz2QZaf3QY8c1Qvw3knP42VlGQnBuz7pYJbTQycUeziFlVEkyZEe74Y1ArxrjD6wul4/exec";   // link Web App Google Apps Script (…/exec): data langsung tanpa jeda + kuota turun otomatis saat orang tua mendaftar. Kalau kosong, memakai link CSV di bawah.
var BIAYA_API       = "https://script.google.com/macros/s/AKfycbxw660F79ZUHmosXo8DnNl4zwWYmTnaegoFf4yTm7qw_8p2I5OoRrWqXYC4Z15agROSrw/exec";   // link Web App Google Apps Script BIAYA (…/exec) dari Sheet "Biaya Petra Alpha School". Kosong = halaman Biaya menampilkan tombol "hubungi kami".
var KARIER_API      = "https://script.google.com/macros/s/AKfycbyhMJfoihc6MK3gde0Htyucth1hKNKLhpiKyqAwhJluLUOWEs6LSwxc8Ybkv-rZ3JEolw/exec";   // link Web App Google Apps Script KARIER (…/exec) dari Sheet "Karier Petra Alpha School". Kosong = halaman Karier tampil tanpa lowongan & formulir.
var POPUP_INFO_CSV   = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRclKsTLSmhHYVUH4EDk9QzWh1L4sSw8Ut0PPWm93Ssq3eBGci6_T3aUgD2la6Rv2WFi9wluvGeQo-L/pub?gid=1013537720&single=true&output=csv";   // link CSV tab "Info"   (File > Bagikan > Publikasikan ke web > Info > CSV)
var POPUP_JADWAL_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRclKsTLSmhHYVUH4EDk9QzWh1L4sSw8Ut0PPWm93Ssq3eBGci6_T3aUgD2la6Rv2WFi9wluvGeQo-L/pub?gid=1536135937&single=true&output=csv";   // link CSV tab "Jadwal" (File > Bagikan > Publikasikan ke web > Jadwal > CSV)
var POPUP = {
  info: { tema:"", tema_en:"", deskripsi:"", deskripsi_en:"", usia:"", biaya:"", lokasi:"Petra Alpha School, Joglo – Jakarta Barat", jam:"",
          pic_nama:"", pic_wa:"", batas:"", poster:"", status:"Buka", bawa:"", bawa_en:"",
          biaya_sesi:"", bank:"", rekening:"", rek_nama:"", bayar_catatan:"", bayar_catatan_en:"", penting:"", penting_en:"" },
  jadwal: [
    { tanggal:"2026-10-10", jam:"", topik:"", topik_en:"", kuota:"", status:"" },
    { tanggal:"2026-10-24", jam:"", topik:"", topik_en:"", kuota:"", status:"" },
    { tanggal:"2026-10-31", jam:"", topik:"", topik_en:"", kuota:"", status:"" }
  ]
};
/* ========================================================================================== */

/* ---------- LANGUAGE ---------- */
var LANG = "en";
/* Bahasa mengikuti alamat: petraalpha.sch.id/... = English, petraalpha.sch.id/id/... = Indonesia */
var PATH_LANG = /^\/id(\/|$)/.test(location.pathname) ? "id" : "en";
var IS_ROOT = location.pathname === "/" || location.pathname === "/index.html";
LANG = PATH_LANG;
try { var saved = localStorage.getItem("petra-lang"); if (IS_ROOT && !location.hash && saved === "id" && !/[?&]lang=en/.test(location.search)) LANG = "id"; } catch (e) {}
function T(id, en){ return LANG === "en" ? en : id; }
function setLang(l){
  LANG = l; try { localStorage.setItem("petra-lang", l); } catch (e) {}
  try { history.replaceState(null, "", pathFor(CUR_PAGE, l) + (CUR_PAGE==="artikel"&&ART_SLUG ? "" : "")); } catch (e) {}
  document.documentElement.lang = l; renderChrome(); route(true);
}
document.documentElement.lang = LANG;

/* ---------- HELPERS ---------- */
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;"); }
function salam(){ var h=new Date().getHours();
  return LANG==="en" ? (h<12?"Good morning":h<18?"Good afternoon":"Good evening")
                     : (h<11?"Selamat pagi":h<15?"Selamat siang":h<18?"Selamat sore":"Selamat malam"); }
function pesanWA(){
  return LANG==="en"
    ? salam()+", Petra Alpha School Admin.\n\nI would like to receive information about Petra Alpha School. Could you kindly assist me with further details?\n\nThank you."
    : salam()+", Admin Petra Alpha School.\n\nSaya ingin memperoleh informasi mengenai Petra Alpha School. Mohon bantuan Bapak/Ibu untuk menjelaskan lebih lanjut.\n\nTerima kasih.";
}
function waUrl(msg, num){ return "https://wa.me/" + (num || WA.nomor) + "?text=" + encodeURIComponent(msg); }
/* Calon orang tua -> Petra Connect / JARVIS (dikirim diam-diam di latar belakang; WhatsApp tetap terbuka seperti biasa). */
var PETRA_LEAD_URL = "https://petra-alpha-school-1.onrender.com/lead";
/* ---- Pelacakan kampanye (opsional) ----
   ANALYTICS_ID : isi ID Google Analytics 4 (contoh "G-ABC123XYZ") agar kunjungan & klik terukur. Kosong = tidak ada pelacakan. */
var ANALYTICS_ID = "";
function utmSrc(){ try{ var q=new URLSearchParams(location.search), k=["utm_source","utm_medium","utm_campaign","utm_content"], o={}, any=false; k.forEach(function(x){ if(q.get(x)){ o[x]=q.get(x); any=true; } }); if(any) sessionStorage.setItem("petraUtm",JSON.stringify(o)); var v=JSON.parse(sessionStorage.getItem("petraUtm")||"{}"); return [v.utm_source,v.utm_medium,v.utm_campaign,v.utm_content].filter(Boolean).join(" / "); }catch(e){ return ""; } }
function track(ev,params){ try{ if(window.gtag) gtag("event",ev,params||{}); }catch(e){} }
(function(){ utmSrc(); if(!ANALYTICS_ID) return; var sc=document.createElement("script"); sc.async=true; sc.src="https://www.googletagmanager.com/gtag/js?id="+ANALYTICS_ID; document.head.appendChild(sc); window.dataLayer=window.dataLayer||[]; window.gtag=function(){ dataLayer.push(arguments); }; gtag("js",new Date()); gtag("config",ANALYTICS_ID); })();
document.addEventListener("click",function(e){ var a=e.target.closest&&e.target.closest("a"); if(!a) return; var h=a.getAttribute("href")||""; if(/wa\.me|whatsapp/i.test(h)) { track("contact_whatsapp",{page:CUR_PAGE}); return; } var k=(typeof keyOf==="function")?keyOf(h):null; if(k&&k.page==="kunjungan") track("cta_school_tour",{page:CUR_PAGE}); else if(k&&k.page==="biaya") track("cta_fees",{page:CUR_PAGE}); },true);
function petraLead(d){ try{ var b=JSON.stringify(d); if(navigator.sendBeacon && navigator.sendBeacon(PETRA_LEAD_URL, new Blob([b],{type:"text/plain;charset=UTF-8"}))) return; if(window.fetch) fetch(PETRA_LEAD_URL,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain;charset=UTF-8"},body:b}).catch(function(){}); }catch(x){} }
function bindWa(){ document.querySelectorAll(".wa-link").forEach(function(a){ a.href = waUrl(pesanWA()); }); }
function absUrl(u){ u=String(u||""); return /^(https?:|data:|blob:|\/)/i.test(u) ? u : "/"+u.replace(/^\.\//,""); }   /* alamat foto selalu dari akar situs (aman untuk /id/… dan CSS terpisah) */
function photoUrl(u){ return u ? "url('"+absUrl(u).replace(/'/g,"%27")+"')" : ""; }

var I = {
  cross:'<path d="M12 3v18M6.5 8.5h11"/>',
  idcard:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16c.6-1.6 1.8-2.4 3.2-2.4s2.6.8 3.2 2.4M14.5 10h4M14.5 13.5h3"/>',
  brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18M10.5 13v2h3v-2"/>',
  upload:'<path d="M12 15V4M7 9l5-5 5 5"/><path d="M4 15v3a2 2 0 002 2h12a2 2 0 002-2v-3"/>',
  share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
  cctv:'<path d="M3 6.5l13 4-1.6 4.4L1.9 10.6z"/><path d="M16 10.5l3.2.9-.9 2.6-3-.9"/><path d="M6.5 12.4l-1 3.1H3.2M3.2 13v5"/>',
  arrow:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  chev:'<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>',
  wa:'<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.2-.4.7-1.3a.5.5 0 000-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.7-1.2 2.2 2.2 0 00.2-1.2c-.1-.1-.3-.2-.5-.3z"/></svg>',
  pinS:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  menu:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  x:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  globe:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
  book:'<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z"/><path d="M4 19a2 2 0 012-2h13"/>',
  talk:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>',
  heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>',
  bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9V16h7v-2.1A6 6 0 0012 3z"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  flask:'<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 001.3 2h12.4a1.5 1.5 0 001.3-2L14 9V3"/><path d="M7 15h10"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14a6.5 6.5 0 013.5 6"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>',
  code:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  ball:'<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 4.5h-5L8 10z"/>',
  basket:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3 3 3 9.8 0 12.8M18.4 5.6c-3 3-3 9.8 0 12.8"/>',
  shuttle:'<path d="M14 4l6 6-8 8-6-6z"/><path d="M6 12l-3 9 9-3"/>',
  dance:'<circle cx="12" cy="5" r="2"/><path d="M12 7v6l-4 7M12 13l4 7M6 10l6-1 6 1"/>',
  palette:'<path d="M12 3a9 9 0 100 18c1.5 0 2-1 2-2 0-1.5-1-2 0-3s4 0 5-2c1-3-3-11-7-11z"/><circle cx="8" cy="10" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="10" r="1"/>',
  robot:'<rect x="5" y="7" width="14" height="11" rx="2"/><path d="M12 3v4M9 12h.01M15 12h.01M9 15h6"/>',
  class:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M7 20h10M12 16v4M7 9h6"/>',
  lib:'<path d="M4 4h4v16H4zM10 4h4v16h-4z"/><path d="M16 5l3.5-1 2.5 15.5-3.5 1z"/>',
  court:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M12 5v14"/><circle cx="12" cy="12" r="3"/>',
  play:'<path d="M4 20V10l8-6 8 6v10"/><path d="M9 20v-5h6v5"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M8 20v-3M16 20v-3"/><circle cx="8" cy="14" r=".8"/><circle cx="16" cy="14" r=".8"/>',
  stage:'<path d="M3 20h18M5 20V9l7-5 7 5v11"/><path d="M9 20v-6h6v6"/>',
  lang:'<path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8M11 5c-.5 4-3.5 7-7 9"/><path d="M13 21l4-9 4 9M14.5 18h5"/>',
  pin:'<path d="M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.5-2.5 2-2.5 3.5M12 17h.01"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  hand:'<path d="M7 11V6a1.5 1.5 0 013 0v4M10 10V4.5a1.5 1.5 0 013 0V10M13 10V5.5a1.5 1.5 0 013 0V12M16 9.5a1.5 1.5 0 013 0V14a7 7 0 01-7 7h-.5a6.5 6.5 0 01-5.2-2.6L3.5 14.6a1.6 1.6 0 012.4-2.1L7 13.5"/>',
  ear:'<path d="M6 9a6 6 0 0112 0c0 3-2 4-3 5.5S14 18 12 19.5 8 20 8 17"/><path d="M9 9.5a3 3 0 016 0"/>',
  pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  login:'<path d="M14 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><path d="M10 17l5-5-5-5M15 12H3"/>',
  report:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  bell:'<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 20a2 2 0 004 0"/>',
  wallet:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>',
  msg:'<path d="M4 5h16v11H8l-4 4z"/>',
  task:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 12l3 3 5-6"/>'
};
function svg(n,sz){ return '<svg viewBox="0 0 24 24" width="'+(sz||24)+'" height="'+(sz||24)+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>'; }
function wa(label,cls){ return '<a class="btn '+(cls||'btn-wa')+' wa-link" href="#" target="_blank" rel="noopener">'+I.wa+' '+label+'</a>'; }

var SOCICON = {
  instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  facebook:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v7h4v-7H17l.5-4h-4V9c0-.6.4-1 1-1z"/></svg>',
  youtube:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a3 3 0 00-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 002 8.2 31 31 0 001.6 12 31 31 0 002 15.8a3 3 0 002.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 002.1-2.1c.3-1.2.4-2.5.4-3.8s-.1-2.6-.4-3.8zM10 15V9l5.2 3z"/></svg>',
  tiktok:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.3a7.6 7.6 0 01-4-1.2v6.3A6 6 0 1110.6 9v3.4a2.7 2.7 0 102 2.6V3z"/></svg>'
};
var SOCCOL = {instagram:"#D6336C",facebook:"#1877F2",youtube:"#E0301E",tiktok:"#111111"};
function activeSoc(){ return SOSMED.filter(function(x){return x.link;}); }
function socIcons(){ return activeSoc().map(function(x){return '<a href="'+x.link+'" target="_blank" rel="noopener" aria-label="'+x.nama+'" title="'+x.nama+'">'+SOCICON[x.jenis]+'</a>';}).join(''); }
function socCards(){ return '<div class="socgrid">'+activeSoc().map(function(x){return '<a class="sc reveal" href="'+x.link+'" target="_blank" rel="noopener" style="--sc:'+SOCCOL[x.jenis]+'"><span class="ic2">'+SOCICON[x.jenis]+'</span><span><b>'+x.nama+'</b><small>'+(x.akun||x.link)+'</small></span></a>';}).join('')+'</div>'; }

var VISI = "To Raise A Generation Of History Makers";
var TAGLINE = "A Warm, Safe Place To Grow";   // tagline kampanye (tampil besar di halaman utama)

/* ---------- CONTENT (bilingual) ---------- */
function LEVELS(){ return {
  tk:{ code:T("TK","KG"), name:T("PG & TK","PG & K"), full:T("Playgroup & Taman Kanak-kanak","Playgroup & Kindergarten"), color:"var(--c-tk)", age:T("± 3–6 tahun","± 3–6 years"), classes:T("PG · TK A · TK B","PG · K1 · K2"), quota:T("PG 10–15 · TK A & B 15–20","PG 10–15 · K1 & K2 15–20"),
    short:T("Bermain, bereksplorasi, dan senang datang ke sekolah.","Play, explore, and love coming to school."),
    intro:T("Masa emas anak. Di PG dan TK, anak belajar lewat bermain: mengenal huruf dan angka, bernyanyi dalam bahasa Indonesia, Inggris, dan Mandarin, bercerita, dan belajar berteman dalam suasana yang hangat dan aman.","The golden years. In Playgroup and Kindergarten, children learn through play: letters and numbers, songs in Indonesian, English and Mandarin, storytelling, and making friends in a warm and safe setting."),
    focus:[["heart",T("Karakter & kemandirian","Character & independence"),T("Rutinitas harian, sopan santun, dan berani berpisah dengan orang tua.","Daily routines, good manners, and confidence being away from parents.")],["book",T("Pra-membaca & berhitung","Early reading & numeracy"),T("Mengenal huruf, bunyi, angka, dan pola lewat permainan.","Letters, sounds, numbers and patterns through play.")],["talk",T("Tiga bahasa sejak dini","Three languages early on"),T("Kosakata Inggris dan Mandarin lewat lagu dan permainan.","English and Mandarin vocabulary through songs and games.")],["palette",T("Motorik & kreativitas","Motor skills & creativity"),T("Menggambar, menggunting, bergerak, dan menari.","Drawing, cutting, movement and dance.")]],
    program:[T("Kelas PG untuk anak usia ±3 tahun","Playgroup class for children aged ±3"),T("Belajar lewat bermain dan sentra kegiatan","Play-based learning and activity centres"),T("Pengenalan bahasa Inggris dan Mandarin","Introduction to English and Mandarin"),T("Laporan perkembangan anak untuk orang tua","Progress reports for parents"),T("Transisi mulus ke SD Petra Alpha","A smooth transition to Petra Alpha Primary")],
    day:[["07.30",T("Penyambutan & doa pagi","Welcome & morning prayer")],["08.00",T("Circle time: bernyanyi & bercerita","Circle time: songs & stories")],["08.45",T("Kegiatan tema & sentra","Theme & centre activities")],["09.45",T("Snack time & bermain di luar","Snack time & outdoor play")],["10.30",T("English / Mandarin / kegiatan kreatif","English / Mandarin / creative time")],["11.15",T("Refleksi & pulang","Reflection & home time")]]},
  sd:{ code:T("SD","PRI"), name:T("SD","Primary"), full:T("Sekolah Dasar","Primary School"), color:"var(--c-sd)", age:T("± 6–12 tahun","± 6–12 years"), classes:T("Kelas 1–6","Grades 1–6"), quota:T("Kelas 1: 15–20 murid","Grade 1: 15–20 students"),
    short:T("Dasar akademik kuat dan karakter yang terbentuk.","Strong academic foundations and good character."),
    intro:T("Enam tahun untuk membangun fondasi: membaca, menulis, matematika, sains, serta bahasa Inggris dan Mandarin, sambil menumbuhkan rasa ingin tahu, disiplin, dan keberanian tampil.","Six years to build the foundations: reading, writing, maths, science, English and Mandarin, while growing curiosity, discipline and the confidence to speak up."),
    focus:[["book",T("Literasi & numerasi","Literacy & numeracy"),T("Membaca pemahaman, menulis, dan matematika yang dibangun bertahap.","Reading comprehension, writing and maths built step by step.")],["talk",T("Bahasa Inggris","English"),T("Membaca, menulis, dan percakapan bahasa Inggris setiap tahun.","Reading, writing and conversation in English every year.")],["lang",T("Mandarin","Mandarin"),T("Pinyin, karakter dasar, dan percakapan sederhana.","Pinyin, basic characters and simple conversation.")],["star",T("Percaya diri","Confidence"),T("Presentasi, pentas, dan lomba agar anak berani tampil.","Presentations, performances and competitions.")]],
    program:[T("Program Nasional Plus: bahasa Inggris dan Mandarin","National Plus programme: English and Mandarin"),T("Pilihan 7 ekstrakurikuler","A choice of 7 extracurriculars"),T("Kegiatan proyek dan presentasi","Projects and presentations"),T("Komunikasi rutin guru dengan orang tua","Regular teacher–parent communication"),T("Lanjut ke SMP Petra Alpha tanpa pindah sekolah","Continue to Petra Alpha Junior High without changing schools")],
    day:[["07.15",T("Doa pagi & persiapan","Morning prayer")],["07.30",T("Pelajaran inti: literasi & matematika","Core lessons: literacy & maths")],["09.30",T("Istirahat","Break")],["10.00",T("Sains, bahasa Inggris, Mandarin","Science, English, Mandarin")],["12.00",T("Istirahat siang","Lunch break")],["12.30",T("Pelajaran lanjutan / ekskul","Lessons / extracurriculars")]]},
  smp:{ code:T("SMP","JHS"), name:T("SMP","Junior High"), full:T("Sekolah Menengah Pertama","Junior High School"), color:"var(--c-smp)", age:T("± 12–15 tahun","± 12–15 years"), classes:T("Kelas 7–9","Grades 7–9"), quota:T("Kelas 7: 15–20 murid","Grade 7: 15–20 students"),
    short:T("Berpikir kritis dan menemukan minat.","Critical thinking and discovering interests."),
    intro:T("Masa remaja awal. Murid SMP diajak berpikir kritis, bekerja dalam tim, dan menemukan minat lewat proyek dan ekstrakurikuler. Tersedia dua pilihan: Program Nasional dan Petra Plus.","Early teenage years. Junior High students learn to think critically, work in teams and discover their interests through projects and activities. Two tracks are available: National Programme and Petra Plus."),
    focus:[["bulb",T("Berpikir kritis","Critical thinking"),T("Diskusi, analisis, dan pemecahan masalah.","Discussion, analysis and problem solving.")],["mic",T("Bahasa Inggris aktif","Active English"),T("Diskusi dan presentasi dalam bahasa Inggris.","Discussions and presentations in English.")],["code",T("Teknologi","Technology"),T("Robotic & coding untuk logika dan kreativitas.","Robotics & coding for logic and creativity.")],["users",T("Kepemimpinan","Leadership"),T("Memimpin kegiatan kelas dan acara sekolah.","Leading class activities and school events.")]],
    program:[T("Pilihan Program Nasional atau Petra Plus","Choice of National Programme or Petra Plus"),T("Bahasa Inggris dan Mandarin berlanjut","Continued English and Mandarin"),T("Proyek kolaboratif lintas mata pelajaran","Cross-subject collaborative projects"),T("Ekskul olahraga, seni, bahasa, dan teknologi","Sports, arts, language and technology clubs"),T("Lanjut ke SMA Petra Alpha","Continue to Petra Alpha Senior High")],
    day:[["07.00",T("Doa pagi & apel","Morning prayer & assembly")],["07.15",T("Pelajaran blok 1","Lesson block 1")],["09.30",T("Istirahat","Break")],["09.50",T("Pelajaran blok 2","Lesson block 2")],["12.00",T("Istirahat siang","Lunch break")],["12.40",T("Pelajaran blok 3 / ekskul","Lesson block 3 / clubs")]]},
  sma:{ code:T("SMA","SHS"), name:T("SMA","Senior High"), full:T("Sekolah Menengah Atas","Senior High School"), color:"var(--c-sma)", age:T("± 15–18 tahun","± 15–18 years"), classes:T("Kelas 10–12","Grades 10–12"), quota:T("Kelas 10: 15–20 murid","Grade 10: 15–20 students"),
    short:T("Siap kuliah, siap mengambil peran.","Ready for university, ready to lead."),
    intro:T("Tahap akhir sebelum dunia kuliah dan kerja. Murid SMA diperkuat secara akademik, dibimbing memilih jurusan, dan diberi ruang untuk memimpin sebagai History Makers. Tersedia Program Nasional dan Petra Plus.","The final step before university and work. Senior High students are strengthened academically, guided in choosing their path, and given room to lead as History Makers. National Programme and Petra Plus are available."),
    focus:[["cap",T("Siap kuliah","University ready"),T("Penguatan akademik dan persiapan seleksi perguruan tinggi.","Academic strengthening and university admission preparation.")],["compass",T("Bimbingan karier","Career guidance"),T("Mengenal minat dan memilih jurusan yang tepat.","Finding interests and choosing the right major.")],["talk",T("Bahasa global","Global languages"),T("Bahasa Inggris dan Mandarin untuk studi dan kerja.","English and Mandarin for study and work.")],["users",T("Kepemimpinan","Leadership"),T("Memimpin organisasi, acara, dan pelayanan.","Leading organisations, events and service.")]],
    program:[T("Pilihan Program Nasional atau Petra Plus","Choice of National Programme or Petra Plus"),T("Bahasa Inggris dan Mandarin untuk studi lanjut","English and Mandarin for further study"),T("Bimbingan pemilihan jurusan dan kampus","University and major guidance"),T("Ekskul dan organisasi siswa","Clubs and student organisations"),T("Pelayanan masyarakat lewat Rumah Pintar","Community service through Rumah Pintar")],
    day:[["07.00",T("Doa pagi & apel","Morning prayer & assembly")],["07.15",T("Pelajaran blok 1","Lesson block 1")],["09.30",T("Istirahat","Break")],["09.50",T("Pelajaran blok 2","Lesson block 2")],["12.00",T("Istirahat siang","Lunch break")],["12.40",T("Pelajaran blok 3 / organisasi","Lesson block 3 / organisations")]]}
};}
var ORDER=["tk","sd","smp","sma"];

function FACS(){ return {
  "fas-belajar":{ title:T("Ruang Belajar","Learning Spaces"), icon:"class", color:"var(--c-sd)", lede:T("Tempat anak belajar dengan nyaman dan fokus, dari PG sampai SMA.","Comfortable, focused spaces to learn, from Playgroup to Senior High."), items:[
    ["class","Ruang kelas",T("Ruang kelas","Classrooms"),T("Kelas dengan jumlah murid terbatas (15–20) agar guru bisa memperhatikan setiap anak.","Small classes (15–20) so teachers can give every child attention.")],
    ["lib","Perpustakaan",T("Perpustakaan","Library"),T("Pojok baca dan koleksi buku untuk menumbuhkan minat membaca.","Reading corners and books to grow a love of reading.")],
    ["play","Area bermain PG & TK",T("Area bermain PG & TK","Early years play area"),T("Ruang aman untuk bermain dan belajar anak usia dini.","A safe place to play and learn for our youngest learners.")],
    ["talk","Kelas bahasa",T("Kelas bahasa","Language classes"),T("Pembelajaran bahasa Inggris dan Mandarin setiap minggu.","Weekly English and Mandarin lessons.")]]},
  "fas-olahraga":{ title:T("Olahraga","Sports"), icon:"court", color:"var(--c-tk)", lede:T("Ruang bergerak untuk menjaga anak tetap aktif, sehat, dan kompak.","Spaces to stay active, healthy and team-minded."), items:[
    ["court","Lapangan serbaguna",T("Lapangan serbaguna","Multi-purpose court"),T("Untuk futsal, basket, dan kegiatan olahraga.","For futsal, basketball and PE.")],
    ["shuttle","Area badminton",T("Area badminton","Badminton area"),T("Latihan badminton untuk ekskul dan pelajaran olahraga.","Badminton for clubs and PE lessons.")],
    ["users","Kegiatan olahraga",T("Kegiatan olahraga bersama","Sports events"),T("Pelajaran olahraga, lomba, dan kegiatan sekolah.","PE, competitions and school events.")]]},
  "fas-kreatif":{ title:T("Kreatif & Teknologi","Creative & Technology"), icon:"robot", color:"var(--c-smp)", lede:T("Tempat anak berkarya, tampil, dan belajar teknologi.","Where students create, perform and learn technology."), items:[
    ["robot","Ruang robotik & komputer",T("Ruang robotik & komputer","Robotics & computer room"),T("Tempat belajar robotic & coding.","Where students learn robotics and coding.")],
    ["stage","Ruang seni & dance",T("Ruang seni & dance","Art & dance room"),T("Latihan modern dance dan pentas.","Modern dance practice and performances.")],
    ["palette","Area seni",T("Area seni","Art corner"),T("Menggambar, melukis, dan membuat karya.","Drawing, painting and making.")]]},
  "fas-layanan":{ title:T("Keamanan & Layanan","Safety & Services"), icon:"shield", color:"var(--c-sma)", lede:T("Supaya orang tua tenang selama anak berada di sekolah.","Peace of mind for parents while children are at school."), items:[
    ["cctv","CCTV 66 kamera",T("CCTV 66 kamera","66 CCTV cameras"),T("66 kamera CCTV terpasang di semua titik sekolah, termasuk di dalam setiap kelas, sehingga seluruh pergerakan dapat dipantau.","66 CCTV cameras cover every part of the school, including inside every classroom, so all movement can be monitored.")],
    ["shield","Petugas keamanan",T("Petugas keamanan","Security staff"),T("Petugas keamanan menjaga lingkungan sekolah setiap hari.","Security staff look after the school every day.")],
    ["bus","Antar-jemput",T("Antar-jemput","School transport"),T("Tanyakan ketersediaan rute antar-jemput ke kantor sekolah.","Ask the school office about available transport routes.")],
    ["phone","Notifikasi kehadiran",T("Notifikasi kehadiran","Attendance alerts"),T("Orang tua mendapat kabar kehadiran anak lewat WhatsApp.","Parents receive attendance notifications on WhatsApp.")],
    ["users","Tim kebersihan",T("Tim kebersihan","Cleaning team"),T("Staf kebersihan menjaga sekolah tetap rapi dan bersih.","Our team keeps the school clean and tidy.")]]}
};}
var FORDER=["fas-belajar","fas-olahraga","fas-kreatif","fas-layanan"];

function CLUBS(){ return [
  {title:T("Olahraga","Sports"),color:"var(--c-tk)",items:[["ball","Futsal",T("Teknik dasar, strategi tim, dan pertandingan persahabatan.","Basic skills, team tactics and friendly matches."),[T("Kerja tim","Teamwork"),T("Stamina","Stamina")]],["basket",T("Basket","Basketball"),T("Dribel, passing, shooting, dan permainan tim.","Dribbling, passing, shooting and team play."),[T("Koordinasi","Coordination"),T("Disiplin","Discipline")]],["shuttle","Badminton",T("Teknik pukulan, footwork, tunggal dan ganda.","Strokes, footwork, singles and doubles."),[T("Refleks","Reflexes"),T("Fokus","Focus")]]]},
  {title:T("Seni","Arts"),color:"var(--c-smp)",items:[["dance","Modern Dance",T("Koreografi, kekompakan, dan tampil di acara sekolah.","Choreography, teamwork and performing at school events."),[T("Ekspresi","Expression"),T("Percaya diri","Confidence")]],["palette","Art",T("Menggambar, melukis, dan berkarya dari berbagai media.","Drawing, painting and mixed-media projects."),[T("Kreativitas","Creativity"),T("Imajinasi","Imagination")]]]},
  {title:T("Bahasa & Teknologi","Language & Technology"),color:"var(--c-sd)",items:[["talk","English Club",T("Latihan berbicara, bermain peran, dan presentasi dalam bahasa Inggris.","Speaking practice, role play and presentations in English."),["Speaking",T("Percaya diri","Confidence")]],["robot","Robotic & Coding",T("Merakit robot, logika pemrograman, dan proyek sederhana.","Building robots, programming logic and small projects."),[T("Logika","Logic"),"Problem solving"]]]}
];}

function FAQ(){ return [
  [T("Apakah Petra Alpha sekolah Kristen?","Is Petra Alpha a Christian school?"),T("Ya. Petra Alpha School adalah sekolah Kristen Nasional Plus. Setiap hari dimulai dengan doa pagi, ada ibadah Chapel untuk setiap jenjang, pelajaran Agama Kristen, perayaan Natal dan Paskah, retret murid, dan dua gereja rutin beribadah di gedung sekolah.","Yes. Petra Alpha School is a Christian National Plus school. Every day starts with morning prayer, with Chapel for every level, Christian Religious Education, Christmas and Easter celebrations, student retreats, and two churches holding regular services in the school building.")],
  [T("Apa itu Live Class?","What is Live Class?"),T("Live Class adalah fitur di aplikasi Petra Connect yang memungkinkan orang tua PG sampai SD 6 melihat kamera kelas anaknya secara langsung selama jam pelajaran. Setiap orang tua hanya bisa melihat kelas anaknya sendiri dan wajib menjaga privasi (tidak merekam atau menyebarkan).","Live Class is a feature of the Petra Connect app that lets parents from Playgroup to Grade 6 watch their child’s classroom camera live during lesson hours. Each parent can only see their own child’s class and must respect privacy (no recording or sharing).")],
  [T("Bagaimana prosedur penjemputan anak?","How does pick-up work?"),T("Anak hanya diserahkan kepada penjemput yang sudah didaftarkan orang tua dan membawa kartu jemput, setelah dicek oleh petugas. Saat anak scan kartu pulang, orang tua langsung mendapat notifikasi.","Children are only released to pick-up persons registered by their parents who show a pick-up card, after a check by our staff. When your child scans out, you are notified immediately.")],
  [T("Bagaimana keamanan anak selama di sekolah?","How is my child kept safe at school?"),T("Petra Alpha memasang 66 kamera CCTV di semua titik sekolah, termasuk di dalam setiap kelas, sehingga seluruh pergerakan dapat dipantau. Ditambah petugas keamanan setiap hari, penjemput yang terdaftar, Live Class, dan absensi kartu QR: orang tua langsung mendapat notifikasi di aplikasi Petra Connect saat anak tiba dan pulang.","Petra Alpha has 66 CCTV cameras covering every part of the school, including inside every classroom, so all movement can be monitored. Together with daily security staff, registered pick-up persons, Live Class and QR attendance, parents get an alert in the Petra Connect app the moment their child arrives and leaves.")],
  [T("Apa itu sekolah Nasional Plus?","What is a National Plus school?"),T("Petra Alpha mengikuti kurikulum nasional, ditambah penguatan bahasa Inggris, Mandarin, dan program keterampilan agar murid siap bersaing di tingkat global.","Petra Alpha follows the Indonesian national curriculum, strengthened with English, Mandarin and a skills programme so students are ready for a global future.")],
  [T("Apa beda Program Nasional dan Petra Plus di SMP & SMA?","What is the difference between the National Programme and Petra Plus?"),T("Keduanya memakai kurikulum nasional. Petra Plus menambahkan penguatan bahasa dan keterampilan. Rincian kurikulum dan biaya tiap program bisa ditanyakan lewat WhatsApp.","Both follow the national curriculum. Petra Plus adds stronger language and skills programmes. Please contact us on WhatsApp for curriculum and fee details.")],
  [T("Apakah SPP benar-benar tidak naik?","Do monthly fees really stay the same?"),T("Ya. SPP bulanan ditetapkan saat anak masuk dan berlaku sama sampai anak lulus dari jenjangnya.","Yes. Monthly fees are fixed when your child enrols and stay the same until they graduate from that level.")],
  [T("Bisakah saya berkunjung sebelum mendaftar?","Can I visit before enrolling?"),T("Tentu. Isi formulir kunjungan, tim marketing kami akan mengatur jadwal keliling sekolah.","Of course. Fill in the visit form and our marketing team will arrange a school tour.")],
  [T("Apakah menerima murid pindahan?","Do you accept transfer students?"),T("Kami menerima murid pindahan di semua jenjang selama kuota kelas masih tersedia.","Yes, at every level while places are available.")],
  [T("Berapa jumlah murid per kelas?","How many students are in a class?"),T("Kuota kelas awal kami batasi 15–20 murid (PG 10–15).","Entry classes are limited to 15–20 students (Playgroup 10–15).")],
  [T("Bagaimana orang tua tahu anak sudah sampai di sekolah?","How do parents know their child has arrived?"),T("Anak memindai kartu QR saat tiba dan pulang, lalu orang tua langsung menerima notifikasi di aplikasi Petra Connect. Riwayatnya bisa dilihat kapan saja.","Children scan a QR card on arrival and departure, and parents instantly get a notification in the Petra Connect app. The full history is available any time.")],
  [T("Apakah dashboard orang tua perlu diunduh dari Play Store?","Do I need to download the parent dashboard from an app store?"),T("Tidak. Dashboard dibuka lewat browser dan bisa dipasang di layar utama HP Android maupun iPhone seperti aplikasi.","No. The dashboard opens in your browser and can be added to your Android or iPhone home screen like an app.")]
];}

/* ---------- NAVIGATION ---------- */
function NAV(){ return [
  {label:T("Tentang","About"), wide:true, items:[["profil","users",T("Profil sekolah","School profile"),T("Sejarah, visi misi, dan pimpinan","History, vision, mission and leaders")],["iman","cross",T("Iman & karakter Kristiani","Christian faith & character"),T("Doa pagi, Chapel, retret, ibadah","Morning prayer, Chapel, retreats, worship")],["keunggulan","star",T("Mengapa Petra","Why Petra"),T("Alasan orang tua percaya pada kami","Why parents trust us")],["testimoni","talk",T("Testimoni orang tua","Parent testimonials"),T("Cerita dari keluarga Petra","Stories from Petra families")],["rumah-pintar","heart","Rumah Pintar (CSR)",T("Program sosial setiap Sabtu","Our Saturday community programme")],["galeri","palette",T("Galeri & media sosial","Gallery & social media"),T("Kegiatan dan akun resmi","Activities and official accounts")],["video","play",T("Video & tutorial","Videos & tutorials"),T("Panduan dashboard dan kegiatan","Dashboard guides and activities")],["karier","brief",T("Karier","Careers"),T("Lowongan kerja di Petra Alpha","Jobs at Petra Alpha")]]},
  {label:T("Jenjang","Levels"), wide:true, levels:true},
  {label:"Program", wide:true, items:[["bahasa-inggris","talk",T("Program Bahasa Inggris","English Programme"),T("Keunggulan bahasa Inggris Nasional Plus","Our National Plus English advantage")],["mandarin","lang",T("Program Mandarin","Mandarin Programme"),T("Mandarin sebagai mata pelajaran","Mandarin as a school subject")],["keterampilan","bulb",T("Program Keterampilan","Skills Programme"),T("Komunikasi, teknologi, seni, kepemimpinan","Communication, tech, arts, leadership")],["jalur-smp-sma","layers",T("Program Nasional & Petra Plus","National & Petra Plus"),T("Pilihan program SMP & SMA","Tracks for Junior & Senior High")],["ekskul","ball",T("Ekstrakurikuler","Extracurriculars"),T("7 pilihan kegiatan","7 activities to choose from")]]},
  {label:T("Fasilitas","Facilities"), items:[["keamanan","shield",T("Keamanan & Live Class","Safety & Live Class"),T("66 CCTV, Live Class, jemput aman","66 CCTV, Live Class, safe pick-up")],["absensi-digital","phone","Petra Connect",T("Absensi QR & aplikasi orang tua","QR attendance & parent app")]].concat(FORDER.map(function(k){var F=FACS()[k];return [k,F.icon,F.title,F.lede];}))},
  {label:T("Pendaftaran","Admissions"), items:[["pop-up-class","star","Pop Up Class",T("Kelas seru setiap Sabtu","Fun classes every Saturday")],["biaya","wallet",T("Biaya & promo","Fees & offers"),T("Harga per jenjang & gelombang","Fees by level & enrolment wave")],["pendaftaran","info",T("Info & kuota","Info & places"),T("Kuota kelas TA 2027/2028","Places for 2027/2028")],["alur","list",T("Alur pendaftaran","How to enrol"),T("Langkah dan dokumen","Steps and documents")],["kunjungan","cal",T("Jadwalkan School Tour","Book a School Tour"),T("Langsung ke tim marketing","Straight to our marketing team")],["faq","help","FAQ",T("Pertanyaan orang tua","Parent questions")]]},
  {label:T("Artikel","Articles"), href:"artikel"},
  {label:T("Kontak","Contact"), href:"kontak"}
];}
function groupOf(page){ var N=NAV();
  for(var i=0;i<N.length;i++){ var n=N[i];
    if(n.href===page) return i;
    if(n.levels && ORDER.indexOf(page)>-1) return i;
    if(n.items && n.items.some(function(x){return x[0]===page;})) return i; }
  return -1;
}

/* ---------- CHROME (topbar, nav, drawer, footer) ---------- */
function portalBtn(cls,label){ return SEKOLAH.portalOrangTua?'<a class="btn btn-portal '+(cls||'')+'" href="'+SEKOLAH.portalOrangTua+'" target="_blank" rel="noopener" title="'+T("Masuk ke Portal Petra Alpha","Log in to the Petra Alpha Portal")+'">'+svg("login",18)+'<span>'+(label||'Portal')+'</span></a>':''; }
function langToggle(){ return '<div class="langsw" role="group" aria-label="Language">'+I.globe+'<button type="button" data-lang="id" aria-pressed="'+(LANG==="id")+'">ID</button><button type="button" data-lang="en" aria-pressed="'+(LANG==="en")+'">EN</button></div>'; }
function renderChrome(){ renderChrome0(); fixLinks(document); }
function renderChrome0(){
  var N=NAV(), L=LEVELS();
  var mc=document.getElementById('mcta'); if(!mc){ mc=document.createElement('div'); mc.id='mcta'; mc.className='mcta'; document.body.appendChild(mc);
    window.addEventListener('scroll',function(){ var pg=CUR_PAGE; mc.classList.toggle('on', window.scrollY>520 && pg!=='kunjungan'); },{passive:true}); }
  mc.innerHTML='<a class="btn btn-sun btn-sm" href="#kunjungan">'+svg("cal",16)+' '+T("School Tour & Trial","School Tour & Trial")+'</a><a class="btn btn-sm btn-glass" href="#biaya" style="color:#fff">'+svg("wallet",16)+' '+T("Biaya","Fees")+'</a>';
  document.getElementById('topbar').innerHTML =
    '<div class="l"><a href="#kontak">'+I.pinS+'Taman Alfa Indah, Joglo, Jakarta Barat</a><a class="hide-sm" href="#pendaftaran">'+T("Pendaftaran TA 2027/2028 dibuka","Now enrolling for 2027/2028")+'</a><a class="hide-sm" href="#keamanan">'+svg("shield",15)+T("66 CCTV & Live Class","66 CCTV & Live Class")+'</a><a class="hide-sm" href="#karier">'+T("Karier","Careers")+'</a></div>'+
    '<div class="r"><div class="soc hide-sm">'+socIcons()+'</div>'+(SEKOLAH.portalOrangTua?'<a class="hide-sm" href="'+SEKOLAH.portalOrangTua+'" target="_blank" rel="noopener">'+svg("login",15)+T("Login Portal","Portal login")+'</a>':'')+'<a class="wa-link" href="#" target="_blank" rel="noopener">'+I.wa+'WhatsApp</a></div>';
  var PAL=["var(--c-sd)","var(--c-tk)","var(--c-smp)","var(--c-sma)","#E3B47C","#E0301E"];
  var menu = '<li><a href="#beranda" data-home>'+T("Beranda","Home")+'</a></li>' + N.map(function(n,i){
    if(n.href) return '<li><a href="#'+n.href+'" data-g="'+i+'">'+n.label+'</a></li>';
    var list = n.levels ? ORDER.map(function(k){var x=L[k];return {key:k,title:x.full,desc:x.age+' · '+x.classes,color:x.color,badge:x.code};})
                        : n.items.map(function(x,j){return {key:x[0],title:x[2],desc:x[3],color:PAL[j%PAL.length],icon:x[1]};});
    var first=list[0], f0=pagePhoto(first.key);
    var items=list.map(function(it){ var f=pagePhoto(it.key);
      return '<a href="#'+it.key+'" data-mk="'+it.key+'" data-mt="'+esc(it.title)+'" data-md="'+esc(it.desc)+'" data-mc="'+it.color+'"'+(f?' data-mi="'+esc(f)+'"':'')+(it.icon?' data-micon="'+it.icon+'"':'')+'>'+
        (it.badge?'<span class="lv" style="background:'+it.color+'">'+it.badge+'</span>':'<span class="ic2" style="color:'+it.color+';background:color-mix(in srgb,'+it.color+' 14%,transparent)">'+svg(it.icon,20)+'</span>')+
        '<span><b>'+it.title+'</b><small>'+it.desc+'</small></span>'+I.arrow+'</a>'; }).join('');
    var media='<div class="mega-media'+(f0?' has-img':'')+'" style="--mc:'+first.color+(f0?';--img:'+photoUrl(f0):'')+'"><span class="mm-img"></span><span class="mm-ico">'+svg(first.icon||'cap',120)+'</span><div class="mm-cap"><small>'+n.label+'</small><b class="mm-t">'+first.title+'</b><p class="mm-d">'+first.desc+'</p></div></div>';
    var foot = n.levels ? '<div class="foot"><span>'+T("Bingung pilih jenjang?","Not sure which level?")+'</span>'+wa(T("Konsultasi via WA","Ask on WhatsApp"),"btn-wa btn-sm")+'</div>' : '';
    return '<li><button type="button" data-g="'+i+'" aria-expanded="false" aria-controls="dd'+i+'">'+n.label+' '+I.chev+'</button><div class="dd mega" id="dd'+i+'" hidden>'+media+'<div class="mega-list">'+items+foot+'</div></div></li>';
  }).join('');
  document.getElementById('navbar').innerHTML =
    '<a class="brand" href="#beranda" aria-label="Petra Alpha School"><span class="mark'+(LOGO?' has-logo':'')+'">'+markInner()+'</span><span><b>Petra Alpha</b><small>National Plus School</small></span></a>'+
    '<ul class="menu" id="menu">'+menu+'</ul>'+
    '<div class="nav-cta">'+langToggle()+portalBtn("btn-sm")+'<a class="btn btn-sun btn-sm" href="#kunjungan">'+T("School Tour","School Tour")+'</a><button class="burger" id="burger" type="button" aria-label="'+T("Buka menu","Open menu")+'">'+I.menu+'</button></div>';
  document.getElementById('drawer-panel').innerHTML =
    '<div class="head"><a class="brand" href="#beranda"><span class="mark'+(LOGO?' has-logo':'')+'">'+markInner()+'</span><span><b>Petra Alpha</b><small>National Plus School</small></span></a><button class="burger" id="close" type="button" aria-label="'+T("Tutup menu","Close menu")+'" style="display:grid">'+I.x+'</button></div>'+
    '<div style="margin:4px 0 10px">'+langToggle()+'</div>'+
    '<a class="item" href="#beranda">'+T("Beranda","Home")+'</a>'+
    N.map(function(n,i){
      if(n.href) return '<a class="item" href="#'+n.href+'">'+n.label+'</a>';
      var subs = n.levels ? ORDER.map(function(k){var x=L[k];return '<a href="#'+k+'"><i style="background:'+x.color+'">'+x.code+'</i>'+x.full+'</a>';}).join('')
        : n.items.map(function(x){return '<a href="#'+x[0]+'"><span class="ic2">'+svg(x[1],16)+'</span>'+x[2]+'</a>';}).join('');
      return '<div class="grp"><button class="item" type="button" aria-expanded="false" data-m="'+i+'">'+n.label+' '+I.chev+'</button><div class="sub" id="ms'+i+'" hidden>'+subs+'</div></div>';
    }).join('')+
    portalBtn("",T("Masuk Portal Petra","Log in to Petra Portal"))+
    wa(T("Chat WhatsApp","Chat on WhatsApp"));
  document.getElementById('footer').innerHTML =
    '<div class="grid">'+
      '<div style="display:grid;gap:14px;align-content:start"><a class="brand" href="#beranda"><span class="mark'+(LOGO?' has-logo':'')+'">'+markInner()+'</span><span><b>Petra Alpha School</b></span></a><p class="fvisi" style="font-size:1.15rem">'+TAGLINE+'</p><p class="fvisi" style="opacity:.8;font-weight:600">'+T("Visi: ","Vision: ")+VISI+'</p><p>Komplek Taman Alfa Indah Blok A-11, Joglo, Kembangan, Jakarta Barat 11640</p><div class="soc">'+socIcons()+'</div></div>'+
      '<div><h4>'+T("Jenjang","Levels")+'</h4><ul>'+ORDER.map(function(k){return '<li><a href="#'+k+'">'+L[k].full+'</a></li>';}).join('')+'</ul></div>'+
      '<div><h4>Program</h4><ul><li><a href="#bahasa-inggris">'+T("Bahasa Inggris","English")+'</a></li><li><a href="#mandarin">Mandarin</a></li><li><a href="#keterampilan">'+T("Keterampilan","Skills")+'</a></li><li><a href="#jalur-smp-sma">'+T("Program Nasional & Petra Plus","National & Petra Plus")+'</a></li><li><a href="#ekskul">'+T("Ekstrakurikuler","Extracurriculars")+'</a></li><li><a href="#rumah-pintar">Rumah Pintar</a></li><li><a href="#iman">'+T("Iman & karakter Kristiani","Christian faith & character")+'</a></li><li><a href="#keamanan">'+T("Keamanan & Live Class","Safety & Live Class")+'</a></li><li><a href="#absensi-digital">'+T("Petra Connect · absensi digital","Petra Connect · digital attendance")+'</a></li><li><a href="#testimoni">'+T("Testimoni","Testimonials")+'</a></li><li><a href="#video">Video</a></li></ul></div>'+
      '<div><h4>'+T("Pendaftaran","Admissions")+'</h4><ul><li><a href="#pop-up-class">Pop Up Class</a></li><li><a href="#biaya">'+T("Biaya & promo","Fees & offers")+'</a></li><li><a href="#pendaftaran">'+T("Info & kuota","Info & places")+'</a></li><li><a href="#alur">'+T("Alur pendaftaran","How to enrol")+'</a></li><li><a href="#kunjungan">'+T("Jadwalkan School Tour","Book a School Tour")+'</a></li><li><a href="#faq">FAQ</a></li><li><a href="#artikel">'+T("Artikel & berita","Articles & news")+'</a></li><li><a href="#kontak">'+T("Kontak","Contact")+'</a></li><li><a href="#karier">'+T("Karier","Careers")+'</a></li></ul></div>'+
    '</div>'+
    '<div class="bottom"><span>© 2026 Petra Alpha School · '+TAGLINE+'</span><span>Joglo · Kembangan · Jakarta Barat</span></div>';
  document.getElementById('fab').innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.2-.4.7-1.3a.5.5 0 000-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.7-1.2 2.2 2.2 0 00.2-1.2c-.1-.1-.3-.2-.5-.3z"/></svg><span>'+T("Chat dengan kami","Chat with us")+'</span>';
  document.getElementById('fab').setAttribute('aria-label',T("Chat WhatsApp","Chat on WhatsApp"));
  bindWa();
}

/* chrome events (delegated, survive re-render) */
var openDD=null;
function closeDD(){ if(openDD){ openDD.hidden=true; var b=document.querySelector('[aria-controls="'+openDD.id+'"]'); if(b) b.setAttribute('aria-expanded','false'); openDD=null; } }
function setDrawer(open){ document.getElementById('drawer').hidden=!open; document.body.style.overflow=open?'hidden':''; }
document.addEventListener('click',function(e){
  var lb=e.target.closest('[data-lang]'); if(lb){ if(lb.dataset.lang!==LANG) setLang(lb.dataset.lang); return; }
  var ddb=e.target.closest('#menu button[aria-controls]');
  if(ddb){ var d=document.getElementById(ddb.getAttribute('aria-controls')); var was=openDD===d; closeDD(); if(!was){ d.hidden=false; ddb.setAttribute('aria-expanded','true'); openDD=d; } return; }
  if(e.target.closest('.dd a')){ closeDD(); return; }
  if(openDD && !openDD.contains(e.target)) closeDD();
  if(e.target.closest('#burger')){ setDrawer(true); return; }
  if(e.target.closest('#close')){ setDrawer(false); return; }
  var mb=e.target.closest('#drawer button[data-m]');
  if(mb){ var s=document.getElementById('ms'+mb.dataset.m); s.hidden=!s.hidden; mb.setAttribute('aria-expanded',String(!s.hidden)); return; }
  var dr=document.getElementById('drawer');
  if(!dr.hidden && (e.target===dr || e.target.closest('#drawer a'))) setDrawer(false);
});
window.addEventListener('scroll',function(){ closeDD(); },{passive:true});
function megaShow(a){
  var dd=a.closest('.mega'); if(!dd) return; var m=dd.querySelector('.mega-media');
  m.style.setProperty('--mc',a.dataset.mc||'var(--teal)');
  if(a.dataset.mi){ m.classList.add('has-img'); m.style.setProperty('--img',photoUrl(a.dataset.mi)); } else { m.classList.remove('has-img'); m.style.removeProperty('--img'); }
  m.querySelector('.mm-t').textContent=a.dataset.mt||''; m.querySelector('.mm-d').textContent=a.dataset.md||'';
  m.querySelector('.mm-ico').innerHTML=svg(a.dataset.micon||'cap',120);
  m.classList.remove('flip'); void m.offsetWidth; m.classList.add('flip');
}
document.addEventListener('mouseover',function(e){ var a=e.target.closest('.mega-list a[data-mk]'); if(a) megaShow(a); });
document.addEventListener('focusin',function(e){ var a=e.target.closest('.mega-list a[data-mk]'); if(a) megaShow(a); });
var PX_TICK=false;
window.addEventListener('scroll',function(){
  if(PX_TICK || matchMedia('(prefers-reduced-motion: reduce)').matches) return; PX_TICK=true;
  requestAnimationFrame(function(){ var y=window.scrollY;
    if(y<1000) document.querySelectorAll('.phbg,.hx-media,.hx-words').forEach(function(el){ el.style.transform='translate3d(0,'+(y*0.35)+'px,0)'; });
    PX_TICK=false; });
},{passive:true});
document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ closeDD(); setDrawer(false);} });

/* ---------- PAGE PARTS ---------- */
var CUR_PAGE="beranda";
function hashIdx(k){ var h=0; for(var i=0;i<k.length;i++) h=(h*31+k.charCodeAt(i))>>>0; return h; }
function pagePhoto(key){
  if(!key) return "";
  var h=(FOTO.halaman||{})[key]; if(h) return h;
  if(ORDER.indexOf(key)>-1 && FOTO[key]) return FOTO[key];
  if(key==="profil"&&FOTO.profil) return FOTO.profil;
  if(key==="rumah-pintar"&&FOTO.rumahPintar) return FOTO.rumahPintar;
  if(key==="beranda"&&FOTO.beranda) return FOTO.beranda;
  var u=FOTO.umum||[]; return u.length?u[hashIdx(key)%u.length]:"";
}
function phLayer(key){
  var f=pagePhoto(key);
  return { has:!!f, html:'<div class="phbg" aria-hidden="true">'+(f?'<span class="phimg" style="background-image:'+photoUrl(f)+'"></span>':'<div class="aurora"><i></i><i></i><i></i></div><div class="hx-grain"></div>')+'</div><div class="phshade" aria-hidden="true"></div>' };
}
function riseWords(t){ return String(t).split(' ').map(function(w,i){return '<span class="w" style="--d:'+(i*70)+'ms">'+w+'</span>';}).join(' '); }
function ph(o){
  var key=CUR_PAGE, L=phLayer(key);
  return '<section class="ph pg'+(L.has?' has-photo':'')+'" style="--phc:'+(o.color||'var(--teal)')+'">'+L.html+(L.has?'':'<span class="ghost" aria-hidden="true">'+svg(o.icon||'star',320)+'</span>')+'<div class="wrap">'+
    '<nav class="crumb" aria-label="Breadcrumb"><a href="#beranda">'+T("Beranda","Home")+'</a> / <span>'+o.group+'</span> / <span>'+o.title+'</span></nav>'+
    '<h1>'+riseWords(o.title)+'</h1><p class="lede">'+o.lede+'</p>'+(o.cta?'<div class="cta">'+o.cta+'</div>':'')+'</div></section>';
}
function subnav(list,cur){ return '<div class="subnav"><div class="wrap"><div class="inner">'+list.map(function(x){return '<a href="#'+x[0]+'" style="--dot:'+(x[2]||'var(--teal)')+'"'+(x[0]===cur?' aria-current="page"':'')+'><i></i>'+x[1]+'</a>';}).join('')+'</div></div></div>'; }
function ctaband(t,p){ return '<div class="ctaband"><div><h2>'+t+'</h2><p>'+p+'</p></div><div class="cta">'+wa(T("Chat WhatsApp","Chat on WhatsApp"))+'<a class="btn btn-ghost" href="#kunjungan">'+T("Jadwalkan School Tour","Book a School Tour")+'</a></div></div>'; }
function levelCard(k){ var L=LEVELS()[k]; return '<a class="lcard reveal" href="#'+k+'" style="--lc:'+L.color+'"><span class="badge" style="background:'+L.color+'">'+L.code+'</span><span class="age">'+L.age+' · '+L.classes+'</span><h3>'+L.full+'</h3><p>'+L.short+'</p><span class="go">'+T("Lihat detail","View details")+' '+I.arrow+'</span></a>'; }
function teaser(href,icon,t,p,go){ return '<a class="teaser reveal" href="#'+href+'"><span class="ic2">'+svg(icon,24)+'</span><h3>'+t+'</h3><p>'+p+'</p><span class="go">'+(go||T("Selengkapnya","Learn more"))+' '+I.arrow+'</span></a>'; }
function secx(cls,inner,extra){ return '<section class="bgx '+cls+'">'+(extra||'')+'<div class="blobs" aria-hidden="true"><i></i><i></i><i></i></div><div class="wrap stack">'+inner+'</div></section>'; }
function photoStrip(){
  var pics=(FOTO.galeri||[]).map(function(g){return g;}); if(pics.length<6) return '';
  function row(list,dir){ var items=list.concat(list).map(function(f){ var cap=Array.isArray(f[1])?T(f[1][0],f[1][1]):(f[1]||""); return '<figure><img src="'+esc(f[0])+'" alt="'+esc(cap)+'" loading="lazy"><figcaption>'+esc(cap)+'</figcaption></figure>';}).join('');
    return '<div class="pstrip '+dir+'"><div class="ptrack">'+items+'</div></div>'; }
  var h=Math.ceil(pics.length/2);
  return '<div class="pstrips">'+row(pics.slice(0,h),"l")+row(pics.slice(h),"r")+'</div>';
}
function sec(inner,style){ return '<section'+(style?' style="'+style+'"':'')+'><div class="wrap stack">'+inner+'</div></section>'; }
function head(e,h,l){ return '<div class="sec-head" style="margin:0"><p class="eyebrow">'+e+'</p><h2>'+h+'</h2>'+(l?'<p class="lede">'+l+'</p>':'')+'</div>'; }
function checklist(arr,color){ return '<ul class="list" style="--lc:'+(color||'var(--teal)')+'">'+arr.map(function(p){return '<li>'+I.check+'<span>'+p+'</span></li>';}).join('')+'</ul>'; }
function TENTANG(){ return [["profil",T("Profil","Profile")],["iman",T("Iman Kristiani","Christian faith")],["keunggulan",T("Mengapa Petra","Why Petra")],["testimoni",T("Testimoni","Testimonials")],["rumah-pintar","Rumah Pintar"],["galeri",T("Galeri","Gallery")],["video","Video"],["karier",T("Karier","Careers")]]; }
function FASNAV(){ var FF=FACS(); return [["keamanan",T("Keamanan","Safety"),"var(--c-sma)"],["absensi-digital","Petra Connect","var(--wa)"]].concat(FORDER.map(function(x){return [x,FF[x].title,FF[x].color];})); }
function PROGRAM(){ return [["bahasa-inggris",T("Bahasa Inggris","English")],["mandarin","Mandarin"],["keterampilan",T("Keterampilan","Skills")],["jalur-smp-sma",T("Nasional & Petra Plus","National & Petra Plus")],["ekskul",T("Ekskul","Clubs")]]; }
function DAFTAR(){ return [["pop-up-class","Pop Up Class"],["biaya",T("Biaya","Fees")],["pendaftaran",T("Info & kuota","Info & places")],["alur",T("Alur","Steps")],["kunjungan",T("School Tour & Trial","School Tour & Trial")],["faq","FAQ"]]; }
function trilingual(){
  return '<div class="tri">'+
    '<a class="tri-card reveal" href="#profil"><span class="tri-word">Halo</span><b>Bahasa Indonesia</b><small>'+T("Kurikulum nasional sebagai dasar","The national curriculum as our foundation")+'</small></a>'+
    '<a class="tri-card reveal" href="#bahasa-inggris"><span class="tri-word">Hello</span><b>English</b><small>'+T("Bahasa Inggris aktif setiap hari","Active English every day")+'</small></a>'+
    '<a class="tri-card reveal" href="#mandarin"><span class="tri-word" lang="zh">你好</span><b>中文 · Mandarin</b><small>'+T("Mandarin sebagai mata pelajaran","Mandarin as a school subject")+'</small></a>'+
  '</div>';
}

/* ---------- PAGES ---------- */
var PAGES = {
  galeri:function(){
    var g=FOTO.galeri||[];
    return ph({group:T("Tentang","About"),title:T("Galeri & Media Sosial","Gallery & Social Media"),icon:"palette",lede:T("Momen belajar, pentas, dan kegiatan murid Petra Alpha.","Learning moments, performances and student life at Petra Alpha.")})+subnav(TENTANG(),"galeri")+
    sec(head(T("Galeri","Gallery"),T("Kegiatan di Petra Alpha","Life at Petra Alpha"))+
      (g.length?'<div class="gallery">'+g.map(function(f){ var cap=Array.isArray(f[1])?T(f[1][0],f[1][1]):(f[1]||""); return '<figure><img src="'+esc(f[0])+'" alt="'+esc(cap||"Petra Alpha")+'" loading="lazy">'+(cap?'<figcaption>'+esc(cap)+'</figcaption>':'')+'</figure>';}).join('')+'</div>'
       :'<div class="empty"><h3>'+T("Foto kegiatan terbaru ada di Instagram kami","Our latest photos are on Instagram")+'</h3><p class="muted">'+T("Kunjungi akun resmi Petra Alpha untuk melihat keseharian murid.","Visit our official account to see everyday student life.")+'</p>'+(activeSoc()[0]?'<a class="btn btn-teal" href="'+activeSoc()[0].link+'" target="_blank" rel="noopener">'+T("Buka Instagram","Open Instagram")+'</a>':'')+'</div>'))+
    sec(head(T("Akun resmi","Official accounts"),T("Ikuti Petra Alpha School","Follow Petra Alpha School"))+socCards(),"padding-top:0");
  },

  "bahasa-inggris":function(){ var L=LEVELS();
    var bubbles=["Good morning!","Can I ask a question?","I think…","Let me explain.","Nice to meet you!","Well done!"];
    var EL=phLayer("bahasa-inggris");
    return '<section class="ph pg en-hero'+(EL.has?' has-photo':'')+'" style="--phc:var(--c-sd)">'+EL.html+'<div class="wrap en-grid"><div style="display:grid;gap:16px">'+
      '<nav class="crumb" aria-label="Breadcrumb"><a href="#beranda">'+T("Beranda","Home")+'</a> / <span>Program</span> / <span>'+T("Bahasa Inggris","English")+'</span></nav>'+
      '<h1>'+T("Bahasa Inggris yang benar-benar dipakai","English they actually use")+'</h1>'+
      '<p class="lede">'+T("Sebagai sekolah Nasional Plus, Petra Alpha membiasakan murid memakai bahasa Inggris dalam kegiatan sehari-hari, bukan hanya untuk ujian. Dari lagu di PG sampai presentasi di SMA.","As a National Plus school, Petra Alpha gets students using English every day, not just for exams. From songs in Playgroup to presentations in Senior High.")+'</p>'+
      '<div class="cta">'+wa(T("Tanya program bahasa Inggris","Ask about our English programme"),"btn-sun")+'<a class="btn btn-ghost" href="#kunjungan">'+T("Lihat kelasnya langsung","See a class in person")+'</a></div></div>'+
      '<div class="bubbles" aria-hidden="true">'+bubbles.map(function(b,i){return '<span style="--i:'+i+'">'+b+'</span>';}).join('')+'</div>'+
    '</div></section>'+subnav(PROGRAM(),"bahasa-inggris")+
    sec(head(T("Empat keterampilan","Four skills"),T("Dilatih seimbang di setiap jenjang","Balanced practice at every level"))+
      '<div class="focus" style="--lc:var(--c-sd)">'+[["ear","Listening",T("Mendengar lagu, cerita, dan instruksi dalam bahasa Inggris.","Songs, stories and classroom instructions in English.")],["mic","Speaking",T("Percakapan, bermain peran, dan presentasi di depan kelas.","Conversation, role play and presentations.")],["book","Reading",T("Dari phonics sampai memahami teks yang lebih panjang.","From phonics to understanding longer texts.")],["pen","Writing",T("Menulis kalimat, cerita, sampai esai sederhana.","From sentences and stories to short essays.")]].map(function(f){return '<article class="card reveal"><span class="ic">'+svg(f[0],24)+'</span><h3>'+f[1]+'</h3><p>'+f[2]+'</p></article>';}).join('')+'</div>')+
    sec(head(T("Keunggulan","What makes it different"),T("Bahasa Inggris di Petra Alpha","English at Petra Alpha"))+
      '<div class="sub-grid"><div class="card">'+checklist([T("Pelajaran bahasa Inggris terstruktur di setiap jenjang, PG sampai SMA","Structured English lessons at every level, Playgroup to Grade 12"),T("Pembiasaan bahasa Inggris dalam kegiatan kelas","English used as part of daily classroom life"),T("English Club untuk latihan berbicara di luar jam pelajaran","English Club for extra speaking practice"),T("Presentasi dan public speaking untuk membangun percaya diri","Presentations and public speaking to build confidence"),T("Kelas kecil 15–20 murid, sehingga setiap anak mendapat kesempatan berbicara","Small classes of 15–20, so every child gets to speak")],"var(--c-sd)")+'</div>'+
      '<div class="card en-quote"><span class="big-quote">“</span><p class="q">'+T("Anak yang terbiasa berbicara dalam bahasa Inggris sejak kecil akan lebih percaya diri saat kuliah, bekerja, dan bergaul di dunia internasional.","Children who grow up speaking English gain confidence for university, work and life in an international world.")+'</p><p class="muted">'+T("Tujuan program bahasa Inggris Petra Alpha","The aim of Petra Alpha’s English programme")+'</p></div></div>',"padding-top:0")+
    sec(head(T("Perjalanan belajar","Learning journey"),T("Bahasa Inggris tumbuh bersama anak","English that grows with your child"))+
      '<div class="levels">'+[["tk",T("Lagu, phonics, dan kosakata sehari-hari.","Songs, phonics and everyday vocabulary.")],["sd",T("Membaca, menulis kalimat, dan percakapan sederhana.","Reading, writing sentences and simple conversation.")],["smp",T("Tata bahasa, diskusi, dan presentasi.","Grammar, discussion and presentations.")],["sma",T("Menulis akademik, debat, dan persiapan kuliah.","Academic writing, debate and university preparation.")]].map(function(x){var l=L[x[0]];return '<a class="lcard reveal" href="#'+x[0]+'" style="--lc:'+l.color+'"><span class="badge" style="background:'+l.color+'">'+l.code+'</span><h3>'+l.full+'</h3><p>'+x[1]+'</p><span class="go">'+T("Lihat jenjang","View level")+' '+I.arrow+'</span></a>';}).join('')+'</div>',"padding-top:0")+
    sec(ctaband(T("Ingin melihat kelas bahasa Inggris kami?","Want to see our English classes?"),T("Jadwalkan kunjungan dan rasakan suasananya langsung.","Book a visit and experience it first-hand.")),"padding-top:0");
  },

  mandarin:function(){ var L=LEVELS();
    var words=[["你好","nǐ hǎo",T("halo","hello")],["谢谢","xièxie",T("terima kasih","thank you")],["老师","lǎoshī",T("guru","teacher")],["朋友","péngyou",T("teman","friend")],["学校","xuéxiào",T("sekolah","school")],["加油","jiāyóu",T("semangat!","keep going!")]];
    return ph({group:"Program",title:T("Program Mandarin","Mandarin Programme"),icon:"lang",color:"var(--c-tk)",lede:T("Mandarin adalah mata pelajaran di Petra Alpha, bukan sekadar ekskul. Anak belajar bertahap sejak usia dini sampai SMA.","Mandarin is a school subject at Petra Alpha, not just a club. Children learn step by step from the early years to Senior High.")})+subnav(PROGRAM(),"mandarin")+
    sec(head(T("Kosakata pertama","First words"),T("Yang dipelajari anak sejak awal","What children learn first"))+
      '<div class="words">'+words.map(function(w){return '<div class="card lift reveal"><b lang="zh">'+w[0]+'</b><span>'+w[1]+'</span><small class="muted">'+w[2]+'</small></div>';}).join('')+'</div>')+
    sec(head(T("Keunggulan","Our advantage"),T("Mengapa Mandarin di Petra Alpha","Why Mandarin at Petra Alpha"))+
      '<div class="sub-grid"><div class="card">'+checklist([T("Mandarin adalah mata pelajaran wajib, bukan ekskul pilihan","Mandarin is a core subject, not an optional club"),T("Dimulai sejak PG & TK lewat lagu dan permainan","Starts in Playgroup and Kindergarten with songs and games"),T("Bertahap dari pinyin, karakter, sampai percakapan","Step by step from pinyin to characters to conversation"),T("Berkesinambungan dari PG sampai SMA dalam satu sekolah","Continuous from Playgroup to Grade 12 in one school"),T("Kelas kecil sehingga setiap anak berlatih berbicara","Small classes so every child practises speaking")],"var(--c-tk)")+'</div>'+
      '<div class="card en-quote"><span class="big-quote">“</span><p class="q">'+T("Mandarin dipakai oleh lebih dari satu miliar orang dan menjadi bahasa penting dalam bisnis di Asia. Anak yang mengenalnya sejak dini punya bekal yang langka.","Mandarin is spoken by over a billion people and matters in business across Asia. Children who learn it early gain a rare advantage.")+'</p><p class="muted">'+T("Bekal untuk masa depan","An investment in the future")+'</p></div></div>',"padding-top:0")+
    sec(head(T("Per jenjang","By level"),T("Mandarin tumbuh bersama anak","Mandarin that grows with your child"))+
      '<div class="levels">'+[["tk",T("Lagu, permainan, dan kosakata sehari-hari.","Songs, games and everyday words.")],["sd",T("Pinyin, karakter dasar, dan percakapan sederhana.","Pinyin, basic characters and simple conversation.")],["smp",T("Tata bahasa, membaca teks pendek, dan percakapan lebih luas.","Grammar, short texts and wider conversation.")],["sma",T("Bekal studi lanjut dan dunia kerja.","Preparation for further study and work.")]].map(function(x){var l=L[x[0]];return '<a class="lcard reveal" href="#'+x[0]+'" style="--lc:'+l.color+'"><span class="badge" style="background:'+l.color+'">'+l.code+'</span><h3>'+l.full+'</h3><p>'+x[1]+'</p><span class="go">'+T("Lihat jenjang","View level")+' '+I.arrow+'</span></a>';}).join('')+'</div>',"padding-top:0")+
    sec(ctaband(T("Tanya materi Mandarin di jenjang anak Anda","Ask about Mandarin at your child’s level"),T("Tim kami siap menjelaskan lewat WhatsApp.","Our team is happy to explain on WhatsApp.")),"padding-top:0");
  },

  keterampilan:function(){
    var S=[["mic","var(--c-sd)",T("Komunikasi & public speaking","Communication & public speaking"),T("Berani berbicara dan menyampaikan ide dengan jelas, dalam bahasa Indonesia maupun Inggris.","Speaking up and sharing ideas clearly, in Indonesian and English."),["English Club",T("Presentasi","Presentations")]],
           ["robot","var(--c-smp)",T("Teknologi & logika","Technology & logic"),T("Berpikir sistematis dan memecahkan masalah lewat robotik dan pemrograman.","Systematic thinking and problem solving through robotics and coding."),["Robotic & Coding"]],
           ["palette","var(--c-tk)",T("Kreativitas & seni","Creativity & the arts"),T("Mengekspresikan diri lewat karya dan pertunjukan.","Self-expression through art and performance."),["Art","Modern Dance"]],
           ["users","var(--c-sma)",T("Kepemimpinan & karakter","Leadership & character"),T("Memimpin kegiatan, bekerja dalam tim, dan melayani sesama.","Leading activities, working in teams and serving others."),[T("Organisasi siswa","Student council"),"Rumah Pintar"]],
           ["ball","var(--c-sd)",T("Olahraga & kerja tim","Sport & teamwork"),T("Disiplin, sportivitas, dan semangat pantang menyerah.","Discipline, sportsmanship and perseverance."),["Futsal",T("Basket","Basketball"),"Badminton"]],
           ["talk","var(--c-tk)",T("Bahasa global","Global languages"),T("Bahasa Inggris dan Mandarin sebagai bekal masa depan.","English and Mandarin for the future."),["English","中文"]]];
    return ph({group:"Program",title:T("Program Keterampilan","Skills Programme"),icon:"bulb",color:"var(--c-smp)",lede:T("Nilai rapor penting, tapi keterampilan hiduplah yang membuat anak siap menghadapi masa depan. Di Petra Alpha, keterampilan dilatih lewat pelajaran, ekskul, dan pengalaman nyata.","Grades matter, but life skills prepare children for the future. At Petra Alpha, skills are built through lessons, clubs and real experiences.")})+subnav(PROGRAM(),"keterampilan")+
    sec('<div class="skills">'+S.map(function(s){return '<article class="card lift reveal" style="--lc:'+s[1]+'"><span class="ic" style="width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:color-mix(in srgb,'+s[1]+' 14%,transparent);color:'+s[1]+'">'+svg(s[0],24)+'</span><h3>'+s[2]+'</h3><p>'+s[3]+'</p><div class="tags">'+s[4].map(function(t){return '<span>'+t+'</span>';}).join('')+'</div></article>';}).join('')+'</div>')+
    sec(ctaband(T("Keterampilan untuk masa depan anak","Skills for your child’s future"),T("Tanyakan program keterampilan di jenjang anak Anda.","Ask about the skills programme at your child’s level.")),"padding-top:0");
  },

  "jalur-smp-sma":function(){ var L=LEVELS();
    return ph({group:"Program",title:T("Program Nasional & Petra Plus","National Programme & Petra Plus"),icon:"layers",color:"var(--c-smp)",lede:T("Untuk jenjang SMP dan SMA, Petra Alpha menyediakan dua pilihan program yang bisa disesuaikan dengan kebutuhan dan rencana anak.","For Junior and Senior High, Petra Alpha offers two tracks to suit each child’s needs and plans.")})+subnav(PROGRAM(),"jalur-smp-sma")+
    sec('<div class="tracks">'+
      '<article class="track reveal"><span class="tag-top">'+T("Tersedia untuk SMP & SMA","For SMP & SMA")+'</span><h3>'+T("Program Nasional","National Programme")+'</h3><p class="muted">'+T("Pendidikan berkualitas berdasarkan Kurikulum Nasional, dengan pendampingan guru yang mengenal setiap murid.","Quality education based on the Indonesian National Curriculum, with teachers who know every student.")+'</p>'+
        checklist([T("Kurikulum Nasional","National Curriculum"),T("Kelas kecil 15–20 murid","Small classes of 15–20"),T("Akses ekstrakurikuler","Access to extracurriculars"),T("Bimbingan untuk melanjutkan studi","Guidance for further study"),T("SPP tetap sampai lulus","Fees fixed until graduation")],"var(--c-sma)")+
        wa(T("Tanya Program Nasional","Ask about National Programme"),"btn-teal")+'</article>'+
      '<article class="track plus reveal"><span class="tag-top">National Plus</span><h3>Petra Plus</h3><p>'+T("Semua keunggulan Program Nasional, ditambah penguatan bahasa dan keterampilan untuk anak yang ingin bersaing di tingkat global.","Everything in the National Programme, plus stronger languages and skills for students aiming for a global future.")+'</p>'+
        checklist([T("Semua yang ada di Program Nasional","Everything in the National Programme"),T("Penguatan bahasa Inggris","Stronger English"),T("Penguatan Mandarin","Stronger Mandarin"),T("Program keterampilan & kepemimpinan","Skills & leadership programme"),T("Persiapan menuju pendidikan internasional","Preparation for international study")],"#2B1D12")+
        wa(T("Tanya Petra Plus","Ask about Petra Plus"),"btn-wa")+'</article>'+
    '</div><p class="muted" style="font-size:.9rem">'+T("Rincian kurikulum, jadwal, dan biaya tiap program dapat ditanyakan langsung kepada tim kami.","Please contact our team for curriculum, schedule and fee details for each track.")+'</p>')+
    sec('<div class="levels" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">'+levelCard("smp")+levelCard("sma")+'</div>',"padding-top:0")+
    sec(ctaband(T("Bingung memilih program?","Not sure which track?"),T("Konsultasikan dengan tim kami, kami bantu menyesuaikan dengan rencana anak.","Talk to our team and we will help match it to your child’s plans.")),"padding-top:0");
  },

  ekskul:function(){
    return ph({group:"Program",title:T("Ekstrakurikuler","Extracurriculars"),icon:"ball",color:"var(--c-tk)",lede:T("Tujuh pilihan kegiatan untuk menemukan bakat dan minat anak.","Seven activities to help children discover their talents.")})+subnav(PROGRAM(),"ekskul")+
    CLUBS().map(function(g,gi){ return sec(head(T("Kelompok","Group"),g.title)+'<div class="clubbig">'+g.items.map(function(c){return '<article class="card reveal"><div class="head"><span class="ic2" style="background:color-mix(in srgb,'+g.color+' 14%,transparent);color:'+g.color+'">'+svg(c[0],28)+'</span><h3 style="font-size:1.35rem">'+c[1]+'</h3></div><p>'+c[2]+'</p><div class="tags">'+c[3].map(function(t){return '<span>'+t+'</span>';}).join('')+'</div></article>';}).join('')+'</div>', gi?"padding-top:0":""); }).join('')+
    sec(ctaband(T("Anak Anda suka yang mana?","Which one will your child love?"),T("Tanyakan jadwal ekskul untuk jenjang anak Anda.","Ask about club schedules for your child’s level.")),"padding-top:0");
  },

  pendaftaran:function(){ var L=LEVELS();
    var rows=[["tk","Playgroup","10–15"],["tk","TK A / K1","15–20"],["tk","TK B / K2","15–20"],["sd",T("SD kelas 1","Grade 1"),"15–20"],["smp",T("SMP kelas 7","Grade 7"),"15–20"],["sma",T("SMA kelas 10","Grade 10"),"15–20"]];
    return ph({group:T("Pendaftaran","Admissions"),title:T("Info & Kuota 2027/2028","Admissions 2027/2028"),icon:"info",color:"var(--sun)",lede:T("Pendaftaran murid baru tahun ajaran 2027/2028 sudah dibuka. Kuota tiap kelas terbatas.","Enrolment for the 2027/2028 school year is open. Places are limited."),cta:(FORM_PENDAFTARAN?'<a class="btn btn-sun" href="'+FORM_PENDAFTARAN+'" target="_blank" rel="noopener">'+T("Isi formulir online","Apply online")+'</a>':'')+'<a class="btn btn-ghost" href="#kunjungan">'+T("Jadwalkan School Tour","Book a School Tour")+'</a>'})+subnav(DAFTAR(),"pendaftaran")+
    sec(biaBanner(),"padding-bottom:0")+
    sec(head(T("Kuota kelas","Places"),T("Kelas awal tahun ajaran 2027/2028","Entry classes for 2027/2028"),T("Murid pindahan di kelas lain diterima selama kuota masih tersedia.","Transfer students are welcome in other grades while places are available."))+
      '<div class="tablewrap"><table class="table"><thead><tr><th>'+T("Kelas","Class")+'</th><th>'+T("Kuota","Places")+'</th><th></th></tr></thead><tbody>'+rows.map(function(r){return '<tr><td><span class="dot" style="background:'+L[r[0]].color+'"></span><b>'+r[1]+'</b></td><td>'+r[2]+' '+T("murid","students")+'</td><td style="text-align:right">'+wa(T("Tanya","Ask"),"btn-wa btn-sm")+'</td></tr>';}).join('')+'</tbody></table></div>')+
    sec('<div class="teasers">'+teaser("alur","list",T("Alur pendaftaran","How to enrol"),T("Empat langkah dan dokumen yang perlu disiapkan.","Four steps and the documents you need."))+teaser("kunjungan","cal",T("Jadwalkan School Tour","Book a School Tour"),T("Formulir singkat yang langsung terkirim ke tim marketing.","A short form sent straight to our marketing team."),T("Isi formulir","Fill in the form"))+teaser("jalur-smp-sma","layers",T("Program SMP & SMA","SMP & SMA tracks"),T("Program Nasional atau Petra Plus.","National Programme or Petra Plus."))+'</div>',"padding-top:0");
  },

  alur:function(){
    return ph({group:T("Pendaftaran","Admissions"),title:T("Alur Pendaftaran","How to Enrol"),icon:"list",color:"var(--sun)",lede:T("Empat langkah dari kunjungan pertama sampai anak resmi menjadi murid Petra Alpha.","Four steps from your first visit to becoming a Petra Alpha student.")})+subnav(DAFTAR(),"alur")+
    sec('<div class="docs"><div class="tl">'+
      '<div class="st"><div><h3>'+T("Kunjungi sekolah & konsultasi","Visit & consultation")+'</h3><p>'+T("Lihat kelas, fasilitas, dan bertemu kepala sekolah.","See our classes and facilities and meet the principal.")+'</p><a href="#kunjungan" style="font-weight:800;color:var(--teal)">'+T("Jadwalkan kunjungan →","Book a visit →")+'</a></div></div>'+
      '<div class="st"><div><h3>'+T("Isi formulir pendaftaran","Complete the application")+'</h3><p>'+T("Siapkan data anak dan orang tua. Tim kantor siap membantu.","Prepare your child’s and your details. Our office is happy to help.")+'</p>'+(FORM_PENDAFTARAN?'<a href="'+FORM_PENDAFTARAN+'" target="_blank" rel="noopener" style="font-weight:800;color:var(--teal)">'+T("Buka formulir online →","Open the online form →")+'</a>':'')+'</div></div>'+
      '<div class="st"><div><h3>'+T("Observasi / wawancara anak","Observation / interview")+'</h3><p>'+T("Kami mengenal anak dan kebutuhan belajarnya terlebih dahulu.","We get to know your child and how they learn.")+'</p></div></div>'+
      '<div class="st"><div><h3>'+T("Daftar ulang","Confirm enrolment")+'</h3><p>'+T("Setelah diterima, lakukan daftar ulang. SPP bulanan terkunci sampai lulus.","Once accepted, confirm your place. Monthly fees are then fixed until graduation.")+'</p></div></div>'+
    '</div>'+
    '<div class="card" style="align-self:start"><p class="eyebrow">'+T("Dokumen yang umumnya disiapkan","Documents usually needed")+'</p><h3 style="font-size:1.4rem">'+T("Siapkan dari sekarang","Get these ready")+'</h3>'+
      checklist([T("Fotokopi akta kelahiran anak","Copy of birth certificate"),T("Fotokopi Kartu Keluarga","Copy of family card (KK)"),T("Pas foto anak","Passport photos"),T("Fotokopi KTP orang tua","Copy of parents’ ID"),T("Rapor terakhir (SD ke atas & pindahan)","Latest report card (Primary and above, transfers)"),T("Surat pindah (murid pindahan)","Transfer letter (transfer students)")])+
      '<p class="muted" style="font-size:.85rem">'+T("Konfirmasi daftar lengkapnya ke kantor sekolah.","Please confirm the full list with the school office.")+'</p>'+wa(T("Tanya dokumen","Ask about documents"))+'</div></div>');
  },

  kunjungan:function(){
    var lv=LANG==="en"?["Toddler","Playgroup","K1","K2","Primary","Junior High","Senior High"]:["Toddler","PG","TK A","TK B","SD","SMP","SMA"];
    return ph({group:T("Pendaftaran","Admissions"),title:T("School Tour & Trial Class","Private School Tour & Trial Class"),icon:"cal",color:"var(--sun)",lede:T("Jangan hanya percaya kata kami. Lihat langsung kelasnya, coba Live Class di tablet kami, dan biarkan si kecil ikut trial class. Isi formulir singkat ini. Pesan akan terkirim langsung ke WhatsApp "+WA_KUNJUNGAN.nama+" dari tim marketing kami.","Don’t just take our word for it. See the classrooms, try Live Class on our tablet and let your little one join a trial class. Fill in this short form. It will go straight to "+WA_KUNJUNGAN.nama+" from our marketing team on WhatsApp.")})+subnav(DAFTAR(),"kunjungan")+
    sec('<div class="formwrap">'+
      '<div class="stack" style="gap:22px">'+head(T("Saat berkunjung","During your visit"),T("Yang akan Anda lihat","What you’ll see"))+checklist([T("School tour 20 menit: gerbang & penjemputan, kelas, area bermain","A 20-minute tour: gate & pick-up, classrooms, play areas"),T("Demo Live Class: lihat kelas secara langsung di tablet, dengan akses terenkripsi khusus orang tua murid di kelas tersebut","Live Class demo on our tablet, with encrypted access only for parents of that class"),T("Trial class 30–40 menit untuk si kecil (Toddler sampai TK), sementara Anda melihatnya lewat Live Class","A 30–40 minute trial class for your little one (Toddler to Kindergarten) while you watch through Live Class"),T("Konsultasi 1-on-1 dengan tim sekolah","A 1-on-1 consultation with our team"),T("Penjelasan program bahasa Inggris, Mandarin, dan keterampilan","An overview of our English, Mandarin and skills programmes"),T("Rincian biaya dan SPP tetap sampai lulus","Fee details and our fixed-fee policy"),T("Tanya jawab langsung dengan tim sekolah","Time for your questions")])+
        '<div class="card" style="gap:6px"><p class="eyebrow">'+T("Tim marketing","Marketing team")+'</p><h3>'+WA_KUNJUNGAN.nama+'</h3><p>'+T("Akan menghubungi Anda untuk konfirmasi jadwal.","Will contact you to confirm your visit.")+'</p></div></div>'+
      '<form class="form" id="form" novalidate>'+
        '<div><p class="eyebrow">'+T("Formulir kunjungan","Visit form")+'</p><h3 style="margin-top:8px">'+T("Data kunjungan","Your details")+'</h3></div>'+
        '<div class="two"><div class="field"><label for="f-parent">'+T("Nama orang tua","Parent’s name")+'</label><input id="f-parent" autocomplete="name"></div><div class="field"><label for="f-child">'+T("Nama anak","Child’s name")+'</label><input id="f-child"></div></div>'+
        '<div class="field"><label>'+T("Jenis kunjungan","Type of visit")+'</label><div class="chips"><input type="radio" name="vtype" id="vt0" value="'+T("School Tour + Trial Class","School Tour + Trial Class")+'" checked><label for="vt0">'+T("School Tour + Trial Class","School Tour + Trial Class")+'</label><input type="radio" name="vtype" id="vt1" value="'+T("School Tour saja","School Tour only")+'"><label for="vt1">'+T("School Tour saja","School Tour only")+'</label></div></div>'+
        '<div class="two"><div class="field"><label for="f-age">'+T("Usia anak","Child’s age")+'</label><input id="f-age" placeholder="'+T("contoh: 3 tahun","e.g. 3 years")+'"></div><div class="field"><label for="f-fav">'+T("Hal favorit anak (opsional)","Something your child loves (optional)")+'</label><input id="f-fav" placeholder="'+T("dinosaurus, melukis, mobil-mobilan…","dinosaurs, painting, toy cars…")+'"></div></div>'+
        '<div class="field"><label for="f-phone">'+T("No. WhatsApp","WhatsApp number")+'</label><input id="f-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xx-xxxx-xxxx"></div>'+'<div class="field"><label>'+T("Jenjang yang diminati","Level of interest")+'</label><div class="chips">'+lv.map(function(x,i){return '<input type="radio" name="lvl" id="lv'+i+'" value="'+x+'"'+(i===0?' checked':'')+'><label for="lv'+i+'">'+x+'</label>';}).join('')+'</div></div>'+
        '<div class="two"><div class="field"><label for="f-date">'+T("Rencana tanggal","Preferred date")+'</label><input id="f-date" type="date"></div><div class="field"><label for="f-time">'+T("Waktu","Time")+'</label><select id="f-time"><option>'+T("Pagi (08.00–10.00)","Morning (08.00–10.00)")+'</option><option>'+T("Siang (10.00–12.00)","Late morning (10.00–12.00)")+'</option><option>'+T("Sore (13.00–15.00)","Afternoon (13.00–15.00)")+'</option></select></div></div>'+
        '<div class="field"><label for="f-note">'+T("Pertanyaan (opsional)","Questions (optional)")+'</label><textarea id="f-note" rows="3"></textarea></div>'+
        '<p class="err" id="f-err" hidden>'+T("Isi nama orang tua, nama anak, dan nomor WhatsApp dulu.","Please enter the parent’s name, child’s name and WhatsApp number.")+'</p>'+
        '<button class="btn btn-wa" type="submit">'+I.wa+' '+T("Kirim ke ","Send to ")+WA_KUNJUNGAN.nama+'</button>'+
        '<a class="btn btn-wa" id="f-go" href="#" target="_blank" rel="noopener" hidden>'+I.wa+' '+T("Buka WhatsApp sekarang","Open WhatsApp now")+'</a>'+
      '</form></div>');
  },

  faq:function(){
    return ph({group:T("Pendaftaran","Admissions"),title:T("Pertanyaan Orang Tua","Parent FAQ"),icon:"help",color:"var(--sun)",lede:T("Jawaban untuk hal-hal yang paling sering ditanyakan orang tua.","Answers to the questions parents ask most.")})+subnav(DAFTAR(),"faq")+
    sec('<div class="faq-grid"><div class="askbox"><h3>'+T("Pertanyaan Anda belum ada?","Didn’t find your question?")+'</h3><p class="muted">'+T("Tim kami siap menjawab lewat WhatsApp pada jam kerja.","Our team will reply on WhatsApp during office hours.")+'</p>'+wa(T("Tanya sekarang","Ask now"))+'</div>'+
      '<div class="faq">'+FAQ().map(function(q,i){return '<details'+(i===0?' open':'')+'><summary>'+q[0]+'</summary><p>'+q[1]+'</p></details>';}).join('')+'</div></div>');
  },

  kontak:function(){
    return ph({group:T("Kontak","Contact"),title:T("Kontak & Lokasi","Contact & Location"),icon:"pin",lede:T("Datang dan lihat sendiri. Kami berada di Joglo, Kembangan, Jakarta Barat.","Come and see for yourself. We are in Joglo, Kembangan, West Jakarta.")})+
    sec('<div class="contact">'+
      '<div class="ccard reveal"><span class="ic">'+svg("pin",24)+'</span><h3>'+T("Alamat","Address")+'</h3><address id="alamat">Komplek Taman Alfa Indah Blok A-11, Joglo, Kembangan, Jakarta Barat 11640</address><div class="row"><a class="btn btn-teal btn-sm" href="'+GOOGLE_MAPS+'" target="_blank" rel="noopener">Google Maps</a><button class="btn btn-ghost btn-sm" type="button" id="copy-addr">'+T("Salin","Copy")+'</button></div><p class="toast" id="copy-toast" hidden>'+T("Alamat disalin.","Address copied.")+'</p></div>'+
      '<div class="ccard wa reveal"><span class="ic">'+I.wa+'</span><h3>WhatsApp</h3><p style="font-weight:700;font-size:1.1rem;font-variant-numeric:tabular-nums">0819-1142-3816</p><p class="muted">'+T("Pendaftaran, biaya, dan informasi umum.","Admissions, fees and general enquiries.")+'</p><div class="row">'+wa(T("Chat sekarang","Chat now"),"btn-wa btn-sm")+'</div></div>'+
      '<div class="ccard reveal"><span class="ic">'+svg("cal",24)+'</span><h3>'+T("Kunjungan sekolah","School visits")+'</h3><p class="muted">'+T("Jadwalkan lewat tim marketing kami, ","Book through our marketing team, ")+WA_KUNJUNGAN.nama+'.</p><div class="hours"><div><span>'+T("Senin–Jumat","Mon–Fri")+'</span><b>07.00–15.00</b></div></div><a class="btn btn-sun btn-sm" href="#kunjungan" style="width:max-content">'+T("Jadwalkan School Tour","Book a School Tour")+'</a></div>'+
    '</div>'+'<div style="margin-top:44px" class="stack">'+head(T("Media sosial","Social media"),T("Ikuti Petra Alpha School","Follow Petra Alpha School"))+socCards()+'</div>');
  }
};


/* ---------- TESTIMONI ---------- */
var SHEET_TESTI = [];
function allTesti(){ return TESTIMONI.concat(SHEET_TESTI); }
function stars(n){ n=Math.max(0,Math.min(5,+n||0)); var o=''; for(var i=0;i<5;i++) o+='<span class="'+(i<n?'on':'')+'">★</span>'; return '<div class="stars" aria-label="'+n+'/5">'+o+'</div>'; }
function testiGrid(list){
  return '<div class="testi">'+list.map(function(t,i){
    var peran = Array.isArray(t.peran) ? T(t.peran[0], t.peran[1]||t.peran[0]) : (t.peran||"");
    var ini = String(t.nama||"?").replace(/^(Bapak|Ibu|Bpk\.?|Mr\.?|Mrs\.?|Ms\.?)\s+/i,"").charAt(0).toUpperCase();
    return '<figure class="tcard reveal"><span class="tq" aria-hidden="true">“</span>'+(t.bintang?stars(t.bintang):'')+'<blockquote>'+esc(t.isi||"")+'</blockquote><figcaption><span class="av" style="--h:'+((i*67)%360)+'">'+esc(ini)+'</span><span><b>'+esc(t.nama||"")+'</b><small>'+esc(peran)+'</small></span></figcaption></figure>';
  }).join('')+'</div>';
}
function parseCSV(txt){
  var rows=[],row=[],f='',q=false;
  for(var i=0;i<txt.length;i++){ var c=txt[i];
    if(q){ if(c=='"'){ if(txt[i+1]=='"'){f+='"';i++;} else q=false; } else f+=c; }
    else if(c=='"') q=true; else if(c==','){row.push(f);f='';} else if(c=='\n'){row.push(f);rows.push(row);row=[];f='';} else if(c!='\r') f+=c; }
  if(f||row.length){row.push(f);rows.push(row);} return rows;
}
function loadSheet(){
  if(!TESTIMONI_SHEET_CSV || !window.fetch) return;
  fetch(TESTIMONI_SHEET_CSV).then(function(r){return r.text();}).then(function(txt){
    var rows=parseCSV(txt).slice(1);
    SHEET_TESTI = rows.filter(function(r){ return r.length>=4 && /^(ya|yes|y|tampil)$/i.test((r[r.length-1]||"").trim()); })
      .map(function(r){ return { nama:r[1], peran:r[2], isi:r[3], bintang: r.length>5 ? parseInt(r[4],10) : 5 }; }).reverse();
    var page=CUR_PAGE;
    if(page==='testimoni'||page==='beranda'||page==='keunggulan') route(true);
  }).catch(function(){});
}

/* ---------- VIDEO ---------- */
function ytId(u){ var m=String(u||"").match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([A-Za-z0-9_-]{11})/); return m?m[1]:""; }
function videoCards(list){
  if(!list.length) return '';
  return '<div class="vids">'+list.map(function(v){ var id=ytId(v.youtube), t=Array.isArray(v.judul)?T(v.judul[0],v.judul[1]||v.judul[0]):v.judul;
    var thumb=v.file?(v.poster||v.file.replace(/\.(mp4|webm)$/i,".jpg")):'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';
    return '<button type="button" class="vcard reveal" '+(v.file?'data-video="'+esc(v.file)+'"'+(v.portrait?' data-portrait="1"':''):'data-yt="'+id+'"')+' data-title="'+esc(t)+'"><span class="thumb" style="background-image:url(\''+esc(absUrl(thumb))+'\')"><span class="playbtn" aria-hidden="true">▶</span></span><span class="vt"><small>'+({tutorial:"Tutorial",kegiatan:T("Kegiatan","Activities"),"rumah-pintar":"Rumah Pintar"}[v.kategori]||"Video")+'</small><b>'+esc(t)+'</b></span></button>';
  }).join('')+'</div>';
}
function reelRow(){
  var l=VIDEO.filter(function(v){return v.portrait && v.file;}).slice(0,4); if(!l.length) return '';
  return '<div class="reels">'+l.map(function(v){ var t=T(v.judul[0],v.judul[1]||v.judul[0]);
    return '<button type="button" class="reel reveal" data-video="'+esc(v.file)+'" data-portrait="1" data-title="'+esc(t)+'" aria-label="'+T("Putar video: ","Play video: ")+esc(t)+'"><img src="'+esc(absUrl(v.file.replace(/\.mp4$/i,".jpg")))+'" alt="" loading="lazy" width="720" height="1280"><span class="reel-t"><i aria-hidden="true">▶</i><b>'+esc(t)+'</b></span></button>'; }).join('')+'</div>';
}
function videoEmpty(kat){ return '<div class="empty"><span class="ic2" style="width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--teal-soft);color:var(--teal)">'+svg("play",24)+'</span><h3>'+T("Video segera hadir","Videos coming soon")+'</h3><p class="muted">'+(kat==="tutorial"?T("Video panduan penggunaan dashboard orang tua akan tampil di sini.","Step-by-step guides for the parent dashboard will appear here."):T("Video kegiatan akan tampil di sini. Sementara itu, kunjungi kanal YouTube kami.","Activity videos will appear here. Meanwhile, visit our YouTube channel."))+'</p>'+(function(){var y=SOSMED.filter(function(x){return x.jenis==="youtube"&&x.link;})[0];return y?'<a class="btn btn-teal btn-sm" href="'+y.link+'" target="_blank" rel="noopener">'+T("Buka YouTube Petra","Open Petra on YouTube")+'</a>':'';})()+'</div>'; }
var vmodal=document.createElement('div'); vmodal.className='vmodal'; vmodal.hidden=true;
vmodal.innerHTML='<div class="vbox" role="dialog" aria-label="Video"><div class="vbar"><b id="vtitle"></b><button type="button" class="vx" aria-label="Close">✕</button></div><div class="vframe" id="vframe"></div><a id="vlink" class="btn btn-ghost btn-sm" target="_blank" rel="noopener">YouTube ↗</a></div>';
document.body.appendChild(vmodal);
function closeVideo(){ vmodal.hidden=true; document.getElementById('vframe').innerHTML=''; }
document.addEventListener('click',function(e){
  var lvb=e.target.closest('[data-video]'); if(lvb){ var src=lvb.dataset.video;
    document.getElementById('vtitle').textContent=lvb.dataset.title||"Petra Alpha School";
    document.getElementById('vframe').innerHTML='<video controls autoplay playsinline preload="auto" poster="'+esc(src.replace(/\.(mp4|webm)$/i,".jpg"))+'" style="width:100%;height:100%;background:#000"><source src="'+esc(src)+'" type="video/mp4"></video>';
    var vl=document.getElementById('vlink'); if(vl) vl.style.display='none'; document.getElementById('vframe').classList.toggle('portrait',!!lvb.dataset.portrait); vmodal.hidden=false; return; }
  var v=e.target.closest('[data-yt]'); if(v){ var id=v.dataset.yt; if(!id) return; var vl2=document.getElementById('vlink'); if(vl2) vl2.style.display=''; document.getElementById('vframe').classList.remove('portrait');
    document.getElementById('vtitle').textContent=v.dataset.title;
    document.getElementById('vframe').innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" title="'+esc(v.dataset.title)+'" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    document.getElementById('vlink').href='https://www.youtube.com/watch?v='+id; vmodal.hidden=false; return; }
  if(e.target===vmodal || e.target.closest('.vx')) closeVideo();
});
document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ closeVideo(); var im=document.querySelector('.vmodal img#izimg'); if(im) im.closest('.vmodal').hidden=true; } });

/* ---------- SHARED BLOCKS ---------- */
function phoneMock(){
  var days=[1,1,1,1,1,0,0,1,1,1,2,1,0,0,1,1,1,1,1,0,0,1,1,1,1,1,0,0];
  return '<div class="phone" aria-label="'+T("Contoh tampilan","Sample screen")+'"><div class="notch"></div>'+
    '<div class="screen">'+
      '<div class="ptop"><span>Petra Alpha</span><small>'+T("Dashboard Orang Tua","Parent Dashboard")+'</small></div>'+
      '<div class="notif n1"><span class="nic">'+I.wa+'</span><div><b>Petra Alpha School</b><p>'+T("✅ Ananda telah tiba di sekolah pukul 07.12","✅ Your child arrived at school at 07:12")+'</p></div></div>'+
      '<div class="pstats"><div><b>19</b><small>'+T("Hadir","Present")+'</small></div><div><b>1</b><small>'+T("Izin","Excused")+'</small></div><div><b>0</b><small>'+T("Alpa","Absent")+'</small></div></div>'+
      '<div class="cal">'+days.map(function(d){return '<i class="d'+d+'"></i>';}).join('')+'</div>'+
      '<div class="notif n2"><span class="nic">'+I.wa+'</span><div><b>Petra Alpha School</b><p>'+T("🏠 Ananda pulang pukul 14.05","🏠 Your child left school at 14:05")+'</p></div></div>'+
    '</div><span class="plabel">'+T("Contoh tampilan","Sample screen")+'</span></div>';
}
function digitalBand(){
  return '<div class="dband"><div class="dcopy"><p class="eyebrow">Petra Connect · One Community, One Petra</p><h2>'+T("Tahu anak sudah sampai, detik itu juga","Know your child has arrived, the moment they do")+'</h2><p class="lede">'+T("Anak memindai kartu QR di sekolah, orang tua langsung mendapat notifikasi di aplikasi Petra Connect. Kehadiran, nilai, jadwal, tagihan, pengumuman, dan Live Class ada dalam satu aplikasi.","Your child scans a QR card at school and you instantly get a notification in the Petra Connect app. Attendance, grades, timetable, bills, announcements and Live Class, all in one app.")+'</p><div class="cta"><a class="btn btn-sun" href="#absensi-digital">'+T("Kenali Petra Connect","Discover Petra Connect")+' '+I.arrow+'</a><a class="btn btn-ghost" href="#keamanan">'+T("Keamanan sekolah","School safety")+'</a></div></div>'+phoneMock()+'</div>';
}
function trustRow(){
  var items=[];
  if(SEKOLAH.berdiri) items.push([SEKOLAH.berdiri,T("Tahun berdiri","Established"),T("Pengalaman puluhan tahun mendidik anak Jakarta Barat.","Decades of educating West Jakarta’s children.")]);
  if(SEKOLAH.akreditasi) items.push([SEKOLAH.akreditasi,T("Terakreditasi","Accredited")+(SEKOLAH.akreditasiJenjang?" ("+SEKOLAH.akreditasiJenjang+")":""),T("Diakui secara resmi oleh badan akreditasi nasional.","Officially recognised by the national accreditation board.")]);
  items.push(["3",T("Bahasa","Languages"),T("Indonesia, Inggris, dan Mandarin.","Indonesian, English and Mandarin.")]);
  items.push(["15–20",T("Murid per kelas","Students per class"),T("Setiap anak mendapat perhatian guru.","Every child gets real attention.")]);
  return '<div class="trust">'+items.map(function(x){return '<div class="reveal"><b>'+x[0]+'</b><span>'+x[1]+'</span><small>'+x[2]+'</small></div>';}).join('')+'</div>';
}

/* ---------- NEW / REBUILT PAGES ---------- */
PAGES.profil=function(){ var L=LEVELS(); var yrs=SEKOLAH.berdiri?(new Date().getFullYear()-(+SEKOLAH.berdiri)):0;
  return ph({group:T("Tentang","About"),title:T("Profil Sekolah","School Profile"),icon:"users",photo:FOTO.profil,lede:T("Petra Alpha School adalah sekolah Nasional Plus di Joglo, Kembangan, Jakarta Barat, yang mendampingi anak dari Playgroup sampai SMA"+(SEKOLAH.berdiri?" sejak "+SEKOLAH.berdiri:"")+".","Petra Alpha School is a National Plus school in Joglo, Kembangan, West Jakarta, guiding children from Playgroup to Senior High"+(SEKOLAH.berdiri?" since "+SEKOLAH.berdiri:"")+".")})+subnav(TENTANG(),"profil")+
  sec('<div class="about">'+
    '<div class="stack" style="gap:18px">'+head(T("Tentang kami","About us"),"Petra Alpha School")+
      '<p class="lede">'+T("Petra Alpha adalah sekolah Nasional Plus: kami mengikuti kurikulum nasional sebagai dasar, lalu memperkuatnya dengan bahasa Inggris, Mandarin, dan program keterampilan. Satu sekolah untuk seluruh perjalanan belajar anak, dari usia bermain sampai siap kuliah.","Petra Alpha is a National Plus school: we follow the Indonesian national curriculum as our foundation, then strengthen it with English, Mandarin and a skills programme. One school for your child’s whole learning journey, from playtime to university readiness.")+'</p>'+
      '<p class="muted">'+T("Dari PG sampai SMA dalam satu kepemimpinan sekolah, dengan kelas kecil 15–20 murid, SPP yang tetap sampai lulus, dan sistem absensi digital yang membuat orang tua selalu tenang.","One school leadership from Playgroup to Grade 12, small classes of 15–20, fees fixed until graduation, and a digital attendance system that gives parents peace of mind.")+'</p></div>'+
    '<div class="idcard">'+
      (SEKOLAH.berdiri?'<div><span>'+T("Berdiri","Established")+'</span><b>'+SEKOLAH.berdiri+(yrs>0?' <small>· '+yrs+' '+T("tahun","years")+'</small>':'')+'</b></div>':'')+
      (SEKOLAH.akreditasi?'<div><span>'+T("Akreditasi","Accreditation")+'</span><b>'+SEKOLAH.akreditasi+(SEKOLAH.akreditasiJenjang?' <small>· '+SEKOLAH.akreditasiJenjang+'</small>':'')+'</b></div>':'')+
      '<div><span>'+T("Jenis","Type")+'</span><b>'+T("Sekolah Nasional Plus","National Plus school")+'</b></div>'+
      '<div><span>'+T("Jenjang","Levels")+'</span><b>PG · TK · SD · SMP · SMA</b></div>'+
      '<div><span>'+T("Bahasa","Languages")+'</span><b>Indonesia · English · 中文</b></div>'+
      '<div><span>'+T("Keamanan","Safety")+'</span><b>'+T("66 kamera CCTV · termasuk di dalam kelas","66 CCTV cameras · incl. every classroom")+'</b></div>'+
      (SEKOLAH.npsn||[]).map(function(n){return '<div><span>NPSN '+n[0]+'</span><b>'+n[1]+'</b></div>';}).join('')+
      '<div><span>'+T("Alamat","Address")+'</span><b style="font-size:.92rem">Komplek Taman Alfa Indah Blok A-11, Joglo, Kembangan, Jakarta Barat 11640</b></div>'+
    '</div></div>')+
  sec('<div class="vm">'+
    '<article class="vm-v reveal"><p class="eyebrow">'+T("Visi","Vision")+'</p><h2>'+VISI+'</h2><p>'+T("Kami percaya setiap anak dapat menulis bab penting dalam sejarah, di keluarganya, di masyarakat, dan di bidang yang ia tekuni. Sekolah hadir untuk menyiapkannya sejak dini.","We believe every child can write an important chapter in history, in their family, their community and their field. Our school exists to prepare them from the very start.")+'</p><span class="han" lang="zh" aria-hidden="true">史</span></article>'+
    '<article class="vm-m reveal"><p class="eyebrow">'+T("Misi","Mission")+'</p><ol class="misi">'+MISI.map(function(m){return '<li>'+T(m[0],m[1])+'</li>';}).join('')+'</ol></article>'+
  '</div>',"padding-top:0")+
  sec(head(T("Jajaran pimpinan","Leadership"),T("Orang-orang di balik Petra Alpha","The people behind Petra Alpha"),T("Sekolah dinaungi yayasan, dipimpin satu kepala sekolah untuk seluruh jenjang bersama wakil kepala sekolah per jenjang.","The school is run by a foundation and led by one principal for all levels, supported by vice principals for each level."))+
    '<div class="leaders">'+JAJARAN.map(function(j,i){var col=["var(--night)","var(--c-tk)","var(--c-sd)","var(--c-smp)","var(--c-sma)"][i]||"var(--teal)";
      return '<article class="leader reveal" style="--lc:'+col+'"><span class="lph"'+(j.foto?' style="background-image:'+photoUrl(j.foto)+'"':'')+'>'+(j.foto?'':(j.nama?esc(j.nama.replace(/^(Bapak|Ibu|Bpk\.?|Mr\.?|Mrs\.?|Ms\.?)\s+/i,"").charAt(0)):svg("users",26)))+'</span><b>'+(j.nama?esc(j.nama):T(j.jabatan[0],j.jabatan[1]))+'</b>'+(j.nama?'<small>'+T(j.jabatan[0],j.jabatan[1])+'</small>':'')+'</article>';}).join('')+'</div>'+
    '<div class="org" style="margin-top:8px"><div class="row3"><div class="node">'+T("±31 guru","±31 teachers")+'<small>'+T("Semua jenjang","All levels")+'</small></div><div class="node">'+T("4 staf kantor","4 office staff")+'<small>'+T("Administrasi & pendaftaran","Administration & admissions")+'</small></div><div class="node">'+T("±12 staf pendukung","±12 support staff")+'<small>'+T("Kebersihan, keamanan, pengemudi","Cleaning, security, drivers")+'</small></div></div></div>',"padding-top:0")+
  sec(head(T("Keunggulan","What sets us apart"),T("Mengapa keluarga memilih Petra Alpha","Why families choose Petra Alpha"))+trustRow()+'<a class="btn btn-teal" href="#keunggulan" style="justify-self:start">'+T("Lihat semua keunggulan","See all our strengths")+' '+I.arrow+'</a>',"padding-top:0")+
  sec(ctaband(T("Ingin mengenal kami langsung?","Want to meet us in person?"),T("Jadwalkan kunjungan dan bertemu kepala sekolah.","Book a visit and meet our principals.")),"padding-top:0");
};

PAGES.keunggulan=function(){
  var R=REASONS();
  var t=allTesti();
  return ph({group:T("Tentang","About"),title:T("Mengapa Petra Alpha?","Why Petra Alpha?"),icon:"star",lede:T("Memilih sekolah adalah salah satu keputusan terpenting bagi keluarga. Inilah alasan orang tua mempercayakan anaknya kepada kami.","Choosing a school is one of the most important decisions a family makes. Here is why parents trust us with their children."),cta:'<a class="btn btn-sun" href="#kunjungan">'+T("Buktikan langsung, jadwalkan kunjungan","See for yourself — book a visit")+'</a>'})+subnav(TENTANG(),"keunggulan")+
  sec(trustRow())+
  sec(head(T("Enam alasan","Six reasons"),T("Yang membuat orang tua tenang","What gives parents peace of mind"))+
    '<div class="reasons">'+R.map(function(r){return '<a class="reason reveal" href="#'+r[4]+'" style="--lc:'+r[1]+'"><span class="ic">'+svg(r[0],26)+'</span><h3>'+r[2]+'</h3><p>'+r[3]+'</p><span class="go">'+T("Selengkapnya","Learn more")+' '+I.arrow+'</span></a>';}).join('')+'</div>',"padding-top:0")+
  sec('<div class="lang-duo">'+
    '<article class="reveal"><span class="big-word">Hello</span><h3>'+T("Keunggulan bahasa Inggris","Our English advantage")+'</h3>'+checklist([T("Dilatih empat keterampilan: listening, speaking, reading, writing","All four skills: listening, speaking, reading, writing"),T("Dipakai aktif dalam kegiatan kelas dan presentasi","Used actively in class activities and presentations"),T("English Club untuk latihan berbicara","English Club for extra speaking practice")],"#fff")+'<a class="btn btn-sun btn-sm" href="#bahasa-inggris">'+T("Program Bahasa Inggris","English Programme")+'</a></article>'+
    '<article class="reveal"><span class="big-word" lang="zh">你好</span><h3>'+T("Keunggulan Mandarin","Our Mandarin advantage")+'</h3>'+checklist([T("Mata pelajaran wajib, bukan sekadar ekskul","A core subject, not just a club"),T("Dimulai sejak PG dan TK","Starts from Playgroup and Kindergarten"),T("Bertahap sampai SMA dalam satu sekolah","Continuous to Grade 12 in one school")],"#fff")+'<a class="btn btn-sun btn-sm" href="#mandarin">'+T("Program Mandarin","Mandarin Programme")+'</a></article>'+
  '</div>',"padding-top:0")+
  sec(head(T("Saat berkunjung","When you visit"),T("Hal yang bisa Anda buktikan sendiri","Things you can see for yourself"))+
    '<div class="sub-grid"><div class="card">'+checklist([T("Suasana kelas dengan jumlah murid terbatas","Classrooms with small numbers of students"),T("Bagaimana anak memakai bahasa Inggris dan Mandarin","How children use English and Mandarin"),T("Cara kerja absensi digital dan dashboard orang tua","How the digital attendance and parent dashboard work"),T("Bertemu langsung kepala sekolah jenjang yang dituju","Meeting the principal of your chosen level")])+'</div>'+
    '<div class="card en-quote"><span class="big-quote">“</span><p class="q">'+VISI+'</p><p class="muted">'+T("Visi Petra Alpha School","Petra Alpha School’s vision")+'</p></div></div>',"padding-top:0")+
  (t.length?sec(head(T("Kata orang tua","What parents say"),T("Dipercaya keluarga Petra","Trusted by Petra families"))+testiGrid(t.slice(0,6)),"padding-top:0"):'')+
  sec(ctaband(T("Lihat sendiri bedanya","See the difference for yourself"),T("Kunjungi kelas dan ngobrol dengan guru kami.","Visit a class and talk with our teachers.")),"padding-top:0");
};

PAGES.testimoni=function(){
  var t=allTesti();
  return ph({group:T("Tentang","About"),title:T("Testimoni Orang Tua","Parent Testimonials"),icon:"talk",color:"var(--c-sma)",lede:T("Cerita langsung dari keluarga yang sudah bersama Petra Alpha School.","Stories straight from the families who are part of Petra Alpha School."),cta:(TESTIMONI_FORM?'<a class="btn btn-sun" href="'+TESTIMONI_FORM+'" target="_blank" rel="noopener">'+T("Tulis testimoni Anda","Write your testimonial")+'</a>':'')})+subnav(TENTANG(),"testimoni")+
  sec(t.length?testiGrid(t):'<div class="empty"><span class="ic2" style="width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--teal-soft);color:var(--teal)">'+svg("talk",24)+'</span><h3>'+T("Testimoni segera hadir","Testimonials coming soon")+'</h3><p class="muted">'+T("Kami sedang mengumpulkan cerita dari orang tua murid Petra Alpha.","We are gathering stories from Petra Alpha parents.")+'</p></div>')+
  sec('<div class="writebox reveal"><div><p class="eyebrow">'+T("Untuk orang tua murid","For Petra parents")+'</p><h2>'+T("Bagikan pengalaman Anda","Share your experience")+'</h2><p class="lede">'+T("Testimoni Anda membantu keluarga lain mengenal Petra Alpha. Setiap testimoni ditinjau tim sekolah sebelum ditampilkan.","Your words help other families get to know Petra Alpha. Every testimonial is reviewed by our team before it appears.")+'</p></div>'+
    (TESTIMONI_FORM?'<a class="btn btn-sun" href="'+TESTIMONI_FORM+'" target="_blank" rel="noopener">'+T("Tulis testimoni","Write a testimonial")+' '+I.arrow+'</a>':'<a class="btn btn-wa wa-link" href="#" target="_blank" rel="noopener">'+I.wa+' '+T("Kirim lewat WhatsApp","Send via WhatsApp")+'</a>')+'</div>',"padding-top:0");
};

PAGES.video=function(){
  var tut=VIDEO.filter(function(v){return v.kategori==="tutorial";}), keg=VIDEO.filter(function(v){return v.kategori!=="tutorial";});
  return ph({group:T("Tentang","About"),title:T("Video & Tutorial","Videos & Tutorials"),icon:"play",color:"#E0301E",lede:T("Panduan penggunaan dashboard orang tua dan video kegiatan sekolah.","Guides for the parent dashboard and videos of school life.")})+subnav(TENTANG(),"video")+
  sec(head("Tutorial",T("Panduan dashboard orang tua","Parent dashboard guides"),T("Langkah demi langkah memakai absensi digital dan dashboard orang tua.","Step-by-step help with the digital attendance and parent dashboard."))+(tut.length?videoCards(tut):videoEmpty("tutorial")))+
  sec(head(T("Kegiatan","Activities"),T("Kehidupan di Petra Alpha","Life at Petra Alpha"))+(keg.length?videoCards(keg):videoEmpty("kegiatan")),"padding-top:0");
};

PAGES["rumah-pintar"]=function(){
  var g=FOTO.galeriRumahPintar||[], v=VIDEO.filter(function(x){return x.kategori==="rumah-pintar";});
  return ph({group:T("Tentang","About"),title:"Rumah Pintar Petra Alpha School",icon:"heart",color:"var(--c-tk)",photo:FOTO.rumahPintar,lede:T("Program CSR (Corporate Social Responsibility) Petra Alpha School setiap hari Sabtu, sebagai wujud kepedulian sekolah kepada masyarakat sekitar.","Petra Alpha School’s CSR (Corporate Social Responsibility) programme, held every Saturday to serve our surrounding community."),cta:wa(T("Tanya tentang Rumah Pintar","Ask about Rumah Pintar"))})+subnav(TENTANG(),"rumah-pintar")+
  sec('<div class="rp"><div class="rp-day reveal"><span class="eyebrow">'+T("Jadwal","Schedule")+'</span><b>'+T("Setiap Sabtu","Every Saturday")+'</b><p>'+T("Rumah Pintar hadir rutin setiap akhir pekan.","Rumah Pintar runs every weekend.")+'</p></div>'+
    '<div class="stack" style="gap:18px">'+head(T("Tujuan program","Programme objectives"),T("Mengapa Rumah Pintar ada","Why Rumah Pintar exists"))+
      '<ol class="goals">'+RUMAH_PINTAR.tujuan.map(function(t){return '<li class="reveal">'+T(t[0],t[1])+'</li>';}).join('')+'</ol></div></div>')+
  sec('<div class="rp-vals">'+
    '<article class="card lift reveal"><span class="ic2">'+svg("book",24)+'</span><h3>'+T("Berbagi ilmu","Sharing knowledge")+'</h3><p>'+T("Membuka kesempatan belajar bagi masyarakat sekitar sekolah.","Opening learning opportunities for our neighbours.")+'</p></article>'+
    '<article class="card lift reveal"><span class="ic2">'+svg("heart",24)+'</span><h3>'+T("Menanamkan kepedulian","Growing compassion")+'</h3><p>'+T("Murid Petra belajar bahwa pendidikan juga berarti peduli pada sesama.","Petra students learn that education also means caring for others.")+'</p></article>'+
    '<article class="card lift reveal"><span class="ic2">'+svg("hand",24)+'</span><h3>'+T("Melayani","Serving")+'</h3><p>'+T("History Makers dimulai dari keberanian untuk melayani.","History Makers begin with the courage to serve.")+'</p></article>'+
  '</div>',"padding-top:0")+
  sec(head(T("Dokumentasi","Moments"),T("Foto & video Rumah Pintar","Rumah Pintar in photos & video"))+
    (v.length?videoCards(v):'')+
    (g.length?'<div class="gallery">'+g.map(function(f){ var cap=Array.isArray(f[1])?T(f[1][0],f[1][1]):(f[1]||""); return '<figure><img src="'+esc(f[0])+'" alt="'+esc(cap||"Rumah Pintar")+'" loading="lazy">'+(cap?'<figcaption>'+esc(cap)+'</figcaption>':'')+'</figure>';}).join('')+'</div>':'')+
    (!v.length&&!g.length?'<div class="empty"><span class="ic2" style="width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:color-mix(in srgb,var(--c-tk) 14%,transparent);color:var(--c-tk)">'+svg("palette",24)+'</span><h3>'+T("Foto dan video segera hadir","Photos and videos coming soon")+'</h3><p class="muted">'+T("Dokumentasi kegiatan Rumah Pintar akan tampil di sini.","Rumah Pintar moments will be shared here.")+'</p></div>':''),"padding-top:0")+
  sec(ctaband(T("Ingin tahu lebih banyak atau ikut mendukung?","Want to learn more or support us?"),T("Hubungi kami untuk informasi kegiatan Rumah Pintar.","Contact us to learn about Rumah Pintar activities.")),"padding-top:0");
};

PAGES["absensi-digital"]=function(){
  var steps=[["qr",T("Scan kartu QR","Scan the QR card"),T("Anak memindai kartu QR pribadinya saat tiba dan pulang sekolah.","Your child scans their personal QR card on arrival and departure.")],
             ["check",T("Tercatat otomatis","Recorded automatically"),T("Jam kehadiran langsung tersimpan di sistem sekolah, tanpa absen manual.","The time is saved in the school system instantly, no paper registers.")],
             ["wa",T("Notifikasi ke orang tua","Alert to parents"),T("Orang tua menerima notifikasi di aplikasi Petra Connect saat itu juga.","Parents receive a notification in the Petra Connect app right away.")],
             ["chart",T("Tampil di dashboard","Shown on the dashboard"),T("Riwayat kehadiran bisa dilihat kapan saja di dashboard orang tua.","The full attendance history is available any time in the parent dashboard.")]];
  var stepIco={qr:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M17 20h4v-3M14 20v.01"/></svg>',check:svg("shield",26),wa:svg("bell",26),chart:svg("layers",26)};
  var feats=[["phone",T("Notifikasi masuk & pulang","Arrival & departure alerts"),T("Notifikasi otomatis di HP setiap anak tiba dan pulang sekolah.","An automatic phone alert every time your child arrives and leaves.")],["cctv","Live Class",T("Lihat suasana kelas anak langsung lewat CCTV kelas (PG–SD 6) pada jam pelajaran.","Watch your child’s classroom live through the class camera (Playgroup–Grade 6) during lesson hours.")],
             ["report",T("Nilai & rapor","Grades & report cards"),T("Pantau nilai dan rapor anak langsung dari HP.","Follow your child’s grades and report cards from your phone.")],
             ["task",T("Tugas & jadwal","Assignments & timetable"),T("Lihat tugas, jadwal pelajaran, dan kalender akademik.","See assignments, class timetables and the academic calendar.")],
             ["bell",T("Pengumuman & pesan","Announcements & messages"),T("Terima pengumuman sekolah dan berkirim pesan dengan guru.","Receive school announcements and message teachers directly.")],
             ["wallet",T("Tagihan sekolah","School billing"),T("Cek tagihan SPP dan biaya kegiatan secara transparan.","Check tuition and activity fees clearly.")],
             ["palette",T("Galeri foto kegiatan","Activity photo gallery"),T("Lihat foto kegiatan anak di sekolah.","See photos of school activities.")],
             ["cal",T("Riwayat kehadiran","Attendance history"),T("Lihat rekap hadir, izin, dan tidak hadir per hari maupun per bulan.","See present, excused and absent days, by day or by month.")],
             ["sun",T("Notifikasi langsung di HP","Instant phone notifications"),T("Pemberitahuan muncul di HP seperti chat, tanpa perlu membuka website.","Alerts pop up on your phone like a chat message.")],
             ["play",T("Tanpa unduh dari Play Store","No app store download"),T("Dibuka lewat browser dan bisa dipasang di layar utama Android maupun iPhone.","Opens in your browser and can be added to your Android or iPhone home screen.")],
             ["shield",T("Aman & pribadi","Secure & private"),T("Setiap orang tua masuk dengan akun sendiri dan hanya melihat data anaknya.","Each parent logs in with their own account and only sees their own child’s data.")],
             ["users",T("Guru & kepala sekolah terhubung","Teachers & principals connected"),T("Guru menyusun rencana pembelajaran mingguan yang diperiksa kepala sekolah.","Teachers submit weekly lesson plans that are reviewed by the principal.")]];
  var portals=[["users",T("Orang Tua","Parents"),T("Kehadiran, nilai, tugas, tagihan, dan pesan guru.","Attendance, grades, assignments, billing and teacher messages.")],["cap",T("Murid (kelas 5–12)","Students (Grades 5–12)"),T("Jadwal, tugas, nilai, dan pengumuman.","Timetable, assignments, grades and announcements.")],["book",T("Guru & Kepala Sekolah","Teachers & Principals"),T("Absensi, nilai, rencana mingguan, dan komunikasi.","Attendance, grades, weekly plans and communication.")],["shield","Admin",T("Pengelolaan data sekolah.","School data management.")]];
  var adv=[[T("Tenang setiap pagi","Peace of mind every morning"),T("Tidak perlu menebak apakah anak sudah sampai.","No more wondering whether your child has arrived.")],[T("Transparan","Transparent"),T("Data kehadiran tercatat rapi dan bisa dicek kapan saja.","Attendance is recorded clearly and can be checked any time.")],[T("Cepat & akurat","Fast & accurate"),T("Scan QR hanya butuh sekejap dan tidak ada salah catat.","A QR scan takes a moment, with no recording mistakes.")],[T("Ramah lingkungan","Paperless"),T("Tidak ada lagi buku absen kertas.","No more paper registers.")]];
  return ph({group:T("Fasilitas","Facilities"),title:T("Petra Connect: Absensi Digital & Aplikasi Orang Tua","Petra Connect: Digital Attendance & Parent App"),icon:"phone",color:"var(--wa)",lede:T("Petra Connect adalah aplikasi sekolah milik Petra Alpha. Absensi kartu QR, notifikasi langsung ke HP orang tua, Live Class, nilai, jadwal, dan tagihan dalam satu tempat. One Community, One Petra.","Petra Connect is Petra Alpha’s own school app. QR-card attendance, instant alerts to parents’ phones, Live Class, grades, timetable and bills in one place. One Community, One Petra."),cta:(SEKOLAH.portalOrangTua?'<a class="btn btn-sun" href="'+SEKOLAH.portalOrangTua+'" target="_blank" rel="noopener">'+T("Masuk ke dashboard","Log in to the dashboard")+'</a>':'')+'<a class="btn btn-ghost" href="#video">'+T("Tonton tutorial","Watch the tutorials")+'</a>'})+subnav(FASNAV(),"absensi-digital")+
  sec('<div class="dband light">'+
    '<div class="dcopy">'+head(T("Cara kerja","How it works"),T("Empat langkah, hitungan detik","Four steps, a few seconds"))+
      '<ol class="flow">'+steps.map(function(s){return '<li class="reveal"><span class="fi">'+stepIco[s[0]]+'</span><div><b>'+s[1]+'</b><p>'+s[2]+'</p></div></li>';}).join('')+'</ol></div>'+
    phoneMock()+'</div>')+
  sec(head(T("Fitur dashboard","Dashboard features"),T("Dashboard untuk orang tua & murid","A dashboard for parents & students"))+
    '<div class="skills">'+feats.map(function(f){return '<article class="card lift reveal"><span class="ic" style="width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:color-mix(in srgb,var(--wa) 14%,transparent);color:var(--wa)">'+svg(f[0],24)+'</span><h3>'+f[1]+'</h3><p>'+f[2]+'</p></article>';}).join('')+'</div>',"padding-top:0")+
  (SEKOLAH.portalOrangTua?sec('<div class="portalband reveal"><div class="stack" style="gap:14px"><p class="eyebrow">Portal Petra Alpha</p><h2>'+T("Satu portal untuk seluruh keluarga sekolah","One portal for the whole school community")+'</h2><p class="lede">'+T("Orang tua, murid, guru, dan admin masuk ke portal yang sama dengan akun masing-masing.","Parents, students, teachers and admins log in to the same portal with their own accounts.")+'</p>'+portalBtn("btn-lg",T("Masuk ke Portal","Log in to the Portal"))+'</div>'+
    '<div class="portals">'+portals.map(function(x){return '<a class="pcard" href="'+SEKOLAH.portalOrangTua+'" target="_blank" rel="noopener"><span class="ic2">'+svg(x[0],22)+'</span><b>'+x[1]+'</b><small>'+x[2]+'</small></a>';}).join('')+'</div></div>',"padding-top:0"):'')+
  sec(head(T("Keunggulan","Advantages"),T("Mengapa orang tua menyukainya","Why parents love it"))+
    '<div class="trust">'+adv.map(function(a,i){return '<div class="reveal"><b>✓</b><span>'+a[0]+'</span><small>'+a[1]+'</small></div>';}).join('')+'</div>',"padding-top:0")+
  sec(head("Tutorial",T("Belajar memakai dashboard","Learn to use the dashboard"))+(VIDEO.filter(function(v){return v.kategori==="tutorial";}).length?videoCards(VIDEO.filter(function(v){return v.kategori==="tutorial";}).slice(0,3)):videoEmpty("tutorial")),"padding-top:0")+
  sec(ctaband(T("Lihat langsung cara kerjanya","See it in action"),T("Kami tunjukkan absensi digital dan dashboard saat Anda berkunjung.","We’ll show you the system when you visit.")),"padding-top:0");
};




/* ---------- ARTIKEL & BERITA ----------
   ARTIKEL_API : link Web App Google Apps Script dari Sheet "Artikel Website Petra" (…/exec). Kosong = hanya artikel bawaan di bawah.
   Artikel dari Sheet otomatis tampil. Artikel bawaan (ARTIKEL_BAWAAN) sudah punya halaman sendiri yang terbaca Google & AI. */
var ARTIKEL_API = "https://script.google.com/macros/s/AKfycbzV3EyeBqSzYCp2gOBtFZpJboJ8A5FV9JMqGk8p0PLOBK4EoukPXuAVmyStE5oLjqIl/exec";
/*ARTIKEL_BAKED*/var ART_BAKED = ["tanda-anak-siap-masuk-playgroup", "doa-pagi-dan-chapel-membentuk-karakter", "petra-connect-aplikasi-orang-tua", "mengapa-kelas-kecil-penting", "pertanyaan-saat-school-tour-sd-nasional-plus", "rumah-pintar-mengajar-anak-melayani", "belajar-mandarin-sejak-tk", "program-nasional-atau-petra-plus-smp-sma", "spp-tetap-sampai-lulus-merencanakan-biaya", "screen-time-anak-usia-dini-orang-tua-bekerja", "ekstrakurikuler-petra-alpha-school", "kebiasaan-kecil-membangun-kemandirian-anak", "a-warm-safe-place-to-grow-arti"];/*END*/
/*ARTIKEL_BAWAAN*/var ARTIKEL_BAWAAN = [{"slug": "classmeet-2026-student-of-the-semester", "tgl": "2026-12-23", "kat": ["Berita Sekolah", "School News"], "foto": "foto/classmeet-2026.jpg", "judul": ["Classmeet Desember 2026: Tawa di Lapangan dan Penghargaan Student of the Semester", "Class Meeting December 2026: Laughter on the Court and Our Students of the Semester"], "ringkas": ["Menjelang libur, murid Petra Alpha School berkumpul di lapangan untuk Classmeet, bermain bersama dan memberi tepuk tangan untuk penerima Student of the Semester.", "Before the holidays, Petra Alpha School students gathered on the court for Class Meeting, played together and applauded the Students of the Semester."], "isi": ["## Menutup semester dengan gembira\nRabu, 9 Desember 2026, lapangan Petra Alpha School di Joglo ramai sejak pagi. Tidak ada buku pelajaran hari itu. Murid datang dengan kaus warna-warni, berkumpul di pinggir lapangan basket, dan menyemangati temannya. Inilah Classmeet, kegiatan bersama di akhir semester.\n\n## Student of the Semester\nSalah satu momen yang paling ditunggu adalah penghargaan **Student of the Semester**. Penerimanya maju ke depan, mengenakan selempang hijau, dan menerima hadiah di hadapan teman dan guru.\n\nBagi kami, penghargaan ini bukan untuk membandingkan anak. Ini cara sekolah berkata: usahamu selama satu semester kami lihat.\n\n## Mengapa Classmeet penting untuk anak\n- **Bergerak dan bermain.** Setelah satu semester belajar, tubuh dan pikiran anak butuh jeda.\n- **Kerja sama.** Anak belajar mendukung teman, menang dengan rendah hati, dan kalah dengan lapang dada.\n- **Berani tampil.** Maju ke depan atau memegang mikrofon di hadapan teman melatih rasa percaya diri.\n\n## Pertanyaan untuk di rumah\nRapor memberi angka, tetapi obrolan memberi cerita. Coba tanyakan kepada anak selama liburan:\n\n- Hal apa yang paling kamu banggakan semester ini?\n- Siapa teman yang paling banyak membantumu?\n- Apa satu hal yang mau kamu coba di semester depan?\n\n## Ingin melihat suasananya langsung?\nJadwalkan [School Tour & Trial Class](/kunjungan) dan lihat sendiri keseharian murid di Petra Alpha School.", "## Ending the semester with joy\nOn Wednesday, 9 December 2026, the court at Petra Alpha School in Joglo was busy from the morning. There were no textbooks that day. Students came in colourful T-shirts, gathered beside the basketball court and cheered for their friends. This is Class Meeting, our shared activity at the end of the semester.\n\n## Student of the Semester\nOne of the most awaited moments was the **Student of the Semester** award. The recipients came forward, put on a green sash and received their prizes in front of friends and teachers.\n\nFor us, this award is not about comparing children. It is the school’s way of saying: we saw your effort this semester.\n\n## Why Class Meeting matters for children\n- **Moving and playing.** After a semester of learning, body and mind need a break.\n- **Teamwork.** Children learn to support friends, win humbly and lose gracefully.\n- **Courage.** Stepping forward or holding a microphone in front of friends builds confidence.\n\n## Questions to ask at home\nA report card gives numbers, but a conversation gives stories. Try asking your child over the holidays:\n\n- What are you most proud of this semester?\n- Which friend helped you the most?\n- What is one thing you would like to try next semester?\n\n## Would you like to see it for yourself?\nBook a [School Tour & Trial Class](/kunjungan) and see daily life at Petra Alpha School."], "faq": [[["Apa itu Classmeet di Petra Alpha School?", "Classmeet adalah kegiatan bersama murid di akhir semester, berisi permainan di lapangan dan pemberian penghargaan."], ["Apa itu Student of the Semester?", "Penghargaan yang diberikan sekolah kepada murid pada akhir semester, diserahkan di hadapan teman dan guru."]], [["What is Class Meeting at Petra Alpha School?", "Class Meeting is a shared end-of-semester activity for students, with games on the court and an awards presentation."], ["What is Student of the Semester?", "An award the school gives to students at the end of the semester, presented in front of friends and teachers."]]]}, {"slug": "natal-2026-petra-alpha-school", "tgl": "2026-12-14", "kat": ["Berita Sekolah", "School News"], "foto": "foto/natal-2026.jpg", "judul": ["Natal 2026 di Petra Alpha School: Dari PG sampai SMA Merayakan Kelahiran Yesus", "Christmas 2026 at Petra Alpha School: From Playgroup to Grade 12, Celebrating the Birth of Jesus"], "ringkas": ["Aula sekolah penuh lagu, tarian, dan sukacita. Begini suasana perayaan Natal 2026 keluarga besar Petra Alpha School di Joglo, Jakarta Barat.", "A school hall full of songs, dancing and joy. Here’s what Christmas 2026 looked like for the Petra Alpha School family in Joglo, West Jakarta."], "isi": ["## Natal bersama satu keluarga sekolah\nBulan Desember ini, murid Petra Alpha School dari PG, TK, SD, SMP, sampai SMA berkumpul di aula sekolah untuk merayakan Natal 2026 bersama guru-guru mereka. Aula dihias pohon Natal, rangkaian bunga putih, rusa hias, dan untaian hiasan merah-hijau.\n\nBagi Petra Alpha School sebagai sekolah Kristen Nasional Plus, Natal bukan sekadar acara tahunan. Natal adalah waktu untuk bersyukur atas kasih Tuhan yang terbesar: kelahiran Yesus.\n\n## Lagu, pujian, dan tarian\n- Paduan suara murid menyanyikan lagu pujian, termasuk **Goodness of God**.\n- Seluruh aula ikut bernyanyi lagu Natal **Gita Sorga Bergema**.\n- Murid tampil bernyanyi dan menari di panggung, dan teman-teman dari jenjang lain ikut bersukacita.\n\nPenampilan ini dipersiapkan murid bersama guru mereka. Bagi anak, berdiri di panggung dan memuji Tuhan bersama teman adalah pengalaman yang membangun keberanian dan rasa percaya diri.\n\n## Iman yang dihidupi setiap hari\nPerayaan Natal adalah puncak dari kebiasaan yang dijalani sepanjang tahun:\n| Kegiatan | Di Petra Alpha School |\n| Doa pagi | Setiap hari sekolah dimulai dengan doa bersama di kelas |\n| Chapel | Ibadah rutin untuk setiap jenjang |\n| Pendidikan Agama Kristen | Mata pelajaran di setiap jenjang |\n| Natal & Paskah | Dirayakan bersama seluruh keluarga sekolah |\n\nSemua ini sejalan dengan visi sekolah, To Raise A Generation Of History Makers, dan konsep A Warm, Safe Place To Grow.\n\n## Terima kasih\nTerima kasih untuk guru, orang tua, dan anak-anak yang membuat perayaan tahun ini begitu hangat. Selamat Natal 2026 dan Tahun Baru 2027 dari keluarga besar Petra Alpha School.\n\nIngin melihat suasana sekolah secara langsung? Jadwalkan [School Tour & Trial Class](/kunjungan).", "## Christmas together as one school family\nThis December, Petra Alpha School students from Playgroup, Kindergarten, Primary, Junior High and Senior High gathered in the school hall to celebrate Christmas 2026 with their teachers. The hall was decorated with Christmas trees, white flower arrangements, reindeer figures and red-and-green garlands.\n\nFor Petra Alpha School, a Christian National Plus school, Christmas is more than a yearly event. It is a time to give thanks for God’s greatest gift of love: the birth of Jesus.\n\n## Songs, worship and dancing\n- The student choir sang worship songs, including **Goodness of God**.\n- The whole hall joined in the Christmas carol **Gita Sorga Bergema** (Hark! The Herald Angels Sing).\n- Students sang and danced on stage, and friends from other levels joined in the joy.\n\nThe performances were prepared by students together with their teachers. For children, standing on stage and praising God with friends builds courage and confidence.\n\n## Faith lived out every day\nThe Christmas celebration is the high point of habits practised all year:\n| Activity | At Petra Alpha School |\n| Morning prayer | Every school day starts with prayer together in class |\n| Chapel | Regular services for every level |\n| Christian Religious Education | A subject at every level |\n| Christmas & Easter | Celebrated together by the whole school family |\n\nAll of this reflects the school’s vision, To Raise A Generation Of History Makers, and its promise of A Warm, Safe Place To Grow.\n\n## Thank you\nThank you to the teachers, parents and children who made this year’s celebration so warm. Merry Christmas 2026 and a Happy New Year 2027 from the whole Petra Alpha School family.\n\nWould you like to see the school for yourself? Book a [School Tour & Trial Class](/kunjungan)."], "faq": [[["Apakah Petra Alpha School merayakan Natal setiap tahun?", "Ya. Sebagai sekolah Kristen Nasional Plus, Petra Alpha School merayakan Natal dan Paskah setiap tahun bersama murid dari PG sampai SMA dan para guru."], ["Apa kegiatan rohani rutin di Petra Alpha School?", "Doa pagi setiap hari sekolah, Chapel rutin untuk setiap jenjang, Pendidikan Agama Kristen di setiap jenjang, serta retret murid."], ["Di mana lokasi Petra Alpha School?", "Komplek Taman Alfa Indah Blok A-11, Joglo, Kembangan, Jakarta Barat 11640."]], [["Does Petra Alpha School celebrate Christmas every year?", "Yes. As a Christian National Plus school, Petra Alpha School celebrates Christmas and Easter every year with students from Playgroup to Grade 12 and their teachers."], ["What regular spiritual activities does Petra Alpha School have?", "Morning prayer every school day, regular Chapel for every level, Christian Religious Education at every level, and student retreats."], ["Where is Petra Alpha School?", "Komplek Taman Alfa Indah Blok A-11, Joglo, Kembangan, West Jakarta 11640."]]]}, {"slug": "pendaftaran-2027-2028-dibuka", "tgl": "2026-12-14", "kat": ["Berita Sekolah", "School News"], "foto": "foto/w-tk-bersama.jpg", "judul": ["Pendaftaran Murid Baru 2027/2028 Dibuka: Kuota Kelas, Gelombang, dan Alur Pendaftaran", "Admissions for 2027/2028 Are Open: Class Places, Enrolment Waves and How to Apply"], "ringkas": ["Petra Alpha School membuka pendaftaran tahun ajaran 2027/2028 untuk Toddler sampai SMA. Kuota tiap kelas terbatas. Ini yang perlu orang tua ketahui.", "Petra Alpha School is now accepting applications for the 2027/2028 school year, from Toddler to Grade 12. Places in each class are limited. Here’s what parents need to know."], "isi": ["## Pendaftaran 2027/2028 sudah dibuka\nPetra Alpha School di Joglo, Jakarta Barat, membuka pendaftaran murid baru tahun ajaran 2027/2028 untuk Toddler, PG, TK A, TK B, SD, SMP, dan SMA. Murid pindahan di kelas lain juga diterima selama kuota masih tersedia.\n\n## Kuota kelas terbatas\nKelas di Petra Alpha School sengaja dibuat kecil, supaya guru benar-benar mengenal setiap anak.\n| Kelas awal | Kuota per kelas |\n| Playgroup | 10–15 murid |\n| TK A / K1 | 15–20 murid |\n| TK B / K2 | 15–20 murid |\n| SD kelas 1 | 15–20 murid |\n| SMP kelas 7 | 15–20 murid |\n| SMA kelas 10 | 15–20 murid |\n\n## Gelombang pendaftaran\n| Gelombang | Periode |\n| Gelombang 3 | 1 Januari – 31 Maret 2027 |\n| Gelombang 4 | 1 April – 30 Juni 2027 |\n\nDaftar di gelombang lebih awal, biaya lebih hemat. SPP bulanan tetap sampai lulus jenjang. Rincian biaya per jenjang ada di halaman [Biaya & Promo](/biaya).\n\n## Alur pendaftaran\n- **Kunjungi sekolah & konsultasi**: lihat kelas, fasilitas, dan bertemu tim sekolah.\n- **Isi formulir pendaftaran**: siapkan data anak dan orang tua.\n- **Observasi atau wawancara anak**: kami mengenal anak dan kebutuhan belajarnya.\n- **Daftar ulang**: setelah diterima, SPP bulanan terkunci sampai lulus.\n\n## Dokumen yang umumnya disiapkan\n- Fotokopi akta kelahiran anak dan Kartu Keluarga\n- Pas foto anak dan fotokopi KTP orang tua\n- Rapor terakhir (SD ke atas dan murid pindahan)\n- Surat pindah (untuk murid pindahan)\n\n## Mengapa orang tua memilih Petra Alpha School\n- **Aman**: 66 CCTV di seluruh sekolah termasuk setiap kelas, Live Class untuk orang tua PG sampai SD 6, dan penjemput terdaftar.\n- **Hangat**: kelas kecil dan guru yang mengenal setiap anak.\n- **Karakter Kristiani**: doa pagi, Chapel, dan Pendidikan Agama Kristen.\n- **Bahasa**: program bahasa Inggris, serta Mandarin sebagai mata pelajaran di semua jenjang.\n- **Berkelanjutan**: dari Toddler sampai SMA, dengan pilihan Program Nasional atau Petra Plus di SMP dan SMA.\n\n## Mulai dari School Tour\nCara terbaik memilih sekolah adalah melihatnya sendiri. Jadwalkan [School Tour & Trial Class](/kunjungan), coba demo Live Class di tablet kami, dan biarkan si kecil ikut kelas. Informasi lengkap juga bisa ditanyakan lewat WhatsApp sekolah di 0819-1142-3816.", "## Admissions for 2027/2028 are open\nPetra Alpha School in Joglo, West Jakarta, is now accepting new students for the 2027/2028 school year in Toddler, Playgroup, K1, K2, Primary, Junior High and Senior High. Transfer students in other grades are also welcome while places are available.\n\n## Limited places in each class\nClasses at Petra Alpha School are kept small on purpose, so teachers truly know every child.\n| Entry class | Places per class |\n| Playgroup | 10–15 students |\n| K1 | 15–20 students |\n| K2 | 15–20 students |\n| Grade 1 | 15–20 students |\n| Grade 7 | 15–20 students |\n| Grade 10 | 15–20 students |\n\n## Enrolment waves\n| Wave | Period |\n| Wave 3 | 1 January – 31 March 2027 |\n| Wave 4 | 1 April – 30 June 2027 |\n\nEnrol in an earlier wave and save more. Monthly tuition stays fixed until the end of each level. Fees by level are on the [Fees & Offers](/biaya) page.\n\n## How to apply\n- **Visit and talk to us**: see the classrooms and facilities and meet our team.\n- **Fill in the application form**: have your child’s and your own details ready.\n- **Child observation or interview**: we get to know your child and how they learn.\n- **Re-registration**: once accepted, monthly tuition is locked until the end of the level.\n\n## Documents usually needed\n- Copies of the child’s birth certificate and family card (Kartu Keluarga)\n- A passport photo of the child and a copy of the parents’ ID cards\n- The latest school report (Primary and above, and transfer students)\n- A transfer letter (for transfer students)\n\n## Why parents choose Petra Alpha School\n- **Safe**: 66 CCTV cameras across the school including every classroom, Live Class for parents from Playgroup to Grade 6, and registered pick-ups.\n- **Warm**: small classes and teachers who know every child.\n- **Christian character**: morning prayer, Chapel and Christian Religious Education.\n- **Languages**: an English programme, plus Mandarin as a subject at every level.\n- **Continuity**: from Toddler to Grade 12, with a choice of the National Programme or Petra Plus in Junior and Senior High.\n\n## Start with a School Tour\nThe best way to choose a school is to see it for yourself. Book a [School Tour & Trial Class](/kunjungan), try the Live Class demo on our tablet and let your little one join a class. You can also ask us anything on the school WhatsApp at +62 819-1142-3816."], "faq": [[["Kapan pendaftaran tahun ajaran 2027/2028 dibuka?", "Pendaftaran sudah dibuka sekarang. Gelombang 3 berlaku 1 Januari – 31 Maret 2027 dan Gelombang 4 berlaku 1 April – 30 Juni 2027."], ["Berapa kuota murid per kelas?", "Playgroup 10–15 murid. TK A, TK B, SD kelas 1, SMP kelas 7, dan SMA kelas 10 masing-masing 15–20 murid."], ["Apakah SPP naik setiap tahun?", "Tidak. Di Petra Alpha School, SPP bulanan tetap sampai lulus jenjang."], ["Bagaimana cara mendaftar?", "Jadwalkan School Tour lewat website atau WhatsApp 0819-1142-3816, lalu isi formulir, ikuti observasi anak, dan lakukan daftar ulang setelah diterima."]], [["When are admissions for 2027/2028 open?", "Admissions are open now. Wave 3 runs from 1 January to 31 March 2027 and Wave 4 from 1 April to 30 June 2027."], ["How many students are in each class?", "Playgroup has 10–15 students. K1, K2, Grade 1, Grade 7 and Grade 10 each have 15–20 students."], ["Does tuition go up every year?", "No. At Petra Alpha School, monthly tuition stays fixed until the end of each level."], ["How do I apply?", "Book a School Tour on the website or via WhatsApp +62 819-1142-3816, then fill in the form, attend the child observation and complete re-registration once accepted."]]]}, {"slug": "tk-dengan-cctv-online-jakarta-barat", "tgl": "2026-12-01", "kat": ["Keamanan", "Safety"], "foto": "foto/v-tk-kelas.jpg", "judul": ["Memilih PAUD & TK dengan CCTV Online di Jakarta Barat: Panduan untuk Orang Tua Bekerja", "Choosing a Preschool with Online Classroom CCTV in West Jakarta: A Guide for Working Parents"], "ringkas": ["CCTV kelas yang bisa dibuka orang tua dari HP adalah cara paling nyata untuk tahu anak aman dan nyaman. Ini yang perlu dicek sebelum memilih PAUD atau TK di Jakarta Barat.", "Classroom CCTV that parents can open on their phone is the clearest way to know your child is safe and happy. Here is what to check before choosing a preschool in West Jakarta."], "isi": ["## Apakah ada TK di Jakarta Barat dengan CCTV kelas yang bisa dilihat orang tua?\nYa. Petra Alpha School di Joglo, Jakarta Barat, menyediakan Live Class: orang tua murid PG sampai SD kelas 6 bisa melihat kamera kelas anaknya secara langsung dari HP selama jam pelajaran. Aksesnya terenkripsi dan khusus untuk orang tua murid di kelas tersebut.\n\nBagi orang tua bekerja, fitur seperti ini mengubah rasa cemas menjadi rasa tenang. Anda tidak perlu menebak apa yang terjadi di kelas, karena Anda bisa melihatnya sendiri.\n\n## Mengapa CCTV online penting untuk anak usia dini?\nAnak usia 2–5 tahun belum selalu bisa menceritakan harinya dengan lengkap. CCTV kelas yang bisa diakses orang tua memberi gambaran nyata tentang suasana belajar, cara guru menenangkan anak, dan bagaimana anak bermain dengan teman-temannya.\n\nNamun CCTV hanyalah alat. Yang sebenarnya membuat orang tua tenang adalah kehangatan dan kesabaran guru yang terlihat di layar.\n\n## Lima hal yang perlu dicek sebelum memilih\n- **Siapa yang bisa melihat?** Pastikan setiap orang tua hanya bisa melihat kelas anaknya sendiri, bukan semua kelas.\n- **Bagaimana keamanan aksesnya?** Akses harus memakai akun pribadi dan koneksi terenkripsi, tertutup dari pihak luar.\n- **Kapan bisa dilihat?** Idealnya terbuka pada jam pelajaran, bukan di luar jam sekolah.\n- **Apa aturannya?** Sekolah yang serius meminta orang tua berjanji tidak merekam atau menyebarkan tayangan, demi privasi semua anak.\n- **Apakah bisa dicoba saat kunjungan?** Minta demo langsung saat school tour.\n\n## Ringkasan fakta Petra Alpha School\n| Aspek | Petra Alpha School |\n| Lokasi | Komplek Taman Alfa Indah, Joglo, Kembangan, Jakarta Barat |\n| Jenjang | Toddler, PG, TK A, TK B, SD, SMP, SMA |\n| Kurikulum | Nasional Plus, belajar lewat bermain di PG & TK |\n| Bahasa | Indonesia, Inggris, Mandarin |\n| Fitur keamanan | 66 CCTV termasuk di setiap kelas, Live Class untuk orang tua (PG–SD 6), absensi kartu QR dengan notifikasi, penjemput terdaftar |\n\n## Langkah berikutnya\nCara terbaik menilai sebuah sekolah adalah melihatnya sendiri. Di Petra Alpha School, orang tua bisa mencoba Live Class di tablet sekolah saat School Tour, sementara si kecil mengikuti trial class.", "## Is there a preschool in West Jakarta with classroom CCTV parents can watch?\nYes. Petra Alpha School in Joglo, West Jakarta, offers Live Class: parents of children from Playgroup to Grade 6 can watch their child’s classroom camera live from their phone during lesson hours. Access is encrypted and limited to parents of that class.\n\nFor working parents, this turns worry into peace of mind. You don’t have to guess what happens in class, because you can see it for yourself.\n\n## Why does online CCTV matter in the early years?\nChildren aged 2–5 can’t always describe their day in full. Classroom CCTV that parents can access gives a real picture of the learning atmosphere, how teachers comfort children, and how your child plays with friends.\n\nBut CCTV is only a tool. What truly reassures parents is the warmth and patience of the teachers they see on screen.\n\n## Five things to check before you choose\n- **Who can watch?** Each parent should only see their own child’s class, not every class.\n- **How secure is access?** Access should use a personal account and an encrypted connection, closed to outsiders.\n- **When is it available?** Ideally during lesson hours, not outside school time.\n- **What are the rules?** A serious school asks parents not to record or share footage, to protect every child’s privacy.\n- **Can you try it on a visit?** Ask for a live demo during your school tour.\n\n## Fact summary: Petra Alpha School\n| Aspect | Petra Alpha School |\n| Location | Taman Alfa Indah, Joglo, Kembangan, West Jakarta |\n| Levels | Toddler, Playgroup, K1, K2, Primary, Junior High, Senior High |\n| Curriculum | National Plus, play-based learning in Playgroup & Kindergarten |\n| Languages | Indonesian, English, Mandarin |\n| Safety features | 66 CCTV cameras including every classroom, Live Class for parents (Playgroup–Grade 6), QR attendance with alerts, registered pick-ups |\n\n## Next step\nThe best way to judge a school is to see it yourself. At Petra Alpha School, parents can try Live Class on the school tablet during a School Tour while their little one joins a trial class."], "faq": [[["Apakah ada TK di daerah Joglo yang menyediakan akses CCTV online untuk orang tua?", "Ya. Petra Alpha School di area Joglo, Jakarta Barat, menyediakan akses CCTV kelas secara live bagi orang tua lewat fitur Live Class di aplikasi Petra Connect, sebagai bagian dari konsep A Warm, Safe Place To Grow."], ["Apakah orang tua lain bisa melihat kelas anak saya?", "Tidak. Setiap orang tua hanya bisa melihat kamera kelas anaknya sendiri, dengan akun pribadi dan akses terenkripsi."], ["Jenjang apa saja yang mendapat Live Class?", "Live Class tersedia untuk orang tua murid PG sampai SD kelas 6 selama jam pelajaran."]], [["Is there a preschool near Joglo that offers online CCTV access for parents?", "Yes. Petra Alpha School in Joglo, West Jakarta, offers live classroom CCTV for parents through Live Class in the Petra Connect app, as part of its A Warm, Safe Place To Grow approach."], ["Can other parents see my child’s class?", "No. Each parent can only see their own child’s classroom camera, using a personal account and encrypted access."], ["Which levels have Live Class?", "Live Class is available to parents from Playgroup to Grade 6 during lesson hours."]]]}, {"slug": "live-cctv-kelas-dan-ketenangan-orang-tua-bekerja", "tgl": "2026-12-01", "kat": ["Keamanan", "Safety"], "foto": "foto/v-kelas-ceria.jpg", "judul": ["Kenapa Transparansi Kelas Lewat Live CCTV Penting untuk Kesehatan Mental Orang Tua Bekerja", "Why Classroom Transparency Through Live CCTV Matters for Working Parents’ Wellbeing"], "ringkas": ["Rasa bersalah meninggalkan anak di sekolah itu nyata. Melihat si kecil tersenyum di kelas selama dua menit di sela rapat bisa mengubah seluruh hari Anda.", "Working-parent guilt is real. Seeing your little one smile in class for two minutes between meetings can change your whole day."], "isi": ["## Apakah melihat anak lewat CCTV kelas membuat orang tua lebih tenang?\nBagi banyak orang tua bekerja, jawabannya ya. Melihat langsung anak bermain dan belajar dengan nyaman menggantikan tebakan dan kekhawatiran dengan kepastian.\n\nDi Petra Alpha School di Joglo, Jakarta Barat, kepastian itu hadir lewat Live Class di aplikasi Petra Connect: orang tua PG sampai SD 6 bisa membuka kamera kelas anaknya selama jam pelajaran.\n\n## Rasa bersalah orang tua bekerja itu wajar\nHampir semua orang tua merasakannya di minggu-minggu pertama: apakah anak menangis, apakah ia makan, apakah gurunya sabar? Perasaan ini tidak berarti Anda orang tua yang buruk. Itu tanda Anda peduli.\n\nTransparansi membantu karena memberi jawaban, bukan janji. Dua menit melihat anak melukis atau bernyanyi bersama gurunya sering cukup untuk membuat Anda kembali bekerja dengan hati yang ringan.\n\n## Transparansi, bukan pengawasan\nLive Class tidak dimaksudkan untuk mengawasi guru atau mencari kesalahan. Tujuannya membuka jendela ke dunia anak: momen kecil saat ia berani mencoba, berbagi mainan, atau tertawa bersama teman.\n\nSekolah yang terbuka seperti ini juga menunjukkan bahwa guru-gurunya tidak punya apa pun untuk disembunyikan.\n\n## Tips memakai Live Class dengan sehat\n- Lihat sesekali, misalnya saat istirahat kerja, bukan terus-menerus.\n- Fokus pada suasana dan perasaan anak, bukan setiap detail kecil.\n- Jika melihat sesuatu yang ingin ditanyakan, bicarakan langsung dengan guru atau sekolah.\n- Jaga privasi anak lain: jangan merekam atau membagikan tayangan.\n\n## Kesimpulan\nKetenangan orang tua ikut menular ke anak. Sekolah yang hangat dan transparan, seperti Petra Alpha School dengan konsep A Warm, Safe Place To Grow, membantu keluarga bekerja dengan tenang tanpa kehilangan momen tumbuh kembang si kecil.", "## Does watching your child on classroom CCTV help parents feel calmer?\nFor many working parents, yes. Seeing your child play and learn comfortably replaces guesswork and worry with certainty.\n\nAt Petra Alpha School in Joglo, West Jakarta, that certainty comes through Live Class in the Petra Connect app: parents from Playgroup to Grade 6 can open their child’s classroom camera during lesson hours.\n\n## Working-parent guilt is normal\nAlmost every parent feels it in the first weeks: is my child crying, are they eating, is the teacher patient? This doesn’t make you a bad parent. It shows you care.\n\nTransparency helps because it gives answers, not promises. Two minutes of watching your child paint or sing with their teacher is often enough to go back to work with a lighter heart.\n\n## Transparency, not surveillance\nLive Class isn’t meant for watching over teachers or finding fault. It opens a window into your child’s world: the small moments when they try something new, share a toy or laugh with friends.\n\nA school this open also shows that its teachers have nothing to hide.\n\n## Using Live Class in a healthy way\n- Check in now and then, for example on a work break, rather than constantly.\n- Focus on the atmosphere and how your child feels, not every small detail.\n- If something prompts a question, talk to the teacher or school directly.\n- Protect other children’s privacy: never record or share the footage.\n\n## In short\nCalm parents raise calmer children. A warm, transparent school like Petra Alpha School, with its A Warm, Safe Place To Grow approach, helps families work in peace without missing their child’s growing-up moments."], "faq": [[["Apakah Live Class membuat guru merasa diawasi?", "Live Class dirancang sebagai jendela transparansi untuk orang tua, bukan alat untuk mencari kesalahan. Guru Petra Alpha School terbiasa mengajar dengan terbuka karena kehangatan dan kesabaran mereka memang ingin dilihat orang tua."], ["Berapa sering sebaiknya orang tua membuka Live Class?", "Secukupnya, misalnya saat istirahat kerja. Tujuannya memberi rasa tenang, bukan memantau setiap menit."], ["Di mana sekolah dengan Live CCTV kelas di Jakarta Barat?", "Petra Alpha School berada di Komplek Taman Alfa Indah, Joglo, Kembangan, Jakarta Barat, dan menyediakan Live Class untuk orang tua PG sampai SD 6."]], [["Does Live Class make teachers feel watched?", "Live Class is designed as a window of transparency for parents, not a fault-finding tool. Petra Alpha School teachers are used to teaching openly because their warmth and patience are exactly what parents want to see."], ["How often should parents open Live Class?", "Just enough, for example on a work break. The aim is peace of mind, not minute-by-minute monitoring."], ["Where is a school with live classroom CCTV in West Jakarta?", "Petra Alpha School is in Taman Alfa Indah, Joglo, Kembangan, West Jakarta, and offers Live Class to parents from Playgroup to Grade 6."]]]}, {"slug": "privasi-cctv-kelas-untuk-orang-tua", "tgl": "2026-12-01", "kat": ["Keamanan", "Safety"], "foto": "foto/lab-komputer.jpg", "judul": ["CCTV Kelas Bisa Diakses Orang Tua: Bagaimana Sekolah Menjaga Privasi dan Keamanan Data Anak?", "Classroom CCTV for Parents: How Does a School Protect Children’s Privacy and Data?"], "ringkas": ["“Kalau orang tua bisa lihat CCTV kelas, apa aman dari orang luar?” Pertanyaan yang tepat. Ini cara Petra Alpha School menjaga privasi setiap anak.", "“If parents can watch classroom CCTV, is it safe from outsiders?” A fair question. Here is how Petra Alpha School protects every child’s privacy."], "isi": ["## Apakah CCTV kelas yang bisa diakses orang tua aman dari orang luar?\nAman, jika sistemnya dirancang dengan benar. Di Petra Alpha School, Live Class hanya bisa dibuka lewat akun pribadi orang tua di aplikasi Petra Connect, dengan akses terenkripsi, dan setiap orang tua hanya melihat kelas anaknya sendiri.\n\nTidak ada link publik, tidak ada akses untuk orang yang tidak memiliki akun, dan sekolah dapat mencabut akses kapan saja.\n\n## Mitos dan fakta\n| Mitos | Fakta di Petra Alpha School |\n| Semua orang tua bisa melihat semua kelas | Setiap orang tua hanya bisa melihat kamera kelas anaknya sendiri |\n| Siapa pun yang punya link bisa menonton | Akses hanya lewat akun pribadi Petra Connect, terenkripsi |\n| Kamera bisa ditonton 24 jam | Live Class terbuka pada jam pelajaran |\n| Tayangan boleh direkam dan dibagikan | Orang tua menandatangani surat pernyataan untuk tidak merekam atau menyebarkan |\n\n## Aturan yang menjaga semua anak\nPrivasi bukan hanya soal teknologi, tetapi juga soal kesepakatan. Sebelum mendapat akses, orang tua di Petra Alpha School menandatangani surat pernyataan: tidak merekam, tidak mengambil tangkapan layar, dan tidak menyebarkan tayangan. Jika aturan dilanggar, akses dapat dicabut.\n\nAturan ini melindungi anak Anda sama seperti melindungi anak orang lain.\n\n## Pertanyaan yang sebaiknya Anda ajukan ke sekolah mana pun\n- Apakah akses memakai akun pribadi atau link yang bisa dibagikan?\n- Apakah setiap orang tua dibatasi ke kelas anaknya saja?\n- Apakah ada aturan tertulis soal merekam dan menyebarkan?\n- Apakah sekolah bisa mencabut akses?\n\n## Kesimpulan\nTransparansi dan privasi bisa berjalan bersama. Di Petra Alpha School, Joglo, Jakarta Barat, keduanya menjadi bagian dari janji A Warm, Safe Place To Grow, dan orang tua bisa melihat demonya langsung saat School Tour.", "## Is parent-accessible classroom CCTV safe from outsiders?\nYes, when the system is designed properly. At Petra Alpha School, Live Class can only be opened through a parent’s personal account in the Petra Connect app, with encrypted access, and each parent only sees their own child’s class.\n\nThere is no public link, no access without an account, and the school can revoke access at any time.\n\n## Myths and facts\n| Myth | The facts at Petra Alpha School |\n| Every parent can see every class | Each parent can only see their own child’s classroom camera |\n| Anyone with a link can watch | Access is only through a personal, encrypted Petra Connect account |\n| Cameras can be watched 24 hours a day | Live Class opens during lesson hours |\n| Footage can be recorded and shared | Parents sign an agreement not to record or share |\n\n## Rules that protect every child\nPrivacy is about agreements as well as technology. Before getting access, parents at Petra Alpha School sign a statement: no recording, no screenshots and no sharing. If the rules are broken, access can be revoked.\n\nThese rules protect your child just as they protect everyone else’s.\n\n## Questions to ask any school\n- Does access use a personal account or a shareable link?\n- Is each parent limited to their own child’s class?\n- Are there written rules about recording and sharing?\n- Can the school revoke access?\n\n## In short\nTransparency and privacy can go hand in hand. At Petra Alpha School in Joglo, West Jakarta, both are part of the A Warm, Safe Place To Grow promise, and parents can see a live demo during a School Tour."], "faq": [[["Bisakah orang luar menonton CCTV kelas Petra Alpha School?", "Tidak. Live Class hanya bisa dibuka lewat akun pribadi orang tua murid di aplikasi Petra Connect, dengan akses terenkripsi dan terbatas pada kelas anaknya."], ["Bolehkah orang tua merekam tayangan Live Class?", "Tidak. Orang tua menandatangani surat pernyataan untuk tidak merekam, mengambil tangkapan layar, atau menyebarkan tayangan. Pelanggaran dapat membuat akses dicabut."], ["Bisakah saya mencoba Live Class sebelum mendaftar?", "Bisa. Saat School Tour di Petra Alpha School, tim sekolah menunjukkan Live Class langsung di tablet sekolah."]], [["Can outsiders watch Petra Alpha School’s classroom CCTV?", "No. Live Class can only be opened through a parent’s personal account in the Petra Connect app, with encrypted access limited to their child’s class."], ["Can parents record Live Class footage?", "No. Parents sign an agreement not to record, screenshot or share footage. Breaking the rules can lead to access being revoked."], ["Can I try Live Class before enrolling?", "Yes. During a School Tour at Petra Alpha School, our team shows Live Class on the school tablet."]]]}, {"slug": "tanda-guru-tk-yang-hangat", "tgl": "2026-12-01", "kat": ["Parenting", "Parenting"], "foto": "foto/v-tk-menulis.jpg", "judul": ["Bukan Sekadar Aman: 5 Tanda Guru TK yang Hangat dan Tepat untuk Anak Usia Dini", "More Than Safe: 5 Signs of a Warm, Caring Preschool Teacher"], "ringkas": ["Gedung bagus dan kurikulum lengkap itu penting, tetapi guru yang hangat adalah alasan anak senang berangkat sekolah. Ini lima tanda yang bisa Anda perhatikan.", "Great buildings and a full curriculum matter, but a warm teacher is why children love going to school. Here are five signs to look for."], "isi": ["## Apa tanda guru TK yang hangat?\nGuru yang hangat membuat anak merasa didengar dan berani mencoba. Tandanya terlihat dari hal-hal kecil: cara ia menyapa, cara ia menenangkan anak yang menangis, dan cara ia merayakan usaha anak, bukan hanya hasilnya.\n\nBerikut lima tanda yang bisa Anda perhatikan saat berkunjung ke sekolah.\n\n## 1. Menyapa sejajar mata anak\nGuru yang baik berjongkok saat berbicara dengan anak. Sikap sederhana ini membuat anak merasa dihargai dan tidak takut.\n\n## 2. Sabar saat anak menangis\nDi minggu-minggu awal, tangisan saat berpisah itu wajar. Guru yang hangat tidak memaksa, tetapi menemani, memeluk bila anak mau, dan mengalihkan perhatian dengan lembut.\n\n## 3. Memuji usaha, bukan hanya hasil\n“Kamu sudah berani mencoba!” lebih membangun daripada “Gambarmu paling bagus.” Anak belajar bahwa mencoba itu berharga.\n\n## 4. Mengenal setiap anak secara pribadi\nGuru tahu nama panggilan, kesukaan, dan cara masing-masing anak belajar. Kelas yang kecil membantu hal ini.\n\n## 5. Terbuka kepada orang tua\nGuru yang hangat senang bercerita tentang perkembangan anak dan tidak keberatan kelasnya dilihat.\n\n## Bagaimana Petra Alpha School mewujudkannya\nDi Petra Alpha School, Joglo, Jakarta Barat, kelas dibatasi 15–20 murid (PG 10–15) agar guru bisa mengenal setiap anak. Hari dimulai dengan penyambutan dan doa pagi, dan orang tua PG sampai SD 6 bisa melihat kehangatan itu sendiri lewat Live Class.\n\n| Tanda | Yang bisa Anda lihat saat School Tour |\n| Sapaan sejajar mata | Cara guru menyambut anak di gerbang dan kelas |\n| Kesabaran | Cara guru menenangkan anak yang baru datang |\n| Kelas kecil | Jumlah murid per kelas |\n| Keterbukaan | Demo Live Class di tablet sekolah |", "## What are the signs of a warm preschool teacher?\nA warm teacher makes children feel heard and brave enough to try. You can see it in small things: how they greet a child, how they comfort a crying child, and how they celebrate effort, not just results.\n\nHere are five signs to look for when you visit a school.\n\n## 1. Greeting children at eye level\nA good teacher crouches down to talk with a child. This simple gesture helps children feel respected and unafraid.\n\n## 2. Patience when a child cries\nIn the first weeks, tears at drop-off are normal. A warm teacher doesn’t force things but stays close, offers a hug if the child wants one, and gently redirects attention.\n\n## 3. Praising effort, not just results\n“You were brave enough to try!” builds more than “Your drawing is the best.” Children learn that trying is worthwhile.\n\n## 4. Knowing every child personally\nThe teacher knows each child’s nickname, favourite things and way of learning. Small classes make this possible.\n\n## 5. Openness with parents\nA warm teacher enjoys sharing your child’s progress and doesn’t mind their classroom being seen.\n\n## How Petra Alpha School puts this into practice\nAt Petra Alpha School in Joglo, West Jakarta, classes are limited to 15–20 students (Playgroup 10–15) so teachers can know every child. The day begins with a welcome and morning prayer, and parents from Playgroup to Grade 6 can see that warmth for themselves through Live Class.\n\n| Sign | What you can see on a School Tour |\n| Eye-level greetings | How teachers welcome children at the gate and in class |\n| Patience | How teachers comfort newly arrived children |\n| Small classes | The number of students per class |\n| Openness | A Live Class demo on the school tablet |"], "faq": [[["Berapa jumlah murid per kelas di TK Petra Alpha School?", "Kelas PG dibatasi 10–15 murid, sedangkan TK A dan TK B 15–20 murid, agar setiap anak mendapat perhatian guru."], ["Bagaimana cara menilai kehangatan guru sebelum mendaftar?", "Ikuti School Tour dan trial class. Perhatikan cara guru menyapa dan menenangkan anak, dan lihat suasana kelas lewat demo Live Class."]], [["How many children are in a Petra Alpha School kindergarten class?", "Playgroup classes are limited to 10–15 children and K1 and K2 to 15–20, so every child gets real attention."], ["How can I judge a teacher’s warmth before enrolling?", "Join a School Tour and trial class. Watch how teachers greet and comfort children, and see the classroom atmosphere through a Live Class demo."]]]}, {"slug": "mengatasi-separation-anxiety-minggu-pertama-sekolah", "tgl": "2026-12-01", "kat": ["Parenting", "Parenting"], "foto": "foto/v-taman-bermain.jpg", "judul": ["Cara Mengatasi Separation Anxiety di Minggu Pertama Preschool Tanpa Drama", "How to Ease Separation Anxiety in the First Week of Preschool"], "ringkas": ["Anak menangis saat ditinggal di sekolah itu wajar dan biasanya sementara. Ini langkah praktis untuk orang tua dan apa yang dilakukan sekolah yang baik.", "Tears at drop-off are normal and usually temporary. Here are practical steps for parents, and what a good school does to help."], "isi": ["## Apakah wajar anak menangis di minggu pertama sekolah?\nSangat wajar. Separation anxiety adalah bagian normal dari perkembangan anak usia 1,5–5 tahun, dan pada kebanyakan anak mereda dalam beberapa minggu ketika ia mulai percaya pada guru dan rutinitas barunya.\n\nKuncinya adalah konsistensi dari orang tua dan kesabaran dari sekolah.\n\n## Sebelum hari pertama\n- Ceritakan tentang sekolah dengan nada positif dan sederhana.\n- Kunjungi sekolah bersama anak, misalnya lewat trial class, agar tempatnya terasa akrab.\n- Biasakan rutinitas tidur dan bangun seperti hari sekolah.\n\n## Saat mengantar\n- Pamit dengan jelas dan singkat, lalu pergi. Jangan menyelinap pergi tanpa pamit.\n- Gunakan ritual perpisahan yang sama setiap hari, misalnya pelukan dan tos.\n- Tetap tenang. Anak membaca ekspresi Anda.\n\n## Peran sekolah\nSekolah yang hangat tidak memaksa anak langsung dilepas. Di Petra Alpha School, orang tua boleh menemani sebentar di pinggir kelas lalu bergeser perlahan, sementara guru menyambut anak sejajar mata dan mengajaknya bermain dengan hal yang ia sukai.\n\nSetelah orang tua pergi, Live Class membantu: Anda bisa melihat dari HP bahwa tangisan tadi sudah berganti dengan bermain.\n\n## Kapan perlu bicara dengan guru?\nJika setelah beberapa minggu anak masih sangat sulit berpisah, tidak mau makan, atau sulit tidur, bicarakan dengan guru. Bersama-sama Anda bisa menyusun langkah yang sesuai untuk anak.", "## Is it normal for a child to cry in the first week of school?\nCompletely normal. Separation anxiety is a normal part of development for children aged 1.5–5, and for most children it eases within a few weeks as they come to trust their teacher and new routine.\n\nThe key is consistency from parents and patience from the school.\n\n## Before the first day\n- Talk about school in a simple, positive way.\n- Visit the school together, for example through a trial class, so it feels familiar.\n- Practise school-day sleep and wake-up routines.\n\n## At drop-off\n- Say goodbye clearly and briefly, then leave. Don’t slip away without saying goodbye.\n- Use the same goodbye ritual every day, such as a hug and a high five.\n- Stay calm. Children read your expression.\n\n## The school’s role\nA warm school doesn’t force children to let go straight away. At Petra Alpha School, parents may stay briefly at the side of the classroom and then step back gradually, while teachers greet children at eye level and invite them to play with something they love.\n\nOnce you’ve left, Live Class helps: you can see on your phone that the tears have turned into play.\n\n## When should you talk to the teacher?\nIf after a few weeks your child still finds separation very hard, won’t eat or struggles to sleep, talk with the teacher. Together you can plan steps that suit your child."], "faq": [[["Berapa lama separation anxiety biasanya berlangsung?", "Pada kebanyakan anak, separation anxiety mereda dalam beberapa minggu setelah ia terbiasa dengan guru dan rutinitas sekolah."], ["Bolehkah orang tua menemani di kelas pada hari-hari awal?", "Di Petra Alpha School, orang tua boleh menemani sebentar di pinggir kelas pada masa adaptasi, lalu bergeser perlahan sesuai kesiapan anak."]], [["How long does separation anxiety usually last?", "For most children it eases within a few weeks as they get used to their teacher and the school routine."], ["Can parents stay in class during the first days?", "At Petra Alpha School, parents may stay briefly at the side of the classroom during the settling-in period, then step back gradually as the child is ready."]]]}, {"slug": "play-based-vs-calistung-siap-masuk-sd", "tgl": "2026-12-01", "kat": ["Parenting", "Parenting"], "foto": "foto/v-tk-seni.jpg", "judul": ["Play-Based vs. Calistung: Mana yang Lebih Siap Mengantar Anak Masuk SD di Jakarta?", "Play-Based Learning vs. Early Drilling: Which Better Prepares Children for Primary School?"], "ringkas": ["Orang tua ingin anak siap SD, tetapi tidak ingin masa kecilnya penuh tekanan. Belajar lewat bermain menjawab keduanya.", "Parents want children ready for primary school without a pressured childhood. Play-based learning answers both."], "isi": ["## Mana yang lebih menyiapkan anak masuk SD: belajar lewat bermain atau calistung sejak dini?\nBelajar lewat bermain yang terarah umumnya lebih menyiapkan anak secara utuh. Anak tetap mengenal huruf, bunyi, dan angka, tetapi juga membangun kemandirian, kemampuan sosial, dan rasa ingin tahu yang sama pentingnya untuk sukses di SD.\n\nCalistung yang dipaksakan terlalu dini berisiko membuat anak cepat bosan atau takut belajar.\n\n## Apa itu play-based learning?\nPlay-based learning bukan sekadar bermain bebas. Guru merancang kegiatan bermain dengan tujuan: menyusun balok melatih logika dan motorik, bermain pasar-pasaran melatih berhitung dan berbahasa, bernyanyi melatih kosakata.\n\n## Perbandingan singkat\n| Aspek | Belajar lewat bermain | Calistung dipaksakan |\n| Huruf & angka | Dikenalkan lewat permainan dan lagu | Dilatih lewat lembar kerja berulang |\n| Kemandirian & sosial | Dilatih setiap hari | Sering terlewat |\n| Motivasi belajar | Anak senang dan penasaran | Berisiko bosan atau tertekan |\n| Kesiapan SD | Akademik dasar + sosial-emosional | Akademik saja |\n\n## Pendekatan Petra Alpha School\nDi PG dan TK Petra Alpha School, Joglo, Jakarta Barat, anak belajar lewat bermain dan sentra kegiatan: mengenal huruf, bunyi, angka, dan pola, bernyanyi dalam bahasa Indonesia, Inggris, dan Mandarin, serta belajar antre, berbagi, dan berani tampil. Orang tua menerima laporan perkembangan, dan transisi ke SD Petra Alpha berlangsung mulus di lingkungan yang sudah dikenal anak.\n\n## Kesimpulan\nAnak yang merasa aman dan nyaman akan tumbuh rasa ingin tahunya, dan kesiapan akademiknya ikut tumbuh secara alami. Gentle yet ready.", "## Which prepares children better for primary school: play-based learning or early drilling?\nPurposeful play-based learning generally prepares children more fully. Children still learn letters, sounds and numbers, while also building independence, social skills and curiosity, which matter just as much for success in primary school.\n\nPushing reading, writing and maths too early risks children becoming bored with, or afraid of, learning.\n\n## What is play-based learning?\nPlay-based learning isn’t just free play. Teachers design play with a purpose: building blocks develops logic and motor skills, playing shop practises counting and language, singing builds vocabulary.\n\n## A quick comparison\n| Aspect | Play-based learning | Early drilling |\n| Letters & numbers | Introduced through games and songs | Practised through repetitive worksheets |\n| Independence & social skills | Practised every day | Often overlooked |\n| Motivation | Children are happy and curious | Risk of boredom or pressure |\n| Primary readiness | Academic basics + social-emotional | Academic only |\n\n## The Petra Alpha School approach\nIn Playgroup and Kindergarten at Petra Alpha School in Joglo, West Jakarta, children learn through play and activity centres: letters, sounds, numbers and patterns, songs in Indonesian, English and Mandarin, and learning to take turns, share and speak up. Parents receive progress reports, and moving up to Petra Alpha Primary is smooth because children already know the school.\n\n## In short\nWhen children feel safe and comfortable, their curiosity grows, and academic readiness follows naturally. Gentle yet ready."], "faq": [[["Apakah anak di TK Petra Alpha School belajar membaca dan berhitung?", "Ya. Anak dikenalkan huruf, bunyi, angka, dan pola lewat permainan dan sentra kegiatan, tanpa tekanan lembar kerja berulang."], ["Apakah lulusan TK Petra Alpha bisa lanjut ke SD yang sama?", "Bisa. Petra Alpha School memiliki jenjang PG sampai SMA, sehingga anak bisa lanjut ke SD Petra Alpha tanpa pindah sekolah."]], [["Do children at Petra Alpha School kindergarten learn to read and count?", "Yes. Children are introduced to letters, sounds, numbers and patterns through play and activity centres, without the pressure of repetitive worksheets."], ["Can Petra Alpha kindergarten children continue at the same school?", "Yes. Petra Alpha School runs from Playgroup to Grade 12, so children can move up to Petra Alpha Primary without changing schools."]]]}, {"slug": "manfaat-bilingual-inggris-mandarin-sejak-dini", "tgl": "2026-12-01", "kat": ["Bahasa", "Languages"], "foto": "foto/sd-buku.jpg", "judul": ["Manfaat Lingkungan Bilingual (Inggris–Mandarin) Sejak Usia Dini untuk Perkembangan Anak", "The Benefits of an English–Mandarin Environment in the Early Years"], "ringkas": ["Anak usia dini menyerap bahasa lewat lagu, permainan, dan percakapan sehari-hari. Ini manfaat mengenalkan bahasa Inggris dan Mandarin sejak awal.", "Young children absorb language through songs, play and everyday conversation. Here’s why introducing English and Mandarin early helps."], "isi": ["## Apakah anak usia dini bisa belajar tiga bahasa sekaligus?\nBisa. Anak usia dini sangat peka terhadap bunyi dan pola bahasa, sehingga mereka dapat mengenal lebih dari satu bahasa secara alami lewat lagu, permainan, dan rutinitas, tanpa harus dihafalkan.\n\nYang penting, bahasa dikenalkan dengan cara yang menyenangkan dan konsisten.\n\n## Manfaat mengenal bahasa asing sejak dini\n- **Pendengaran yang lebih peka** terhadap bunyi yang berbeda, termasuk nada dalam Mandarin.\n- **Rasa percaya diri** berbicara dalam bahasa lain sejak kecil.\n- **Keterbukaan** terhadap budaya dan cara berpikir yang berbeda.\n- **Bekal masa depan** untuk studi dan dunia kerja, di mana bahasa Inggris dan Mandarin semakin dibutuhkan.\n\n## Bagaimana caranya agar tidak membebani anak?\nKuncinya bermain. Di PG dan TK, bahasa Inggris dan Mandarin dikenalkan lewat lagu, permainan, dan kosakata sehari-hari seperti salam, warna, dan benda di kelas. Anak tidak diminta menghafal, tetapi diajak memakai.\n\n## Tiga bahasa di Petra Alpha School\nPetra Alpha School di Joglo, Jakarta Barat, adalah sekolah Nasional Plus dengan tiga bahasa: kurikulum nasional sebagai dasar, diperkuat bahasa Inggris dan Mandarin sebagai mata pelajaran dari PG sampai SMA.\n\n| Jenjang | Bahasa Inggris | Mandarin |\n| PG & TK | Lagu, phonics, kosakata sehari-hari | Lagu, permainan, kosakata |\n| SD | Membaca, menulis, percakapan | Pinyin, karakter dasar, percakapan |\n| SMP & SMA | Diskusi, presentasi, menulis akademik | Tata bahasa, teks, persiapan studi lanjut |", "## Can young children learn three languages at once?\nYes. Young children are highly sensitive to sounds and language patterns, so they can pick up more than one language naturally through songs, play and routines, without memorising.\n\nWhat matters is that languages are introduced in a fun and consistent way.\n\n## The benefits of early language exposure\n- **Sharper listening** for different sounds, including the tones of Mandarin.\n- **Confidence** speaking another language from a young age.\n- **Openness** to different cultures and ways of thinking.\n- **A head start** for study and work, where English and Mandarin are increasingly valuable.\n\n## How to avoid overwhelming children\nThe key is play. In Playgroup and Kindergarten, English and Mandarin are introduced through songs, games and everyday words such as greetings, colours and classroom objects. Children aren’t asked to memorise; they’re invited to use the language.\n\n## Three languages at Petra Alpha School\nPetra Alpha School in Joglo, West Jakarta, is a trilingual National Plus school: the national curriculum as the base, strengthened with English and Mandarin as school subjects from Playgroup to Grade 12.\n\n| Level | English | Mandarin |\n| Playgroup & Kindergarten | Songs, phonics, everyday vocabulary | Songs, games, vocabulary |\n| Primary | Reading, writing, conversation | Pinyin, basic characters, conversation |\n| Junior & Senior High | Discussion, presentations, academic writing | Grammar, texts, preparation for further study |"], "faq": [[["Apakah Mandarin di Petra Alpha School hanya ekskul?", "Tidak. Mandarin adalah mata pelajaran di Petra Alpha School, dimulai sejak PG dan TK lewat lagu dan permainan."], ["Apakah belajar tiga bahasa membuat anak bingung?", "Anak usia dini umumnya dapat membedakan bahasa dengan baik bila dikenalkan secara konsisten dan menyenangkan, seperti lewat lagu dan permainan."]], [["Is Mandarin just a club at Petra Alpha School?", "No. Mandarin is a school subject at Petra Alpha School, starting in Playgroup and Kindergarten through songs and games."], ["Does learning three languages confuse children?", "Young children generally tell languages apart well when they are introduced consistently and in a fun way, such as through songs and games."]]]}, {"slug": "tk-nasional-plus-dekat-meruya-kembangan-puri-indah", "tgl": "2026-12-01", "kat": ["Panduan", "Guides"], "foto": "foto/gedung-depan.jpg", "judul": ["Cari TK Nasional Plus di Jakarta Barat? Panduan Memilih Sekolah dalam Radius 20 Menit dari Meruya, Kembangan & Puri Indah", "Looking for a National Plus Preschool in West Jakarta? Choosing a School Within 20 Minutes of Meruya, Kembangan & Puri Indah"], "ringkas": ["Untuk anak usia dini, jarak sekolah sama pentingnya dengan kurikulum. Panduan singkat memilih TK di sekitar Joglo, Meruya, Kembangan, dan Puri Indah.", "For young children, distance matters as much as curriculum. A short guide to choosing a preschool around Joglo, Meruya, Kembangan and Puri Indah."], "isi": ["## Mengapa jarak sekolah penting untuk anak usia dini?\nPerjalanan yang terlalu jauh membuat anak lelah sebelum belajar dan membuat antar-jemput orang tua lebih berat. Untuk PAUD dan TK, sekolah dalam radius 15–25 menit dari rumah biasanya paling ideal.\n\nSetelah jarak dan biaya sesuai, rasa aman dan kehangatan sekolah menjadi penentu.\n\n## Di mana Petra Alpha School?\nPetra Alpha School berada di Komplek Taman Alfa Indah Blok A-11, Joglo, Kembangan, Jakarta Barat 11640.\n\n| Area | Perkiraan waktu tempuh |\n| Joglo, Taman Alfa Indah, Srengseng | ± 5–10 menit |\n| Meruya Utara & Selatan, Kembangan, Intercon | ± 10–15 menit |\n| Puri Indah, Kebon Jeruk | ± 15–20 menit |\n| Pesanggrahan, Karang Tengah, Ciledug, Permata Hijau | ± 15–25 menit |\n| Kebayoran Lama, Bintaro sektor 1–3 | ± 20–25 menit |\n\nWaktu tempuh dapat berbeda tergantung lalu lintas dan jam berangkat.\n\n## Checklist memilih TK Nasional Plus\n- **Jarak**: masuk akal untuk antar-jemput setiap hari.\n- **Rasa aman**: CCTV, prosedur jemput, dan keterbukaan kepada orang tua.\n- **Guru**: hangat, sabar, dan kelas tidak terlalu besar.\n- **Bahasa**: bahasa Inggris dan Mandarin dikenalkan lewat bermain.\n- **Kesinambungan**: bisa lanjut ke SD dan seterusnya tanpa pindah sekolah.\n- **Biaya**: jelas dan transparan sejak awal.\n\n## Petra Alpha School secara singkat\nPetra Alpha School adalah sekolah Kristen Nasional Plus dari Toddler sampai SMA, dengan konsep A Warm, Safe Place To Grow: 66 CCTV termasuk di setiap kelas, Live Class untuk orang tua, kelas kecil, tiga bahasa, dan SPP tetap sampai lulus jenjang. Rincian biaya per jenjang bisa dilihat di halaman Biaya & Promo.", "## Why does distance matter for young children?\nA long journey tires children out before they even start learning and makes daily drop-off harder for parents. For preschool and kindergarten, a school within 15–25 minutes of home is usually ideal.\n\nOnce distance and budget fit, safety and warmth become the deciding factors.\n\n## Where is Petra Alpha School?\nPetra Alpha School is at Komplek Taman Alfa Indah Blok A-11, Joglo, Kembangan, West Jakarta 11640.\n\n| Area | Approximate travel time |\n| Joglo, Taman Alfa Indah, Srengseng | ± 5–10 minutes |\n| North & South Meruya, Kembangan, Intercon | ± 10–15 minutes |\n| Puri Indah, Kebon Jeruk | ± 15–20 minutes |\n| Pesanggrahan, Karang Tengah, Ciledug, Permata Hijau | ± 15–25 minutes |\n| Kebayoran Lama, Bintaro sectors 1–3 | ± 20–25 minutes |\n\nTravel times vary with traffic and departure time.\n\n## Checklist for choosing a National Plus preschool\n- **Distance**: realistic for daily drop-off and pick-up.\n- **Safety**: CCTV, pick-up procedures and openness with parents.\n- **Teachers**: warm, patient, with classes that aren’t too large.\n- **Languages**: English and Mandarin introduced through play.\n- **Continuity**: children can continue to primary and beyond without changing schools.\n- **Fees**: clear and transparent from the start.\n\n## Petra Alpha School at a glance\nPetra Alpha School is a Christian National Plus school from Toddler to Grade 12, built on A Warm, Safe Place To Grow: 66 CCTV cameras including every classroom, Live Class for parents, small classes, three languages and monthly fees fixed until the end of each level. Fees by level are on the Fees & Offers page."], "faq": [[["Apakah ada TK Nasional Plus dekat Meruya dan Kembangan?", "Ada. Petra Alpha School di Joglo, Jakarta Barat, berjarak sekitar 10–15 menit dari Meruya dan Kembangan, dengan PG, TK A, dan TK B serta kelas Toddler."], ["Berapa jauh Petra Alpha School dari Puri Indah?", "Sekitar 15–20 menit berkendara, tergantung lalu lintas."], ["Apakah Petra Alpha School punya jenjang lanjutan setelah TK?", "Ya. Petra Alpha School memiliki SD, SMP, dan SMA, sehingga anak bisa melanjutkan tanpa pindah sekolah."]], [["Is there a National Plus preschool near Meruya and Kembangan?", "Yes. Petra Alpha School in Joglo, West Jakarta, is about 10–15 minutes from Meruya and Kembangan, with Playgroup, K1, K2 and a Toddler class."], ["How far is Petra Alpha School from Puri Indah?", "About a 15–20 minute drive, depending on traffic."], ["Does Petra Alpha School continue beyond kindergarten?", "Yes. Petra Alpha School has Primary, Junior High and Senior High, so children can continue without changing schools."]]]}, {"slug": "sekolah-kristen-di-jakarta-barat", "tgl": "2026-12-01", "kat": ["Iman", "Faith"], "foto": "foto/retret.jpg", "judul": ["Sekolah Kristen di Jakarta Barat: Apa yang Perlu Diperhatikan Orang Tua?", "Christian Schools in West Jakarta: What Should Parents Look For?"], "ringkas": ["Sekolah Kristen yang baik tidak hanya punya pelajaran agama, tetapi suasana sehari-hari yang membentuk karakter. Ini yang bisa Anda perhatikan.", "A good Christian school offers more than religion lessons; it has an everyday atmosphere that shapes character. Here’s what to look for."], "isi": ["## Apa ciri sekolah Kristen yang baik?\nSekolah Kristen yang baik menghidupi imannya setiap hari, bukan hanya di jam pelajaran agama. Doa, ibadah, nilai kasih, dan pelayanan menjadi bagian dari rutinitas, dan semua itu berjalan bersama mutu akademik yang kuat.\n\nPetra Alpha School di Joglo, Jakarta Barat, adalah sekolah Kristen Nasional Plus dari Toddler sampai SMA.\n\n## Kehidupan rohani sehari-hari\n| Kegiatan | Di Petra Alpha School |\n| Doa pagi | Setiap hari dimulai dengan doa bersama di kelas |\n| Chapel | Ibadah rutin untuk setiap jenjang, TK sampai SMA |\n| Pendidikan Agama Kristen | Mata pelajaran di setiap jenjang |\n| Perayaan | Natal dan Paskah bersama murid, guru, dan orang tua |\n| Retret | Retret murid: Grow to be a Godly Generation |\n| Ibadah gereja | Dua gereja rutin beribadah di gedung sekolah |\n| Pelayanan | Rumah Pintar: mengajar anak-anak di sekitar sekolah setiap Sabtu |\n\n## Iman yang membentuk karakter\nTujuan pendidikan Kristen bukan sekadar pengetahuan Alkitab, tetapi karakter: kasih, integritas, kerendahan hati, dan semangat melayani. Visi Petra Alpha School, To Raise A Generation Of History Makers, berarti membentuk anak yang cerdas, berkarakter, dan membawa dampak baik bagi sekitarnya.\n\n## Mutu akademik tetap penting\nSekolah Kristen yang baik juga menyiapkan anak untuk masa depan. Di Petra Alpha School, kurikulum nasional diperkuat bahasa Inggris dan Mandarin, kelas dibatasi 15–20 murid, dan tersedia pilihan Program Nasional atau Petra Plus di SMP dan SMA.\n\n## Pertanyaan untuk diajukan saat berkunjung\n- Bagaimana iman dihidupi dalam rutinitas harian?\n- Seberapa sering ada ibadah atau Chapel?\n- Bagaimana sekolah membentuk karakter, bukan hanya nilai?\n- Bagaimana sekolah menjaga keamanan dan kenyamanan anak?", "## What makes a good Christian school?\nA good Christian school lives out its faith every day, not only in religion lessons. Prayer, worship, love and service are part of the routine, alongside strong academics.\n\nPetra Alpha School in Joglo, West Jakarta, is a Christian National Plus school from Toddler to Grade 12.\n\n## Everyday spiritual life\n| Activity | At Petra Alpha School |\n| Morning prayer | Every day begins with prayer together in class |\n| Chapel | Regular services for every level, Kindergarten to Grade 12 |\n| Christian Religious Education | A subject at every level |\n| Celebrations | Christmas and Easter with students, teachers and parents |\n| Retreats | Student retreats: Grow to be a Godly Generation |\n| Church services | Two churches hold regular services in the school building |\n| Service | Rumah Pintar: teaching neighbourhood children every Saturday |\n\n## Faith that shapes character\nThe aim of Christian education isn’t only Bible knowledge but character: love, integrity, humility and a heart to serve. Petra Alpha School’s vision, To Raise A Generation Of History Makers, means raising children who are bright, of good character and a blessing to those around them.\n\n## Academic quality still matters\nA good Christian school also prepares children for the future. At Petra Alpha School, the national curriculum is strengthened with English and Mandarin, classes are limited to 15–20 students, and Junior and Senior High offer a choice of the National Programme or Petra Plus.\n\n## Questions to ask on a visit\n- How is faith lived out in the daily routine?\n- How often are there services or Chapel?\n- How does the school shape character, not just grades?\n- How does the school keep children safe and comfortable?"], "faq": [[["Apakah Petra Alpha School sekolah Kristen?", "Ya. Petra Alpha School di Joglo, Jakarta Barat, adalah sekolah Kristen Nasional Plus dengan doa pagi setiap hari, Chapel untuk setiap jenjang, Pendidikan Agama Kristen, perayaan Natal dan Paskah, serta retret murid."], ["Jenjang apa saja yang ada di Petra Alpha School?", "Toddler, PG, TK A, TK B, SD, SMP, dan SMA, dengan pilihan Program Nasional atau Petra Plus di SMP dan SMA."], ["Di mana sekolah Kristen Nasional Plus di Kembangan?", "Petra Alpha School berada di Komplek Taman Alfa Indah Blok A-11, Joglo, Kembangan, Jakarta Barat 11640."]], [["Is Petra Alpha School a Christian school?", "Yes. Petra Alpha School in Joglo, West Jakarta, is a Christian National Plus school with daily morning prayer, Chapel for every level, Christian Religious Education, Christmas and Easter celebrations and student retreats."], ["Which levels does Petra Alpha School offer?", "Toddler, Playgroup, K1, K2, Primary, Junior High and Senior High, with a choice of the National Programme or Petra Plus in Junior and Senior High."], ["Where is there a Christian National Plus school in Kembangan?", "Petra Alpha School is at Komplek Taman Alfa Indah Blok A-11, Joglo, Kembangan, West Jakarta 11640."]]]}, {"slug": "keamanan-penjemputan-anak-di-sekolah", "tgl": "2026-12-01", "kat": ["Keamanan", "Safety"], "foto": "foto/v-satpam.jpg", "judul": ["Jemput Aman: Cara Sekolah Memastikan Anak Hanya Pulang dengan Orang yang Tepat", "Safe Pick-Up: How a School Makes Sure Children Only Leave With the Right People"], "ringkas": ["Jam pulang adalah salah satu momen paling sibuk di sekolah. Prosedur jemput yang jelas memastikan anak hanya diserahkan kepada orang yang Anda izinkan.", "Home time is one of the busiest moments of the school day. A clear pick-up procedure ensures children only go home with people you approve."], "isi": ["## Bagaimana sekolah memastikan anak dijemput orang yang tepat?\nDengan prosedur yang jelas dan dicek setiap hari. Di Petra Alpha School, anak hanya diserahkan kepada penjemput yang sudah didaftarkan orang tua dan membawa kartu jemput, setelah dicek oleh petugas.\n\nSaat anak scan kartu QR untuk pulang, orang tua langsung mendapat notifikasi di aplikasi Petra Connect.\n\n## Empat langkah jemput aman di Petra Alpha School\n| Langkah | Yang terjadi |\n| 1. Penjemput terdaftar | Orang tua mendaftarkan siapa saja yang boleh menjemput |\n| 2. Kartu jemput | Penjemput menunjukkan kartu jemput kepada petugas |\n| 3. Dicek petugas | Satpam dan guru memastikan penjemput sesuai sebelum anak diserahkan |\n| 4. Notifikasi pulang | Anak scan kartu QR, orang tua langsung mendapat notifikasi |\n\n## Mengapa ini penting?\nPada jam pulang, banyak orang dan kendaraan datang bersamaan. Prosedur yang konsisten mencegah kekeliruan dan memberi rasa tenang, terutama bila hari itu anak dijemput oleh kakek-nenek, sopir, atau anggota keluarga lain.\n\n## Tips untuk orang tua\n- Daftarkan semua orang yang mungkin menjemput, termasuk cadangan.\n- Beri tahu sekolah lebih dulu jika ada penjemput yang berbeda dari biasanya.\n- Ajarkan anak untuk tidak pergi dengan orang lain tanpa izin guru.\n\n## Bagian dari sistem keamanan yang utuh\nProsedur jemput melengkapi sistem keamanan Petra Alpha School lainnya: 66 CCTV termasuk di setiap kelas, Live Class untuk orang tua PG sampai SD 6, satpam yang berjaga, dan absensi kartu QR saat tiba dan pulang. Semua itu bagian dari janji A Warm, Safe Place To Grow.", "## How does a school make sure the right person collects a child?\nWith a clear procedure, checked every day. At Petra Alpha School, children are only released to pick-up persons registered by their parents who show a pick-up card, after a check by our staff.\n\nWhen your child scans their QR card to go home, you are instantly notified in the Petra Connect app.\n\n## Four steps to a safe pick-up at Petra Alpha School\n| Step | What happens |\n| 1. Registered pick-up persons | Parents register everyone allowed to collect their child |\n| 2. Pick-up card | The pick-up person shows their pick-up card to staff |\n| 3. Staff check | Security and teachers confirm the pick-up person before releasing the child |\n| 4. Departure alert | The child scans out with their QR card and parents are notified |\n\n## Why it matters\nAt home time many people and vehicles arrive at once. A consistent procedure prevents mistakes and gives peace of mind, especially on days when grandparents, a driver or another relative is collecting.\n\n## Tips for parents\n- Register everyone who might collect your child, including a back-up.\n- Let the school know in advance if someone different is coming.\n- Teach your child never to leave with anyone without the teacher’s permission.\n\n## Part of a complete safety system\nThe pick-up procedure completes Petra Alpha School’s wider safety system: 66 CCTV cameras including every classroom, Live Class for parents from Playgroup to Grade 6, security on duty, and QR attendance on arrival and departure. All part of the A Warm, Safe Place To Grow promise."], "faq": [[["Siapa yang boleh menjemput anak di Petra Alpha School?", "Hanya penjemput yang sudah didaftarkan orang tua dan membawa kartu jemput, setelah dicek oleh petugas sekolah."], ["Apakah orang tua tahu saat anak sudah pulang?", "Ya. Saat anak scan kartu QR untuk pulang, orang tua langsung mendapat notifikasi di aplikasi Petra Connect."]], [["Who can collect a child from Petra Alpha School?", "Only pick-up persons registered by the parents who show a pick-up card, after a check by school staff."], ["Do parents know when their child has left school?", "Yes. When the child scans their QR card to go home, parents are notified instantly in the Petra Connect app."]]]}];/*END*/
var ARTIKEL = ARTIKEL_BAWAAN.concat(window.__BANK__||[]), ART_SLUG = "", ART_READY = !ARTIKEL_API, ART_KAT = "";
function artBaked(slug){ return ART_BAKED.indexOf(slug)>-1 || ARTIKEL_BAWAAN.some(function(a){ return a.slug===slug; }); }
function artT(x){ return Array.isArray(x) ? (LANG==="en" ? (x[1]||x[0]) : x[0]) : (x||""); }
function artFind(slug){ for(var i=0;i<ARTIKEL.length;i++) if(ARTIKEL[i].slug===slug) return ARTIKEL[i]; return null; }
function artSorted(){ return ARTIKEL.slice().sort(function(a,b){ return a.tgl<b.tgl?1:a.tgl>b.tgl?-1:0; }); }
function artDate(d){ var x=new Date(d+"T00:00"); return isNaN(x)?"":x.toLocaleDateString(LANG==="en"?"en-GB":"id-ID",{day:"numeric",month:"long",year:"numeric"}); }
function mdInline(t){ return esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\[(.+?)\]\((\/[^)\s]*|https?:\/\/[^)\s]+)\)/g,'<a href="$2">$1</a>'); }
function md(src){
  var L=String(src||"").replace(/\r/g,"").split("\n"), out=[], i=0;
  while(i<L.length){ var l=L[i];
    if(!l.trim()){ i++; continue; }
    if(/^##\s+/.test(l)){ var h=l.replace(/^##\s+/,""), id=h.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60); out.push('<h2 id="'+id+'">'+mdInline(h)+'</h2>'); i++; continue; }
    if(/^###\s+/.test(l)){ out.push('<h3>'+mdInline(l.replace(/^###\s+/,""))+'</h3>'); i++; continue; }
    if(/^\s*[-•]\s+/.test(l)){ var li=[]; while(i<L.length && /^\s*[-•]\s+/.test(L[i])){ li.push('<li>'+mdInline(L[i].replace(/^\s*[-•]\s+/,""))+'</li>'); i++; } out.push('<ul>'+li.join('')+'</ul>'); continue; }
    if(/^\s*\|/.test(l)){ var rows=[]; while(i<L.length && /^\s*\|/.test(L[i])){ if(!/^\s*\|[\s:|-]+\|\s*$/.test(L[i])) rows.push(L[i].trim().replace(/^\||\|$/g,"").split("|").map(function(c){ return c.trim(); })); i++; }
      out.push('<div class="atab"><table><thead><tr>'+rows[0].map(function(c){ return '<th>'+mdInline(c)+'</th>'; }).join('')+'</tr></thead><tbody>'+rows.slice(1).map(function(r){ return '<tr>'+r.map(function(c){ return '<td>'+mdInline(c)+'</td>'; }).join('')+'</tr>'; }).join('')+'</tbody></table></div>'); continue; }
    var para=[]; while(i<L.length && L[i].trim() && !/^(##|\s*[-•]\s+|\s*\|)/.test(L[i])){ para.push(L[i].trim()); i++; } out.push('<p>'+mdInline(para.join(" "))+'</p>');
  }
  return out.join("");
}
function artCard(a){ return '<a class="acard reveal" href="#artikel/'+a.slug+'"><span class="aimg" style="background-image:'+photoUrl(a.foto||"foto/gedung-depan.jpg")+'"></span><span class="abody"><small><b>'+esc(artT(a.kat))+'</b> · '+artDate(a.tgl)+'</small><h3>'+esc(artT(a.judul))+'</h3><p>'+esc(artT(a.ringkas))+'</p><span class="go">'+T("Baca artikel","Read article")+' '+I.arrow+'</span></span></a>'; }
function artLatest(n){ var A=artSorted().slice(0,n||3); if(!A.length) return ''; return '<div class="agrid">'+A.map(artCard).join('')+'</div>'; }
PAGES.artikel=function(){
  if(ART_SLUG){ var A=artFind(ART_SLUG); if(A) return artView(A); if(!ART_READY) return ph({group:T("Artikel","Articles"),title:T("Memuat artikel…","Loading article…"),icon:"book",lede:""}); }
  var all=artSorted(), kats=[]; all.forEach(function(a){ var k=artT(a.kat); if(k && kats.indexOf(k)<0) kats.push(k); });
  var list=ART_KAT?all.filter(function(a){ return artT(a.kat)===ART_KAT; }):all;
  return ph({group:T("Tentang","About"),title:T("Artikel & Berita","Articles & News"),icon:"book",lede:T("Kabar terbaru dari Petra Alpha School, panduan memilih sekolah, dan tips parenting dari tim kami di Joglo, Jakarta Barat.","The latest from Petra Alpha School, guides to choosing a school, and parenting tips from our team in Joglo, West Jakarta.")})+
    sec((kats.length>1?'<div class="chips akats" role="group">'+[''].concat(kats).map(function(k){ return '<button type="button" data-akat="'+esc(k)+'" aria-pressed="'+(k===ART_KAT)+'">'+(k?esc(k):T("Semua","All"))+'</button>'; }).join('')+'</div>':'')+
      (list.length?'<div class="agrid">'+list.map(artCard).join('')+'</div>':'<div class="empty"><h3>'+T("Belum ada artikel","No articles yet")+'</h3></div>'))+
    sec(ctaband(T("Jangan hanya percaya kata kami. Lihat langsung kelasnya.","Don’t just take our word for it. See the classrooms for yourself."),T("Jadwalkan School Tour & Trial Class di Petra Alpha School.","Book a School Tour & Trial Class at Petra Alpha School.")),"padding-top:0");
};
function artView(A){
  var F=artT(A.faq)||[], rel=artSorted().filter(function(x){ return x.slug!==A.slug; }).slice(0,3);
  return '<section class="ph pg art-hero'+(A.foto?' has-photo':'')+'" style="--phc:var(--teal)"><div class="phbg" aria-hidden="true">'+(A.foto?'<span class="phimg" style="background-image:'+photoUrl(A.foto)+'"></span>':'<div class="aurora"><i></i><i></i><i></i></div>')+'</div><div class="phshade" aria-hidden="true"></div><div class="wrap">'+
      '<nav class="crumb" aria-label="Breadcrumb"><a href="#beranda">'+T("Beranda","Home")+'</a> / <a href="#artikel">'+T("Artikel","Articles")+'</a> / <span>'+esc(artT(A.kat))+'</span></nav>'+
      '<h1>'+esc(artT(A.judul))+'</h1><p class="lede">'+esc(artT(A.ringkas))+'</p><p class="ameta">'+svg("cal",16)+' '+artDate(A.tgl)+' · Petra Alpha School</p></div></section>'+
    '<section><div class="wrap"><article class="aprose">'+md(artT(A.isi))+
      (F.length?'<h2 id="faq">'+T("Pertanyaan yang sering ditanyakan","Frequently asked questions")+'</h2><div class="afaq">'+F.map(function(q){ return '<details><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p></details>'; }).join('')+'</div>':'')+
      '<div class="acta"><div><b>'+T("Lihat sendiri suasananya","See it for yourself")+'</b><p>'+T("Jadwalkan School Tour & Trial Class: coba Live Class di tablet kami dan biarkan si kecil ikut kelas.","Book a School Tour & Trial Class: try Live Class on our tablet and let your little one join a class.")+'</p></div><div class="cta"><a class="btn btn-sun" href="#kunjungan">'+T("Jadwalkan School Tour","Book a School Tour")+' '+I.arrow+'</a>'+wa(T("Tanya via WhatsApp","Ask on WhatsApp"),"btn-ghost")+'</div></div>'+
    '</article></div></section>'+
    (rel.length?sec(head(T("Baca juga","Read next"),T("Artikel lainnya","More articles"))+'<div class="agrid">'+rel.map(artCard).join('')+'</div>',"padding-top:0"):'');
}
function loadArtikel(){
  if(!ARTIKEL_API){ ART_READY=true; return; }
  fetch(ARTIKEL_API,{cache:"no-store"}).then(function(r){ return r.json(); }).then(function(d){
    var list=(d&&d.artikel)||[], seen={}; list.forEach(function(a){ seen[a.slug]=1; });
    ARTIKEL=list.concat(ARTIKEL_BAWAAN.filter(function(a){ return !seen[a.slug]; })); ART_READY=true;
    if(CUR_PAGE==="artikel"||CUR_PAGE==="beranda") route(true);
  }).catch(function(){ ART_READY=true; if(CUR_PAGE==="artikel" && !(ART_SLUG && app.querySelector('.aprose'))) route(true); });
}
document.addEventListener("click",function(e){ var b=e.target.closest&&e.target.closest("[data-akat]"); if(!b) return; ART_KAT=b.getAttribute("data-akat"); route(true); });

/* ---------- CAMPAIGN: A Warm, Safe Place To Grow ---------- */
function SAFETY(){ return [
  ["cctv","66",T("Kamera CCTV","CCTV cameras"),T("Terpasang di semua titik sekolah, termasuk di dalam setiap kelas, dan dipantau setiap hari.","Covering every part of the school, including inside every classroom, and monitored every day.")],
  ["phone","Live",T("Live Class","Live Class"),T("Orang tua PG sampai SD 6 bisa melihat kelas anaknya dari HP selama jam pelajaran. Akses terenkripsi, khusus orang tua murid di kelas tersebut.","Parents from Playgroup to Grade 6 can see their child’s classroom from their phone during lessons. Encrypted access, only for parents of that class.")],
  ["bell","QR",T("Notifikasi tiba & pulang","Arrival & departure alerts"),T("Anak scan kartu QR, orang tua langsung mendapat notifikasi di aplikasi Petra Connect.","Your child scans a QR card and you instantly get an alert in the Petra Connect app.")],
  ["idcard","100%",T("Penjemput terdaftar","Registered pick-ups"),T("Anak hanya diserahkan kepada penjemput yang terdaftar, setelah dicek oleh petugas.","Children are only handed over to registered pick-up persons, after a check by our staff.")]
]; }
function FAITH(){ return [
  ["sun",T("Doa pagi","Morning prayer"),T("Setiap hari dimulai dengan doa bersama di kelas.","Every school day begins with prayer together in class.")],
  ["cross","Chapel",T("Ibadah Chapel rutin untuk setiap jenjang, TK sampai SMA, dengan hari yang berbeda per jenjang.","Regular Chapel services for every level, Kindergarten to Grade 12, on a different day for each level.")],
  ["book",T("Pendidikan Agama Kristen","Christian Religious Education"),T("Mata pelajaran Agama Kristen di setiap jenjang untuk mengenal firman Tuhan.","Christian Religious Education at every level, so students grow in knowing God’s Word.")],
  ["star",T("Natal & Paskah","Christmas & Easter"),T("Perayaan Natal dan Paskah bersama murid, guru, dan orang tua.","Christmas and Easter celebrations with students, teachers and parents.")],
  ["compass",T("Retret","Retreats"),T("Retret murid untuk bertumbuh dalam iman dan persahabatan: Grow to be a Godly Generation.","Student retreats to grow in faith and friendship: Grow to be a Godly Generation.")],
  ["users",T("Ibadah gereja di sekolah","Church services at school"),T("Dua gereja rutin mengadakan ibadah di gedung sekolah.","Two churches hold regular services in our school building.")],
  ["heart","Rumah Pintar",T("Melayani anak-anak di sekitar sekolah setiap Sabtu: iman yang diwujudkan lewat kasih.","Serving children from our neighbourhood every Saturday: faith put into action.")]
]; }
function safeBand(){
  return '<div class="safeband reveal"><div class="sb-copy"><p class="eyebrow">Safe</p><h2>'+T("Kerja tenang, hati pun tenang","Work in peace, with peace of mind")+'</h2><p class="lede">'+T("Banyak sekolah bilang mereka aman. Kami tidak minta Anda percaya begitu saja: lihat sendiri. Di sela jam kerja, buka HP dan lihat si kecil belajar dan bermain dengan gurunya yang sabar dan hangat.","Many schools say they’re safe. We don’t ask you to simply trust us: see for yourself. Between meetings, open your phone and watch your little one learn and play with patient, caring teachers.")+'</p>'+
    '<div class="cta"><a class="btn btn-sun" href="#keamanan">'+T("Lihat sistem keamanan","See how we keep children safe")+' '+I.arrow+'</a><a class="btn btn-ghost" href="#absensi-digital">Petra Connect</a></div></div>'+
    '<div class="sb-grid">'+SAFETY().map(function(x){ return '<div class="sb-item"><span class="sb-ic">'+svg(x[0],22)+'</span><b>'+x[1]+'</b><span>'+x[2]+'</span><small>'+x[3]+'</small></div>'; }).join('')+'</div></div>';
}
function warmBand(){
  var F=FAITH().slice(0,6);
  return '<div class="warmband"><figure class="wb-photo reveal" style="--img:'+photoUrl("foto/retret.jpg")+'"><figcaption>'+T("Retret murid: Grow to be a Godly Generation","Student retreat: Grow to be a Godly Generation")+'</figcaption></figure>'+
    '<div class="wb-copy"><p class="eyebrow">Warm</p><h2>'+T("Hangat, karena bertumbuh dalam kasih","Warm, because children grow in love")+'</h2><p class="lede">'+T("Petra Alpha adalah sekolah Kristen. Iman bukan hanya pelajaran, tetapi suasana sehari-hari yang membentuk karakter anak.","Petra Alpha is a Christian school. Faith isn’t just a subject here; it is the everyday atmosphere that shapes children’s character.")+'</p>'+
    '<ul class="wb-list">'+F.map(function(f){ return '<li class="reveal"><span>'+svg(f[0],20)+'</span><div><b>'+f[1]+'</b><small>'+f[2]+'</small></div></li>'; }).join('')+'</ul>'+
    '<a class="btn btn-ghost" href="#iman" style="justify-self:start">'+T("Iman & karakter di Petra","Faith & character at Petra")+' '+I.arrow+'</a></div></div>';
}

PAGES.keamanan=function(){
  var pick=[[T("Penjemput terdaftar","Registered pick-up persons"),T("Orang tua mendaftarkan siapa saja yang boleh menjemput anak.","Parents register who is allowed to collect their child.")],
            [T("Kartu jemput","Pick-up card"),T("Penjemput menunjukkan kartu jemput kepada petugas.","The pick-up person shows their pick-up card to our staff.")],
            [T("Dicek petugas","Checked by staff"),T("Satpam dan guru memastikan penjemput sesuai sebelum anak diserahkan.","Security and teachers confirm the pick-up person before the child is released.")],
            [T("Notifikasi pulang","Departure alert"),T("Anak scan kartu QR saat pulang, orang tua langsung mendapat notifikasi.","Your child scans out with their QR card and you are notified immediately.")]];
  var live=[T("Akses terenkripsi: setiap orang tua hanya bisa melihat kamera kelas anaknya sendiri, aman dari pihak luar.","Encrypted access: each parent can only see their own child’s classroom camera, closed to outsiders."),
            T("Terbuka otomatis pada jam pelajaran, PG sampai SD 6.","Opens automatically during lesson hours, Playgroup to Grade 6."),
            T("Orang tua menandatangani surat pernyataan: tidak merekam, tidak menyebarkan.","Parents sign an agreement not to record or share the footage."),
            T("Akses dapat dicabut sekolah jika aturan dilanggar, demi privasi semua anak.","The school can revoke access if the rules are broken, to protect every child’s privacy.")];
  var day=[["sun",T("Pagi","Morning"),T("Anak scan kartu QR di gerbang. Orang tua mendapat notifikasi tiba.","Children scan their QR card at the gate. Parents are notified on arrival.")],
           ["class",T("Di kelas","In class"),T("Kelas kecil 15–20 murid, terpantau CCTV, dan bisa dilihat orang tua lewat Live Class.","Small classes of 15–20, covered by CCTV and viewable by parents through Live Class.")],
           ["shield",T("Sepanjang hari","All day"),T("Satpam berjaga, guru piket berkeliling, dan 66 kamera memantau setiap sudut sekolah.","Security on duty, duty teachers on rounds and 66 cameras covering every corner.")],
           ["idcard",T("Pulang","Home time"),T("Anak hanya diserahkan kepada penjemput terdaftar. Orang tua mendapat notifikasi pulang.","Children only go home with registered pick-ups. Parents are notified on departure.")]];
  return ph({group:T("Fasilitas","Facilities"),title:T("Keamanan Sekolah & Live Class","School Safety & Live Class"),icon:"shield",color:"var(--c-sma)",lede:T("A Warm, Safe Place To Grow. Di Petra Alpha, keamanan anak bisa Anda lihat sendiri: 66 CCTV, Live Class dari HP, notifikasi tiba dan pulang, dan penjemputan yang dicek petugas.","A Warm, Safe Place To Grow. At Petra Alpha you can see your child’s safety for yourself: 66 CCTV cameras, Live Class on your phone, arrival and departure alerts, and staff-checked pick-ups.")})+subnav(FASNAV(),"keamanan")+
  sec('<div class="safeband solo">'+'<div class="sb-grid four">'+SAFETY().map(function(x){ return '<div class="sb-item reveal"><span class="sb-ic">'+svg(x[0],22)+'</span><b>'+x[1]+'</b><span>'+x[2]+'</span><small>'+x[3]+'</small></div>'; }).join('')+'</div></div>')+
  sec(head(T("Satu hari di Petra","A day at Petra"),T("Terlindungi dari gerbang sampai pulang","Protected from the gate to home time"))+
    '<ol class="flow dayflow">'+day.map(function(d){ return '<li class="reveal"><span class="fi">'+svg(d[0],24)+'</span><div><b>'+d[1]+'</b><p>'+d[2]+'</p></div></li>'; }).join('')+'</ol>',"padding-top:0")+
  sec('<div class="sub-grid"><div class="card reveal"><p class="eyebrow">Live Class</p><h3 style="font-size:1.5rem">'+T("Lihat kelas anak Anda, langsung dari HP","See your child’s class, live from your phone")+'</h3><p class="muted">'+T("Live Class ada di aplikasi Petra Connect. Orang tua bisa melihat suasana belajar tanpa mengganggu kelas.","Live Class is part of the Petra Connect app. Parents can see their child learning without disturbing the class.")+'</p>'+checklist(live,"var(--c-sma)")+'</div>'+
    '<div class="card reveal"><p class="eyebrow">'+T("Jemput aman","Safe pick-up")+'</p><h3 style="font-size:1.5rem">'+T("Anak hanya pulang dengan orang yang Anda izinkan","Your child only leaves with people you approve")+'</h3>'+
    '<ol class="pickup">'+pick.map(function(x,i){ return '<li><span>'+(i+1)+'</span><div><b>'+x[0]+'</b><small>'+x[1]+'</small></div></li>'; }).join('')+'</ol></div></div>',"padding-top:0")+
  sec(digitalBand(),"padding-top:0")+
  sec(ctaband(T("Lihat sendiri sistem keamanannya","See our safety system for yourself"),T("Saat berkunjung, kami tunjukkan CCTV, Live Class, dan alur penjemputan.","When you visit, we’ll show you the cameras, Live Class and our pick-up routine.")),"padding-top:0");
};

PAGES.iman=function(){
  var vals=[[T("Kasih","Love"),T("Setiap anak diterima, dikenal, dan dikasihi.","Every child is welcomed, known and loved.")],[T("Integritas","Integrity"),T("Jujur dan bertanggung jawab, di dalam dan di luar kelas.","Honest and responsible, in and out of class.")],[T("Melayani","Service"),T("Belajar peduli lewat Rumah Pintar dan kehidupan sehari-hari.","Learning to care through Rumah Pintar and daily life.")],[T("Bertumbuh","Growth"),T("Bertumbuh dalam iman, ilmu, dan karakter.","Growing in faith, knowledge and character.")]];
  return ph({group:T("Tentang","About"),title:T("Iman & Karakter Kristiani","Christian Faith & Character"),icon:"cross",color:"var(--c-tk)",lede:T("Petra Alpha School adalah sekolah Kristen Nasional Plus di Joglo, Jakarta Barat. Kami membentuk anak yang cerdas, berkarakter, dan takut akan Tuhan: To Raise A Generation Of History Makers.","Petra Alpha School is a Christian National Plus school in Joglo, West Jakarta. We raise children who are bright, of strong character and who fear God: To Raise A Generation Of History Makers.")})+subnav(TENTANG(),"iman")+
  sec(head(T("Kehidupan rohani","Spiritual life"),T("Iman yang dihidupi setiap hari","Faith lived out every day"))+
    '<div class="skills">'+FAITH().map(function(f){ return '<article class="card lift reveal" style="--lc:var(--c-tk)"><span class="ic" style="width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:color-mix(in srgb,var(--c-tk) 14%,transparent);color:var(--c-tk)">'+svg(f[0],24)+'</span><h3>'+f[1]+'</h3><p>'+f[2]+'</p></article>'; }).join('')+'</div>')+
  sec('<div class="warmband solo"><figure class="wb-photo reveal" style="--img:'+photoUrl("foto/retret-full.jpg")+'"><figcaption>'+T("Retret murid Petra Alpha","Petra Alpha student retreat")+'</figcaption></figure><div class="wb-copy"><p class="eyebrow">'+T("Nilai kami","Our values")+'</p><h2>'+T("Karakter yang dibentuk oleh kasih","Character shaped by love")+'</h2>'+
    '<div class="vals">'+vals.map(function(v){ return '<div class="reveal"><b>'+v[0]+'</b><small>'+v[1]+'</small></div>'; }).join('')+'</div></div></div>',"padding-top:0")+
  '<section class="pquote" style="--img:url(\'/foto/retret.jpg\')"><div class="pq-bg" aria-hidden="true"></div><div class="wrap pq-in reveal"><span class="pq-mark" aria-hidden="true">“</span><p class="pq-text">A Warm, Safe Place <span class="grad-text">To Grow</span></p><p class="pq-sub">To Raise A Generation Of History Makers</p></div></section>'+
  sec(ctaband(T("Ingin tahu kehidupan rohani di Petra?","Want to know more about faith life at Petra?"),T("Datang saat Chapel atau doa pagi dan rasakan suasananya.","Visit us and experience the atmosphere for yourself.")));
};

/* ---------- HOME (cinematic) ---------- */
var HX_TIMER=null;
function REASONS(){ return [
    ["talk","var(--c-sd)",T("Tiga bahasa, satu sekolah","Three languages, one school"),T("Kurikulum nasional diperkuat bahasa Inggris dan Mandarin. Anak terbiasa berkomunikasi dalam tiga bahasa sejak dini.","The national curriculum strengthened with English and Mandarin, so children communicate in three languages from an early age."),"bahasa-inggris"],
    ["shield","var(--wa)",T("Aman dan transparan","Safe and transparent"),T("66 kamera CCTV di semua titik sekolah, termasuk di dalam kelas, Live Class untuk melihat kelas anak dari HP, dan penjemput yang terdaftar. Anda selalu tahu anak aman, sudah tiba, dan sudah pulang.","66 CCTV cameras across the whole school, including inside classrooms, Live Class so you can see your child’s class from your phone, and registered pick-ups. You always know your child is safe, has arrived and has left."),"keamanan"],
    ["users","var(--c-smp)",T("Setiap anak dikenal","Every child is known"),T("Kelas kecil 15–20 murid, guru yang mengenal setiap anak, dan laporan perkembangan lewat Petra Connect. Tidak ada anak yang terlewat.","Small classes of 15–20, teachers who know every child, and progress updates through Petra Connect. No child slips through the cracks."),"profil"],
    ["star","var(--sun)",T("SPP tetap sampai lulus","Fees fixed until graduation"),T("Biaya bulanan dikunci sejak awal masuk, tanpa kenaikan tiap tahun. Mudah direncanakan.","Monthly fees are locked in at enrolment with no yearly increases. Easy to plan."),"pendaftaran"],
    ["layers","var(--c-tk)",T("Satu perjalanan PG–SMA","One journey, Playgroup to Grade 12"),T("Tidak perlu pindah sekolah setiap ganti jenjang. Anak tumbuh di lingkungan yang sudah ia kenal.","No need to change schools at every stage. Children grow in a place they already know."),"tk"],
    ["heart","var(--c-sma)",T("Iman dan karakter Kristiani","Christian faith and character"),T("Doa pagi setiap hari, Chapel, pelajaran Agama Kristen, retret, dan Rumah Pintar setiap Sabtu. Anak bertumbuh dalam kasih dan belajar melayani sesama.","Daily morning prayer, Chapel, Christian Religious Education, retreats and Rumah Pintar every Saturday. Children grow in love and learn to serve others."),"iman"]
]; }
function reasonsGrid(){ return '<div class="reasons">'+REASONS().map(function(r){return '<a class="reason reveal" href="#'+r[4]+'" style="--lc:'+r[1]+'"><span class="ic">'+svg(r[0],26)+'</span><h3>'+r[2]+'</h3><p>'+r[3]+'</p><span class="go">'+T("Selengkapnya","Learn more")+' '+I.arrow+'</span></a>';}).join('')+'</div>'; }

function markInner(){ return LOGO?'<img src="'+esc(LOGO)+'" alt="Logo Petra Alpha School" onerror="var m=this.parentNode;m.classList.remove(\'has-logo\');m.textContent=\'P\'">':'P'; }
function heroBg(){
  var o='<div class="aurora" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="hx-rays" aria-hidden="true"></div>';
  var yt=ytId(HERO.youtube);
  if(HERO.video){
    var hv=(HERO.videoHP && window.innerWidth<window.innerHeight) ? HERO.videoHP : HERO.video, hb=hv.replace(/\.mp4$/i,"");
    o+='<video class="hx-media" autoplay muted loop playsinline preload="auto" poster="'+esc(HERO.poster||(hb+'.jpg'))+'"><source src="'+esc(hv)+'" type="video/mp4"></video>';
  } else if(yt){
    o+='<div class="hx-media hx-yt"><iframe src="https://www.youtube-nocookie.com/embed/'+yt+'?autoplay=1&mute=1&loop=1&playlist='+yt+'&controls=0&modestbranding=1&playsinline=1&rel=0&disablekb=1" title="Petra Alpha School" allow="autoplay; encrypted-media" tabindex="-1"></iframe></div>';
  } else if(HERO.foto && HERO.foto.length){
    o+='<div class="hx-media hx-slides">'+HERO.foto.map(function(f,i){return '<span class="'+(i===0?'on':'')+'" style="background-image:'+photoUrl(f)+'"></span>';}).join('')+'</div>';
  } else {
    var W=[["Hello",8,22,0],["你好",78,18,-3],["Halo",14,72,-6],["History",70,70,-9],["Makers",86,44,-12],["学习",34,12,-4],["Learn",52,84,-8],["Lead",4,46,-2],["梦想",60,30,-10],["Serve",30,88,-5]];
    o+='<div class="hx-words" aria-hidden="true">'+W.map(function(w){return '<span'+(/[^\x00-\x7F]/.test(w[0])?' lang="zh"':'')+' style="left:'+w[1]+'%;top:'+w[2]+'%;animation-delay:'+w[3]+'s">'+w[0]+'</span>';}).join('')+'</div>';
  }
  return o+'<div class="hx-shade" aria-hidden="true"></div><div class="hx-grain" aria-hidden="true"></div>';
}

function heroTitle(){
  var a="A Warm, Safe Place".split(" ");
  return '<h1 class="hx-title hx-tag">'+a.map(function(w,i){return '<span class="w" style="--d:'+(i*90)+'ms">'+w+'</span>';}).join(' ')+'<br><span class="w hm" style="--d:'+(a.length*90+80)+'ms"><span class="grad-text">To Grow</span></span></h1>'+
    '<p class="hx-visi" style="--d:'+(a.length*90+380)+'ms"><span>'+T("Visi kami","Our vision")+'</span>To Raise A Generation Of History Makers</p>';
}

PAGES.beranda=function(){ var L=LEVELS(); var yt=ytId(HERO.youtube||HERO.cerita), lv=/\.(mp4|webm)$/i.test(HERO.cerita||"")?HERO.cerita:"";
  var stats=[];
  if(SEKOLAH.berdiri) stats.push([SEKOLAH.berdiri,T("Berdiri sejak","Established")]);
  if(SEKOLAH.akreditasi) stats.push([SEKOLAH.akreditasi,T("Terakreditasi","Accredited")+(SEKOLAH.akreditasiJenjang?" ("+SEKOLAH.akreditasiJenjang+")":"")]);
  stats.push(["3",T("Bahasa: ID · EN · 中文","Languages: ID · EN · 中文")]);
  stats.push(["PG–12",T("Satu perjalanan","One journey")]);
  var clean=!!HERO.video;
  var intro=
    '<div class="wrap hx-in">'+
      '<p class="hx-kicker"><span class="dotlive"></span>'+T("Sekolah Kristen Nasional Plus","Christian National Plus School")+' · '+T("Jakarta Barat","West Jakarta")+(SEKOLAH.berdiri?' · '+T("Sejak ","Since ")+SEKOLAH.berdiri:'')+'</p>'+
      heroTitle()+
      '<p class="hx-sub">'+T("Playgroup sampai SMA di Joglo, Jakarta Barat. 66 CCTV dan Live Class untuk orang tua, iman yang bertumbuh setiap hari, tiga bahasa, dan perhatian untuk setiap anak.","Playgroup to Grade 12 in Joglo, West Jakarta. 66 CCTV cameras and Live Class for parents, faith that grows every day, three languages and real attention for every child.")+'</p>'+
      '<div class="cta hx-cta"><a class="btn btn-sun" href="#kunjungan">'+T("Jadwalkan School Tour & Trial Class","Book a School Tour & Trial Class")+' '+I.arrow+'</a><a class="btn btn-glass" href="#biaya">'+svg("wallet",18)+' '+T("Biaya & promo","Fees & offers")+'</a>'+
        (lv?'<button type="button" class="btn btn-glass" data-video="'+esc(lv)+'" data-title="'+T("Tur Sekolah Petra Alpha","Petra Alpha School Tour")+'"><span class="pl">▶</span> '+T("Tonton video sekolah","Watch our school tour")+'</button>':yt?'<button type="button" class="btn btn-glass" data-yt="'+yt+'" data-title="Petra Alpha School"><span class="pl">▶</span> '+T("Tonton video sekolah","Watch our story")+'</button>':wa(T("Chat WhatsApp","Chat on WhatsApp"),"btn-glass"))+
      '</div>'+
    '</div>';
  var statsHtml='<div class="hx-stats">'+stats.map(function(s,i){return '<div style="--d:'+(900+i*120)+'ms"><b>'+s[0]+'</b><span>'+s[1]+'</span></div>';}).join('')+'</div>';
  var scrollBtn='<button type="button" class="hx-scroll" id="hx-scroll" aria-label="'+T("Gulir ke bawah","Scroll down")+'"><span></span></button>';
  return ''+
  (clean
   ? '<section class="hx hx-clean">'+heroBg()+intro+'<div class="wrap hx-foot hx-foot-clean">'+scrollBtn+'</div></section>'+
     '<section class="hx-intro"><div class="wrap hx-introstats">'+statsHtml+'</div></section>'
   : '<section class="hx">'+heroBg()+intro+'<div class="wrap hx-foot">'+statsHtml+scrollBtn+'</div></section>')+
  '<div class="marquee" aria-hidden="true"><div class="row">'+(function(){var s=["A Warm, Safe Place To Grow",T("Sekolah Kristen","Christian school"),"Live Class",T("Doa pagi & Chapel","Morning prayer & Chapel"),"National Plus","English","中文 Mandarin",T("SPP tetap sampai lulus","Fixed fees until graduation"),"Robotic & Coding",T("CCTV 66 kamera","66 CCTV cameras"),"Rumah Pintar","Modern Dance","English Club",T("PG sampai SMA","Playgroup to Grade 12"),"Futsal"].map(function(t){return '<span>'+t+'</span>';}).join('');return s+s;})()+'</div></div>'+

  '<div id="popbanner-slot">'+(POP_READY?popBanner():'')+'</div>'+
  sec(safeBand())+
  secx("bg-dots",warmBand())+
  '<section id="hx-next"><div class="wrap stack">'+
    '<div class="sec-head split" style="margin:0"><div>'+'<p class="eyebrow">'+T("Jenjang pendidikan","Our schools")+'</p><h2>'+T("Satu sekolah, lima tahap tumbuh","One school, every stage of growing up")+'</h2></div><p class="lede" style="max-width:420px">'+T("Arahkan atau ketuk salah satu jenjang untuk mengenalnya lebih dekat.","Hover or tap a level to explore it.")+'</p></div>'+
    '<div class="panels">'+ORDER.map(function(k,i){var x=L[k],im=FOTO[k];
      return '<a class="lpanel p-'+k+(im?' has-img':'')+'" href="#'+k+'" style="--lc:'+x.color+(im?';--img:'+photoUrl(im):'')+'"><span class="pbg"></span><span class="pmark" aria-hidden="true">'+x.code+'</span>'+
        '<span class="pin"><small>'+x.age+' · '+x.classes+'</small><b>'+x.full+'</b><span class="pdesc">'+x.short+'</span><span class="go">'+T("Jelajahi","Explore")+' '+I.arrow+'</span></span></a>';}).join('')+'</div>'+
  '</div></section>'+

  secx("bg-lang",head("National Plus",T("Tiga bahasa, satu sekolah","Three languages, one school"),T("Kurikulum nasional sebagai dasar, diperkuat bahasa Inggris dan Mandarin agar anak siap menjadi warga dunia.","The national curriculum as our base, strengthened with English and Mandarin so children are ready for the world."))+trilingual())+

  secx("bg-dots",head(T("Mengapa Petra Alpha","Why Petra Alpha"),T("Alasan orang tua mempercayakan anaknya kepada kami","Why parents trust us with their children"))+reasonsGrid())+
  '<section class="pquote" style="--img:url(\'/foto/w-tk-guru.jpg\')"><div class="pq-bg" aria-hidden="true"></div><div class="wrap pq-in reveal"><span class="pq-mark" aria-hidden="true">“</span><p class="pq-text">To Raise A Generation Of <span class="grad-text">History Makers</span></p><p class="pq-sub">'+T("Visi Petra Alpha School · sejak 1985 · A Warm, Safe Place To Grow","The vision of Petra Alpha School · since 1985 · A Warm, Safe Place To Grow")+'</p></div></section>'+

  sec(digitalBand())+
  sec(head(T("Biaya & promo","Fees & offers"),T("Biaya jelas, SPP tetap sampai lulus","Clear fees, fixed until graduation"))+biaBanner(),"padding-top:0")+

  secx("bg-dark",head(T("Pendaftaran 2027/2028","Admissions 2027/2028"),T("Empat langkah menjadi keluarga Petra","Four steps to joining the Petra family"))+
    '<ol class="steps4">'+[[T("School Tour & Trial","School Tour & Trial"),T("Lihat kelas, coba Live Class, dan si kecil ikut trial class.","See the classes, try Live Class, and let your child join a trial class."),"kunjungan"],[T("Isi formulir","Apply"),T("Lengkapi data anak dan orang tua.","Complete your child’s details."),"alur"],[T("Observasi anak","Meet your child"),T("Kami mengenal cara belajar anak.","We get to know how your child learns."),"alur"],[T("Daftar ulang","Confirm your place"),T("SPP terkunci sampai lulus.","Fees are fixed until graduation."),"pendaftaran"]].map(function(s,i){return '<li class="reveal"><a href="#'+s[2]+'"><span class="n">'+(i+1)+'</span><b>'+s[0]+'</b><small>'+s[1]+'</small></a></li>';}).join('')+'</ol>'+
    '<div class="cta"><a class="btn btn-sun" href="#kunjungan">'+T("Jadwalkan School Tour","Book a School Tour")+'</a><a class="btn btn-ghost" href="#pendaftaran">'+T("Lihat kuota kelas","See available places")+'</a></div>')+

  (allTesti().length?sec(head(T("Kata orang tua","What parents say"),T("Dipercaya keluarga Petra","Trusted by Petra families"))+testiGrid(allTesti().slice(0,3))+'<a class="btn btn-ghost" href="#testimoni" style="justify-self:start">'+T("Lihat semua testimoni","See all testimonials")+' '+I.arrow+'</a>',"padding-top:0"):'')+

  sec(head(T("Video Petra","Petra videos"),T("Lihat sendiri suasananya","See the atmosphere for yourself"),T("Cuplikan singkat dari kelas, perayaan, dan kegiatan murid.","Short clips from classes, celebrations and student life."))+reelRow()+'<a class="btn btn-ghost" href="#video" style="justify-self:start">'+T("Semua video","All videos")+' '+I.arrow+'</a>')+
  '<section class="bgx bg-life"><div class="wrap stack">'+head(T("Keseharian Petra","Life at Petra"),T("Lihat keseharian Petra","See everyday life at Petra"),T("Kelas, perpustakaan, musik, lapangan, dan kegiatan murid setiap hari.","Classes, library, music, sports and student life every day."))+'</div>'+photoStrip()+'<div class="wrap stack" style="margin-top:28px">'+socCards()+'<a class="btn btn-ghost" href="#galeri" style="justify-self:start">'+T("Buka galeri lengkap","Open the full gallery")+' '+I.arrow+'</a></div></section>'+
  (ARTIKEL.length?sec(head(T("Artikel & berita","Articles & news"),T("Panduan untuk orang tua","Guides for parents"))+artLatest(3)+'<a class="btn btn-ghost" href="#artikel" style="justify-self:start">'+T("Semua artikel","All articles")+' '+I.arrow+'</a>',"padding-top:0"):'')+
  sec(head(T("Dekat dari rumah","Close to home"),T("Hanya 5–25 menit dari rumah Anda","Just 5–25 minutes from home"),T("Petra Alpha School ada di Komplek Taman Alfa Indah, Joglo, Jakarta Barat. Mudah dijangkau dari:","Petra Alpha School is in Taman Alfa Indah, Joglo, West Jakarta. Easy to reach from:"))+
    '<div class="areas">'+["Joglo","Meruya","Kembangan","Srengseng","Taman Alfa Indah","Intercon","Puri Indah"].map(function(a){return '<span class="r1">'+a+'</span>';}).join('')+["Kebon Jeruk","Pesanggrahan","Karang Tengah","Ciledug","Permata Hijau","Kebayoran Lama","Bintaro"].map(function(a){return '<span>'+a+'</span>';}).join('')+'</div>'+
    '<a class="btn btn-ghost" href="'+GOOGLE_MAPS+'" target="_blank" rel="noopener" style="justify-self:start">'+svg("pin",18)+' '+T("Buka di Google Maps","Open in Google Maps")+'</a>',"padding-top:0")+
  sec(ctaband(T("Jangan hanya percaya kata kami. Lihat langsung kelasnya.","Don’t just take our word for it. See the classrooms for yourself."),T("Jadwalkan School Tour & Trial Class: lihat Live Class di tablet kami dan biarkan si kecil mencoba kelasnya.","Book a School Tour & Trial Class: try Live Class on our tablet and let your little one join a class.")),"padding-top:0");
};

function heroStart(){
  if(HX_TIMER){ clearInterval(HX_TIMER); HX_TIMER=null; }
  var sl=document.querySelectorAll('.hx-slides span');
  if(sl.length>1 && !matchMedia('(prefers-reduced-motion: reduce)').matches){ var i=0; HX_TIMER=setInterval(function(){ sl[i].classList.remove('on'); i=(i+1)%sl.length; sl[i].classList.add('on'); },6000); }
  var sb=document.getElementById('hx-scroll'); if(sb) sb.addEventListener('click',function(){ var n=document.querySelector('.hx-intro')||document.getElementById('hx-next'); if(n) window.scrollTo({top:n.getBoundingClientRect().top+window.scrollY-70,behavior:'smooth'}); });
}
function chromeH(){ var t=document.querySelector('.topbar'), n=document.querySelector('header.nav'); document.documentElement.style.setProperty('--chrome-h',((t?t.offsetHeight:0)+(n?n.offsetHeight:0))+'px'); }
function onScrollHdr(){ document.body.classList.toggle('scrolled', window.scrollY>40); }
window.addEventListener('scroll',onScrollHdr,{passive:true});
window.addEventListener('resize',chromeH);

/* ---------- POP UP CLASS ---------- */
var POP=JSON.parse(JSON.stringify(POPUP));
function popNormPhone(n){ n=String(n||"").replace(/[^0-9]/g,""); if(!n) return ""; if(n.charAt(0)==="0") n="62"+n.slice(1); else if(n.charAt(0)==="8") n="62"+n; return n; }
function popDate(s){
  s=String(s||"").trim(); var m;
  if((m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return new Date(+m[1],+m[2]-1,+m[3]);
  if((m=s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})/))){ var y=+m[3]; if(y<100) y+=2000; return new Date(y,+m[2]-1,+m[1]); }
  var d=new Date(s); return isNaN(d)?null:d;
}
function popFmt(d,opt){ return d.toLocaleDateString(LANG==="en"?"en-GB":"id-ID",opt||{weekday:"long",day:"numeric",month:"long",year:"numeric"}); }
function driveImg(u){ u=String(u||"").trim(); if(!u) return ""; var m=u.match(/\/d\/([A-Za-z0-9_-]{10,})/)||u.match(/[?&]id=([A-Za-z0-9_-]{10,})/); return m?"https://drive.google.com/thumbnail?id="+m[1]+"&sz=w1600":u; }
function popInfo(k){ var i=POP.info||{}; if(LANG==="en" && i[k+"_en"]) return i[k+"_en"]; return i[k]||i[k+"_en"]||""; }
function popSessions(){
  var today=new Date(); today.setHours(0,0,0,0);
  return (POP.jadwal||[]).map(function(r,idx){ var d=popDate(r.tanggal); return d?{d:d,jam:r.jam||popInfo("jam"),topik:(LANG==="en"&&r.topik_en)?r.topik_en:(r.topik||r.topik_en||""),kuota:r.kuota||"",key:r.key||popKey(d),sisa:popSisa(r),tunggu:popNum(r.tunggu)||0,deadline:(r.batasBayar&&!isNaN(new Date(r.batasBayar)))?new Date(r.batasBayar):null,
      wl:!!(POPUP_API&&POP_WL&&popSisa(r)===0&&!/penuh|full|tutup|closed/i.test(r.status||"")),
      penuh:/penuh|full|tutup|closed/i.test(r.status||"")||popSisa(r)===0,id:"s"+idx,fee:popMoney(r.biaya)!==null?popMoney(r.biaya):popFeeDefault()}:null; })
    .filter(function(x){ return x && x.d>=today; }).sort(function(a,b){return a.d-b.d;});
}
function popKey(d){ return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2); }
function popNum(v){ var d=String(v==null?"":v).replace(/[^0-9]/g,""); return d===""?null:parseInt(d,10); }
function popSisa(r){ var s1=popNum(r.sisa); if(s1!==null) return s1; var k=popNum(r.kuota), t=popNum(r.terdaftar); if(k!==null&&t!==null) return Math.max(0,k-t); return null; }
function popMoney(v){ v=String(v==null?"":v).trim(); if(!v) return null; if(/gratis|free/i.test(v)) return 0; var d=v.replace(/[^0-9]/g,""); return d?parseInt(d,10):null; }
function popFeeDefault(){ var i=POP.info||{}; var a=popMoney(i.biaya_sesi); return a!==null?a:popMoney(i.biaya); }
function rp(n){ return n===0?T("Gratis","Free"):"Rp "+Number(n).toLocaleString("id-ID"); }
/* poster: image (Drive/URL) or animated video (.mp4/.webm hosted with the website, e.g. media/popup-oktober.mp4) */
function popPoster(){ var u=String((POP.info||{}).poster||"").trim(); if(!u) return null;
  if(/\.(mp4|webm|mov)([?#]|$)/i.test(u)) return {video:u, still:u.replace(/\.(mp4|webm|mov)([?#].*)?$/i,".jpg")};
  return {img:driveImg(u)}; }
function popVideoTag(pp,cls){ return '<video class="'+(cls||'')+'" autoplay muted loop playsinline preload="auto" poster="'+esc(pp.still)+'" aria-label="Poster Pop Up Class">'+(/\.mp4([?#]|$)/i.test(pp.video)?'<source src="'+esc(pp.video.replace(/\.mp4([?#].*)?$/i,".webm"))+'" type="video/webm">':'')+'<source src="'+esc(pp.video)+'" type="video/'+(/\.webm/i.test(pp.video)?'webm':'mp4')+'"></video>'; }
function popNotes(){ return String(popInfo("penting")||"").split(/\r?\n/).map(function(l){return l.replace(/^\s*[-•*]\s*/,"").trim();}).filter(Boolean); }
function popNotesHtml(cls){ var n=popNotes(); if(!n.length) return ''; return '<div class="'+cls+'"><p class="eyebrow">'+T("Mohon diperhatikan","Please note")+'</p><ul>'+n.map(function(l){return '<li>'+esc(l)+'</li>';}).join('')+'</ul></div>'; }
function popPayInfo(){ var i=POP.info||{}; if(!i.rekening && /^[0-9][0-9\s.\-]{5,}$/.test(String(i.rek_nama||"").trim())){ i.rekening=i.rek_nama; i.rek_nama=""; } return i.rekening?{bank:i.bank||"",rek:i.rekening,nama:i.rek_nama||"",note:(LANG==="en"&&i.bayar_catatan_en)?i.bayar_catatan_en:(i.bayar_catatan||"")}:null; }
function popOpen(){ return !/tutup|closed/i.test(POP.info.status||""); }
function popMonthLabel(list){ if(!list.length) return ""; var ms={}; list.forEach(function(s){ ms[popFmt(s.d,{month:"long",year:"numeric"})]=1; }); return Object.keys(ms).join(" · "); }

function parseInfoCSV(rows){
  var map={tema:"tema",temaenglish:"tema_en",deskripsi:"deskripsi",deskripsienglish:"deskripsi_en",usiapeserta:"usia",usia:"usia",biaya:"biaya",lokasi:"lokasi",jam:"jam",namapic:"pic_nama",nomorwapic:"pic_wa",nowapic:"pic_wa",bataspendaftaran:"batas",poster:"poster",posterlinkgoogledrive:"poster",statuspendaftaran:"status",statuspendaftaranbukatutup:"status",yangperludibawa:"bawa",yangperludibawaenglish:"bawa_en",biayapersesi:"biaya_sesi",biayasesi:"biaya_sesi",bank:"bank",namabank:"bank",nomorrekening:"rekening",norekening:"rekening",rekening:"rekening",atasnama:"rek_nama",atasnamarekening:"rek_nama",catatanpembayaran:"bayar_catatan",catatanpembayaranenglish:"bayar_catatan_en",catatanpenting:"penting",catatanpentingenglish:"penting_en",pleasenote:"penting",pleasenoteenglish:"penting_en"};
  var info={};
  rows.forEach(function(r){ var k=String(r[0]||"").toLowerCase().replace(/[^a-z]/g,""); if(map[k]) info[map[k]]=String(r[1]||"").trim(); });
  return info;
}
function parseJadwalCSV(rows){
  if(!rows.length) return [];
  var h=rows[0].map(function(x){return String(x).toLowerCase().replace(/[^a-z]/g,"");});
  function col(names){ for(var i=0;i<h.length;i++){ for(var j=0;j<names.length;j++) if(h[i].indexOf(names[j])===0) return i; } return -1; }
  var cT=col(["tanggal","date"]),cJ=col(["jam","time"]),cE=col(["topikenglish","topicenglish"]),cP=-1,cK=-1,cR=-1,cD=-1,cS=col(["status"]),cB=col(["biaya","fee","harga"]);
  for(var q=0;q<h.length;q++){
    if(/sisa|tersisa|remaining|left/.test(h[q])){ if(cR<0) cR=q; }
    else if(/terdaftar|pendaftar|terisi|registered|booked/.test(h[q])){ if(cD<0) cD=q; }
    else if(/kuota|quota|kapasitas|capacity/.test(h[q])){ if(cK<0) cK=q; }
  }
  var cKey=h.indexOf("key"), cW=-1, cBB=-1;
  for(var q2=0;q2<h.length;q2++){ if(h[q2].indexOf("daftartunggu")===0) cW=q2; if(h[q2].indexOf("batasbayar")===0) cBB=q2; }
  for(var i=0;i<h.length;i++){ if((h[i].indexOf("topik")===0||h[i].indexOf("topic")===0) && i!==cE){ cP=i; break; } }
  return rows.slice(1).filter(function(r){return cT>-1 && String(r[cT]||"").trim();}).map(function(r){ return {tanggal:r[cT],jam:cJ>-1?r[cJ]:"",topik:cP>-1?r[cP]:"",topik_en:cE>-1?r[cE]:"",kuota:cK>-1?r[cK]:"",sisa:cR>-1?r[cR]:"",terdaftar:cD>-1?r[cD]:"",key:cKey>-1?r[cKey]:"",tunggu:cW>-1?r[cW]:"",batasBayar:cBB>-1?r[cBB]:"",status:cS>-1?r[cS]:"",biaya:cB>-1?r[cB]:""}; });
}
var POP_READY = false, POP_SIG = "", POP_BUSY = false, POP_WL = false;
function popApply(tables){
  var changed=false;
  tables.forEach(function(rows){
    if(!rows || !rows.length) return;
    var head=rows[0].map(function(x){return String(x).toLowerCase();}).join("|");
    if(/tanggal|date/.test(head)){ var j=parseJadwalCSV(rows); POP.jadwal=j; changed=true; }
    else { var inf=parseInfoCSV(rows); if(Object.keys(inf).length){ for(var k in POPUP.info) if(!(k in inf)) inf[k]=""; POP.info=inf; changed=true; } }
  });
  return changed;
}
function popFetchTables(){
  function fresh(u){ return u+(u.indexOf("?")>-1?"&":"?")+"_="+Date.now(); }
  function viaCSV(){
    var urls=[POPUP_INFO_CSV,POPUP_JADWAL_CSV].filter(Boolean);
    return Promise.all(urls.map(function(u){
      return fetch(fresh(u),{cache:"no-store"}).then(function(r){ if(!r.ok) throw 0; return r.text(); })
        .catch(function(){ return fetch(u,{cache:"no-store"}).then(function(r){return r.ok?r.text():"";}).catch(function(){return "";}); });
    })).then(function(txts){ return txts.filter(Boolean).map(parseCSV); });
  }
  if(POPUP_API){
    return fetch(fresh(POPUP_API),{cache:"no-store"}).then(function(r){ if(!r.ok) throw 0; return r.json(); })
      .then(function(d){ POP_WL=!!(d && d.waitlist); var t=[]; if(d && d.info) t.push(d.info); if(d && d.jadwal) t.push(d.jadwal); if(!t.length) throw 0; return t; })
      .catch(viaCSV);
  }
  return viaCSV();
}
function popFormTouched(){ var f=document.getElementById('popform'); if(!f) return false; return [].some.call(f.querySelectorAll('input,textarea'),function(el){ return el.type==="checkbox"?el.checked:(el.value||"").trim()!==""; }); }
/* re-render the Pop Up Class page with new places while keeping what the parent has already typed or ticked */
function popRerenderKeep(){
  var f=document.getElementById('popform'); if(!f) return route(true);
  var old=popSessions(), keyOf={}, picked=[], vals={}, act=document.activeElement, actId=act&&act.id, s0=null, s1=null;
  old.forEach(function(x){ keyOf[x.id]=x.key; });
  [].forEach.call(f.querySelectorAll('#pop-sess input:checked'),function(c){ if(keyOf[c.value]) picked.push(keyOf[c.value]); });
  [].forEach.call(f.querySelectorAll('input,textarea,select'),function(el){
    if(el.name==="sess") return;
    if(el.type==="checkbox"||el.type==="radio"){ if(el.checked) vals[(el.id||el.name+"="+el.value)]=true; }
    else if(el.id) vals[el.id]=el.value;
  });
  try{ if(actId && act.selectionStart!=null){ s0=act.selectionStart; s1=act.selectionEnd; } }catch(x){}
  var y=window.scrollY; route(true); window.scrollTo(0,y);
  f=document.getElementById('popform'); if(!f) return;
  [].forEach.call(f.querySelectorAll('input,textarea,select'),function(el){
    if(el.name==="sess") return;
    if(el.type==="checkbox"||el.type==="radio"){ if(vals[(el.id||el.name+"="+el.value)]){ el.checked=true; el.dispatchEvent(new Event('change',{bubbles:true})); } }
    else if(el.id && el.id in vals){ el.value=vals[el.id]; }
  });
  popSessions().forEach(function(x){ if(picked.indexOf(x.key)>-1){ var c=document.getElementById('ps-'+x.id); if(c && !c.disabled){ c.checked=true; c.dispatchEvent(new Event('change',{bubbles:true})); } } });
  document.querySelectorAll('.session[data-sess]').forEach(function(b){ var c=document.getElementById('ps-'+b.dataset.sess); b.classList.toggle('on',!!(c&&c.checked)); b.setAttribute('aria-pressed',String(!!(c&&c.checked))); });
  if(typeof popTotalUI==="function") popTotalUI();
  if(actId){ var n=document.getElementById(actId); if(n){ try{ n.focus({preventScroll:true}); if(s0!=null) n.setSelectionRange(s0,s1); }catch(x){} } }
}
/* after a registration was sent: refresh only the session cards (places left), keep the success message */
function popUpdateCardsOnly(){
  var cur=document.querySelector('#app .sessions'); if(!cur) return;
  var tmp=document.createElement('div'); tmp.innerHTML=PAGES["pop-up-class"]();
  var fresh=tmp.querySelector('.sessions'); if(!fresh) return;
  var on={}; cur.querySelectorAll('.session.on[data-sess]').forEach(function(b){ on[b.dataset.sess]=1; });
  fresh.querySelectorAll('.session').forEach(function(b){ b.classList.remove('pre','reveal'); b.disabled=true; if(on[b.dataset.sess]) b.classList.add('on'); });
  cur.innerHTML=fresh.innerHTML;
}
function popRefreshView(){
  var page=CUR_PAGE;
  if(page==='pop-up-class'){ var pf=document.getElementById('popform'); if(pf && pf.dataset.sent==="1"){ popUpdateCardsOnly(); return; } if(!popFormTouched()) route(true); else popRerenderKeep(); }
  else if(page==='beranda'){ var slot=document.getElementById('popbanner-slot'); if(slot){ slot.innerHTML=popBanner(); bindWa(); } }
}
function loadPopup(){
  if(!window.fetch || (!POPUP_API && !POPUP_INFO_CSV && !POPUP_JADWAL_CSV)){ POP_READY=true; return; }
  if(POP_BUSY) return; POP_BUSY=true;
  var timer=setTimeout(function(){ if(!POP_READY){ POP_READY=true; popRefreshView(); } },8000);
  popFetchTables().then(function(tables){
    var sig=JSON.stringify(tables||[]); var wasReady=POP_READY;
    if(sig!==POP_SIG && tables && tables.length){ POP_SIG=sig; popApply(tables); POP_READY=true; popRefreshView(); }
    else if(!wasReady){ POP_READY=true; popRefreshView(); }
  }).catch(function(){ if(!POP_READY){ POP_READY=true; popRefreshView(); } })
    .then(function(){ clearTimeout(timer); POP_BUSY=false; });
}
/* check again every 20 seconds on the Pop Up Class page, and whenever the visitor comes back to the tab */
setInterval(function(){ var page=CUR_PAGE; if(document.visibilityState==="visible" && (page==='pop-up-class'||page==='beranda')) loadPopup(); },4000);
document.addEventListener('visibilitychange',function(){ if(document.visibilityState==="visible") loadPopup(); });

function popBanner(){
  var ss=popSessions(); if(!ss.length || !popOpen()) return '';
  var next=ss[0], tema=popInfo("tema"), pp=popPoster(), poster=pp&&pp.img;
  return '<section class="popband-wrap"><div class="wrap"><a class="popband reveal" href="#pop-up-class">'+
    '<span class="pb-media'+(poster?' has-img':'')+(pp&&pp.video?' has-vid':'')+'"'+(poster?' style="--img:url(\''+esc(absUrl(poster))+'\')"':'')+'>'+(pp&&pp.video?popVideoTag(pp):(poster?'':'<b>POP<br>UP</b>'))+'</span>'+
    '<span class="pb-copy"><small><i class="dotlive"></i>Pop Up Class · '+T("Setiap Sabtu","Every Saturday")+'</small><b>'+(tema?esc(tema):T("Kelas seru untuk anak, terbuka untuk umum","Fun Saturday classes for kids"))+'</b>'+
      '<span>'+T("Sesi berikutnya: ","Next session: ")+popFmt(next.d,{weekday:"long",day:"numeric",month:"long"})+(next.jam?' · '+esc(next.jam):'')+'</span></span>'+
    '<span class="btn btn-sun">'+T("Daftar sekarang","Register now")+' '+I.arrow+'</span></a></div></section>';
}

PAGES["pop-up-class"]=function(){
  if(!POP_READY) return ph({group:T("Pendaftaran","Admissions"),title:"Pop Up Class",icon:"star",color:"var(--c-tk)",lede:T("Memuat jadwal dan info terbaru…","Loading the latest schedule…")})+subnav(DAFTAR(),"pop-up-class")+
    sec('<div class="poploading"><span class="spin" aria-hidden="true"></span><p>'+T("Memuat jadwal dan kuota terbaru…","Loading the latest schedule and places…")+'</p></div>');
  var ss=popSessions(), open=popOpen(), tema=popInfo("tema"), desk=popInfo("deskripsi"), pp=popPoster(), poster=pp&&pp.img;
  var picName=PIC_POPUP.nama||POP.info.pic_nama||"", picWa=popNormPhone(PIC_POPUP.nomor||POP.info.pic_wa);
  var facts=[["users",T("Usia peserta","Age"),popInfo("usia")],["cal",T("Jadwal","Schedule"),T("Setiap Sabtu","Every Saturday")+(popInfo("jam")?' · '+popInfo("jam"):'')],["star",T("Biaya","Fee"),(popFeeDefault()!==null?rp(popFeeDefault())+(popFeeDefault()?T(" / sesi"," / session"):""):"")||popInfo("biaya")],["pin",T("Lokasi","Location"),popInfo("lokasi")],["info",T("Batas pendaftaran","Registration closes"),POP.info.batas||""],["phone","PIC",picName]].filter(function(f){return f[2];});
  var bawa=popInfo("bawa");
  var monthLbl=popMonthLabel(ss);
  return ph({group:T("Pendaftaran","Admissions"),title:"Pop Up Class",icon:"star",color:"var(--c-tk)",
      lede:(tema?'<b class="pop-theme">'+(monthLbl?monthLbl+' · ':'')+T("Tema: ","Theme: ")+esc(tema)+'</b><br>':'')+T("Kelas seru setiap hari Sabtu di Petra Alpha School. Anak mencoba pengalaman belajar baru bersama guru-guru kami, dan orang tua bisa melihat langsung suasana sekolah.","Fun Saturday classes at Petra Alpha School. Children try something new with our teachers, and parents get to see school life first-hand."),
      cta:(ss.length&&open?'<button type="button" class="btn btn-sun" data-goto="pop-form">'+T("Daftar sekarang","Register now")+' '+I.arrow+'</button>':'')})+subnav(DAFTAR(),"pop-up-class")+
  sec('<div class="pop-top">'+
      '<div class="pop-poster'+(poster||(pp&&pp.video)?'':' empty')+'">'+(pp&&pp.video?'<button type="button" class="zoomable" data-zoom-video="'+esc(pp.video)+'" data-still="'+esc(pp.still)+'" aria-label="'+T("Perbesar poster","Enlarge poster")+'">'+popVideoTag(pp)+'</button>':poster?'<button type="button" class="zoomable" data-zoom="'+esc(poster)+'" aria-label="'+T("Perbesar poster","Enlarge poster")+'"><img src="'+esc(poster)+'" alt="Poster Pop Up Class'+(tema?' – '+esc(tema):'')+'" loading="lazy"></button>':'<div class="pp-fallback"><span>POP UP</span><span>CLASS</span><small>'+(monthLbl||T("Setiap Sabtu","Every Saturday"))+'</small></div>')+'</div>'+
      '<div class="stack" style="gap:20px">'+head(tema?(monthLbl||"Pop Up Class"):"Pop Up Class",tema?esc(tema):T("Tema bulan ini segera diumumkan","This month’s theme is coming soon"),desk?esc(desk):'')+
        (facts.length?'<div class="pop-facts">'+facts.map(function(f){return '<div><span class="ic2">'+svg(f[0],20)+'</span><span><small>'+f[1]+'</small><b>'+esc(f[2])+'</b></span></div>';}).join('')+'</div>':'')+
        (bawa?'<div class="card" style="gap:6px;padding:20px"><p class="eyebrow">'+T("Yang perlu dibawa","What to bring")+'</p><p style="color:var(--ink)">'+esc(bawa)+'</p></div>':'')+
        popNotesHtml("popnote")+
        (function(){ var pay=popPayInfo(); if(!pay) return ''; return '<div class="paycard"><p class="eyebrow">'+T("Pembayaran","Payment")+'</p>'+
          '<div class="payrow"><span class="ic2">'+svg("wallet",22)+'</span><div><small>'+(pay.bank?esc(pay.bank):T("Rekening","Account"))+'</small><b id="pay-rek">'+esc(pay.rek)+'</b>'+(pay.nama?'<small>'+T("a.n. ","Account name: ")+esc(pay.nama)+'</small>':'')+'</div>'+
          '<button type="button" class="btn btn-ghost btn-sm" id="copy-rek">'+T("Salin","Copy")+'</button></div>'+
          '<p class="toast" id="rek-toast" hidden>'+T("Nomor rekening disalin.","Account number copied.")+'</p>'+
          '<p class="paynote">'+(pay.note?esc(pay.note):(POPUP_API?T("Setelah mendaftar, transfer sesuai total biaya lalu upload foto bukti transfer di website ini.","After registering, transfer the total fee and upload a photo of the transfer receipt on this page."):T("Setelah mendaftar, transfer sesuai total biaya lalu kirim bukti transfer ke WhatsApp PIC.","After registering, transfer the total fee and send the proof of payment to the coordinator on WhatsApp.")))+'</p></div>'; })()+
        (POPUP_API?'<div class="card buktibox" style="gap:10px;padding:20px"><p class="eyebrow">'+T("Sudah transfer?","Already paid?")+'</p><h3 style="font-size:1.15rem">'+T("Upload bukti transfer","Upload your transfer receipt")+'</h3>'+buktiWidget("bk2",true)+'</div>':'')+
      '</div></div>')+
  sec(head(T("Jadwal","Schedule"),T("Pilih sesi Sabtu yang diikuti","Choose your Saturday sessions"),T("Sesi yang tanggalnya sudah lewat tidak ditampilkan.","Past sessions are hidden automatically."))+
    (ss.length?'<div class="sessions">'+ss.map(function(s){ return '<button type="button" class="session reveal'+(s.penuh?' full':'')+(s.wl?' wl':'')+'" data-sess="'+s.id+'"'+(s.penuh&&!s.wl?' disabled':'')+'>'+
        '<span class="sd"><b>'+s.d.getDate()+'</b><small>'+popFmt(s.d,{month:"short"})+'</small></span>'+
        '<span class="si"><small>'+popFmt(s.d,{weekday:"long"})+(s.jam?' · '+esc(s.jam):'')+'</small><b>'+(s.topik?esc(s.topik):'Pop Up Class')+'</b>'+(s.fee!==null&&!s.penuh?'<em class="fee">'+rp(s.fee)+'</em>':'')+(!s.penuh?(s.sisa!==null?'<em class="'+(s.sisa<=3?'low':'')+'">'+(s.sisa<=3?T("Tinggal ","Only ")+s.sisa+T(" tempat"," place"+(s.sisa>1?"s":"")+" left"):T("Sisa ","")+s.sisa+(popNum(s.kuota)!==null?T(" dari "," of ")+popNum(s.kuota):"")+T(" tempat"," places left"))+'</em>':(s.kuota?'<em>'+T("Kuota ","Places: ")+esc(s.kuota)+'</em>':'')):'')+(s.penuh?'<em class="full">'+T("Penuh","Full")+(s.wl?' · '+T("bisa masuk daftar tunggu","join the waiting list")+(s.tunggu?' ('+s.tunggu+T(" antre"," waiting")+')':''):'')+'</em>':'')+'</span>'+
        '<span class="sc" aria-hidden="true">'+I.check+'</span></button>'; }).join('')+'</div>'
      :'<div class="empty"><h3>'+T("Jadwal berikutnya segera diumumkan","The next schedule is coming soon")+'</h3><p class="muted">'+T("Ikuti Instagram kami atau tanyakan lewat WhatsApp.","Follow our Instagram or ask us on WhatsApp.")+'</p>'+wa(T("Tanya jadwal","Ask about dates"))+'</div>'),"padding-top:0")+
  (ss.length&&open?sec('<div class="formwrap" id="pop-form">'+
      '<div class="stack" style="gap:20px">'+head(T("Pendaftaran","Registration"),T("Daftarkan anak Anda","Register your child"),T("Isi formulir, lalu pesan akan terkirim ke WhatsApp ","Fill in the form and it will be sent on WhatsApp to ")+(picName?esc(picName)+' ':'')+T("(PIC Pop Up Class) untuk konfirmasi.","(Pop Up Class coordinator) for confirmation."))+
        checklist([T("Pilih satu atau beberapa sesi","Choose one or more sessions"),T("PIC akan membalas untuk konfirmasi tempat","The coordinator will reply to confirm your place"),T("Terbuka untuk anak dari sekolah mana pun","Open to children from any school")],"var(--c-tk)")+'</div>'+
      '<form class="form" id="popform" novalidate>'+
        '<div><p class="eyebrow">Pop Up Class'+(tema?' · '+esc(tema):'')+'</p><h3 style="margin-top:8px">'+T("Data peserta","Participant details")+'</h3></div>'+
        '<div class="field"><label>'+T("Pilih sesi","Choose sessions")+'</label><div class="chips" id="pop-sess">'+ss.filter(function(s){return !s.penuh||s.wl;}).map(function(s){return '<input type="checkbox" name="sess" id="ps-'+s.id+'" value="'+s.id+'"><label for="ps-'+s.id+'">'+popFmt(s.d,{weekday:"short",day:"numeric",month:"short"})+(s.wl?' · '+T("daftar tunggu","waitlist"):'')+'</label>';}).join('')+'</div></div>'+
        '<div class="two"><div class="field"><label for="pf-parent">'+T("Nama orang tua","Parent’s name")+'</label><input id="pf-parent" autocomplete="name"></div><div class="field"><label for="pf-phone">'+T("No. WhatsApp orang tua","Parent’s WhatsApp")+'</label><input id="pf-phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="08…"></div></div>'+
        '<div class="two"><div class="field"><label for="pf-child">'+T("Nama anak","Child’s name")+'</label><input id="pf-child"></div><div class="field"><label for="pf-dob">'+T("Tanggal lahir anak","Child’s date of birth")+'</label><input id="pf-dob" type="date"></div></div>'+
        '<div class="field"><label for="pf-school">'+T("Asal sekolah (opsional)","Current school (optional)")+'</label><input id="pf-school"></div>'+
        '<div class="field"><label for="pf-note">'+T("Catatan (alergi, kebutuhan khusus, dll.)","Notes (allergies, special needs, etc.)")+'</label><textarea id="pf-note" rows="3"></textarea></div>'+
        '<div class="hpf" aria-hidden="true"><label for="pf-hp">Website</label><input id="pf-hp" type="text" tabindex="-1" autocomplete="off"></div>'+
        '<div class="paytotal" id="pf-total" hidden></div>'+
        '<p class="err" id="pf-err" hidden></p>'+
        '<button class="btn btn-wa" type="submit">'+I.wa+' '+T("Kirim pendaftaran","Send registration")+'</button>'+
        '<div class="okmsg" id="pf-ok" hidden></div>'+
        '<a class="btn btn-wa" id="pf-go" href="#" target="_blank" rel="noopener" hidden>'+I.wa+' '+T("Kirim WhatsApp ke PIC","Send WhatsApp to the coordinator")+'</a>'+
      '</form><div id="pf-bukti" class="buktibox" hidden></div></div>',"padding-top:0"):'')+
  sec(ctaband(T("Suka dengan Pop Up Class?","Enjoyed Pop Up Class?"),T("Lihat bagaimana anak belajar setiap hari di Petra Alpha.","See how children learn every day at Petra Alpha.")),"padding-top:0");
};

/* ---------- BIAYA & PROMO (price list per jenjang + gelombang, dari Google Sheet) ---------- */
var BIA=null, BIA_ERR=false, BIA_LOADING=false, BIA_J="", BIA_TICK=null;
function biaNow(){ return Date.now(); }
function biaGel(){ var now=biaNow(); return ((BIA&&BIA.gelombang)||[]).map(function(g){ var m=Date.parse(g.mulai), s=Date.parse(g.selesai); return {nama:g.nama,label:LANG==="en"?(g.namaEn||String(g.nama).replace(/^gelombang\s*/i,"Wave ")):g.nama,bonus:LANG==="en"?(g.bonusEn||biaKamus(g.bonus)||g.bonus):g.bonus,mulai:m,selesai:s,status:now<m?"next":now>s?"past":"now"}; }).filter(function(g){ return !isNaN(g.mulai)&&!isNaN(g.selesai); }); }
function biaShown(){ return biaGel().filter(function(g){ return g.status!=="past"; }); }
function biaActive(){ return biaShown().filter(function(g){ return g.status==="now"; })[0]||null; }
function biaRows(j){ return ((BIA&&BIA.harga)||[]).filter(function(r){ return !j||r.jenjang===j; }); }
function biaJenjang(){ var o=[]; biaRows().forEach(function(r){ if(o.indexOf(r.jenjang)<0) o.push(r.jenjang); });
  function k(j){ var x=String(j).toUpperCase().replace(/[^A-Z0-9]/g,""); return /^TODDLER/.test(x)?0:/^(PG|PLAYGROUP|KB)/.test(x)?1:/^(TKA|K1)$/.test(x)?2:/^(TKB|K2)$/.test(x)?3:/^TK/.test(x)?2.5:/^SD/.test(x)?4:/^SMP/.test(x)?5:/^SMA/.test(x)?6:99; }
  return o.map(function(j,i){ return [j,i]; }).sort(function(a,b){ return (k(a[0])-k(b[0]))||(a[1]-b[1]); }).map(function(x){ return x[0]; }); }
function biaColor(j){ j=String(j||"").toUpperCase(); return /^(TODDLER|PG|TK|KB|PLAY)/.test(j)?"var(--c-tk)":/^SD/.test(j)?"var(--c-sd)":/^SMP/.test(j)?"var(--c-smp)":/^SMA/.test(j)?"var(--c-sma)":"var(--teal)"; }
function biaJLabel(j){ if(LANG!=="en") return j; var t=String(j).trim(); if(/^toddler/i.test(t)) return "Toddler";
  var m=t.match(/^(SD|SMP|SMA)\s*(\d+)\s*(.*)$/i);
  if(m){ var g=+m[2]+({sd:0,smp:6,sma:9})[m[1].toLowerCase()], v=m[3].trim(), vv=/plus/i.test(v)?"Petra Plus":/nasional|national/i.test(v)?"National":v; return "Grade "+g+(vv?" ("+vv+")":""); } return ({"Toddler":"Toddler","PG":"Playgroup","TK A":"K1","TK B":"K2","SD":"Primary","SMP":"Junior High","SMA":"Senior High"})[j]||j; }
var BIA_KAMUS={uangpangkal:"Enrolment fee",uanggedung:"Building fee",uangkegiatantahunan:"Annual activity fee",uangkegiatan:"Activity fee",seragam:"Uniforms",buku:"Books",bukupaket:"Textbooks",spp:"Monthly tuition fee",sppbulanan:"Monthly tuition fee",formulir:"Application form",formulirpendaftaran:"Application form",biayapendaftaran:"Registration fee",uangpendaftaran:"Registration fee",daftarulang:"Re-enrolment fee",ekstrakurikuler:"Extracurricular fee",ekskul:"Extracurricular fee",asuransi:"Insurance",catering:"Catering",antarjemput:"School bus",menyesuaikanukuran:"Depends on size",tetapsampailulus:"Fixed until graduation",spptetapsampailulus:"Monthly tuition (SPP) stays fixed until graduation",gratisseragam:"Free uniforms",gratisbuku:"Free books",gratisformulir:"Free application form",gratisuangpendaftaran:"Free registration fee",gratisbiayapendaftaran:"Free registration fee"};
function biaKamus(t){ return BIA_KAMUS[String(t||"").toLowerCase().replace(/[^a-z]/g,"")]||""; }
function biaKomp(r){ return LANG!=="en"?r.komponen:(r.komponenEn||biaKamus(r.komponen)||r.komponen); }
function biaCat(r){ if(!r.catatan) return ""; return LANG!=="en"?r.catatan:(r.catatanEn||biaKamus(r.catatan)||r.catatan); }
function biaRp(n){ return n===0?T("Gratis","Free"):"Rp "+Number(n).toLocaleString("id-ID"); }
function biaSat(s){ s=String(s||"").toLowerCase(); return /bulan|month/.test(s)?T(" / bulan"," / month"):/semester/.test(s)?T(" / semester"," / semester"):/tahun|year/.test(s)?T(" / tahun"," / year"):""; }
function biaIsEntry(r){ return !/bulan|month|semester/i.test(r.satuan||""); }     /* Sekali & Per tahun → Total biaya masuk */
function biaPrice(r,g){ return g&&r.per&&Object.prototype.hasOwnProperty.call(r.per,g)?r.per[g]:r.normal; }
function biaMax(r,g){ var h=Object.prototype.hasOwnProperty; if(g&&r.per&&h.call(r.per,g)) return r.perMax&&h.call(r.perMax,g)?r.perMax[g]:null; return r.normalMax||null; }
function biaFmt(r,g){ var p=biaPrice(r,g), mx=biaMax(r,g); if(p===null||p===undefined) return null;
  return (r.kira&&!mx?"± ":"")+(mx&&mx>p?biaRp(p)+" – "+Number(mx).toLocaleString("id-ID"):biaRp(p)); }
function biaTotalMax(rows,g){ var t=0, any=false; rows.forEach(function(r){ if(!biaIsEntry(r)) return; var p=biaPrice(r,g); if(p===null||p===undefined) return; var mx=biaMax(r,g); t+=(mx&&mx>p?mx:p); any=true; }); return any?t:null; }
function biaKira(rows,g){ return rows.some(function(r){ return biaIsEntry(r)&&biaPrice(r,g)!==null&&biaPrice(r,g)!==undefined&&(r.kira||biaMax(r,g)); }); }
function biaTotalFmt(rows,g){ var a=biaTotal(rows,g), b=biaTotalMax(rows,g); if(a===null) return null;
  return b!==null&&b>a ? biaRp(a)+" – "+Number(b).toLocaleString("id-ID") : (biaKira(rows,g)?"± ":"")+biaRp(a); }
function biaTotal(rows,g){ var t=0, any=false; rows.forEach(function(r){ if(!biaIsEntry(r)) return; var p=biaPrice(r,g); if(p!==null&&p!==undefined){ t+=p; any=true; } }); return any?t:null; }
function biaTotalNormal(rows,g){ var t=0, has=false; rows.forEach(function(r){ if(!biaIsEntry(r)) return; var n=(r.normal!==null&&r.normal!==undefined)?r.normal:biaPrice(r,g); if(n!==null&&n!==undefined){ t+=n; if(r.normal!==null&&r.normal!==undefined) has=true; } }); return has?t:null; }
function biaD(ms,opt){ return new Date(ms).toLocaleDateString(LANG==="en"?"en-GB":"id-ID",opt||{day:"numeric",month:"short",year:"numeric"}); }
function biaRange(g){ var a=new Date(g.mulai), b=new Date(g.selesai); var same=a.getFullYear()===b.getFullYear(); return biaD(g.mulai,same?{day:"numeric",month:"short"}:undefined)+" – "+biaD(g.selesai); }
function biaWaNum(){ var n=String((BIA&&BIA.wa)||"").replace(/[^\d]/g,""); if(!n) return WA.nomor; return n.replace(/^0/,"62"); }
function biaWaMsg(j){ var g=biaActive(), th=(BIA&&BIA.tahun)||"";
  return LANG==="en" ? salam()+", Petra Alpha School Admissions.\n\nI would like to enrol my child"+(j?" in "+biaJLabel(j):"")+(th?" for the "+th+" school year":"")+(g?" ("+g.label+")":"")+". Could you please share the next steps?\n\nThank you."
                     : salam()+", Admin Pendaftaran Petra Alpha School.\n\nSaya ingin mendaftarkan anak"+(j?" untuk jenjang "+j:"")+(th?" tahun ajaran "+th:"")+(g?" ("+g.label+")":"")+". Mohon info langkah selanjutnya.\n\nTerima kasih."; }

PAGES["biaya"]=function(){
  var th=(BIA&&BIA.tahun)||"2027/2028";
  return ph({group:T("Pendaftaran","Admissions"),title:T("Biaya & Promo","Fees & Offers"),icon:"wallet",color:"var(--sun)",
      lede:T("Biaya pendidikan tahun ajaran "+th+" untuk setiap jenjang. Daftar di gelombang lebih awal, biaya lebih hemat.","School fees for the "+th+" school year at every level. Enrol in an earlier wave and save more."),
      cta:'<button type="button" class="btn btn-sun" data-goto="biaya-box">'+T("Lihat biaya","See fees")+' '+I.arrow+'</button>'+wa(T("Tanya biaya","Ask about fees"),"btn-ghost")})+
    subnav(DAFTAR(),"biaya")+
    sec('<div id="biaya-box">'+biaHtml()+'</div>');
};
function biaHtml(){
  if(!BIAYA_API || (BIA && !BIA.tampil)) return biaContact();
  if(!BIA) return BIA_ERR
    ? '<div class="empty"><h3>'+T("Info biaya belum bisa dimuat","We couldn’t load the fees")+'</h3><p class="muted">'+T("Periksa koneksi internet Anda, lalu coba lagi.","Please check your connection and try again.")+'</p><button type="button" class="btn btn-ghost btn-sm" id="bia-retry">'+T("Coba lagi","Try again")+'</button></div>'
    : '<div class="poploading"><span class="spin" aria-hidden="true"></span><p>'+T("Memuat biaya terbaru…","Loading the latest fees…")+'</p></div>';
  var J=biaJenjang(); if(!J.length) return biaContact();
  if(J.indexOf(BIA_J)<0) BIA_J=J[0];
  var promo=LANG==="en"?(BIA.promoEn||""):BIA.promo;
  return (promo?'<p class="bpromo reveal"><span>'+svg("star",18)+esc(promo)+'</span></p>':'')+
    biaTimeline()+
    (BIA.mode==="mulai" ? biaFromGrid(J) :
      '<div class="stack" style="gap:18px;margin-top:38px">'+head(T("Rincian biaya","Fee details"),T("Pilih jenjang","Choose a level"),'')+
      '<div class="chips bjchips" role="radiogroup" aria-label="'+T("Pilih jenjang","Choose a level")+'">'+J.map(function(j,i){ return '<input type="radio" name="bj" id="bj'+i+'" value="'+esc(j)+'"'+(j===BIA_J?' checked':'')+'><label for="bj'+i+'" style="--lc:'+biaColor(j)+'">'+esc(biaJLabel(j))+'</label>'; }).join('')+'</div>'+
      '<div id="bia-detail">'+biaDetail(BIA_J)+'</div></div>')+
    biaPindahan()+
    biaNotes()+
    '<div class="bcta reveal"><div><h3>'+T("Siap mendaftar?","Ready to enrol?")+'</h3><p>'+T("Tim pendaftaran kami siap membantu lewat WhatsApp, atau datang langsung untuk melihat sekolah.","Our admissions team is happy to help on WhatsApp, or come and see the school in person.")+'</p></div><div class="cta">'+
      '<a class="btn btn-wa" id="bia-wa" href="'+waUrl(biaWaMsg(BIA.mode==="mulai"?"":BIA_J),biaWaNum())+'" target="_blank" rel="noopener">'+I.wa+' '+T("Daftar via WhatsApp","Enrol via WhatsApp")+'</a>'+
      '<a class="btn btn-ghost" href="#kunjungan">'+T("Jadwalkan School Tour","Book a School Tour")+'</a></div></div>';
}
function biaContact(){
  return '<div class="bcta"><div><h3>'+T("Rincian biaya langsung dari tim kami","Fee details from our team")+'</h3><p>'+T("Hubungi tim pendaftaran untuk rincian biaya dan promo gelombang yang sedang berlaku.","Contact our admissions team for the full fee details and the current enrolment offers.")+'</p></div><div class="cta">'+
    wa(T("Tanya biaya via WhatsApp","Ask about fees on WhatsApp"))+'<a class="btn btn-ghost" href="#kunjungan">'+T("Jadwalkan School Tour","Book a School Tour")+'</a></div></div>';
}
function biaTimeline(){
  var G=biaShown(); if(!G.length) return '';
  return '<div class="gtl">'+G.map(function(g){
    var now=g.status==="now";
    return '<article class="gcard reveal'+(now?' now':'')+'">'+
      '<div class="gtop"><b>'+esc(g.label)+'</b>'+(now?'<span class="gpill live"><i></i>'+T("Sedang berlangsung","Open now")+'</span>':'<span class="gpill">'+T("Mulai ","Opens ")+biaD(g.mulai,{day:"numeric",month:"short"})+'</span>')+'</div>'+
      '<p class="gdate">'+svg("cal",16)+biaRange(g)+'</p>'+
      (g.bonus?'<p class="gbonus">'+svg("star",16)+'<span>'+esc(g.bonus)+'</span></p>':'')+
      (now?'<div class="cd" data-end="'+g.selesai+'" aria-live="off"><small>'+T("Berakhir dalam","Ends in")+'</small><div class="cdb">'+[["d",T("hari","days")],["h",T("jam","hrs")],["m",T("menit","min")],["s",T("detik","sec")]].map(function(u){ return '<span><b data-u="'+u[0]+'">–</b><em>'+u[1]+'</em></span>'; }).join('')+'</div></div>'
          :'<p class="gsoon">'+T("Dimulai dalam ","Starts in ")+Math.max(1,Math.ceil((g.mulai-biaNow())/864e5))+T(" hari"," days")+'</p>')+
    '</article>'; }).join('')+'</div>';
}
function biaCols(){ var G=biaShown(); return G.length?G:[null]; }
function biaDetail(j){
  var rows=biaRows(j), cols=biaCols(), entry=rows.filter(biaIsEntry), rec=rows.filter(function(r){ return !biaIsEntry(r); });
  var sppRow=rec.filter(function(r){ return /bulan|month/i.test(r.satuan||""); })[0]||null; if(sppRow) rec=rec.filter(function(r){ return r!==sppRow; });
  function sppBox(g){ if(!sppRow) return ''; var p=biaPrice(sppRow,g&&g.nama); if(p===null||p===undefined) return ''; var n=sppRow.normal, cat=biaCat(sppRow);
    return '<div class="pspp"><div class="pspp-top"><span class="pspp-lab">'+svg("cal",16)+' '+T("SPP bulanan","Monthly tuition")+'</span><span class="pspp-tag">'+I.check+' '+T("Tidak naik tiap tahun","No yearly increase")+'</span></div>'+
      '<div class="pspp-val">'+(n!==null&&n!==undefined&&n>p?'<s>'+biaRp(n)+'</s>':'')+'<b>'+biaFmt(sppRow,g&&g.nama)+'</b><small>'+T("/ bulan","/ month")+'</small></div>'+
      (cat?'<p>'+esc(cat)+'</p>':'')+'</div>'; }
  if(!rows.length) return '';
  var totals=cols.map(function(g){ return biaTotal(rows,g&&g.nama); }), tns=cols.map(function(g){ return biaTotalNormal(rows,g&&g.nama); });
  var c=biaColor(j), act=biaActive()||biaShown()[0]||null, ai=-1, save='';
  cols.forEach(function(g,i){ if(g&&act&&g.nama===act.nama) ai=i; });
  if(act && ai>-1 && ai<cols.length-1 && totals[ai]!==null && totals[ai+1]!==null && totals[ai+1]>totals[ai])
    save=T("Daftar di "+act.label+" dan hemat ","Enrol in "+act.label+" and save ")+'<b>'+biaRp(totals[ai+1]-totals[ai])+'</b>'+T(" dibanding "+cols[ai+1].label+"."," compared with "+cols[ai+1].label+".");
  else if(act && ai>-1 && tns[ai]!==null && totals[ai]!==null && tns[ai]>totals[ai])
    save=T("Hemat ","Save ")+'<b>'+biaRp(tns[ai]-totals[ai])+'</b>'+T(" dari harga normal selama "+act.label+"."," off the regular price during "+act.label+".");
  function item(r,g){ var p=biaPrice(r,g&&g.nama), n=r.normal;
    return '<li><span class="bk">'+esc(biaKomp(r))+(biaCat(r)?'<small>'+esc(biaCat(r))+'</small>':'')+'</span><span class="bv">'+
      (n!==null&&n!==undefined&&p!==null&&p!==undefined&&n>p?'<s>'+biaRp(n)+'</s>':'')+
      (p===null||p===undefined?'<em class="muted">–</em>':'<b>'+biaFmt(r,g&&g.nama)+'</b><small>'+biaSat(r.satuan)+'</small>')+'</span></li>'; }
  return (save?'<p class="bsave reveal">'+svg("wallet",18)+'<span>'+save+'</span></p>':'')+
    '<div class="pgrid" style="--lc:'+c+'">'+cols.map(function(g,i){
      var now=g&&act&&g.nama===act.nama, best=now&&cols.length>1&&totals[i]!==null&&totals.every(function(t,k){ return k===i||t===null||t>=totals[i]; });
      return '<article class="pcol reveal'+(now?' now':'')+'">'+(best?'<span class="pbest">'+(biaActive()?T("Harga terbaik saat ini","Best price now"):T("Harga terbaik","Best price"))+'</span>':'')+
        '<header><small>'+esc(biaJLabel(j))+'</small><h3>'+(g?esc(g.label):T("Biaya","Fees"))+'</h3>'+(g?'<p>'+biaRange(g)+'</p>':'')+'</header>'+sppBox(g)+
        (entry.length?'<p class="plab">'+T("Biaya masuk","Entry fees")+'</p><ul class="plist">'+entry.map(function(r){ return item(r,g); }).join('')+'</ul>'+
          (totals[i]!==null?'<div class="ptotal"><span>'+T("Total biaya masuk","Total entry fees")+'</span><span>'+(tns[i]!==null&&tns[i]>totals[i]?'<s>'+biaRp(tns[i])+'</s>':'')+'<b>'+biaTotalFmt(rows,g&&g.nama)+'</b></span></div>'+(biaKira(rows,g&&g.nama)?'<p class="pkira">'+T("Sebagian biaya berupa perkiraan dan dapat sedikit berbeda.","Some costs are estimates and may vary slightly.")+'</p>':''):''):'')+
        (rec.length?'<p class="plab">'+T("Biaya rutin","Recurring fees")+'</p><ul class="plist">'+rec.map(function(r){ return item(r,g); }).join('')+'</ul>':'')+
      '</article>'; }).join('')+'</div>';
}
function biaFromGrid(J){
  var g=biaActive()||biaShown()[0]||null;
  return '<div class="stack" style="gap:18px;margin-top:38px">'+head(T("Biaya per jenjang","Fees by level"),g?T("Harga "+g.label,g.label+" prices"):T("Mulai dari","Starting from"),T("Rincian lengkap kami kirimkan lewat WhatsApp.","We will send you the full breakdown on WhatsApp."))+
    '<div class="bfrom">'+J.map(function(j){ var rows=biaRows(j), t=biaTotal(rows,g&&g.nama), tn=biaTotalNormal(rows,g&&g.nama);
      return '<div class="bfcard reveal" style="--lc:'+biaColor(j)+'"><span class="jt" style="background:'+biaColor(j)+'">'+esc(biaJLabel(j))+'</span><small>'+T("Biaya masuk mulai dari","Entry fees from")+'</small>'+
        (tn!==null&&t!==null&&tn>t?'<s>'+biaRp(tn)+'</s>':'')+'<b>'+(t!==null?biaRp(t):'–')+'</b>'+
        (function(){ var sp=rows.filter(function(r){ return /bulan|month/i.test(r.satuan||""); })[0]; var v=sp?biaPrice(sp,g&&g.nama):null; return (v!==null&&v!==undefined)?'<span class="bfspp">'+T("SPP ","Tuition ")+'<b>'+biaFmt(sp,g&&g.nama)+'</b>'+T("/bulan · tetap","/month · fixed")+'</span>':''; })()+
        '<a class="btn btn-wa btn-sm" href="'+waUrl(biaWaMsg(j)+(LANG==="en"?"\n\nPlease send me the full fee details.":"\n\nMohon dikirimkan rincian biayanya."),biaWaNum())+'" target="_blank" rel="noopener">'+I.wa+' '+T("Minta rincian","Get details")+'</a></div>'; }).join('')+'</div></div>';
}
function biaPindahan(){
  var P=(BIA&&BIA.pindahan)||[]; if(!P.length) return '';
  var cols=biaCols(), act=biaActive()||biaShown()[0]||null;
  function pr(p,g){ var h=Object.prototype.hasOwnProperty; return g&&p.per&&h.call(p.per,g.nama)?p.per[g.nama]:p.normal; }
  return '<div class="stack bpind" style="gap:18px;margin-top:46px">'+head(T("Siswa pindahan","Transfer students"),T("Uang pangkal siswa pindahan","Enrolment fees for transfer students"),T("Untuk siswa yang masuk di tengah jenjang. Uang kegiatan, seragam, dan buku mengikuti rincian jenjangnya di atas.","For students joining partway through a level. Activity fees, uniforms and books follow the level’s details above."))+
    '<div class="ptwrap reveal"><table class="ptab"><thead><tr><th>'+T("Kelas","Grade")+'</th>'+cols.map(function(g){ var now=g&&act&&g.nama===act.nama; return '<th'+(now?' class="pcur"':'')+'>'+(g?esc(g.label):T("Uang pangkal","Enrolment fee"))+(g?'<small>'+T("Uang pangkal","Enrolment fee")+'</small>':'')+'</th>'; }).join('')+'<th>'+T("SPP","Monthly tuition")+'<small>'+T("per bulan","per month")+'</small></th></tr></thead><tbody>'+
    P.map(function(p){ var c=biaColor(/^SD/i.test(p.kelas)?"SD":/SMA|1[0-2]\b/.test(p.kelas)&&!/SMP/.test(p.kelas)?"SMA":"SMP"), cat=LANG==="en"?(p.catatanEn||p.catatan):p.catatan;
      return '<tr style="--lc:'+c+'"><td><b>'+esc(LANG==="en"?(p.kelasEn||p.kelas):p.kelas)+'</b>'+(cat?'<small>'+esc(cat)+'</small>':'')+'</td>'+
        cols.map(function(g){ var v=pr(p,g), now=g&&act&&g.nama===act.nama; return '<td class="num'+(now?' pcur':'')+'">'+(p.normal!==null&&v!==null&&p.normal>v?'<s>'+biaRp(p.normal)+'</s>':'')+(v===null?'–':'<span class="pv">'+biaRp(v)+'</span>')+'</td>'; }).join('')+
        '<td class="num"><span class="pv ps">'+(p.spp!==null&&p.spp!==undefined?biaRp(p.spp):'–')+'</span></td></tr>'; }).join('')+
    '</tbody></table></div></div>';
}
function biaNotes(){
  var n=String((LANG==="en"&&BIA.catatanEn?BIA.catatanEn:BIA.catatan)||"").split(/\n+/).map(function(x){ x=x.replace(/^\s*[•\-\*·]\s*/,"").trim(); return (LANG==="en"&&!BIA.catatanEn)?(biaKamus(x)||x):x; }).filter(String);
  return '<div class="bnotes reveal">'+(n.length?checklist(n.map(esc),"var(--sun)"):'')+'<p class="muted">'+T("Biaya dapat berubah sewaktu-waktu. Mohon konfirmasi kepada tim pendaftaran sebelum melakukan pembayaran.","Fees may change. Please confirm with our admissions team before making any payment.")+'</p></div>';
}
function biaTickStart(){
  if(BIA_TICK) clearInterval(BIA_TICK);
  function tick(){
    var els=document.querySelectorAll('.cd[data-end]'); if(!els.length){ clearInterval(BIA_TICK); BIA_TICK=null; return; }
    var now=biaNow(), ended=false;
    els.forEach(function(el){ var left=Math.max(0,+el.dataset.end-now); if(left<=0) ended=true;
      var d=Math.floor(left/864e5), h=Math.floor(left%864e5/36e5), m=Math.floor(left%36e5/6e4), s=Math.floor(left%6e4/1e3);
      [["d",d],["h",h],["m",m],["s",s]].forEach(function(u){ var b=el.querySelector('[data-u="'+u[0]+'"]'); if(b) b.textContent=u[0]==="d"?u[1]:("0"+u[1]).slice(-2); }); });
    if(ended){ clearInterval(BIA_TICK); BIA_TICK=null; biaPaint(); }
  }
  tick(); BIA_TICK=setInterval(tick,1000);
}
function biaPaint(){
  var b=document.getElementById('biaya-box'); if(b){ b.innerHTML=biaHtml(); reveal(); biaTickStart();
    var r=document.getElementById('bia-retry'); if(r) r.addEventListener('click',function(){ BIA_ERR=false; biaPaint(); loadBiaya(true); }); }
  biaTopbar();
}
function biaTopbar(){
  var a=document.querySelector('#topbar a[href="#pendaftaran"], #topbar a[href$="/pendaftaran"], #topbar a[data-bia]'); if(!a) return;
  var g=BIA&&BIA.tampil?biaActive():null; if(!g) return;
  a.setAttribute('href',pathFor('biaya')); a.setAttribute('data-bia','1');
  a.textContent=T(g.label+" · berakhir "+biaD(g.selesai,{day:"numeric",month:"short"}),g.label+" · ends "+biaD(g.selesai,{day:"numeric",month:"short"}));
}
function loadBiaya(force){
  if(!BIAYA_API || BIA_LOADING || (BIA && !force)) return;
  BIA_LOADING=true;
  fetch(BIAYA_API,{cache:"no-store"}).then(function(r){ return r.json(); }).then(function(d){
    BIA_LOADING=false; if(!d||!d.ok) throw 0; BIA=d; BIA_ERR=false;
    if(CUR_PAGE==="biaya") biaPaint(); else biaTopbar();
    var bb=document.getElementById('bia-banner'); if(bb) bb.outerHTML=biaBanner();
  }).catch(function(){ BIA_LOADING=false; BIA_ERR=true; if(CUR_PAGE==="biaya") biaPaint(); });
}
/** Kartu kecil di halaman Info & kuota yang mengarah ke halaman Biaya */
function biaBanner(){
  var g=BIA&&BIA.tampil?biaActive():null;
  return '<a class="bbanner reveal" id="bia-banner" href="#biaya"><span class="ic2">'+svg("wallet",22)+'</span><span><b>'+(g?T(g.label+" sedang berlangsung",g.label+" is open now"):T("Biaya & promo pendaftaran","Fees & enrolment offers"))+'</b><small>'+(g?T("Berakhir "+biaD(g.selesai)+". Lihat biaya per jenjang dan hemat lebih banyak.","Ends "+biaD(g.selesai)+". See fees by level and save more."):T("Lihat biaya per jenjang dan promo gelombang yang berlaku.","See fees by level and the current enrolment offers."))+'</small></span>'+I.arrow+'</a>';
}
var BIA_BOUND=false;
function wireBiaya(){
  biaTopbar();
  if(CUR_PAGE!=="biaya"){ return; }
  if(BIA) biaPaint(); else loadBiaya();
  if(BIA_BOUND) return; BIA_BOUND=true;
  document.getElementById('app').addEventListener('change',function(e){
    if(CUR_PAGE!=="biaya"||e.target.name!=="bj") return;
    BIA_J=e.target.value;
    var d=document.getElementById('bia-detail'); if(d){ d.innerHTML=biaDetail(BIA_J); d.querySelectorAll('.reveal').forEach(function(x){ x.classList.remove('pre'); }); }
    var w=document.getElementById('bia-wa'); if(w) w.href=waUrl(biaWaMsg(BIA_J),biaWaNum());
  });
}

/* ---------- KARIER (lowongan kerja dari Google Sheet) ---------- */
var KAR=null, KAR_ERR=false, KAR_LOADING=false, KAR_FOCUS="", KAR_FILTER="all";
function karUnitColor(u){ u=String(u||"").toUpperCase(); return /^TK|PG|PLAYGROUP/.test(u)?"var(--c-tk)":/^SD/.test(u)?"var(--c-sd)":/^SMP/.test(u)?"var(--c-smp)":/^SMA/.test(u)?"var(--c-sma)":/KANTOR|ADMIN/.test(u)?"#E3B47C":"var(--teal)"; }
function karUnitLabel(u){ if(LANG!=="en") return u; var m={"TK":"Kindergarten","SD":"Primary","SMP":"Junior High","SMA":"Senior High","Semua jenjang":"All levels","Kantor / Administrasi":"Office / Admin","Yayasan":"Foundation","Umum":"General"}; return m[u]||u; }
function karTipeLabel(t){ if(LANG!=="en") return t; return ({"Kontrak":"Contract","Magang":"Internship"})[t]||t; }
function karF(j,k){ return LANG==="en" && j[k+"En"] && (Array.isArray(j[k+"En"])?j[k+"En"].length:String(j[k+"En"]).trim()) ? j[k+"En"] : j[k]; }
function karDate(key){ if(!key) return ""; var d=new Date(key+"T12:00"); return isNaN(d)?key:d.toLocaleDateString(LANG==="en"?"en-GB":"id-ID",{day:"numeric",month:"long",year:"numeric"}); }
function karGaji(t){
  t=String(t||"").trim(); if(!t) return "";
  var en=LANG==="en", cur=en?"IDR ":"Rp ", jt=en?" million":" juta", per=T(" / bulan"," / month");
  function num(x,j){ var d=String(x).replace(/[^\d]/g,""); if(!d) return null; var n=+d; if(j&&n<1000) n=+String(x).replace(",",".").replace(/[^\d.]/g,"")*1e6; return n; }
  function jut(n){ return (n/1e6).toLocaleString(en?"en-GB":"id-ID",{maximumFractionDigits:2}); }
  function full(n){ return cur+n.toLocaleString(en?"en-GB":"id-ID"); }
  var base=t.replace(/\/\s*(bulan|bln|month)\s*$/i,"").trim();
  var m=base.match(/^(?:rp\.?|idr)?\s*([\d.,]+)\s*(jt|juta)?\s*(?:-|–|—|s\/d|sd|sampai|to)\s*(?:rp\.?|idr)?\s*([\d.,]+)\s*(jt|juta)?$/i);
  if(m){ var j=!!(m[2]||m[4]), a=num(m[1],j), b=num(m[3],j); if(a&&b) return (a>=1e6&&b>=1e6?cur+jut(a)+" – "+jut(b)+jt:full(a)+" – "+full(b))+per; }
  var one=base.match(/^(?:rp\.?|idr)?\s*([\d.,]+)\s*(jt|juta)?$/i);
  if(one){ var n=num(one[1],!!one[2]); if(n) return (n>=1e6?cur+jut(n)+jt:full(n))+per; }
  if(en) t=t.replace(/\bnego(siasi)?\b/ig,"Negotiable").replace(/\bdirahasiakan\b/ig,"Confidential").replace(/\bjuta\b/ig,"million").replace(/\/\s*bulan\b/ig,"/ month").replace(/\bRp\.?\s*/g,"IDR ");
  return t;
}
function karJobs(){ return (KAR&&KAR.jobs)||[]; }
function karLink(kode){ return location.origin+location.pathname+"#karier/"+kode; }
function karBenefits(){
  var custom=String((KAR&&(LANG==="en"&&KAR.benefitsEn?KAR.benefitsEn:KAR.benefits))||"").split(/\n+/).map(function(x){return x.replace(/^\s*[•\-\*·]\s*/,"").trim();}).filter(String);
  return custom;
}
function karReasons(){ return [
  ["star","var(--sun)",T("Visi yang jelas","A clear vision"),T("Bersama-sama mewujudkan visi To Raise A Generation Of History Makers.","Work together towards our vision: To Raise A Generation Of History Makers.")],
  ["users","var(--c-sd)",T("Kelas yang kecil","Small classes"),T("15–20 murid per kelas, sehingga guru benar-benar mengenal setiap anak.","15–20 students per class, so teachers truly know every child.")],
  ["lang","var(--c-smp)",T("Lingkungan bilingual","A bilingual environment"),T("Bahasa Indonesia dan English dipakai di sekolah, dan Mandarin menjadi mata pelajaran di semua jenjang.","Bahasa Indonesia and English are used at school, and Mandarin is a subject at every level.")],
  ["bulb","var(--c-tk)",T("Budaya Working Smart","A Working Smart culture"),T("Absensi QR, dashboard, dan portal digital membantu guru fokus mengajar.","QR attendance, dashboards and a digital portal let teachers focus on teaching.")],
  ["shield","var(--c-sma)",T("Lingkungan yang aman","A safe workplace"),T("66 kamera CCTV dan tim keamanan menjaga seluruh area sekolah.","66 CCTV cameras and a security team look after the whole campus.")],
  ["heart","#E0301E",T("Berdampak lebih luas","Wider impact"),T("Ikut melayani masyarakat lewat program sosial Rumah Pintar setiap Sabtu.","Serve the community through our Saturday Rumah Pintar programme.")]
]; }

PAGES["karier"]=function(){
  var none=!KARIER_API;
  return ph({group:T("Tentang","About"),title:T("Karier di Petra Alpha","Careers at Petra Alpha"),icon:"brief",color:"var(--sun)",
      lede:T("Mari bergabung bersama kami membentuk generasi History Makers. Lihat posisi yang sedang dibuka dan kirim lamaran Anda langsung dari halaman ini.","Join us in raising a generation of History Makers. See our open positions and apply directly on this page."),
      cta:'<button type="button" class="btn btn-sun" data-goto="job-list">'+T("Lihat lowongan","See open positions")+' '+I.arrow+'</button>'+(none?'':'<button type="button" class="btn btn-ghost" data-goto="karier-form">'+svg("upload",18)+' '+T("Kirim CV","Send your CV")+'</button>')})+
    subnav(TENTANG(),"karier")+
    sec('<div id="job-list" class="stack" style="gap:22px">'+head(T("Lowongan","Open positions"),T("Posisi yang sedang dibuka","Positions we are hiring for"),'')+
      '<div id="job-filter"></div><div id="job-box">'+karJobsHtml()+'</div></div>')+
    secx("bg-lang",head(T("Mengapa bergabung","Why join us"),T("Bekerja di Petra Alpha","Working at Petra Alpha"),T("Tempat bertumbuh bagi guru dan staf yang ingin membuat perbedaan dalam hidup anak-anak.","A place to grow for teachers and staff who want to make a difference in children’s lives."))+'<div id="kar-why">'+karWhyHtml()+'</div>')+
    sec(head(T("Proses rekrutmen","Hiring process"),T("Dari lamaran sampai bergabung","From application to your first day"),'')+
      '<ol class="steps4">'+[[T("Kirim lamaran","Apply online"),T("Isi formulir dan upload CV di halaman ini.","Fill in the form and upload your CV here.")],[T("Seleksi berkas","CV screening"),T("Tim kami meninjau setiap lamaran yang masuk.","Our team reviews every application.")],[T("Interview & micro teaching","Interview & demo lesson"),T("Kandidat terpilih dihubungi lewat WhatsApp atau email.","Shortlisted candidates are contacted by WhatsApp or email.")],[T("Bergabung","Welcome aboard"),T("Selamat datang di keluarga Petra Alpha!","Welcome to the Petra Alpha family!")]].map(function(s,i){return '<li class="reveal"><a href="#karier" data-goto="karier-form"><span class="n">'+(i+1)+'</span><b>'+s[0]+'</b><small>'+s[1]+'</small></a></li>';}).join('')+'</ol>'+
      '<div class="karnote reveal"><span class="ic2">'+svg("shield",22)+'</span><p><b>'+T("Waspada penipuan.","Beware of recruitment scams.")+'</b> '+T("Petra Alpha School tidak pernah memungut biaya apa pun dalam proses rekrutmen dan hanya menghubungi pelamar dari nomor serta email resmi sekolah.","Petra Alpha School never charges any fee during recruitment and only contacts applicants from official school numbers and email addresses.")+'</p></div>')+
    (none?'':sec(karFormHtml(),"padding-top:0"));
};
function karWhyHtml(){
  var b=karBenefits();
  if(b.length) return '<div class="card" style="padding:clamp(22px,3vw,34px)">'+checklist(b.map(esc),"var(--sun)")+'</div>';
  return '<div class="reasons">'+karReasons().map(function(r){return '<div class="reason reveal" style="--lc:'+r[1]+'"><span class="ic">'+svg(r[0],26)+'</span><h3>'+r[2]+'</h3><p>'+r[3]+'</p></div>';}).join('')+'</div>';
}
function karJobsHtml(){
  if(!KARIER_API) return '<div class="empty"><h3>'+T("Lowongan akan segera diumumkan","New positions will be announced soon")+'</h3><p class="muted">'+T("Ikuti Instagram @petraschooljkt untuk info lowongan terbaru.","Follow @petraschooljkt on Instagram for the latest openings.")+'</p></div>';
  if(!KAR) return KAR_ERR
    ? '<div class="empty"><h3>'+T("Lowongan belum bisa dimuat","We couldn’t load the positions")+'</h3><p class="muted">'+T("Periksa koneksi internet Anda, lalu coba lagi.","Please check your connection and try again.")+'</p><button type="button" class="btn btn-ghost btn-sm" id="kar-retry">'+T("Coba lagi","Try again")+'</button></div>'
    : '<div class="poploading"><span class="spin" aria-hidden="true"></span><p>'+T("Memuat lowongan terbaru…","Loading the latest positions…")+'</p></div>';
  var J=karJobs();
  if(!J.length) return '<div class="empty"><h3>'+T("Belum ada lowongan yang dibuka saat ini","There are no open positions right now")+'</h3><p class="muted">'+(KAR.umum?T("Anda tetap bisa mengirim CV. Kami akan menghubungi Anda saat ada posisi yang cocok.","You can still send us your CV. We will contact you when a suitable position opens."):T("Ikuti Instagram @petraschooljkt untuk info lowongan terbaru.","Follow @petraschooljkt on Instagram for the latest openings."))+'</p>'+(KAR.umum?'<button type="button" class="btn btn-sun btn-sm" data-apply="UMUM">'+svg("upload",16)+' '+T("Kirim CV","Send your CV")+'</button>':'')+'</div>';
  var list=J.filter(function(j){ return KAR_FILTER==="all" || j.unit===KAR_FILTER; });
  return '<p class="kcount">'+J.length+' '+T("posisi dibuka","open position"+(J.length>1?"s":""))+'</p><div class="jobs">'+list.map(function(j){
    var c=karUnitColor(j.unit), open=KAR_FOCUS===j.kode, tugas=karF(j,"tugas")||[], syarat=karF(j,"syarat")||[], plus=karF(j,"plus")||[];
    function block(t,arr,col){ return arr.length?'<div><h4>'+t+'</h4>'+checklist(arr.map(esc),col)+'</div>':''; }
    return '<article class="job reveal'+(open?' open':'')+'" id="job-'+esc(j.kode)+'" style="--lc:'+c+'">'+
      '<div class="jtags">'+(j.unit?'<span class="jt" style="background:'+c+'">'+esc(karUnitLabel(j.unit))+'</span>':'')+(j.tipe?'<span class="jt ghost">'+esc(karTipeLabel(j.tipe))+'</span>':'')+'</div>'+
      '<h3>'+esc(karF(j,"posisi"))+'</h3>'+
      (karF(j,"ringkas")?'<p class="jsum">'+esc(karF(j,"ringkas"))+'</p>':'')+
      (j.gaji||j.batas?'<div class="jmetas">'+(j.gaji?'<p class="jmeta jpay">'+svg("wallet",16)+'<span>'+esc(karGaji(j.gaji))+'</span></p>':'')+(j.batas?'<p class="jmeta">'+svg("cal",16)+T("Lamar sebelum ","Apply by ")+karDate(j.batas)+'</p>':'')+'</div>':'')+
      '<div class="jdet" id="jd-'+esc(j.kode)+'"'+(open?'':' hidden')+'><div class="jgrid">'+block(T("Tanggung jawab","Responsibilities"),tugas,c)+block(T("Kualifikasi","Requirements"),syarat,c)+block(T("Nilai tambah","Nice to have"),plus,c)+'</div></div>'+
      '<div class="jact"><button type="button" class="btn btn-sun btn-sm" data-apply="'+esc(j.kode)+'">'+T("Lamar posisi ini","Apply now")+' '+I.arrow+'</button>'+
        '<button type="button" class="btn btn-ghost btn-sm" data-jtoggle="'+esc(j.kode)+'" aria-expanded="'+open+'" aria-controls="jd-'+esc(j.kode)+'">'+(open?T("Tutup detail","Hide details"):T("Lihat detail","View details"))+'</button>'+
        '<button type="button" class="jshare" data-jshare="'+esc(j.kode)+'" aria-label="'+T("Bagikan lowongan","Share this job")+'" title="'+T("Salin link lowongan","Copy job link")+'">'+svg("share",18)+'</button></div>'+
    '</article>'; }).join('')+'</div>';
}
function karFilterHtml(){
  var J=karJobs(); if(J.length<3) return '';
  var units=[]; J.forEach(function(j){ if(j.unit && units.indexOf(j.unit)<0) units.push(j.unit); }); if(units.length<2) return '';
  return '<div class="chips" role="radiogroup" aria-label="'+T("Saring lowongan","Filter positions")+'">'+[["all",T("Semua","All")]].concat(units.map(function(u){return [u,karUnitLabel(u)];})).map(function(u,i){return '<input type="radio" name="jf" id="jf'+i+'" value="'+esc(u[0])+'"'+(KAR_FILTER===u[0]?' checked':'')+'><label for="jf'+i+'">'+esc(u[1])+'</label>';}).join('')+'</div>';
}
function karOptions(sel){
  var J=karJobs(), o='<option value="">'+T("— Pilih posisi —","— Choose a position —")+'</option>'+J.map(function(j){return '<option value="'+esc(j.kode)+'"'+(sel===j.kode?' selected':'')+'>'+esc(karF(j,"posisi"))+(j.unit&&String(karF(j,"posisi")).toUpperCase().indexOf(String(j.unit).toUpperCase())<0&&String(karF(j,"posisi")).toUpperCase().indexOf(String(karUnitLabel(j.unit)).toUpperCase())<0?' · '+esc(karUnitLabel(j.unit)):'')+'</option>';}).join('');
  if(!KAR||KAR.umum) o+='<option value="UMUM"'+(sel==="UMUM"?' selected':'')+'>'+T("Lamaran umum (posisi lain / talent pool)","General application (other roles / talent pool)")+'</option>';
  return o;
}
function karFile(id,label,hint,acc,req){
  return '<div class="field"><span class="flabel">'+label+(req?' <i class="req">*</i>':' <small class="muted">'+T("(opsional)","(optional)")+'</small>')+'</span>'+
    '<label class="bukti-drop kfile" for="'+id+'"><span class="ic2">'+svg("upload",20)+'</span><span><b id="'+id+'-n">'+T("Pilih file","Choose a file")+'</b><small>'+hint+'</small></span></label>'+
    '<input id="'+id+'" type="file" accept="'+acc+'" class="sr-file"></div>';
}
function karFormHtml(){
  var edu=["SMA/SMK","D3","S1","S2","S3"], exp=LANG==="en"?["Fresh graduate","Less than 1 year","1–3 years","3–5 years","More than 5 years"]:["Fresh graduate","Kurang dari 1 tahun","1–3 tahun","3–5 tahun","Lebih dari 5 tahun"],
      start=LANG==="en"?["Immediately","Within 2 weeks","Within 1 month","More than 1 month"]:["Segera","Dalam 2 minggu","Dalam 1 bulan","Lebih dari 1 bulan"];
  function sel(id,arr){ return '<select id="'+id+'"><option value="">'+T("— Pilih —","— Select —")+'</option>'+arr.map(function(x){return '<option>'+x+'</option>';}).join('')+'</select>'; }
  return '<div class="formwrap" id="karier-form">'+
    '<div class="stack" style="gap:20px">'+head(T("Lamaran kerja","Job application"),T("Kirim lamaran Anda","Send your application"),T("Isi data diri dan upload CV. Lamaran langsung masuk ke tim HRD kami, dan Anda akan menerima email konfirmasi.","Fill in your details and upload your CV. Your application goes straight to our HR team and you will receive a confirmation email."))+
      checklist([T("CV dalam format PDF atau Word, maksimal 5 MB","CV in PDF or Word format, max 5 MB"),T("Dokumen pendukung (opsional): ijazah, sertifikat, atau portofolio","Supporting document (optional): diploma, certificates or portfolio"),T("Pastikan email dan nomor WhatsApp aktif","Make sure your email and WhatsApp number are active")],"var(--sun)")+
      '<div class="card kpick" id="kar-pick" hidden></div>'+
      (KAR&&KAR.wa?'<p class="muted" style="font-size:.9rem">'+T("Ada pertanyaan tentang lowongan?","Questions about a position?")+' <a class="klink" href="'+waUrl(salam()+(LANG==="en"?", I would like to ask about job openings at Petra Alpha School.":", saya ingin bertanya tentang lowongan kerja di Petra Alpha School."),KAR.wa.replace(/^0/,"62").replace(/^\+/,""))+'" target="_blank" rel="noopener">'+T("Tanya ","Ask ")+esc(KAR.hrd||"HRD")+' '+T("lewat WhatsApp","on WhatsApp")+'</a></p>':'')+
    '</div>'+
    '<form class="form" id="karform" novalidate>'+
      '<div><p class="eyebrow">'+T("Formulir lamaran","Application form")+'</p><h3 style="margin-top:8px">'+T("Data pelamar","Your details")+'</h3></div>'+
      '<div class="field"><label for="kf-pos">'+T("Posisi yang dilamar","Position")+' <i class="req">*</i></label><select id="kf-pos">'+karOptions(KAR_FOCUS)+'</select></div>'+
      '<div class="field" id="kf-minat-w" hidden><label for="kf-minat">'+T("Posisi yang diminati","Role you are interested in")+'</label><input id="kf-minat" maxlength="80" placeholder="'+T("Contoh: Guru Matematika SMP","e.g. Junior High Maths Teacher")+'"></div>'+
      '<div class="field"><label for="kf-nama">'+T("Nama lengkap","Full name")+' <i class="req">*</i></label><input id="kf-nama" autocomplete="name" maxlength="80"></div>'+
      '<div class="two"><div class="field"><label for="kf-email">Email <i class="req">*</i></label><input id="kf-email" type="email" autocomplete="email" inputmode="email" maxlength="120"></div><div class="field"><label for="kf-hp">'+T("No. WhatsApp","WhatsApp number")+' <i class="req">*</i></label><input id="kf-hp" type="tel" inputmode="tel" autocomplete="tel" placeholder="08…" maxlength="20"></div></div>'+
      '<div class="two"><div class="field"><label for="kf-dom">'+T("Domisili","City / area")+'</label><input id="kf-dom" maxlength="80" placeholder="'+T("Contoh: Kembangan, Jakarta Barat","e.g. Kembangan, West Jakarta")+'"></div><div class="field"><label for="kf-edu">'+T("Pendidikan terakhir","Highest education")+'</label>'+sel("kf-edu",edu)+'</div></div>'+
      '<div class="field"><label for="kf-jur">'+T("Jurusan & kampus","Major & university")+'</label><input id="kf-jur" maxlength="120" placeholder="'+T("Contoh: Pendidikan Bahasa Inggris – Universitas …","e.g. English Education – University of …")+'"></div>'+
      '<div class="two"><div class="field"><label for="kf-exp">'+T("Pengalaman kerja","Work experience")+'</label>'+sel("kf-exp",exp)+'</div><div class="field"><label for="kf-start">'+T("Bisa mulai bekerja","Available to start")+'</label>'+sel("kf-start",start)+'</div></div>'+
      '<div class="field"><label for="kf-link">'+T("LinkedIn / portofolio","LinkedIn / portfolio")+' <small class="muted">'+T("(opsional)","(optional)")+'</small></label><input id="kf-link" type="url" inputmode="url" maxlength="200" placeholder="https://"></div>'+
      '<div class="field"><label for="kf-about">'+T("Ceritakan singkat tentang diri Anda","Tell us briefly about yourself")+'</label><textarea id="kf-about" rows="4" maxlength="1500" placeholder="'+T("Pengalaman mengajar, keahlian, dan alasan ingin bergabung dengan Petra Alpha.","Your experience, strengths and why you would like to join Petra Alpha.")+'"></textarea><small class="kcounter" id="kf-cnt">0 / 1500</small></div>'+
      karFile("kf-cv","CV",T("PDF, DOC atau DOCX · maks. 5 MB","PDF, DOC or DOCX · max 5 MB"),".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",true)+
      karFile("kf-dok",T("Dokumen pendukung","Supporting document"),T("PDF, JPG atau PNG · maks. 5 MB","PDF, JPG or PNG · max 5 MB"),".pdf,image/*,application/pdf",false)+
      '<label class="kconsent"><input type="checkbox" id="kf-ok"><span>'+T("Saya menyatakan data yang saya isi benar, dan setuju data ini digunakan oleh Petra Alpha School untuk keperluan rekrutmen.","I confirm my details are correct and agree that Petra Alpha School may use them for recruitment purposes.")+'</span></label>'+
      '<div class="hpf" aria-hidden="true"><label for="kf-hp2">Website</label><input id="kf-hp2" type="text" tabindex="-1" autocomplete="off"></div>'+
      '<p class="err" id="kf-err" hidden></p>'+
      '<div class="kprog" id="kf-prog" hidden><div class="bar"><i id="kf-bar"></i></div><span id="kf-ptxt"></span></div>'+
      '<button class="btn btn-sun" type="submit" id="kf-send">'+svg("upload",18)+' '+T("Kirim lamaran","Submit application")+'</button>'+
    '</form></div>';
}
function karPickUI(){
  var s=document.getElementById('kf-pos'), box=document.getElementById('kar-pick'), mw=document.getElementById('kf-minat-w'); if(!s) return;
  var j=karJobs().filter(function(x){return x.kode===s.value;})[0];
  if(mw) mw.hidden=s.value!=="UMUM";
  if(!box) return;
  if(!j){ box.hidden=true; return; }
  var c=karUnitColor(j.unit);
  box.style.setProperty('--lc',c); box.hidden=false;
  box.innerHTML='<p class="eyebrow">'+T("Anda melamar","You are applying for")+'</p><h3 style="font-size:1.25rem">'+esc(karF(j,"posisi"))+'</h3><div class="jtags">'+(j.unit?'<span class="jt" style="background:'+c+'">'+esc(karUnitLabel(j.unit))+'</span>':'')+(j.tipe?'<span class="jt ghost">'+esc(karTipeLabel(j.tipe))+'</span>':'')+'</div>'+
    (j.gaji?'<p class="jmeta jpay">'+svg("wallet",16)+'<span>'+esc(karGaji(j.gaji))+'</span></p>':'')+
    ((karF(j,"syarat")||[]).length?'<p style="font-weight:700;color:var(--ink);font-size:.9rem;margin-top:4px">'+T("Kualifikasi utama","Key requirements")+'</p>'+checklist(karF(j,"syarat").slice(0,4).map(esc),c):'');
}
function karPaint(){
  var b=document.getElementById('job-box'); if(!b) return;
  b.innerHTML=karJobsHtml();
  var f=document.getElementById('job-filter'); if(f) f.innerHTML=karFilterHtml();
  var w=document.getElementById('kar-why'); if(w) w.innerHTML=karWhyHtml();
  var s=document.getElementById('kf-pos'); if(s){ var v=s.value||KAR_FOCUS; s.innerHTML=karOptions(v); karPickUI(); }
  var rt=document.getElementById('kar-retry'); if(rt) rt.addEventListener('click',function(){ KAR_ERR=false; karPaint(); loadKarier(true); });
  reveal();
}
function loadKarier(force){
  if(!KARIER_API || KAR_LOADING || (KAR && !force)) return;
  KAR_LOADING=true;
  fetch(KARIER_API,{cache:"no-store"}).then(function(r){return r.json();}).then(function(d){
    KAR_LOADING=false; if(!d||!d.ok) throw 0; KAR=d; KAR_ERR=false;
    if(CUR_PAGE==="karier"){ karPaint(); if(KAR_FOCUS) karFocus(KAR_FOCUS); }
  }).catch(function(){ KAR_LOADING=false; KAR_ERR=true; if(CUR_PAGE==="karier") karPaint(); });
}
function karFocus(kode){
  var el=document.getElementById('job-'+kode); if(!el) return;
  setTimeout(function(){ window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-90,behavior:'smooth'}); },60);
}
function karToggle(kode){
  var art=document.getElementById('job-'+kode), d=document.getElementById('jd-'+kode); if(!art||!d) return;
  var open=d.hidden; d.hidden=!open; art.classList.toggle('open',open);
  var b=art.querySelector('[data-jtoggle]'); b.setAttribute('aria-expanded',String(open)); b.textContent=open?T("Tutup detail","Hide details"):T("Lihat detail","View details");
  if(open) karFocus(kode);
}
function karReadFile(file,kind){
  return new Promise(function(res,rej){
    if(!file) return res(null);
    var name=file.name||"", ext=(name.match(/\.([a-z0-9]+)$/i)||[,""])[1].toLowerCase();
    if(kind==="cv" && ["pdf","doc","docx"].indexOf(ext)<0) return rej("type");
    if(kind==="dok" && !/^image\//i.test(file.type) && ext!=="pdf") return rej("type");
    if(kind==="dok" && /^image\//i.test(file.type)) return buktiPrepare(file).then(function(x){ res({name:x.name,mime:x.mime,data:x.data}); },rej);
    if(file.size>5*1024*1024) return rej("big");
    var fr=new FileReader(); fr.onload=function(){ res({name:name,mime:file.type||"",data:String(fr.result).split(",")[1]}); }; fr.onerror=function(){ rej("read"); }; fr.readAsDataURL(file);
  });
}
function karPost(body,onProg){
  /* fetch "simple request" (text/plain, tanpa header lain) supaya Google Apps Script menerimanya tanpa preflight CORS.
     Progress dibuat bertahap berdasarkan ukuran berkas, karena fetch tidak memberi info upload. */
  var t0=Date.now(), est=Math.max(4000, body.length/90), p=0, done=false;
  var tick=setInterval(function(){ if(done) return; p=Math.min(0.92, (Date.now()-t0)/est); onProg(p); },250);
  function send(n){
    return fetch(KARIER_API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:body,redirect:"follow"})
      .then(function(r){ return r.text(); })
      .then(function(txt){ try{ return JSON.parse(txt); }catch(e){ throw "server"; } })
      .catch(function(e){ if(e!=="server" && n>0) return new Promise(function(ok){ setTimeout(ok,1500); }).then(function(){ return send(n-1); }); throw e==="server"?"server":"net"; });
  }
  return send(1).then(function(r){ done=true; clearInterval(tick); onProg(1); return r; },function(e){ done=true; clearInterval(tick); throw e; });
}
function wireKarier(){
  if(CUR_PAGE!=="karier") return;
  if(KAR) karPaint(); else loadKarier();
  if(KAR_FOCUS && KAR) karFocus(KAR_FOCUS);
  karBindOnce();
  var ab=document.getElementById('kf-about'); if(ab) ab.addEventListener('input',function(){ document.getElementById('kf-cnt').textContent=ab.value.length+" / 1500"; });
  var form=document.getElementById('karform'); if(!form) return;
  karPickUI();
  form.addEventListener('submit',karSubmit);
}
var KAR_BOUND=false;
function karBindOnce(){
  if(KAR_BOUND) return; KAR_BOUND=true;
  var app=document.getElementById('app');
  app.addEventListener('click',function(e){ if(CUR_PAGE!=="karier") return;
    var t=e.target.closest('[data-jtoggle]'); if(t){ karToggle(t.dataset.jtoggle); return; }
    var a=e.target.closest('[data-apply]'); if(a){ var s=document.getElementById('kf-pos'), fm=document.getElementById('karier-form'); if(s){ s.value=a.dataset.apply; karPickUI(); } if(fm) window.scrollTo({top:fm.getBoundingClientRect().top+window.scrollY-80,behavior:'smooth'}); setTimeout(function(){ var n=document.getElementById('kf-nama'); if(n) try{ n.focus({preventScroll:true}); }catch(x){} },700); return; }
    var sh=e.target.closest('[data-jshare]'); if(sh){ var url=karLink(sh.dataset.jshare), j=karJobs().filter(function(x){return x.kode===sh.dataset.jshare;})[0];
      var title=(j?karF(j,"posisi"):"")+" – Petra Alpha School";
      if(navigator.share){ navigator.share({title:title,text:T("Lowongan di Petra Alpha School: ","Job opening at Petra Alpha School: ")+title,url:url}).catch(function(){}); return; }
      try{ navigator.clipboard.writeText(url).then(function(){ sh.classList.add('done'); sh.setAttribute('data-tip',T("Link disalin","Link copied")); setTimeout(function(){ sh.classList.remove('done'); },1800); }); }catch(x){ prompt(T("Salin link ini:","Copy this link:"),url); } }
  });
  app.addEventListener('change',function(e){ if(CUR_PAGE!=="karier") return;
    if(e.target.name==="jf"){ KAR_FILTER=e.target.value; var b=document.getElementById('job-box'); if(b){ b.innerHTML=karJobsHtml(); } return; }
    if(e.target.id==="kf-pos"){ karPickUI(); var err=document.getElementById('kf-err'); if(err) err.hidden=true; return; }
    if(e.target.id==="kf-cv"||e.target.id==="kf-dok"){ var f=e.target.files[0], n=document.getElementById(e.target.id+'-n'), lab=e.target.previousElementSibling;
      n.textContent=f?f.name:T("Pilih file","Choose a file"); if(lab) lab.classList.toggle('has',!!f);
      if(f && f.size>5*1024*1024 && !/^image\//i.test(f.type)){ var er=document.getElementById('kf-err'); er.textContent=T("File terlalu besar (maks. 5 MB). Coba kompres PDF-nya dulu.","The file is too large (max 5 MB). Please compress the PDF first."); er.hidden=false; } }
  });
}
function karSubmit(e){
    e.preventDefault();
    var err=document.getElementById('kf-err'), btn=document.getElementById('kf-send'), prog=document.getElementById('kf-prog'), bar=document.getElementById('kf-bar'), ptxt=document.getElementById('kf-ptxt');
    function v(id){ var el=document.getElementById(id); return el?el.value.trim():""; }
    var d={action:"lamar",kode:v('kf-pos'),minat:v('kf-minat'),nama:v('kf-nama'),email:v('kf-email'),phone:v('kf-hp'),domisili:v('kf-dom'),pendidikan:v('kf-edu'),jurusan:v('kf-jur'),pengalaman:v('kf-exp'),mulai:v('kf-start'),link:v('kf-link'),tentang:v('kf-about'),setuju:document.getElementById('kf-ok').checked,lang:LANG,hp:v('kf-hp2')};
    var cvF=document.getElementById('kf-cv').files[0], dokF=document.getElementById('kf-dok').files[0], miss=[];
    if(!d.kode) miss.push(T("posisi","position")); if(!d.nama) miss.push(T("nama lengkap","full name"));
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) miss.push(T("email yang benar","a valid email"));
    if(d.phone.replace(/\D/g,"").length<8) miss.push(T("no. WhatsApp","WhatsApp number"));
    if(!cvF) miss.push("CV");
    function show(t,focusId){ err.textContent=t; err.hidden=false; if(focusId){ var el=document.getElementById(focusId); if(el) try{ el.focus(); }catch(x){} } }
    if(miss.length) return show(T("Mohon lengkapi: ","Please fill in: ")+miss.join(", ")+".", !d.kode?'kf-pos':!d.nama?'kf-nama':'');
    if(!d.setuju) return show(T("Centang persetujuan penggunaan data terlebih dahulu.","Please tick the data consent box first."));
    err.hidden=true;
    btn.disabled=true; prog.hidden=false; bar.style.width="4%"; ptxt.textContent=T("Menyiapkan berkas…","Preparing your files…");
    function fail(code,which){
      btn.disabled=false; prog.hidden=true;
      var w=which==="dok"?T("Dokumen pendukung","Supporting document"):"CV";
      show(code==="type"?w+T(" harus berformat "," must be a ")+(which==="dok"?"PDF, JPG "+T("atau","or")+" PNG.":"PDF, DOC "+T("atau","or")+" DOCX "+T("."," file."))
        :code==="big"?w+T(" terlalu besar (maks. 5 MB)."," is too large (max 5 MB).")
        :code==="busy"?T("Terlalu banyak percobaan. Mohon coba lagi dalam 1 jam.","Too many attempts. Please try again in an hour.")
        :code==="closed"?T("Maaf, lowongan ini baru saja ditutup. Silakan pilih posisi lain.","Sorry, this position has just closed. Please choose another one.")
        :code==="server"?T("Sistem lamaran sedang bermasalah. Mohon coba lagi beberapa saat lagi, atau hubungi sekolah lewat WhatsApp.","Our application system is having a problem. Please try again shortly, or contact the school on WhatsApp.")
        :code==="bad"?T("Data belum lengkap atau tidak valid. Periksa kembali formulir Anda.","Some details are missing or invalid. Please check the form.")
        :T("Lamaran gagal terkirim. Periksa koneksi internet lalu coba lagi.","Your application could not be sent. Please check your connection and try again."));
      if(code==="closed"){ loadKarier(true); }
    }
    Promise.all([karReadFile(cvF,"cv").catch(function(x){ throw {c:x,w:"cv"}; }),karReadFile(dokF,"dok").catch(function(x){ throw {c:x,w:"dok"}; })]).then(function(f){
      d.cv=f[0]; if(f[1]) d.dok=f[1];
      ptxt.textContent=T("Mengunggah lamaran…","Uploading your application…");
      return karPost(JSON.stringify(d),function(p){ bar.style.width=Math.max(4,Math.round(p*85))+"%"; if(p>=1) ptxt.textContent=T("Menyimpan lamaran…","Saving your application…"); });
    },function(x){ throw x; }).then(function(res){
      if(!res||!res.ok) return fail(res&&res.server?"server":res&&res.busy?"busy":res&&res.closed?"closed":res&&res.file?res.file:res&&res.bad?"bad":"net",res&&res.which);
      bar.style.width="100%";
      var j=karJobs().filter(function(x){return x.kode===d.kode;})[0], pos=j?karF(j,"posisi"):(d.minat||T("Lamaran umum","General application"));
      var wrap=document.getElementById('karform');
      wrap.outerHTML='<div class="form ksuccess" id="karform" tabindex="-1"><span class="kok">'+I.check+'</span><h3>'+T("Lamaran terkirim!","Application sent!")+'</h3>'+
        '<p>'+T("Terima kasih, ","Thank you, ")+'<b>'+esc(d.nama)+'</b>. '+T("Lamaran Anda untuk posisi ","Your application for ")+'<b>'+esc(pos)+'</b>'+T(" sudah kami terima."," has been received.")+'</p>'+
        (res.no&&res.no!=="-"?'<div class="kno"><small>'+T("No. lamaran","Application no.")+'</small><b>'+esc(res.no)+'</b></div>':'')+
        '<p class="muted">'+(res.email?T("Email konfirmasi sudah dikirim ke ","A confirmation email has been sent to ")+'<b>'+esc(d.email)+'</b>. ':'')+T("Kandidat yang lolos seleksi berkas akan kami hubungi lewat WhatsApp atau email.","Shortlisted candidates will be contacted by WhatsApp or email.")+'</p>'+
        '<a class="btn btn-ghost" href="#karier" data-goto="job-list">'+T("Lihat lowongan lain","See other positions")+'</a></div>';
      var ok=document.getElementById('karform'); try{ ok.focus({preventScroll:true}); }catch(x){}
      window.scrollTo({top:ok.getBoundingClientRect().top+window.scrollY-90,behavior:'smooth'});
      var g=ok.querySelector('[data-goto]'); if(g) g.addEventListener('click',function(ev){ ev.preventDefault(); var t=document.getElementById('job-list'); if(t) window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-80,behavior:'smooth'}); });
    }).catch(function(x){ if(x&&x.c) return fail(x.c,x.w); fail(x==="type"||x==="big"||x==="server"?x:"net"); });
}

/* ---------- upload proof of transfer ---------- */
function buktiWidget(id, askIdentity, phone, child){
  return '<div class="bukti" data-bukti="'+id+'"'+(askIdentity?'':' data-phone="'+esc(phone||"")+'" data-child="'+esc(child||"")+'"')+'>'+
    (askIdentity?'<div class="field"><label for="'+id+'-ph">'+T("No. WhatsApp saat mendaftar","WhatsApp number used to register")+'</label><input id="'+id+'-ph" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xxxxxxxxxx"></div>'+
      '<div class="field"><label for="'+id+'-ch">'+T("Nama anak","Child's name")+'</label><input id="'+id+'-ch" type="text" autocomplete="off"></div>':'')+
    '<label class="bukti-drop" for="'+id+'-f"><span class="ic2">'+svg("task",20)+'</span><span><b>'+T("Pilih foto / screenshot bukti transfer","Choose a photo / screenshot of the receipt")+'</b><small id="'+id+'-fn">'+T("JPG, PNG atau PDF","JPG, PNG or PDF")+'</small></span></label>'+
    '<input id="'+id+'-f" type="file" accept="image/*,application/pdf" class="sr-file">'+
    '<button type="button" class="btn btn-sun" data-bukti-send="'+id+'">'+T("Kirim bukti transfer","Send receipt")+'</button>'+
    '<p class="err" id="'+id+'-err" hidden></p><p class="okmsg" id="'+id+'-ok" hidden></p></div>';
}
function buktiPrepare(file){
  return new Promise(function(res,rej){
    if(/pdf/i.test(file.type)){ if(file.size>6e6) return rej("big"); var fr=new FileReader(); fr.onload=function(){ res({mime:"application/pdf",data:String(fr.result).split(",")[1],name:file.name}); }; fr.onerror=rej; fr.readAsDataURL(file); return; }
    if(!/^image\//i.test(file.type)) return rej("type");
    var url=URL.createObjectURL(file), img=new Image();
    img.onload=function(){ var m=1600, w=img.naturalWidth, h=img.naturalHeight, k=Math.min(1,m/Math.max(w,h)); var c=document.createElement('canvas'); c.width=Math.round(w*k); c.height=Math.round(h*k);
      var x=c.getContext('2d'); x.fillStyle="#fff"; x.fillRect(0,0,c.width,c.height); x.drawImage(img,0,0,c.width,c.height); URL.revokeObjectURL(url);
      res({mime:"image/jpeg",data:c.toDataURL("image/jpeg",0.82).split(",")[1],name:(file.name||"bukti").replace(/\.[^.]+$/,"")+".jpg"}); };
    img.onerror=function(){ URL.revokeObjectURL(url); if(file.size>6e6) return rej("big"); var fr=new FileReader(); fr.onload=function(){ res({mime:file.type,data:String(fr.result).split(",")[1],name:file.name}); }; fr.readAsDataURL(file); };
    img.src=url;
  });
}
document.addEventListener('change',function(e){ var t=e.target; if(t.classList && t.classList.contains('sr-file')){ var n=document.getElementById(t.id.replace(/-f$/,'-fn')); if(n) n.textContent=t.files[0]?t.files[0].name:""; var d=t.previousElementSibling; if(d) d.classList.toggle('has',!!t.files[0]); } });
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-bukti-send]'); if(!b) return;
  var id=b.dataset.buktiSend, box=b.closest('[data-bukti]'), err=document.getElementById(id+'-err'), ok=document.getElementById(id+'-ok'), fi=document.getElementById(id+'-f');
  var phone=box.dataset.phone||((document.getElementById(id+'-ph')||{}).value||"").trim(), child=box.dataset.child||((document.getElementById(id+'-ch')||{}).value||"").trim();
  err.hidden=true; ok.hidden=true;
  if(!phone||!child){ err.textContent=T("Isi No. WhatsApp dan nama anak seperti saat mendaftar.","Enter the WhatsApp number and child's name used to register."); err.hidden=false; return; }
  if(!fi.files[0]){ err.textContent=T("Pilih foto bukti transfer dulu.","Please choose the receipt photo first."); err.hidden=false; return; }
  var label=b.innerHTML; b.disabled=true; b.innerHTML='<span class="spin" style="width:18px;height:18px;border-width:2px"></span> '+T("Mengirim…","Sending…");
  buktiPrepare(fi.files[0]).then(function(f){
    return fetch(POPUP_API,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"bukti",phone:phone,child:child,name:f.name,mime:f.mime,data:f.data})}).then(function(r){return r.json();});
  }).then(function(res){
    b.disabled=false; b.innerHTML=label;
    if(res && res.ok){ ok.innerHTML='<span>'+esc(T("✅ Bukti transfer diterima untuk ","✅ Receipt received for ")+res.count+T(" pendaftaran. Staf akan mengecek dan status Anda menjadi Lunas. Terima kasih!"," registration(s). Our staff will check it and mark you as paid. Thank you!"))+'</span>'; ok.hidden=false; b.hidden=true; fi.value=""; return; }
    err.textContent = res && res.busy ? T("Terlalu banyak percobaan. Mohon coba lagi 10 menit lagi.","Too many attempts. Please try again in 10 minutes.") : res && res.notfound ? T("Pendaftaran belum lunas dengan No. WhatsApp dan nama anak ini tidak ditemukan. Pastikan sama persis seperti saat mendaftar, atau kirim bukti lewat WhatsApp PIC.","No unpaid registration matches this WhatsApp number and child's name. Please enter them exactly as registered, or send the receipt to the coordinator on WhatsApp.")
      : T("Gagal mengirim. Coba lagi, atau kirim bukti lewat WhatsApp PIC.","Upload failed. Please try again, or send the receipt to the coordinator on WhatsApp.");
    err.hidden=false;
  }).catch(function(x){
    b.disabled=false; b.innerHTML=label;
    err.textContent = x==="big" ? T("File terlalu besar (maks. 6 MB).","File is too large (max 6 MB).") : x==="type" ? T("Format file harus foto atau PDF.","Please use a photo or PDF.") : T("Gagal mengirim. Coba lagi, atau kirim bukti lewat WhatsApp PIC.","Upload failed. Please try again, or send the receipt to the coordinator on WhatsApp.");
    err.hidden=false;
  });
});
function popTotal(picked){ var known=picked.filter(function(s){return s.fee!==null;}); if(!picked.length||known.length!==picked.length) return null; return known.reduce(function(a,s){return a+s.fee;},0); }
function popTotalUI(){
  var box=document.getElementById('pf-total'); if(!box) return;
  var ss=popSessions(), picked=[].slice.call(document.querySelectorAll('#pop-sess input:checked')).map(function(c){return ss.filter(function(s){return s.id===c.value;})[0];}).filter(function(s){return s&&!s.wl;});
  var tot=popTotal(picked); if(tot===null){ box.hidden=true; return; }
  var same=picked.every(function(s){return s.fee===picked[0].fee;});
  box.innerHTML='<span>'+T("Total biaya","Total fee")+'<small>'+(same&&picked[0].fee?picked.length+' '+T("sesi","session"+(picked.length>1?"s":""))+' × '+rp(picked[0].fee):picked.length+' '+T("sesi","session"+(picked.length>1?"s":"")))+'</small></span><b>'+rp(tot)+'</b>';
  box.hidden=false;
}
function wirePopup(){
  document.querySelectorAll('[data-goto]').forEach(function(b){ b.addEventListener('click',function(){ var t=document.getElementById(b.dataset.goto); if(t) window.scrollTo({top:t.getBoundingClientRect().top+window.scrollY-80,behavior:'smooth'}); }); });
  document.querySelectorAll('.session[data-sess]').forEach(function(b){ b.addEventListener('click',function(){ var cb=document.getElementById('ps-'+b.dataset.sess); if(!cb) return; cb.checked=!cb.checked; syncSess(); if(cb.checked){ var f=document.getElementById('pop-form'); if(f) window.scrollTo({top:f.getBoundingClientRect().top+window.scrollY-80,behavior:'smooth'}); } }); });
  document.querySelectorAll('#pop-sess input').forEach(function(cb){ cb.addEventListener('change',syncSess); });
  function syncSess(){ document.querySelectorAll('.session[data-sess]').forEach(function(b){ var cb=document.getElementById('ps-'+b.dataset.sess); b.classList.toggle('on',!!(cb&&cb.checked)); b.setAttribute('aria-pressed',String(!!(cb&&cb.checked))); }); popTotalUI(); }
  popTotalUI();
  var cr=document.getElementById('copy-rek');
  if(cr) cr.addEventListener('click',function(){ var el=document.getElementById('pay-rek'), t=document.getElementById('rek-toast'); var txt=el.textContent.replace(/[^0-9]/g,"")||el.textContent;
    function sel(){ var r=document.createRange(); r.selectNodeContents(el); var s2=getSelection(); s2.removeAllRanges(); s2.addRange(r); }
    try{ navigator.clipboard.writeText(txt).then(function(){ t.hidden=false; setTimeout(function(){t.hidden=true;},2200); },sel); }catch(x){ sel(); } });
  var f=document.getElementById('popform'); if(!f) return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var ss=popSessions(), picked=[].slice.call(f.querySelectorAll('input[name=sess]:checked')).map(function(c){return ss.filter(function(s){return s.id===c.value;})[0];}).filter(Boolean);
    var parent=document.getElementById('pf-parent').value.trim(), phone=document.getElementById('pf-phone').value.trim(), child=document.getElementById('pf-child').value.trim(), dob=document.getElementById('pf-dob').value, school=document.getElementById('pf-school').value.trim(), note=document.getElementById('pf-note').value.trim();
    var err=document.getElementById('pf-err'), miss=[];
    if(!picked.length) miss.push(T("sesi","a session")); if(!parent) miss.push(T("nama orang tua","parent’s name")); if(!phone) miss.push(T("no. WhatsApp","WhatsApp number")); if(!child) miss.push(T("nama anak","child’s name"));
    if(miss.length){ err.textContent=T("Mohon lengkapi: ","Please fill in: ")+miss.join(", ")+"."; err.hidden=false; return; } err.hidden=true;
    var dobTxt=""; if(dob){ var d=new Date(dob+"T00:00"), n=new Date(), age=n.getFullYear()-d.getFullYear()-((n.getMonth()<d.getMonth()||(n.getMonth()===d.getMonth()&&n.getDate()<d.getDate()))?1:0); dobTxt=popFmt(d,{day:"numeric",month:"long",year:"numeric"})+" ("+age+" "+T("tahun","years")+")"; }
    var pic=PIC_POPUP.nama||POP.info.pic_nama||T("Admin Pop Up Class","Pop Up Class Admin"), tema=popInfo("tema"), pay=popPayInfo();
    if(f.dataset.sent!=="1") petraLead({kind:'pop_up', name:parent, phone:phone, childName:child, childAge:dobTxt, popupTheme:tema, visitDate:(picked[0]&&picked[0].d&&picked[0].d.toISOString?new Date(picked[0].d.getTime()-picked[0].d.getTimezoneOffset()*60000).toISOString().slice(0,10):''), message:picked.map(function(s){return (s.topik||'Pop Up Class')+(s.jam?' '+s.jam:'')+(s.wl?' (daftar tunggu)':'');}).join('; ')+(typeof note!=='undefined'&&note?' | '+note:''), lang:LANG});
    function line(s){ return "• "+popFmt(s.d,{weekday:"long",day:"numeric",month:"long",year:"numeric"})+(s.jam?", "+s.jam:"")+(s.topik?" – "+s.topik:"")+(s.fee!==null?" ("+rp(s.fee)+")":""); }
    function fmtDeadline(dt){ return dt.toLocaleDateString(LANG==="en"?"en-GB":"id-ID",{weekday:"long",day:"numeric",month:"long"})+T(" pukul "," at ")+dt.toLocaleTimeString(LANG==="en"?"en-GB":"id-ID",{hour:"2-digit",minute:"2-digit"}); }
    function earliest(list){ var dl=list.map(function(s){return s.deadline;}).filter(Boolean).sort(function(a,b){return a-b;}); return dl[0]||null; }
    function buildMsg(seats, waits){
      var tot=popTotal(seats), dl=earliest(seats);
      var parts=[];
      if(seats.length) parts.push((LANG==="en"?"Session(s):\n":"Sesi yang dipilih:\n")+seats.map(line).join("\n"));
      if(waits.length) parts.push((LANG==="en"?"Waiting list:\n":"Daftar tunggu:\n")+waits.map(function(w){ return line(w.s)+(w.pos?(LANG==="en"?" – position ":" – urutan ke-")+w.pos:""); }).join("\n"));
      var payTxt = (seats.length && tot!==null ? (LANG==="en"?"\nTotal fee: ":"\nTotal biaya: ")+rp(tot) : "") +
                   (seats.length && pay && tot!==0 ? (LANG==="en"?"\nPayment to: ":"\nPembayaran ke: ")+[pay.bank,pay.rek,pay.nama?(LANG==="en"?"(":"a.n. ")+pay.nama+(LANG==="en"?")":""):""].filter(Boolean).join(" ")+(dl?(LANG==="en"?"\nPayment deadline: ":"\nBatas pembayaran: ")+fmtDeadline(dl):"")+(LANG==="en"?(POPUP_API?"\nI will upload the proof of transfer on the website.":"\nI will send the proof of transfer here."):(POPUP_API?"\nBukti transfer akan saya upload di website.":"\nBukti transfer akan saya kirimkan di chat ini.")) : "");
      return LANG==="en"
        ? salam()+", "+pic+".\n\nI would like to register my child for Pop Up Class at Petra Alpha School."+(tema?"\nTheme: "+tema:"")+"\n\n"+parts.join("\n\n")+"\n\nParent’s name: "+parent+"\nParent’s WhatsApp: "+phone+"\nChild’s name: "+child+(dobTxt?"\nDate of birth: "+dobTxt:"")+(school?"\nCurrent school: "+school:"")+(note?"\nNotes: "+note:"")+"\n"+payTxt+"\n\nI look forward to your confirmation. Thank you."
        : salam()+", "+pic+".\n\nSaya ingin mendaftarkan anak saya untuk Pop Up Class Petra Alpha School."+(tema?"\nTema: "+tema:"")+"\n\n"+parts.join("\n\n")+"\n\nNama orang tua: "+parent+"\nNo. WhatsApp orang tua: "+phone+"\nNama anak: "+child+(dobTxt?"\nTanggal lahir: "+dobTxt:"")+(school?"\nAsal sekolah: "+school:"")+(note?"\nCatatan: "+note:"")+"\n"+payTxt+"\n\nMohon konfirmasinya. Terima kasih.";
    }
    var go=document.getElementById('pf-go'), btn=f.querySelector('button[type=submit]'), ok=document.getElementById('pf-ok');
    function finish(seats, waits, recorded, quiet){
      go.href=waUrl(buildMsg(seats,waits), popNormPhone(PIC_POPUP.nomor||POP.info.pic_wa)||WA.nomor);
      go.hidden=false; btn.hidden=true;
      if(ok){
        var html=[];
        if(recorded && seats.length) html.push(T("✅ Tempat Anda sudah tercatat untuk: ","✅ Your place is saved for: ")+seats.map(function(s){return popFmt(s.d,{weekday:"short",day:"numeric",month:"short"});}).join(", ")+".");
        if(recorded && waits.length) html.push(T("⏳ Anda masuk daftar tunggu untuk: ","⏳ You are on the waiting list for: ")+waits.map(function(w){return popFmt(w.s.d,{weekday:"short",day:"numeric",month:"short"})+(w.pos?T(" (urutan ke-"," (position ")+w.pos+")":"");}).join(", ")+T(". Jika ada tempat kosong, Anda otomatis naik dan PIC akan menghubungi Anda.",". If a place opens up you move up automatically and the coordinator will contact you."));
        var dl=earliest(seats.filter(function(s){return s.fee>0;}));
        if(recorded && dl) html.push(T("💳 Mohon lunasi paling lambat ","💳 Please pay by ")+fmtDeadline(dl)+T(". Jika belum lunas, pendaftaran batal otomatis.",". Unpaid registrations are cancelled automatically."));
        html.push(quiet?T("Kirim pesan koreksi ke PIC lewat tombol WhatsApp di bawah.","Send the corrected message to the coordinator with the WhatsApp button below."):T("WhatsApp sudah terbuka dengan pesan siap kirim – tinggal tekan Kirim. Kalau belum terbuka, klik tombol di bawah.","WhatsApp has opened with your message ready – just press Send. If it didn't open, use the button below."));
        ok.hidden=false; ok.innerHTML=html.map(function(t){return '<span>'+esc(t)+'</span>';}).join('');
      }
      if(ok && !quiet && popNotes().length){ ok.insertAdjacentHTML('beforeend', popNotesHtml("popnote popnote-sm")); }
      var bx=document.getElementById('pf-bukti');
      if(bx && POPUP_API){ var paid=seats.some(function(s){return s.fee>0;}); bx.hidden=!paid;
        if(paid){ bx.innerHTML='<p class="eyebrow">'+T("Langkah berikutnya","Next step")+'</p><h3 style="font-size:1.15rem">'+T("Sudah transfer? Upload buktinya di sini","Paid already? Upload the receipt here")+'</h3>'+
          '<p class="muted" style="font-size:.9rem">'+T("Boleh sekarang atau nanti. Kalau nanti, buka lagi halaman ini dan isi No. WhatsApp + nama anak.","Now or later. If later, come back to this page and enter your WhatsApp number + child's name.")+'</p>'+buktiWidget("bk1",false,phone,child); } }
      if(!quiet){ try{ window.open(go.href,'_blank','noopener'); }catch(x){} }
      go.focus();
    }
    if(!POPUP_API){ finish(picked.filter(function(s){return !s.wl;}), [], false); return; }
    if(f.dataset.sent==="1"){ try{ window.open(go.href,'_blank','noopener'); }catch(x){} return; }
    /* 1) open WhatsApp RIGHT AWAY with the expected result, 2) save in the background */
    var pSeats=picked.filter(function(s){return !s.wl;});
    var pWaits=picked.filter(function(s){return s.wl;}).map(function(s){ return {s:s,pos:(s.tunggu||0)+1}; });
    f.dataset.sent="1";
    finish(pSeats, pWaits, true);
    var st=document.createElement('span'); st.className='savest';
    st.innerHTML='<i class="spin" style="width:14px;height:14px;border-width:2px;display:inline-block;vertical-align:-2px"></i> '+T("Mencatat pendaftaran di sistem…","Recording your registration…");
    if(ok) ok.appendChild(st);
    var body=JSON.stringify({sessions:picked.map(function(s){return s.key;}),parent:parent,phone:phone,child:child,dob:dob,school:school,note:note,lang:LANG,hp:(document.getElementById('pf-hp')||{}).value||""});
    function byKey(k){ return picked.filter(function(x){return x.key===k;})[0]; }
    function sameAsPredicted(res){
      var b=(res.booked||[]).slice().sort().join(), w=(res.waitlisted||[]).map(function(x){return x.key+":"+x.pos;}).sort().join();
      return b===pSeats.map(function(s){return s.key;}).sort().join() && w===pWaits.map(function(x){return x.s.key+":"+x.pos;}).sort().join() && !(res.full||[]).length;
    }
    function attempt(n){
      return fetch(POPUP_API,{method:"POST",keepalive:true,headers:{"Content-Type":"text/plain;charset=utf-8"},body:body})
        .then(function(r){ return r.json(); })
        .catch(function(e){ if(n>0) return new Promise(function(ok2){ setTimeout(ok2,1500); }).then(function(){ return attempt(n-1); }); throw e; });
    }
    attempt(1).then(function(res){
        POP_SIG=""; setTimeout(loadPopup,400);
        if(res && res.ok && sameAsPredicted(res)){ st.innerHTML=T("✔︎ Tercatat di sistem.","✔︎ Recorded."); return; }
        if(res && res.ok){
          var seats=(res.booked||[]).map(byKey).filter(Boolean);
          seats.forEach(function(s){ if(res.deadlines && res.deadlines[s.key]) s.deadline=new Date(res.deadlines[s.key]); });
          var waits=(res.waitlisted||[]).map(function(w){ return {s:byKey(w.key),pos:w.pos}; }).filter(function(w){return w.s;});
          finish(seats, waits, true, true);
          var warn=T("⚠️ Ada perubahan: kursi baru saja terisi orang lain, jadi hasil akhirnya seperti di atas. Mohon kirim pesan koreksi ke PIC dengan tombol di bawah.","⚠️ Something changed: a place was just taken by someone else, so the final result is shown above. Please send the corrected message to the coordinator using the button below.");
          if(res.full && res.full.length) warn+=" "+T("Sesi yang ditutup: ","Closed sessions: ")+res.full.map(function(k){var s=byKey(k);return s?popFmt(s.d,{weekday:"long",day:"numeric",month:"long"}):k;}).join(", ")+".";
          err.textContent=warn; err.hidden=false; return;
        }
        var full=(res&&res.full)||[];
        if(res && (res.busy||res.bad)){ err.textContent=T("Pendaftaran belum tercatat di sistem (terlalu banyak percobaan). Tidak apa-apa – PIC akan mencatatnya dari pesan WhatsApp Anda.","Your registration was not recorded by the system (too many attempts). No problem – the coordinator will record it from your WhatsApp message."); err.hidden=false; st.remove(); return; }
        err.textContent=(res&&res.closed)?T("Maaf, pendaftaran ternyata sedang ditutup. Mohon abaikan pesan WhatsApp tadi.","Sorry, registration is currently closed. Please disregard the WhatsApp message."):
          T("Maaf, sesi berikut baru saja ditutup sehingga belum tercatat: ","Sorry, these sessions were just closed and could not be recorded: ")+full.map(function(k){var s=byKey(k);return s?popFmt(s.d,{weekday:"long",day:"numeric",month:"long"}):k;}).join(", ")+T(". PIC akan menghubungi Anda untuk pilihan sesi lain.",". The coordinator will contact you about other sessions.");
        err.hidden=false; st.remove();
      })
      .catch(function(){ st.innerHTML=T("Sistem sedang sibuk – tidak apa-apa, PIC akan mencatat pendaftaran Anda dari pesan WhatsApp.","The system is busy – no problem, the coordinator will record your registration from the WhatsApp message."); });
  });
}

/* image zoom */
var imodal=document.createElement('div'); imodal.className='vmodal'; imodal.hidden=true;
imodal.innerHTML='<div class="vbox" style="width:min(720px,100%)"><div class="vbar"><b>Pop Up Class</b><button type="button" class="vx" aria-label="Close">✕</button></div><img id="izimg" alt="" style="width:100%;max-height:80vh;object-fit:contain;border-radius:16px;background:#000"><video id="izvid" autoplay muted loop playsinline style="display:none;width:100%;max-height:80vh;object-fit:contain;border-radius:16px;background:#000"></video></div>';
document.body.appendChild(imodal);
document.addEventListener('click',function(e){ var z=e.target.closest('[data-zoom],[data-zoom-video]'); var zi=document.getElementById('izimg'), zv=document.getElementById('izvid');
  if(z){ if(z.dataset.zoomVideo){ zi.style.display='none'; zv.style.display='block'; zv.poster=z.dataset.still||''; var zsrc=z.dataset.zoomVideo; zv.innerHTML=(/\.mp4([?#]|$)/i.test(zsrc)?'<source src="'+esc(zsrc.replace(/\.mp4([?#].*)?$/i,".webm"))+'" type="video/webm">':'')+'<source src="'+esc(zsrc)+'">'; zv.load(); zv.muted=true; try{ zv.play(); }catch(x){} } else { zv.pause(); zv.innerHTML=''; zv.style.display='none'; zi.style.display='block'; zi.src=z.dataset.zoom; } imodal.hidden=false; return; }
  if(e.target===imodal||e.target.closest('.vmodal .vx')){ imodal.hidden=true; zv.pause(); } });
ORDER.forEach(function(k){ PAGES[k]=function(){
  var L=LEVELS(), x=L[k], im=FOTO[k], upper=(k==="smp"||k==="sma");
  var LL=phLayer(k);
  return '<section class="lv-hero pg'+(LL.has?' has-photo':'')+'" style="--lc:'+x.color+'">'+LL.html+'<span class="lv-big" aria-hidden="true">'+x.code+'</span><div class="wrap">'+
    '<div><nav class="crumb" aria-label="Breadcrumb"><a href="#beranda">'+T("Beranda","Home")+'</a> / <span>'+T("Jenjang","Levels")+'</span> / <span>'+x.name+'</span></nav>'+
    '<h1>'+riseWords(x.full)+'</h1><p class="lede">'+x.intro+'</p>'+
    '<div class="cta">'+wa(T("Tanya pendaftaran ","Enquire about ")+x.code,"btn-sun")+'<a class="btn btn-ghost" href="#kunjungan">'+T("Jadwalkan School Tour","Book a School Tour")+'</a></div></div>'+
    '<div class="facts-box"><div><span>'+T("Usia","Age")+'</span><b>'+x.age+'</b></div><div><span>'+T("Kelas","Grades")+'</span><b>'+x.classes+'</b></div><div><span>'+T("Kuota 2027/2028","Places 2027/2028")+'</span><b>'+x.quota+'</b></div>'+(upper?'<div><span>Program</span><b>'+T("Nasional / Petra Plus","National / Petra Plus")+'</b></div>':'<div><span>'+T("Bahasa","Languages")+'</span><b>ID · EN · 中文</b></div>')+'<div><span>'+T("SPP","Fees")+'</span><b>'+T("Tetap sampai lulus","Fixed until graduation")+'</b></div></div>'+
  '</div></section>'+
  subnav(ORDER.map(function(y){return [y,L[y].name,L[y].color];}),k)+
  '<section style="--lc:'+x.color+'"><div class="wrap stack">'+head(T("Fokus pembelajaran","Learning focus"),T("Apa yang anak pelajari di ","What children learn in ")+x.name)+
    '<div class="focus">'+x.focus.map(function(f){return '<article class="card reveal"><span class="ic">'+svg(f[0],24)+'</span><h3>'+f[1]+'</h3><p>'+f[2]+'</p></article>';}).join('')+'</div></div></section>'+
  (upper?sec('<a class="trackband reveal" href="#jalur-smp-sma"><span class="ic2">'+svg("layers",26)+'</span><span><b>'+T("Dua pilihan program: Nasional & Petra Plus","Two tracks: National & Petra Plus")+'</b><small>'+T("Lihat perbedaan kedua program untuk ","Compare both tracks for ")+x.name+'</small></span>'+I.arrow+'</a>',"padding-top:0"):'')+
  '<section style="--lc:'+x.color+';padding-top:0"><div class="wrap sub-grid">'+
    '<div class="card"><p class="eyebrow">Program</p><h3 style="font-size:1.5rem">'+T("Yang termasuk di jenjang ini","What’s included")+'</h3>'+checklist(x.program,x.color)+'</div>'+
    '<div class="card"><p class="eyebrow">'+T("Gambaran sehari","A typical day")+'</p><h3 style="font-size:1.5rem">'+T("Contoh jadwal harian","Sample daily schedule")+'</h3><div class="day">'+x.day.map(function(d){return '<div><b>'+d[0]+'</b><span>'+d[1]+'</span></div>';}).join('')+'</div><p class="muted" style="font-size:.84rem">'+T("Jadwal dapat berbeda per kelas.","Schedules vary by class.")+'</p></div>'+
  '</div></section>'+
  sec(ctaband(T("Tertarik dengan ","Interested in ")+x.full+" Petra Alpha?",T("Kuota ","Places: ")+x.quota+". "+T("Tanyakan biaya dan jadwal kunjungan lewat WhatsApp.","Ask about fees and visits on WhatsApp."))+
    '<div><p class="eyebrow" style="margin-bottom:16px">'+T("Jenjang lainnya","Other levels")+'</p><div class="levels" style="grid-template-columns:repeat(auto-fit,minmax(230px,1fr))">'+ORDER.filter(function(y){return y!==k;}).map(levelCard).join('')+'</div></div>',"padding-top:0");
};});

FORDER.forEach(function(k){ PAGES[k]=function(){
  var F=FACS()[k], FF=FACS();
  return ph({group:T("Fasilitas","Facilities"),title:F.title,icon:F.icon,color:F.color,lede:F.lede})+
  subnav(FASNAV(),k)+
  sec('<div class="bigfac">'+F.items.map(function(f){var p=(FOTO.fasilitas||{})[f[1]];return '<article class="fcard reveal"><div class="pic" style="--ffg:'+F.color+'">'+svg(f[0],72)+(p?'<img src="'+esc(p)+'" alt="'+esc(f[2])+'" loading="lazy">':'')+'</div><div class="txt"><h3>'+f[2]+'</h3><p>'+f[3]+'</p></div></article>';}).join('')+'</div>'+
    ctaband(T("Lihat fasilitasnya secara langsung","See our facilities in person"),T("Kami ajak keliling sekolah saat Anda berkunjung.","We’ll show you around when you visit.")));
};});

/* ---------- ROUTER ---------- */
var app=document.getElementById('app');
var LEGACY={harga:"biaya",promo:"biaya",pricelist:"biaya","price-list":"biaya",fees:"biaya",gelombang:"biaya",lowongan:"karier",career:"karier",careers:"karier",loker:"karier",jenjang:"beranda",fasilitas:"fas-belajar","ekskul-olahraga":"ekskul","ekskul-seni":"ekskul","ekskul-teknologi":"ekskul"};
/* ---------- ALAMAT HALAMAN (URL asli, bukan #) ----------
   /keamanan, /biaya, /artikel/judul-artikel … (English)   ·   /id/keamanan, /id/biaya … (Indonesia)
   Link lama berbentuk #biaya tetap berfungsi dan otomatis diubah ke alamat baru. */
var SITE_URL="https://petraalpha.sch.id";
function pathFor(page,lang){ lang=lang||LANG; var pre=lang==="id"?"/id/":"/";
  if(page==="artikel" && ART_SLUG) return pre+(artBaked(ART_SLUG)?"artikel/"+ART_SLUG:"artikel?a="+encodeURIComponent(ART_SLUG));
  return pre+(page==="beranda"?"":page); }
function keyOf(href){ /* "#biaya" | "/id/biaya" | "/artikel/x" → {page, slug} atau null */
  if(!href) return null; var h=href;
  if(h.charAt(0)==="#"){ h=h.slice(1); var km=h.match(/^(karier|lowongan|careers?)\/([A-Za-z0-9_-]+)$/); if(km) return {page:"karier",focus:km[2].toUpperCase()};
    var am=h.match(/^artikel\/([a-z0-9-]+)$/); if(am) return {page:"artikel",slug:am[1]};
    if(PAGES[h]) return {page:h}; if(LEGACY[h]) return {page:LEGACY[h]}; return null; }
  var u; try{ u=new URL(h, location.origin); }catch(e){ return null; } if(u.origin!==location.origin) return null;
  var parts=u.pathname.replace(/\.html$/,"").replace(/^\/+|\/+$/g,"").split("/"); if(parts[0]==="id") parts.shift(); if(parts[0]==="index") parts.shift();
  if(!parts.length||parts[0]==="") return {page:"beranda",lang:/^\/id(\/|$)/.test(u.pathname)?"id":null};
  if(parts[0]==="artikel"){ var q=u.searchParams.get("a"); return {page:"artikel",slug:parts[1]||q||""}; }
  if(parts.length===1 && (PAGES[parts[0]]||LEGACY[parts[0]])) return {page:PAGES[parts[0]]?parts[0]:LEGACY[parts[0]]};
  return null; }
function curKey(){ var k=null;
  if(location.hash && location.hash.length>1){ k=keyOf(location.hash); if(k){ var keepHash=!!k.focus; if(!keepHash){ ART_SLUG=k.slug||""; try{ history.replaceState(null,"",pathFor(k.page)); }catch(e){} } return k; } }
  k=keyOf(location.pathname+location.search); return k||{page:"beranda"}; }
function fixLinks(root){ (root||document).querySelectorAll('a[href^="#"]').forEach(function(a){ var k=keyOf(a.getAttribute("href")); if(!k||k.focus) return; var save=ART_SLUG; ART_SLUG=k.slug||""; a.setAttribute("href",pathFor(k.page)); ART_SLUG=save; }); }
function setMeta(page){
  var d=document, desc=(app.querySelector('.ph .lede, .lede, .hx-sub')||{}).textContent||"";
  if(page==="artikel"&&ART_SLUG){ var A=artFind(ART_SLUG); if(A) desc=artT(A.ringkas); }
  desc=desc.replace(/\s+/g," ").trim().slice(0,158);
  function meta(sel,attr,val){ var m=d.head.querySelector(sel); if(m) m.setAttribute(attr,val); }
  if(desc){ meta('meta[name="description"]',"content",desc); meta('meta[property="og:description"]',"content",desc); meta('meta[name="twitter:description"]',"content",desc); }
  meta('meta[property="og:title"]',"content",d.title); meta('meta[name="twitter:title"]',"content",d.title);
  var url=SITE_URL+pathFor(page); meta('link[rel="canonical"]',"href",url); meta('meta[property="og:url"]',"content",url);
  ["en","id","x-default"].forEach(function(l){ var el=d.head.querySelector('link[hreflang="'+l+'"]'); if(!el){ el=d.createElement("link"); el.rel="alternate"; el.setAttribute("hreflang",l); d.head.appendChild(el); } el.href=SITE_URL+pathFor(page,l==="id"?"id":"en"); });
  var ld=d.getElementById("ld-page"); if(!ld){ ld=d.createElement("script"); ld.type="application/ld+json"; ld.id="ld-page"; d.head.appendChild(ld); } ld.textContent=JSON.stringify(pageLd(page));
}
function pageLd(page){
  var url=SITE_URL+pathFor(page), crumbs=[{"@type":"ListItem","position":1,"name":T("Beranda","Home"),"item":SITE_URL+pathFor("beranda")}];
  var g=[]; if(page!=="beranda") crumbs.push({"@type":"ListItem","position":2,"name":(app.querySelector("h1")||{}).textContent||page,"item":url});
  g.push({"@type":"BreadcrumbList","itemListElement":crumbs});
  if(page==="faq"){ g.push({"@type":"FAQPage","mainEntity":FAQ().map(function(q){ return {"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}}; })}); }
  if(page==="artikel"&&ART_SLUG){ var A=artFind(ART_SLUG); if(A){
    g.push({"@type":"Article","headline":artT(A.judul),"description":artT(A.ringkas),"datePublished":A.tgl,"dateModified":A.ubah||A.tgl,"inLanguage":LANG==="en"?"en":"id","image":A.foto?SITE_URL+"/"+A.foto.replace(/^\//,""):SITE_URL+"/logo.png","mainEntityOfPage":url,"author":{"@type":"Organization","name":"Petra Alpha School","url":SITE_URL+"/"},"publisher":{"@type":"Organization","name":"Petra Alpha School","logo":{"@type":"ImageObject","url":SITE_URL+"/logo.png"}},"about":{"@type":"School","name":"Petra Alpha School","url":SITE_URL+"/"}});
    var F=artT(A.faq)||[]; if(F.length) g.push({"@type":"FAQPage","mainEntity":F.map(function(q){ return {"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}}; })}); } }
  return {"@context":"https://schema.org","@graph":g};
}
document.addEventListener("click",function(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
  var a=e.target.closest&&e.target.closest("a"); if(!a||a.target==="_blank"||a.hasAttribute("download")) return;
  var href=a.getAttribute("href")||""; if(!href||/^(mailto|tel|https?:\/\/(?!petraalpha))/i.test(href)) return;
  if(href.charAt(0)==="#" && href.length>1 && !keyOf(href)){ var t=document.getElementById(href.slice(1)); if(t){ e.preventDefault(); t.scrollIntoView({behavior:"smooth"}); } return; }
  if(href==="#"){ e.preventDefault(); return; }
  var k=keyOf(href); if(!k) return; e.preventDefault();
  if(k.lang && k.lang!==LANG){ LANG=k.lang; document.documentElement.lang=LANG; renderChrome(); }
  if(k.focus){ history.pushState(null,"",pathFor("karier")+"#karier/"+k.focus); route(); return; }
  ART_SLUG=k.page==="artikel"?(k.slug||""):""; history.pushState(null,"",pathFor(k.page)); route();
});
window.addEventListener("popstate",function(){ var pl=/^\/id(\/|$)/.test(location.pathname)?"id":"en"; if(pl!==LANG){ LANG=pl; document.documentElement.lang=LANG; renderChrome(); } route(); });
function route(keepScroll){
  var K=curKey(), page=K.page;
  if(K.focus){ page="karier"; KAR_FOCUS=K.focus; } else if(page==="karier") { if(keepScroll!==true) KAR_FOCUS=""; }
  ART_SLUG = page==="artikel" ? (K.slug||"") : "";
  if(page==="artikel" && ART_SLUG && !artFind(ART_SLUG) && ART_READY) ART_SLUG="";
  if(!PAGES[page]) page=LEGACY[page]||"beranda";
  if(page==="artikel" && ART_SLUG && !artFind(ART_SLUG) && !ART_READY && app.querySelector('.aprose')){ CUR_PAGE=page; return; } /* artikel terjadwal yang sudah dibuat halamannya: tampilkan versi statis sambil memuat */
  closeDD(); setDrawer(false);
  var y=window.scrollY;
  CUR_PAGE=page;
  app.innerHTML=PAGES[page]();
  var g=groupOf(page);
  document.querySelectorAll('#menu [data-g]').forEach(function(el){ var on=+el.dataset.g===g; el.classList.toggle('active',on); if(el.tagName==='A'){ if(on) el.setAttribute('aria-current','page'); else el.removeAttribute('aria-current'); } });
  var h=document.querySelector('#menu [data-home]'); if(h){ if(page==='beranda') h.setAttribute('aria-current','page'); else h.removeAttribute('aria-current'); }
  document.title = page==='beranda' ? T('Petra Alpha School | A Warm, Safe Place To Grow · Sekolah Kristen Nasional Plus Jakarta Barat','Petra Alpha School | A Warm, Safe Place To Grow · Christian National Plus School, West Jakarta') : (app.querySelector('h1')||{}).textContent.replace(/\s+/g,' ').trim() + ' · Petra Alpha School';
  fixLinks(document); setMeta(page);
  window.scrollTo(0, keepScroll===true ? y : 0);
  document.body.classList.add('overlay'); chromeH(); onScrollHdr(); heroStart();
  bindWa(); wire(); wirePopup(); wireKarier(); wireBiaya(); reveal(); if(window.homeMotion) homeMotion();
  if(keepScroll!==true && (page==='pop-up-class') && POP_READY) loadPopup();
}
function wire(){
  var form=document.getElementById('form');
  if(form) form.addEventListener('submit',function(e){
    e.preventDefault();
    var p=document.getElementById('f-parent').value.trim(), c=document.getElementById('f-child').value.trim(), err=document.getElementById('f-err');
    var ph0=((document.getElementById('f-phone')||{}).value||'').replace(/[^\d]/g,'');
    if(!p||!c||ph0.length<9){ err.hidden=false; return; } err.hidden=true;
    var lvl=(form.querySelector('input[name=lvl]:checked')||{}).value||'';
    var d=document.getElementById('f-date').value, t=document.getElementById('f-time').value, n=document.getElementById('f-note').value.trim();
    var vt=(form.querySelector('input[name=vtype]:checked')||{}).value||'', age=((document.getElementById('f-age')||{}).value||'').trim(), fav=((document.getElementById('f-fav')||{}).value||'').trim();
    var dateTxt=d? new Date(d+'T00:00').toLocaleDateString(LANG==="en"?'en-GB':'id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}) : T('fleksibel','flexible');
    var msg = LANG==="en"
      ? salam()+', '+WA_KUNJUNGAN.nama+'.\n\nI would like to book a '+vt+' at Petra Alpha School with the following details:\n\nParent’s name: '+p+'\nChild’s name: '+c+(age?' ('+age+')':'')+'\nLevel: '+lvl+(fav?'\nMy child loves: '+fav:'')+'\nPreferred visit: '+dateTxt+', '+t+(n?'\nQuestions: '+n:'')+'\n\nI look forward to your confirmation. Thank you.'
      : salam()+', '+WA_KUNJUNGAN.nama+'.\n\nSaya ingin menjadwalkan '+vt+' di Petra Alpha School dengan data sebagai berikut:\n\nNama orang tua: '+p+'\nNama anak: '+c+(age?' ('+age+')':'')+'\nJenjang: '+lvl+(fav?'\nHal favorit anak: '+fav:'')+'\nRencana kunjungan: '+dateTxt+', '+t+(n?'\nPertanyaan: '+n:'')+'\n\nMohon konfirmasinya. Terima kasih.';
    var ph=(document.getElementById('f-phone')||{value:''}).value.trim();
    var lead={kind:'school_visit', visitType:vt, name:p, phone:ph, childName:c, childAge:age, favorite:fav, level:lvl, visitDate:d, visitTime:t, message:n, lang:LANG, source:utmSrc()};
    try{ if(ARTIKEL_API && window.fetch) fetch(ARTIKEL_API,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify(lead)}).catch(function(){}); }catch(x){}  /* → Sheet "Data Kunjungan Website Petra" + email */
    petraLead({kind:'school_visit', visitType:vt, name:p, phone:ph, childName:c, childAge:age, favorite:fav, level:lvl, visitDate:d, visitTime:t, message:n, lang:LANG, source:utmSrc()}); track('generate_lead',{form:'school_tour',level:lvl,visit_type:vt});
    var go=document.getElementById('f-go'); go.href=waUrl(msg, WA_KUNJUNGAN.nomor || WA.nomor); go.hidden=false;
    try{ window.open(go.href,'_blank','noopener'); }catch(x){}
    go.focus();
  });
  var cb=document.getElementById('copy-addr');
  if(cb) cb.addEventListener('click',function(){
    var el=document.getElementById('alamat'), toast=document.getElementById('copy-toast');
    function sel(){ var r=document.createRange(); r.selectNodeContents(el); var s=getSelection(); s.removeAllRanges(); s.addRange(r); }
    try{ navigator.clipboard.writeText(el.innerText).then(function(){toast.hidden=false;setTimeout(function(){toast.hidden=true;},2200);},sel); }catch(x){ sel(); }
  });
}
function reveal(){
  if(!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.remove('pre'); io.unobserve(e.target);} });},{rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){ if(el.getBoundingClientRect().top>innerHeight){ var idx=Array.prototype.indexOf.call(el.parentNode.children,el); el.style.transitionDelay=(Math.min(idx,5)*70)+'ms'; el.classList.add('pre'); io.observe(el);} });
}

/* ===== homepage motion: progress bar, parallax, counters ===== */
(function(){
  var bar=document.createElement('div'); bar.id='sprog'; document.body.appendChild(bar);
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches, ticking=false;
  function frame(){ ticking=false; var h=document.documentElement.scrollHeight-innerHeight; bar.style.setProperty('--sp',h>0?(scrollY/h).toFixed(4):0);
    if(reduce) return; document.querySelectorAll('.pquote').forEach(function(q){ var r=q.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight) return; var c=(r.top+r.height/2-innerHeight/2)/innerHeight; q.querySelector('.pq-bg').style.setProperty('--py',(c*-90).toFixed(1)+'px'); }); }
  addEventListener('scroll',function(){ if(!ticking){ ticking=true; requestAnimationFrame(frame); } },{passive:true});
  addEventListener('resize',frame); window.homeMotion=function(){ frame();
    if(!('IntersectionObserver' in window)) return;
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(!e.isIntersecting) return; var el=e.target; io.unobserve(el);
      if(el.classList.contains('steps4')){ el.classList.add('drawn'); return; }
      var b=el, target=parseInt(b.dataset.count,10); if(reduce||isNaN(target)) return; var from=target>1000?target-60:0, t0=null;
      function step(ts){ if(!t0) t0=ts; var k=Math.min(1,(ts-t0)/1300), e2=1-Math.pow(1-k,3); b.textContent=Math.round(from+(target-from)*e2); if(k<1) requestAnimationFrame(step); }
      requestAnimationFrame(step); }); },{threshold:.4});
    document.querySelectorAll('.hx-stats b').forEach(function(b){ if(/^\d+$/.test(b.textContent.trim())){ b.dataset.count=b.textContent.trim(); io.observe(b); } });
    document.querySelectorAll('.steps4').forEach(function(x){ io.observe(x); });
  };
})();

/* ===== 3D dotted wave background (no library) ===== */
(function(){
  var mesh=document.createElement('div'); mesh.id='bgmesh'; mesh.setAttribute('aria-hidden','true');
  var cv=document.createElement('canvas'); cv.id='bg3d'; cv.setAttribute('aria-hidden','true');
  document.body.insertBefore(cv,document.body.firstChild); document.body.insertBefore(mesh,document.body.firstChild);
  var ctx=cv.getContext('2d'); if(!ctx) return;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches, small=Math.min(innerWidth,innerHeight)<600;
  var COLS=small?34:64, ROWS=small?24:34, W=0,H=0,DPR=1, t=0, last=0, mx=0, my=0, tmx=0, tmy=0, raf=0;
  var stops=[[255,181,71],[255,122,89],[193,101,245],[91,124,250]];
  function col(u){ u=Math.max(0,Math.min(1,u))*(stops.length-1); var i=Math.floor(u), f=u-i, a=stops[i], b=stops[Math.min(i+1,stops.length-1)]; return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]; }
  function isDark(){ var c=getComputedStyle(document.documentElement).getPropertyValue('--paper').trim(); var m=c.match(/^#([0-9a-f]{6})/i); if(!m) return false; var n=parseInt(m[1],16); return ((n>>16)+((n>>8)&255)+(n&255))/3<90; }
  function size(){ DPR=Math.min(window.devicePixelRatio||1,1.5); W=innerWidth; H=innerHeight; cv.width=W*DPR; cv.height=H*DPR; ctx.setTransform(DPR,0,0,DPR,0,0); }
  function draw(now){
    raf=requestAnimationFrame(draw);
    if(document.hidden) return;
    if(small && now-last<33) return;   // ~30fps on phones
    var dt=last?Math.min(50,now-last):16; last=now; if(!reduce) t+=dt*0.00042;
    mx+=(tmx-mx)*0.04; my+=(tmy-my)*0.04;
    var dark=isDark(), sc=window.scrollY||0;
    ctx.clearRect(0,0,W,H);
    var f=Math.min(W,H)*0.95, horizon=H*(small?0.36:0.38), camY=0.62+my*0.05, rot=t*0.6+mx*0.18+sc*0.00025, cr=Math.cos(rot*0.15), sr=Math.sin(rot*0.15);
    var spread=small?2.2:3.2;
    for(var r=0;r<ROWS;r++){
      var z0=0.25+r/(ROWS-1)*3.2;
      for(var c=0;c<COLS;c++){
        var x0=(c/(COLS-1)-0.5)*2*spread;
        var y=0.16*Math.sin(x0*1.6+t*2.2+sc*0.0012)+0.12*Math.cos(z0*2.1-t*1.7)+0.06*Math.sin((x0+z0)*3+t*3);
        var x=x0*cr-z0*sr*0.3, z=z0+x0*sr*0.3;
        var d=z+1.2; if(d<=0.1) continue;
        var px=W/2+x*f/d, py=horizon+(camY-y)*f/d*0.55;
        if(px<-10||px>W+10||py<-10||py>H+10) continue;
        var depth=1-(z0-0.25)/3.2, rad=Math.max(0.7,(small?2.2:2.6)*depth*1.15);
        var cc=col(c/(COLS-1)*0.85+0.15*Math.sin(t+r*0.1));
        var a=(dark?0.7:0.62)*(0.3+0.7*depth);
        ctx.fillStyle='rgba('+(cc[0]|0)+','+(cc[1]|0)+','+(cc[2]|0)+','+a.toFixed(3)+')';
        ctx.beginPath(); ctx.arc(px,py,rad,0,6.283); ctx.fill();
      }
    }
  }
  size(); addEventListener('resize',size);
  addEventListener('pointermove',function(e){ tmx=(e.clientX/W-0.5)*2; tmy=(e.clientY/H-0.5)*2; },{passive:true});
  if(reduce){ draw(16); cancelAnimationFrame(raf); } else raf=requestAnimationFrame(draw);
})();

/* ===== opening splash: hide after ~2.6s, once per visit ===== */
(function(){
  var sp=document.getElementById('splash'); if(!sp) return;
  if(document.documentElement.classList.contains('no-splash')){ sp.remove(); return; }
  try{ sessionStorage.setItem('petraSplash','1'); }catch(e){}
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches, start=Date.now(), done=false;
  function hide(){ if(done) return; done=true; sp.classList.add('out'); if(!reduce){ document.documentElement.classList.add('reveal-in'); setTimeout(function(){ document.documentElement.classList.remove('reveal-in'); },1700); }
    var v=document.querySelector('.hx-media'); if(v && v.tagName==='VIDEO'){ var skip=function(){ try{  }catch(e){} }; if(v.readyState>0) skip(); else v.addEventListener('loadedmetadata',skip,{once:true}); }
    setTimeout(function(){ sp.remove(); },1600); }
  var minT=reduce?600:2600;
  function ready(){ setTimeout(hide,Math.max(0,minT-(Date.now()-start))); }
  if(document.readyState==='complete') ready(); else addEventListener('load',ready);
  setTimeout(hide,4200);
  sp.addEventListener('click',hide);
})();
window.addEventListener('hashchange',function(){ if(keyOf(location.hash)) route(); });
if(IS_ROOT && LANG==='id' && !location.hash){ try{ history.replaceState(null,'','/id/'); }catch(e){} }
document.documentElement.lang = LANG;
renderChrome();
route();
loadSheet();
loadArtikel();
loadPopup();
setTimeout(function(){ loadBiaya(); },1200);

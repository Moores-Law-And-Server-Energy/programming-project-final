const navBtns = document.querySelectorAll(".nav-btn");
const cards = document.querySelectorAll(".card");

navBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    navBtns.forEach((b) => b.classList.remove("active"));
    cards.forEach((c) => c.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.sec)?.classList.add("active");
  });
});

// محاكي مؤشر الطاقة النسبي لكل عملية حسب الجيل (قيم توضيحية)
const GEN_DATA = {
  tubes: {
    pct: 100,
    note: "مرجع توضيحي مرتفع جداً: الصمامات المفرغة كانت تستهلك طاقة كبيرة لتسخين الفتائل مقارنة بسرعة الحساب المحدودة."
  },
  transistor: {
    pct: 42,
    note: "انخفاض كبير: الترانزستور ألغى تسخين الفتيلة المستمر فهبطت الطاقة لكل عملية بوضوح وزادت الاعتمادية."
  },
  ic: {
    pct: 16,
    note: "دمج المكونات على رقاقة سيليكون واحدة قلل طول المسارات والسعات الطفيلية فخفض فاقد الطاقة."
  },
  micro: {
    pct: 4,
    note: "الأقل تاريخياً في هذه المحاكاة التوضيحية؛ لكن إجمالي طاقة الخوادم يظل تحدياً بسبب التوسع الهائل والتبريد."
  }
};

const genSelect = document.getElementById("genSelect");
const meterValue = document.getElementById("meterValue");
const meterFill = document.getElementById("meterFill");
const meterNote = document.getElementById("meterNote");

function updateMeter() {
  const item = GEN_DATA[genSelect.value] || GEN_DATA.micro;
  meterValue.textContent = `${item.pct}%`;
  meterFill.style.width = `${item.pct}%`;
  meterNote.textContent = item.note;
}

genSelect.addEventListener("change", updateMeter);
updateMeter();

// استطلاع رأي محلي محفوظ في المتصفح
const pollForm = document.getElementById("pollForm");
const pollSummary = document.getElementById("pollSummary");
const POLL_KEY = "pbl_q1_moore_poll_v2";

function loadPoll() {
  const data = JSON.parse(
    localStorage.getItem(POLL_KEY) ||
      '{"كفاءة الطاقة":0,"معمارية متخصصة":0,"تبريد وتوزيع":0}'
  );
  pollSummary.textContent = `النتائج المسجلة على هذا الجهاز — كفاءة الطاقة: (${data["كفاءة الطاقة"]}) • معمارية متخصصة: (${data["معمارية متخصصة"]}) • تبريد وتوزيع: (${data["تبريد وتوزيع"]})`;
}

pollForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const choice = new FormData(pollForm).get("vote") || "كفاءة الطاقة";
  const data = JSON.parse(
    localStorage.getItem(POLL_KEY) ||
      '{"كفاءة الطاقة":0,"معمارية متخصصة":0,"تبريد وتوزيع":0}'
  );
  data[choice] = (data[choice] || 0) + 1;
  localStorage.setItem(POLL_KEY, JSON.stringify(data));
  loadPoll();
});

loadPoll();
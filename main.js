// =============================
//        Slider Function
// =============================
const slides = document.getElementById('slides');
const slideItems = document.querySelectorAll('.slide');
const prev = document.getElementById('prev');
const next = document.getElementById('next');

let currentIndex = 0;

function showSlide(index) {
  if(index < 0) index = slideItems.length - 1;
  if(index >= slideItems.length) index = 0;
  currentIndex = index;
  slides.style.transform = `translateX(-${index * 100}%)`;
}

prev.addEventListener('click', () => showSlide(currentIndex - 1));
next.addEventListener('click', () => showSlide(currentIndex + 1));

setInterval(() => showSlide(currentIndex + 1), 5000); // سلايدر تلقائي كل 5 ثواني

// =============================
//       Modal Function
// =============================
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');

function openDetails(title, description) {
  modalTitle.textContent = title;
  modalBody.textContent = description;
  modal.style.display = 'flex';
}

function closeModal() {
  modal.style.display = 'none';
}

// =============================
//      Booking from Modal
// =============================
function bookFromModal() {
  const modelField = document.getElementById('model');
  modelField.value = modalTitle.textContent;
  closeModal();
  window.scrollTo({ top: document.getElementById('contact').offsetTop - 50, behavior: 'smooth' });
}

// =============================
//      Fill Form from Button
// =============================
function fillForm(model) {
  const modelField = document.getElementById('model');
  modelField.value = model;
  window.scrollTo({ top: document.getElementById('contact').offsetTop - 50, behavior: 'smooth' });
}

// =============================
//      Handle Form Submit
// =============================
const bookingForm = document.getElementById('bookingForm');
const formStatus = document.getElementById('formStatus');

bookingForm.addEventListener('submit', function(e) {
  e.preventDefault();
  formStatus.textContent = "تم إرسال الحجز بنجاح! سنتواصل معك قريبًا.";
  formStatus.style.color = 'gold';
  bookingForm.reset();
});

// =============================
//       Open Catalog PDF
// =============================
const openCatalog = document.getElementById('openCatalog');
openCatalog.addEventListener('click', () => {
  window.open('files/catalog.pdf', '_blank');
});

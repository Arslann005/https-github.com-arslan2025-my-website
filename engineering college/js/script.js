// Текущий год в футере
document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });
  
  // === Контактная форма ===
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();
      const antispam = document.getElementById("antispam").value.trim();
      const msg = document.getElementById("contactMsg");
  
      if (!name || !email || !subject || !message) {
        msg.textContent = "Пожалуйста, заполните все обязательные поля.";
        msg.className = "text-danger";
        return;
      }
  
      if (antispam !== "5") {
        msg.textContent = "Антиспам проверка не пройдена.";
        msg.className = "text-danger";
        return;
      }
  
      msg.textContent = "Сообщение успешно отправлено!";
      msg.className = "text-success";
      contactForm.reset();
    });
  }
  
  // === Регистрационная форма ===
  const regForm = document.getElementById("regForm");
  if (regForm) {
    regForm.addEventListener("submit", (e) => {
      e.preventDefault();
      e.stopPropagation();
  
      const password = document.getElementById("password");
      const confirmPassword = document.getElementById("confirmPassword");
      const msg = document.getElementById("regMsg");
  
      // Проверка паролей
      if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity("Пароли не совпадают");
      } else {
        confirmPassword.setCustomValidity("");
      }
  
      if (!regForm.checkValidity()) {
        regForm.classList.add("was-validated");
        msg.textContent = "Проверьте правильность заполнения формы.";
        msg.className = "text-danger";
        return;
      }
  
      msg.textContent = "Регистрация успешно отправлена!";
      msg.className = "text-success";
      regForm.reset();
      regForm.classList.remove("was-validated");
    });
  }
  
  // === Кнопка "вверх" ===
  const toTopBtn = document.createElement("button");
  toTopBtn.id = "toTop";
  toTopBtn.className = "btn btn-primary";
  toTopBtn.textContent = "▲";
  document.body.appendChild(toTopBtn);
  
  window.addEventListener("scroll", () => {
    toTopBtn.style.display = window.scrollY > 200 ? "block" : "none";
  });
  
  toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  const fields = [
    document.getElementById("nome"),
    document.getElementById("email"),
    document.getElementById("tipo_projeto"),
    document.getElementById("mensagem"),
  ].filter(Boolean);

  contactForm.noValidate = true;

  const validateField = (field) => {
    let message = "";

    if (field.required && !field.value.trim()) {
      message = "Este campo es obligatorio.";
    } else if (field.type === "email" && !field.validity.valid) {
      message = "Introduce un correo electrónico válido.";
    }

    const errorElement = document.getElementById(`${field.id}-error`);
    if (errorElement) {
      errorElement.textContent = message;
    }

    field.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  };

  contactForm.addEventListener("submit", (event) => {
    let firstInvalidField = null;

    fields.forEach((field) => {
      if (!validateField(field) && !firstInvalidField) {
        firstInvalidField = field;
      }
    });

    if (firstInvalidField) {
      event.preventDefault();
      firstInvalidField.focus();
    }
  });

  fields.forEach((field) => {
    field.addEventListener("input", () => validateField(field));
    field.addEventListener("change", () => validateField(field));
  });
}

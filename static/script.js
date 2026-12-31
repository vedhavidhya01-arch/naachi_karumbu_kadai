const quantityInput = document.getElementById("quantity");
document.getElementById("minus").addEventListener("click", () => {
  quantityInput.value = Math.max(1, Number(quantityInput.value || 1) - 1);
});
document.getElementById("plus").addEventListener("click", () => {
  quantityInput.value = Math.max(1, Number(quantityInput.value || 1) + 1);
});
quantityInput.addEventListener("change", () => {
  quantityInput.value = Math.max(1, Number(quantityInput.value || 1));
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});
document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("navLinks").classList.remove("open"));
});

document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get("name").trim();
  const phone = form.get("phone").trim();
  const quantity = Math.max(1, Number(form.get("quantity")));
  const address = form.get("address").trim();
  const notes = form.get("notes").trim();
  const message = `வணக்கம் நாச்சி கரும்புக் கடை!%0A%0Aஆர்டர் விவரங்கள்:%0Aபெயர்: ${encodeURIComponent(name)}%0Aமொபைல்: ${encodeURIComponent(phone)}%0Aகரும்பு எண்ணிக்கை: ${quantity}%0Aமுகவரி: ${encodeURIComponent(address)}%0Aகுறிப்புகள்: ${encodeURIComponent(notes || "இல்லை")}`;
  // Replace the number below with the shop's WhatsApp number, including country code.
  const shopWhatsAppNumber = "918903293283";
  if (shopWhatsAppNumber.includes("X")) {
    document.getElementById("formMessage").textContent = "WhatsApp எண்ணை அமைக்க script.js-ல் shopWhatsAppNumber மதிப்பை மாற்றவும். உங்கள் ஆர்டர் விவரங்கள் தயார்.";
    return;
  }
  window.open(`https://wa.me/${shopWhatsAppNumber}?text=${message}`, "_blank", "noopener");
});
// WhatsApp Order Button
// Direct WhatsApp Chat
document.addEventListener("DOMContentLoaded", function () {

    const whatsappButton = document.querySelector(".whatsapp-btn");

    if (whatsappButton) {
        whatsappButton.addEventListener("click", function (event) {
            event.preventDefault();

            const phoneNumber = "918903293283";
            const message = "வணக்கம்! நாச்சி கரும்புக் கடையில் கரும்பு ஆர்டர் செய்ய வேண்டும்.";

            const whatsappURL = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

            window.location.href = whatsappURL;
        });
    }

});
document.addEventListener("DOMContentLoaded", function () {
    const logo = document.querySelector(".brand");

    if (logo) {
        logo.addEventListener("click", function () {
            logo.classList.toggle("logo-clicked");
        });
    }
});

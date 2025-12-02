
document.getElementById("denunciaForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const nome = encodeURIComponent(document.getElementById("from_name").value);
  const telefone = encodeURIComponent(document.getElementById("phone").value);
  const email = encodeURIComponent(document.getElementById("reply_to").value);
  const mensagem = encodeURIComponent(document.getElementById("message").value);

  const texto = `🏠 *Nova denúncia*%0A
Nome: ${nome}%0A
Telefone: ${telefone}%0A
E-mail: ${email}%0A
Mensagem: ${mensagem}`;

  // Substitua +55DDDSEUNUMERO pelo seu WhatsApp
  const url = `https://wa.me/559884184009?text=${texto}`;

  window.open(url, "_blank");
  alert("Denúncia enviada com sucesso!");
    this.reset();
});

let currentSlide = 0;
const slides = document.querySelectorAll(".hero-slides .slide");

function changeSlide() {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
}

setInterval(changeSlide, 4500); // troca a cada 4.5s
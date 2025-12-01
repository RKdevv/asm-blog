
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
  const url = `https://wa.me/5598970188273?text=${texto}`;

  window.open(url, "_blank");
  alert("Denúncia enviada com sucesso!");
    this.reset();
});
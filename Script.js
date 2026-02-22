function comprar(){
  window.open("https://seulink.com", "_blank");
}

function salvarEmail(){
  const emailInput = document.getElementById("email");
  const email = emailInput.value;

  if(email === ""){
    alert("Digite um email válido");
    return;
  }

  fetch("https://sua-api.com/salvar-email", {
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({email:email})
  })
  .then(res => res.json())
  .then(data => {
    alert("Email salvo com sucesso!");
    emailInput.value = "";
  })
  .catch(err => {
    alert("Erro ao salvar email (API não encontrada)");
  });
}

// NOVA INTERAÇÃO: Validação visual em tempo real
document.getElementById("email").addEventListener("input", function() {
  const email = this.value;
  // Se o email tiver @ e um ponto, a borda fica verde
  if (email.includes("@") && email.includes(".")) {
    this.style.border = "2px solid #22c55e";
  } else if (email === "") {
    this.style.border = "none";
  } else {
    this.style.border = "2px solid #ef4444"; // Vermelho enquanto estiver incompleto
  }
});

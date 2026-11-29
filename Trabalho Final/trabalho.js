function enviarFormulario() {
    let nome = document.getElementById("nome").value;

    document.getElementById("mensagem-formulario").textContent = "Formulário enviado com sucesso, " + nome + "! Muito obrigado!";
}
function limparFormulario() {
    document.getElementById("form-contato").reset();

    document.getElementById("mensagem-formulario").textContent = "";
}
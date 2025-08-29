const campo = document.getElementById("campo");

campo.addEventListener("change", function() {
    document.getElementById("saida").textContent = "voce digitou: " + campo.value;
});
function saudar(nome) {
    alert("Olá, "+ nome + "!");
}
document.getElementById("btn").addEventListener("click", ()=>{
});
function mudarTexto() {
    const msg = document.getElementById("mensagem");
    msg.textContent = "Texto alterado dinamicamente!";
    msg.style.color = "blue";
    msg.style.fontWeight = "bold";
}
const texto = document.getElementById("texto");

texto.addEventListener("mouseover", ()=> {
    texto.classList.add("destaque");
});

texto.addEventListener("mouseout", () => {
    texto.classList.remove("destaque");
});
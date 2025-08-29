const campo = document.getElementById("campo");

campo.addEventListener("change", function() {
    document.getElementById("saida").textContent = "voce digitou: " + campo.value;
});

document.getElementById("btn").addEventListener("click", ()=>{
});

function mudarTexto() {
    const msg = document.getElementById("mensagem");
    msg.textContent = "Texto alterado dinamicamente!";
    msg.style.color = "blue";
    msg.style.fontWeight = "bold";
}
document.getElementById("adicionar").addEventListener("click", () => {
    const novoitem = document.createElement("li");
    novoitem.textContent = "item adicionado dinamicamente!";
    document.getElementById("lista").appendChild(novoitem);
});

function somar(a, b) {
    return a + b;
}

function calcular() {
    const n1 = parseFloat(document.getElementById("num1").value);
    const n2 = parseFloat(document.getElementById("num2").value);
    const resultado = somar(n1, n2);
    document.getElementById("resultado").textContent = "resultado: " + resultado;
}





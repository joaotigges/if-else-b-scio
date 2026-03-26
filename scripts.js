function calcularMedia() {
    let n1 = Number(document.getElementById("nota1").value);
    let n2 = Number(document.getElementById("nota2").value);
    let n3 = Number(document.getElementById("nota3").value);

    let media = (n1 + n2 + n3) / 3;
    let mensagem;

    if (media >= 7) {
        mensagem = "Aprovado";
    } else {
        mensagem = "Reprovado";
    }

    document.getElementById("resultado").innerText =
        "Média: " + media.toFixed(2) + " - " + mensagem;
}
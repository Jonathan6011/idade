function calcular() {
    const idadeInput = document.getElementById("idade");
    const idade = parseFloat(idadeInput.value);
    const res = document.getElementById("res");

    if (isNaN(idade) || idade <= 0) {
        res.innerHTML = "Sabe digitar a idade  não?";
        return;
    }

    if (idade <= 8) {
        res.innerHTML = "Você é uma criança.";
    } else if (idade <= 17) {
        res.innerHTML = "Você é um adolescente.";
    } else if (idade <= 60) {
        res.innerHTML = "Você é um adulto.";
    } else {
        res.innerHTML = "Você é um idoso.";
    }
}

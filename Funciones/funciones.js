function saludar() {
    let texto = document.getElementById('miInput').value;
    document.getElementById('resultado').innerText = texto;
    document.getElementById('miInput').value = "";

    if (texto == "") {
    }

    document.getElementById('boton').style.background = "#3dd";
    document.getElementById('boton').innerText = "Funciono";
}

function calcular() {
    let numero1 = document.getElementById('n1').value;
    let numero2 = document.getElementById('n2').value;
    let operacion = document.getElementById('operacion').value;

    if (operacion == "sumar") {
        document.getElementById('resultadoCalculadora').innerText = parseFloat(numero1) + parseFloat(numero2);
    } else if (operacion == "Restar") {
        document.getElementById('resultadoCalculadora').innerText = parseFloat(numero1) - parseFloat(numero2);
    } else if (operacion == "multiplicar") {
        document.getElementById('resultadoCalculadora').innerText = parseFloat(numero1) * parseFloat(numero2);
    } else if (operacion == "Dividir") {
        document.getElementById('resultadoCalculadora').innerText = parseFloat(numero1) / parseFloat(numero2);
    }
}

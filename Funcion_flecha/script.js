document.getElementById('miBoton').addEventListener("click", ()=>{
    let nombre= document.getElementById('miInput').value;
    let Resultado = document.getElementById('miBoton').value;

    if (nombre ==""){
        document.getElementById('resultado').innerText = "Ingrese su nombre"
        document.getElementById('miInput').style.background = "red";
    }
    else{
        document.getElementById('resultado').innerText = "¡Hola!,"+ nombre
        document.getElementById('miInput').value = ""
        document.getElementById('miInput').style.background = "";
    }
})

document.getElementById('botonSumar').addEventListener("click", () => {
    let n1 = document.getElementById('n1');
    let n2 = document.getElementById('n2');
    let resultado = document.getElementById('resultadoSuma');

    let numero1 = parseFloat(n1.value);
    let numero2 = parseFloat(n2.value);

    if (isNaN(numero1) || isNaN(numero2)) {
        resultado.innerText = "❌ Ingrese ambos números";
        n1.style.background = "red";
        n2.style.background = "red";
    } else {
        let suma = numero1 + numero2;
        resultado.innerText = "Resultado: " + suma;
    }
});



document.getElementById('botonCompra').addEventListener("click", ()=>{
    let producto=document.getElementById('producto').value;
    let cantidad=parseInt(document.getElementById('cantidad').value);
    let precio=parseFloat(document.getElementById('precio').value);

    if(producto=="" || isNaN(cantidad)|| isNaN(precio)){
        document.getElementById('resultado_Compra').value=" ❌Llene todos los campos";
        document.getElementById('resultado_Compra').style.background="red"
    }
    else{
        if(cantidad<1){
            document.getElementById('resultado_Compra').value=" ❌La cantida no puede ser cero";
            document.getElementById('resultado_Compra').style.background="red" 
        }
        else if(precio<1){
            document.getElementById('resultado_Compra').value=" ❌La cantida no puede ser cero";
            document.getElementById('resultado_Compra').style.background="red" 
        }
        else{
            document.getElementById('resultado_Compra').value=(cantidad*precio).toLocaleString();
        }
    }
});
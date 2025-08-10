//crear flecha const nombre_funcion=() =>{}


    const calcular = () =>{
        //declarar variables
        let cantidad=parseInt(document.getElementById('cantidad').value);
        let precio=parseFloat(document.getElementById('precio').value);
        let producto=document.getElementById('producto').value;

        //Validaciones
        if(isNaN(cantidad) || isNaN(precio) || producto==""){
            alert("Llene todos los campos");
        }

        else{
            //crear variables de calculo
            let subtotal =(cantidad*precio);
            let iva =subtotal*0.19;
            let total=(subtotal+iva).toLocaleString();
            
            document.getElementById('iva').value=iva.toLocaleString();
            document.getElementById('total').value=total;
        }
    }


    //se usa callback
    document.getElementById('calcular').addEventListener("click", calcular);

 const calcularEdad = () => {
    let anoNacimiento = parseInt(document.getElementById('ano').value);
    let resultado = document.getElementById('resultadoEdad');

    if (isNaN(anoNacimiento)) {
        resultado.innerText = "❌ Ingrese un año válido";
        document.getElementById('ano').style.background = "red";
    } else {
        let fechaActual = new Date();
        let anioActual = fechaActual.getFullYear();
        let edad = anioActual - anoNacimiento;

        resultado.innerText = "Edad: " + edad + " años";
        document.getElementById('ano').style.background = "";
    }
};
document.getElementById('edad').addEventListener("click", calcularEdad);



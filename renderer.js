const btnMostrar = document.getElementById('calcular');
const btnCerrar = document.getElementById('btnCerrar');

const popup = document.getElementById('popup');
const datos = document.getElementById('datos');
const resultado = document.getElementById('resultado');

btnMostrar.addEventListener('click', function(){
    const nota1 = parseFloat(document.getElementById('nota1').value);
    const nota2 = parseFloat(document.getElementById('nota2').value);
    const nota3 = parseFloat(document.getElementById('nota3').value);

    const promedio = (nota1 + nota2 + nota3) / 3;

    if (promedio >= 70) {
        datos.textContent = "Aprobado";
    } else {
        datos.textContent = "Reprobado";
    }

    resultado.textContent = promedio.toFixed(2);

    popup.classList.remove('oculto');
});

btnCerrar.addEventListener('click', function(){
    popup.classList.add('oculto');
});
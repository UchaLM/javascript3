const btnMostrar = document.querySelector('#btnMostrar')
const salida = document.querySelector('#salida')

function ejecutarEjercicios() {
  let nombre = "Lucio"
  let num1 = 10
  let num2 = 5
  let esEstudiante = true
  let colorFavorito = "Azul"

  let suma = num1 + num2

  let antes = colorFavorito
  colorFavorito = "Rojo"
  let despues = colorFavorito

  let tipos = `
  typeof nombre: ${typeof nombre}
  typeof num1: ${typeof num1}
  typeof esEstudiante: ${typeof esEstudiante}
  typeof colorFavorito: ${typeof colorFavorito}
  `

  let texto = `
  Nombre: ${nombre}
  Suma (${num1} + ${num2}): ${suma}
  Valor booleano: ${esEstudiante}
  Color antes: ${antes}
  Color después: ${despues}
  ${tipos}
  `

  salida.textContent = texto
  console.log(texto)
}

btnMostrar.addEventListener('click', ejecutarEjercicios)

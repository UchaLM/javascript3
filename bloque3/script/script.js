const btnEjecutar = document.querySelector('#btnEjecutar')
const salida = document.querySelector('#salida')

function ejecutarBloque3() {
  let texto = ""

  function saludar() {
    return "Hola, mundo"
  }

  function suma(a, b) {
    return a + b
  }

  function saludoPersonalizado(nombre) {
    return `Hola, ${nombre}`
  }

  const saludarFlecha = () => "Hola, mundo (función flecha)"
  const sumaFlecha = (a, b) => a + b
  const saludoFlecha = nombre => `Hola, ${nombre} (flecha)`

  texto += saludar() + "\n"
  texto += `Suma(5, 3): ${suma(5, 3)}\n`
  texto += saludoPersonalizado("lucas") + "\n"
  texto += saludarFlecha() + "\n"
  texto += `Suma flecha(10, 4): ${sumaFlecha(10, 4)}\n`
  texto += saludoFlecha("erik")

  salida.textContent = texto
  console.log(texto)
}

btnEjecutar.addEventListener('click', ejecutarBloque3)

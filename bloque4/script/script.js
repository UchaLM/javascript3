const btnEjecutar = document.querySelector('#btnEjecutar')
const salida = document.querySelector('#salida')

function ejecutarBloque4() {
  let texto = ""

  const frutas = ["Manzana", "Banana", "Pera", "Naranja", "Kiwi"]
  console.log(frutas)
  texto += `Frutas: ${frutas.join(", ")}\n`

  texto += "Listado de frutas:\n"
  for (let i = 0; i < frutas.length; i++) {
    texto += `- ${frutas[i]}\n`
  }

  const numeros = [3, 7, 2, 9, 4]
  let suma = 0
  for (let i = 0; i < numeros.length; i++) {
    suma += numeros[i]
  }
  texto += `\nSuma total de [${numeros.join(", ")}]: ${suma}\n`

  const numero = Number(prompt("Ingrese un número para su tabla de multiplicar:"))
  texto += `\nTabla del ${numero}:\n`
  for (let i = 1; i <= 10; i++) {
    texto += `${numero} x ${i} = ${numero * i}\n`
  }

  texto += "\nContar del 1 al 10:\n"
  let contador = 1
  while (contador <= 10) {
    texto += contador + " "
    contador++
  }

  salida.textContent = texto
  console.log(texto)
}

btnEjecutar.addEventListener('click', ejecutarBloque4)

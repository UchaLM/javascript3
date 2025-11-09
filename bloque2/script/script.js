const btnEjecutar = document.querySelector('#btnEjecutar')
const salida = document.querySelector('#salida')

function ejecutarBloque2() {
  let texto = ""

  let num1 = Number(prompt("Ingrese el primer número:"))
  let num2 = Number(prompt("Ingrese el segundo número:"))
  if (num1 > num2) texto += `El mayor es: ${num1}\n`
  else if (num2 > num1) texto += `El mayor es: ${num2}\n`
  else texto += "Son iguales\n"

  let edad = Number(prompt("Ingrese su edad:"))
  if (edad >= 18) texto += "Eres mayor de edad\n"
  else texto += "Eres menor de edad\n"

  let dia = prompt("Ingrese un día de la semana:").toLowerCase()
  if (dia === "sábado" || dia === "sabado" || dia === "domingo")
    texto += "Es fin de semana\n"
  else
    texto += "Es día laboral\n"

  let a = Number(prompt("Ingrese el primer número de la calculadora:"))
  let b = Number(prompt("Ingrese el segundo número de la calculadora:"))
  let operador = prompt("Ingrese el operador (+, -, *, /):")
  let resultado

  if (operador === "+") resultado = a + b
  else if (operador === "-") resultado = a - b
  else if (operador === "*") resultado = a * b
  else if (operador === "/") resultado = b !== 0 ? a / b : "Error: división por cero"
  else resultado = "Operador no válido"

  texto += `Resultado de la calculadora: ${resultado}`

  salida.textContent = texto
  console.log(texto)
}

btnEjecutar.addEventListener('click', ejecutarBloque2)

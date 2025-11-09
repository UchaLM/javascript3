const btnEjecutar = document.querySelector('#btnEjecutar')
const salida = document.querySelector('#salida')

function ejecutarBloque5() {
  let texto = ""

  const persona = {
    nombre: "lucio",
    edad: 18,
    ciudad: "cacaleuche"
  }

  texto += `Objeto persona:\n${JSON.stringify(persona, null, 2)}\n\n`
  console.log(persona)

  texto += `Nombre: ${persona.nombre}\nEdad: ${persona.edad}\nCiudad: ${persona.ciudad}\n\n`

  const personas = [
    { nombre: "lucas", edad: 17, ciudad: "verga maipu" },
    { nombre: "leira", edad: 17, ciudad: "caca 30" },
    { nombre: "erik", edad: 18, ciudad: "verga maipu" }
  ]

  texto += "Nombres de las personas:\n"
  for (let i = 0; i < personas.length; i++) {
    texto += `- ${personas[i].nombre}\n`
  }

  function presentarPersona(obj) {
    return `Hola, soy ${obj.nombre} y tengo ${obj.edad} años.`
  }

  texto += "\nPresentaciones:\n"
  for (let i = 0; i < personas.length; i++) {
    texto += presentarPersona(personas[i]) + "\n"
  }

  salida.textContent = texto
  console.log(texto)
}

btnEjecutar.addEventListener('click', ejecutarBloque5)

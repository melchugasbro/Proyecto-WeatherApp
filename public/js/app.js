const form = document.querySelector('#form-clima')
const input = document.querySelector('#ubicacion')
const mensaje1 = document.querySelector('#mensaje-1')
const mensaje2 = document.querySelector('#mensaje-2')

form.addEventListener('submit', async (e) => {
  e.preventDefault()

  const ubicacion = input.value.trim()
  mensaje1.textContent = 'Cargando...'
  mensaje1.className = ''
  mensaje2.textContent = ''

  try {
    
    const response = await fetch(`/weather?address=${encodeURIComponent(ubicacion)}`)
    const data = await response.json()

    if (data.error) {
      mensaje1.textContent = data.error
      mensaje1.className = 'error'
    } else {
      mensaje1.textContent = data.location
      mensaje2.textContent = data.forecast
    }
  } catch (error) {
    mensaje1.textContent = 'No se pudo conectar con el servidor.'
    mensaje1.className = 'error'
  }
})
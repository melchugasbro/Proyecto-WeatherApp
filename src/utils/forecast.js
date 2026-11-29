
const BASE_URL = process.env.WEATHERSTACK_URL || 'https://api.apilayer.net/weatherstack/current'

const crearError = (mensaje, status) => {
  const error = new Error(mensaje)
  error.status = status
  return error
}

const arreglarTexto = (texto = '') => {
  if (!/[ÃÂ]/.test(texto)) return texto.trim()
  const reparado = Buffer.from(texto, 'latin1').toString('utf8')
  return (reparado.includes('\uFFFD') ? texto : reparado).trim()
}

const forecast = async (address) => {
  const apiKey = process.env.WEATHERSTACK_KEY
  if (!apiKey) {
    throw crearError('Falta configurar la API key de Weatherstack en el servidor.', 500)
  }

  const url = `${BASE_URL}?access_key=${apiKey}&query=${encodeURIComponent(address)}&units=m`

  let response
  try {
    response = await fetch(url, { signal: AbortSignal.timeout(8000) })
  } catch (e) {
    
    throw crearError('No se pudo conectar con el servicio del clima. Intenta de nuevo.', 503)
  }


  if (response.status === 401 || response.status === 403) {
    throw crearError('La API key de Weatherstack no es válida.', 500)
  }

  let body
  try {
    body = await response.json()
  } catch (e) {
    throw crearError('El servicio del clima devolvió una respuesta inesperada.', 502)
  }

  
  if (body.error) {
    if (body.error.code === 615) {
      throw crearError('No se encontró la dirección. Revisa que esté bien escrita.', 404)
    }
    if (body.error.code === 101) {
      throw crearError('La API key de Weatherstack no es válida.', 500)
    }
    if (body.error.code === 104 || body.error.code === 429) {
      throw crearError('Se agotaron las consultas gratuitas de este mes.', 429)
    }
    throw crearError(body.error.info || 'El servicio del clima devolvió un error.', 502)
  }

  const { location, current } = body
  const lugar = [location.name, location.region, location.country]
    .map(arreglarTexto)
    .filter(Boolean)
    .join(', ')
  const descripcion = current.weather_descriptions.map(arreglarTexto).join(', ')

  return {
    location: lugar,
    localtime: location.localtime,
    description: descripcion,
    
    icon: (current.weather_icons[0] || '').replace(/^http:/, 'https:'),
    temperature: current.temperature,
    feelslike: current.feelslike,
    humidity: current.humidity,
    wind: current.wind_speed,
    forecast: `${descripcion}. Temperatura actual: ${current.temperature} grados. Sensación térmica: ${current.feelslike} grados. Humedad: ${current.humidity}%.`
  }
}

module.exports = forecast

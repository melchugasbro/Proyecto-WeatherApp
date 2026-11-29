require('dotenv').config()
const path = require('path')
const express = require('express')
const hbs = require('hbs')
const forecast = require('./utils/forecast')

const app = express()
const port = process.env.PORT || 3000


const AUTOR = 'Juan Melchor'


const publicDir = path.join(__dirname, '../public')
const viewsPath = path.join(__dirname, '../templates/views')
const partialsPath = path.join(__dirname, '../templates/partials')


app.set('view engine', 'hbs')
app.set('views', viewsPath)
hbs.registerPartials(partialsPath)


app.use(express.static(publicDir))


app.get('', (req, res) => {
  res.render('index', { title: 'Weather App', autor: AUTOR, paginaClima: true })
})

app.get('/conocenos', (req, res) => {
  res.render('about', { title: 'Conócenos', autor: AUTOR, paginaConocenos: true })
})

app.get('/ayuda', (req, res) => {
  res.render('help', { title: 'Ayuda', autor: AUTOR, paginaAyuda: true })
})


app.get('/weather', async (req, res) => {
  const address = (req.query.address || '').trim()

 
  if (!address) {
    return res.status(400).send({ error: 'Escribe una ciudad o dirección para consultar el clima.' })
  }

  try {
    const data = await forecast(address)
    res.send(data)
  } catch (error) {
    res.status(error.status || 500).send({ error: error.message })
  }
})


app.get('*', (req, res) => {
  res.status(404).render('404', { title: '404', autor: AUTOR, mensaje: 'Esta página no existe.' })
})

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`)
})

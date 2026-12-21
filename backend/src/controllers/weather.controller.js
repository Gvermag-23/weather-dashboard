import { getWeatherByCity } from '../services/weather.service.js'

export async function getWeather(req, res, next) {
  try {
    const city = typeof req.query.city === 'string' ? req.query.city : ''
    const weather = await getWeatherByCity(city)
    res.json(weather)
  } catch (error) {
    next(error)
  }
}

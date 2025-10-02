import { Hono } from 'hono'
import convertToICalendar from '@ohjelmistokehitys/calendar-converter'
import { Calendar } from '@ohjelmistokehitys/calendar-converter/build/types';

const app = new Hono()
const URL = "https://lukkarit.haaga-helia.fi/rest/realization/";

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.get('/course/:courseCode/', async (c) => {
  const response = await fetch(URL + c.req.param("courseCode"))

  if (!response.ok) {
    return c.text(response.statusText, 400)
  }

  const calendarJson = await response.json<Calendar>()

  const iCal = convertToICalendar(calendarJson);

  return c.text(iCal);
})

export default app

import { writeFile } from 'node:fs/promises'
import { cardConfig } from '../src/config.js'
import { calendarIcs } from '../src/calendar.js'

await writeFile(new URL(`../public/${cardConfig.calendar.filename}`, import.meta.url), calendarIcs(cardConfig), 'utf8')

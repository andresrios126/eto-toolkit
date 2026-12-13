// AT · ON · IN: preposiciones de tiempo y de lugar. Contenido original de la app.

export const PREP_TIME = [
  {
    p: 'at', icon: '📍', title: 'AT = un punto exacto', es: 'Momento concreto: horas y momentos del día',
    rules: ['Horas: at 8 o\'clock, at 0800, at half past two', 'Momentos: at noon, at midnight, at night, at sunrise, at sunset', 'Expresiones: at the moment, at the same time, at the end of the week', 'Fiestas (periodo): at Christmas, at Easter', 'Fin de semana (inglés británico): at the weekend'],
    ex: [['The meeting starts at 9 o\'clock.', 'La reunión empieza a las 9.'], ['I usually read at night.', 'Normalmente leo por la noche.'], ['She is busy at the moment.', 'Ella está ocupada en este momento.']],
    exM: [['My watch starts at 0400.', 'Mi guardia empieza a las 04:00.'], ['We arrive at the pilot station at 1430.', 'Llegamos a la estación de prácticos a las 14:30.'], ['Fire drill at sunset.', 'Simulacro de incendio al atardecer.']],
  },
  {
    p: 'on', icon: '📅', title: 'ON = un día', es: 'Días de la semana, fechas y días especiales',
    rules: ['Días: on Monday, on Fridays (todos los viernes)', 'Fechas: on 24 May, on May 24th', 'Día + parte del día: on Monday morning, on Sunday night', 'Días especiales: on my birthday, on Christmas Day, on New Year\'s Eve', 'Fin de semana (inglés americano): on the weekend'],
    ex: [['I play football on Saturdays.', 'Juego al fútbol los sábados.'], ['My birthday is on 3 July.', 'Mi cumpleaños es el 3 de julio.'], ['We met on Friday evening.', 'Nos conocimos el viernes por la tarde.']],
    exM: [['The ship sails on Tuesday.', 'El barco zarpa el martes.'], ['The inspection is on 15 March.', 'La inspección es el 15 de marzo.'], ['I joined the vessel on Monday morning.', 'Embarqué el lunes por la mañana.']],
  },
  {
    p: 'in', icon: '🗓️', title: 'IN = un periodo más largo', es: 'Meses, años, estaciones, siglos y partes del día',
    rules: ['Partes del día: in the morning, in the afternoon, in the evening (¡pero at night!)', 'Meses: in May, in December', 'Años y décadas: in 2020, in the 1990s', 'Estaciones: in summer, in winter', 'Siglos y épocas: in the 21st century, in the past', 'Tiempo hasta que algo pase: in two hours, in ten minutes (= dentro de)'],
    ex: [['I was born in 1995.', 'Nací en 1995.'], ['It is very hot in August.', 'Hace mucho calor en agosto.'], ['The bus leaves in five minutes.', 'El autobús sale dentro de cinco minutos.']],
    exM: [['We will berth in two hours.', 'Atracaremos dentro de dos horas.'], ['The ship was built in 2018.', 'El barco se construyó en 2018.'], ['We do maintenance in the morning.', 'Hacemos mantenimiento por la mañana.']],
  },
];

export const PREP_PLACE = [
  {
    p: 'at', icon: '📍', title: 'AT = un punto o un sitio concreto', es: 'Un lugar visto como punto, o donde se hace una actividad',
    rules: ['Puntos: at the door, at the bus stop, at the corner, at the end of the street', 'Sitios por su función: at the airport, at the station, at school, at work, at home', 'Eventos: at a party, at a meeting, at the concert', 'Direcciones con número: at 25 Oxford Street'],
    ex: [['I\'ll wait for you at the door.', 'Te espero en la puerta.'], ['She is at work now.', 'Ella está en el trabajo ahora.'], ['We met at a party.', 'Nos conocimos en una fiesta.']],
    exM: [['Wait at the gangway.', 'Espera en la escala/pasarela.'], ['The ship is at anchor.', 'El barco está fondeado.'], ['We have been at sea for three weeks.', 'Llevamos tres semanas en el mar.']],
  },
  {
    p: 'on', icon: '⬛', title: 'ON = sobre una superficie o una línea', es: 'Encima y tocando, en una superficie, en transporte grande',
    rules: ['Superficie: on the table, on the wall, on the floor, on the screen', 'Líneas: on the coast, on the river, on the border', 'Transporte público y grande: on the bus, on the train, on the plane, on the ship', 'Lados y pisos: on the left, on the right, on the second floor', 'Medios: on TV, on the radio, on the phone, on the internet'],
    ex: [['The keys are on the table.', 'Las llaves están en la mesa.'], ['I\'m on the bus.', 'Estoy en el autobús.'], ['Our office is on the third floor.', 'Nuestra oficina está en el tercer piso.']],
    exM: [['There are six crew on deck.', 'Hay seis tripulantes en cubierta.'], ['The captain is on the bridge.', 'El capitán está en el puente.'], ['Call the pilot on channel 16.', 'Llama al práctico por el canal 16.'], ['Everybody on board!', '¡Todos a bordo!']],
  },
  {
    p: 'in', icon: '📦', title: 'IN = dentro de un espacio', es: 'Espacios cerrados, zonas, ciudades y países',
    rules: ['Dentro de algo: in the box, in the room, in my pocket', 'Ciudades y países: in Panama, in Madrid, in Spain', 'Zonas: in the garden, in the park, in the water, in the sea', 'Coches y taxis: in the car, in a taxi (pero on the bus)', 'Imágenes y textos: in the picture, in the book, in the newspaper'],
    ex: [['My phone is in my bag.', 'Mi teléfono está en mi bolso.'], ['They live in Mexico.', 'Viven en México.'], ['He is in the car.', 'Él está en el coche.']],
    exM: [['The pump is in the engine room.', 'La bomba está en la sala de máquinas.'], ['The fire extinguisher is in the corridor.', 'El extintor está en el pasillo.'], ['Man in the water!', '¡Hombre al agua!']],
  },
];

// Sin preposición
export const PREP_NONE = [
  ['next / last / this / every + tiempo', 'I travel next week. · I saw him last Monday. · We train every day.'],
  ['today / tomorrow / yesterday / tonight', 'See you tomorrow. (✖ on tomorrow)'],
  ['home con verbos de movimiento', 'I go home at six. (✖ go to home)'],
];

// Errores típicos de hispanohablantes
export const PREP_MISTAKES = [
  ['in the night', 'at night'],
  ['in Monday', 'on Monday'],
  ['on 2020', 'in 2020'],
  ['at the morning', 'in the morning'],
  ['on next week', 'next week'],
  ['in the bus', 'on the bus'],
  ['in the deck', 'on deck'],
  ['arrive to the port', 'arrive at the port'],
];

// Ejercicios: [frase con ___, respuesta ('at' | 'on' | 'in' | '—'), explicación, marítimo?]
export const PREP_EX = [
  ['The class starts ___ 7 o\'clock.', 'at', 'Hora exacta → AT.'],
  ['I was born ___ 1998.', 'in', 'Años → IN.'],
  ['We have a meeting ___ Monday.', 'on', 'Días de la semana → ON.'],
  ['I drink coffee ___ the morning.', 'in', 'Partes del día → IN (in the morning).'],
  ['I can\'t sleep ___ night.', 'at', 'Excepción: AT night.'],
  ['My birthday is ___ 12 October.', 'on', 'Fechas → ON.'],
  ['It snows a lot ___ winter.', 'in', 'Estaciones → IN.'],
  ['The shop closes ___ midnight.', 'at', 'Midnight / noon → AT.'],
  ['I\'ll call you ___ ten minutes.', 'in', '"Dentro de" + tiempo → IN.'],
  ['We go to the beach ___ summer.', 'in', 'Estaciones → IN.'],
  ['See you ___ Friday evening.', 'on', 'Día + parte del día → ON.'],
  ['He is busy ___ the moment.', 'at', 'Expresión fija: at the moment.'],
  ['I visited my family ___ Christmas Day.', 'on', 'Día concreto especial → ON.'],
  ['People give presents ___ Christmas.', 'at', 'El periodo de Navidad → AT Christmas.'],
  ['The museum opened ___ the 19th century.', 'in', 'Siglos → IN.'],
  ['I\'ll see you ___ next week.', '—', 'Con next / last / this / every NO va preposición.'],
  ['We play tennis ___ every Sunday.', '—', 'Con every NO va preposición.'],
  ['I\'m leaving ___ tomorrow.', '—', 'Tomorrow / yesterday / today sin preposición.'],
  ['The film starts ___ 8:30 pm.', 'at', 'Hora → AT.'],
  ['The keys are ___ the table.', 'on', 'Superficie → ON.'],
  ['My wallet is ___ my pocket.', 'in', 'Dentro de algo → IN.'],
  ['I\'ll meet you ___ the bus stop.', 'at', 'Un punto concreto → AT.'],
  ['She lives ___ Colombia.', 'in', 'Países y ciudades → IN.'],
  ['There is a picture ___ the wall.', 'on', 'Superficie (pared) → ON.'],
  ['He is ___ the car.', 'in', 'Coche y taxi → IN.'],
  ['I read it ___ the train.', 'on', 'Transporte público → ON.'],
  ['She works ___ home on Fridays.', 'at', 'Expresión: at home.'],
  ['Turn left; the bank is ___ the right.', 'on', 'Lados → ON the right / left.'],
  ['The children are playing ___ the garden.', 'in', 'Zona delimitada → IN.'],
  ['I saw the news ___ TV.', 'on', 'Medios → ON TV / on the radio.'],
  ['We met ___ a conference.', 'at', 'Eventos → AT.'],
  ['My office is ___ the second floor.', 'on', 'Pisos → ON.'],
  ['There is a mistake ___ the picture.', 'in', 'Imágenes y textos → IN.'],
  ['My watch starts ___ 0800.', 'at', 'Hora → AT.', true],
  ['The ship sails ___ Tuesday.', 'on', 'Día → ON.', true],
  ['We will berth ___ two hours.', 'in', '"Dentro de" + tiempo → IN.', true],
  ['The vessel was built ___ 2015.', 'in', 'Años → IN.', true],
  ['The bosun is ___ deck.', 'on', 'Cubierta (superficie) → ON deck.', true],
  ['The captain is ___ the bridge.', 'on', 'Se dice ON the bridge.', true],
  ['The generator is ___ the engine room.', 'in', 'Espacio cerrado → IN.', true],
  ['All crew must be ___ board by 1800.', 'on', 'Expresión fija: on board.', true],
  ['We have been ___ sea for a month.', 'at', 'Expresión fija: at sea.', true],
  ['The ship is ___ anchor.', 'at', 'Expresión fija: at anchor.', true],
  ['Call the port ___ VHF channel 12.', 'on', 'Canal o frecuencia → ON channel 12.', true],
  ['Wait for the pilot ___ the gangway.', 'at', 'Un punto concreto → AT.', true],
  ['The life jackets are ___ the locker.', 'in', 'Dentro de un armario → IN.', true],
  ['We arrive ___ Rotterdam on Friday.', 'in', 'Ciudades → arrive IN.', true],
  ['The drill is ___ Saturday morning.', 'on', 'Día + parte del día → ON.', true],
  ['The engineer is working ___ night.', 'at', 'Excepción: AT night.', true],
  ['Dry dock is ___ March.', 'in', 'Meses → IN.', true],
  ['There is a crack ___ the hull.', 'in', 'Grieta dentro del material → IN.', true],
  ['I joined the ship ___ last month.', '—', 'Con last NO va preposición.', true],
];

// Fuente única de datos para las APIs REST y GraphQL simuladas.
// restTime: segundos de descanso entre series. calories: kcal del ejercicio completo.
export const workouts = [
  {
    id: 1,
    title: 'Bulgarian Split Squat',
    duration: 20,
    category: 'strength',
    description:
      'Trabajo unilateral de piernas con el pie trasero elevado. Desarrolla cuádriceps y glúteos, y ayuda a corregir diferencias de fuerza entre ambos lados.',
    exercises: [
      { name: 'Bulgarian split squat sin peso', sets: 3, repetitions: '10 por pierna', restTime: 60, calories: 45 },
      { name: 'Bulgarian split squat con mancuernas', sets: 4, repetitions: '8 por pierna', restTime: 90, calories: 75 },
      { name: 'Bulgarian split squat isométrico', sets: 2, repetitions: '20 s por pierna', restTime: 45, calories: 20 },
    ],
  },
  {
    id: 2,
    title: 'Push Up',
    duration: 15,
    category: 'strength',
    description:
      'Empuje horizontal con el peso corporal. Fortalece pecho, hombros y tríceps mientras el abdomen mantiene el cuerpo alineado.',
    exercises: [
      { name: 'Push up inclinado', sets: 3, repetitions: '12', restTime: 45, calories: 25 },
      { name: 'Push up estándar', sets: 4, repetitions: '10', restTime: 60, calories: 45 },
      { name: 'Push up diamante', sets: 3, repetitions: '8', restTime: 60, calories: 25 },
    ],
  },
  {
    id: 3,
    title: 'Squat',
    duration: 20,
    category: 'strength',
    description:
      'Patrón básico de fuerza para el tren inferior. Trabaja cuádriceps, glúteos e isquiotibiales y mejora la movilidad de cadera y tobillo.',
    exercises: [
      { name: 'Squat sin peso', sets: 3, repetitions: '15', restTime: 45, calories: 35 },
      { name: 'Goblet squat', sets: 4, repetitions: '12', restTime: 75, calories: 70 },
      { name: 'Squat con pausa', sets: 4, repetitions: '8', restTime: 75, calories: 50 },
    ],
  },
  {
    id: 4,
    title: 'Plank',
    duration: 10,
    category: 'core',
    description:
      'Ejercicios isométricos para la zona media. Mejoran la estabilidad del tronco y la resistencia del abdomen sin cargar la espalda.',
    exercises: [
      { name: 'Plank frontal', sets: 3, repetitions: '45 s', restTime: 30, calories: 18 },
      { name: 'Plank lateral', sets: 2, repetitions: '30 s por lado', restTime: 30, calories: 14 },
      { name: 'Plank con toque de hombros', sets: 3, repetitions: '30 s', restTime: 30, calories: 16 },
    ],
  },
  {
    id: 5,
    title: 'Burpees',
    duration: 15,
    category: 'cardio',
    description:
      'Circuito de alta intensidad para todo el cuerpo. Combina squat, plank y salto para elevar el pulso y mejorar la capacidad cardiovascular.',
    exercises: [
      { name: 'Burpee sin salto', sets: 3, repetitions: '8', restTime: 45, calories: 40 },
      { name: 'Burpee completo', sets: 4, repetitions: '10', restTime: 60, calories: 80 },
      { name: 'Burpee con push up', sets: 3, repetitions: '6', restTime: 60, calories: 45 },
    ],
  },
  {
    id: 6,
    title: 'Jumping Jacks',
    duration: 10,
    category: 'cardio',
    description:
      'Cardio de ritmo constante y técnica sencilla. Activa piernas y hombros, y sirve como calentamiento o como bloque de resistencia.',
    exercises: [
      { name: 'Jumping jacks de bajo impacto', sets: 2, repetitions: '40 s', restTime: 20, calories: 18 },
      { name: 'Jumping jacks clásicos', sets: 4, repetitions: '45 s', restTime: 30, calories: 48 },
      { name: 'Squat jacks', sets: 3, repetitions: '30 s', restTime: 30, calories: 28 },
    ],
  },
  {
    id: 7,
    title: 'Lunges',
    duration: 15,
    category: 'strength',
    description:
      'Zancadas en distintas direcciones. Fortalecen piernas y glúteos y exigen equilibrio y control de la cadera.',
    exercises: [
      { name: 'Lunge hacia atrás', sets: 3, repetitions: '10 por pierna', restTime: 45, calories: 38 },
      { name: 'Lunge caminando', sets: 3, repetitions: '10 por pierna', restTime: 45, calories: 42 },
      { name: 'Lunge lateral', sets: 3, repetitions: '8 por pierna', restTime: 45, calories: 34 },
    ],
  },
  {
    id: 8,
    title: 'Mountain Climbers',
    duration: 12,
    category: 'cardio',
    description:
      'Intervalos dinámicos en posición de plank. Elevan el pulso con rapidez y trabajan abdomen, hombros y flexores de cadera.',
    exercises: [
      { name: 'Mountain climbers lentos', sets: 3, repetitions: '30 s', restTime: 30, calories: 26 },
      { name: 'Mountain climbers rápidos', sets: 5, repetitions: '30 s', restTime: 40, calories: 60 },
      { name: 'Mountain climbers cruzados', sets: 3, repetitions: '30 s', restTime: 30, calories: 32 },
    ],
  },
  {
    id: 9,
    title: 'Glute Bridge',
    duration: 15,
    category: 'strength',
    description:
      'Extensión de cadera desde el suelo. Activa glúteos e isquiotibiales y da soporte a la zona lumbar.',
    exercises: [
      { name: 'Glute bridge básico', sets: 3, repetitions: '15', restTime: 45, calories: 28 },
      { name: 'Glute bridge a una pierna', sets: 3, repetitions: '10 por pierna', restTime: 60, calories: 36 },
      { name: 'Glute bridge con pausa', sets: 3, repetitions: '12', restTime: 60, calories: 28 },
    ],
  },
  {
    id: 10,
    title: 'Bicycle Crunch',
    duration: 12,
    category: 'core',
    description:
      'Rotación de tronco con piernas en movimiento. Trabaja el recto abdominal y los oblicuos con control y sin impulso.',
    exercises: [
      { name: 'Crunch básico', sets: 3, repetitions: '15', restTime: 30, calories: 20 },
      { name: 'Bicycle crunch controlado', sets: 4, repetitions: '12 por lado', restTime: 30, calories: 42 },
      { name: 'Bicycle crunch con pausa', sets: 2, repetitions: '8 por lado', restTime: 45, calories: 18 },
    ],
  },
]

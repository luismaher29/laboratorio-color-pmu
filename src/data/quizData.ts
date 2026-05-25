export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export type QuizModule = {
  id: string;
  moduleNumber: number;
  title: string;
  description: string;
  questions: QuizQuestion[];
};

export const quizModules: QuizModule[] = [
  {
    id: 'luz',
    moduleNumber: 1,
    title: 'Ciencia de la luz',
    description:
      'Comprende cómo la luz, la temperatura Kelvin y el metamerismo influyen en la percepción del color.',
    questions: [
      {
        id: 'luz-1',
        question: '¿Cuál es una razón por la que la luz del consultorio influye en la percepción del color?',
        options: [
          'Porque cambia químicamente el pigmento de inmediato.',
          'Porque modifica cómo percibimos la luz reflejada por la piel.',
          'Porque elimina el subtono de la piel.',
          'Porque impide que el pigmento cicatrice.',
        ],
        correctAnswer: 1,
        explanation:
          'La luz no cambia necesariamente el pigmento, pero sí influye en cómo el ojo percibe el color reflejado por la piel y el pigmento.',
      },
      {
        id: 'luz-2',
        question: '¿Qué describe la temperatura Kelvin en una fuente de luz?',
        options: [
          'La profundidad del pigmento.',
          'La cantidad de melanina.',
          'La calidez o frialdad de la luz.',
          'La saturación de la tinta.',
        ],
        correctAnswer: 2,
        explanation:
          'La temperatura Kelvin describe si una luz se percibe más cálida, neutra o fría. Esto puede modificar la evaluación visual del color.',
      },
      {
        id: 'luz-3',
        question: '¿Qué es el metamerismo?',
        options: [
          'Cuando un pigmento se vuelve más profundo.',
          'Cuando dos colores se ven iguales bajo una luz y diferentes bajo otra.',
          'Cuando la piel rechaza el pigmento.',
          'Cuando el pigmento pierde todo su color.',
        ],
        correctAnswer: 1,
        explanation:
          'El metamerismo ocurre cuando un color parece coincidir bajo cierta iluminación, pero cambia visualmente bajo otra fuente de luz.',
      },
      {
        id: 'luz-4',
        question: '¿Cuál sería una condición más adecuada para evaluar color en consulta?',
        options: ['Luz cálida intensa.', 'Luz roja decorativa.', 'Luz neutra o tipo día.', 'Oscuridad parcial.'],
        correctAnswer: 2,
        explanation: 'La luz neutra o tipo día permite evaluar con mayor precisión el comportamiento visual del color.',
      },
      {
        id: 'luz-5',
        question: '¿Por qué el color no debe evaluarse únicamente bajo una luz cálida?',
        options: [
          'Porque puede ocultar o alterar la percepción de tonos fríos o cálidos.',
          'Porque la luz cálida vuelve la piel más gruesa.',
          'Porque cambia el Color Index del pigmento.',
          'Porque impide ver las cejas.',
        ],
        correctAnswer: 0,
        explanation:
          'Una luz cálida puede hacer que ciertos tonos se perciban de forma diferente, afectando la evaluación final.',
      },
    ],
  },
  {
    id: 'piel-optica',
    moduleNumber: 2,
    title: 'Piel como objeto óptico',
    description: 'Estudia cómo la piel filtra, absorbe y modifica el color implantado.',
    questions: [
      {
        id: 'piel-1',
        question: '¿Por qué se dice que la piel no es un lienzo plano?',
        options: [
          'Porque es un sistema vivo que filtra, absorbe y dispersa la luz.',
          'Porque no tiene melanina.',
          'Porque todos los pigmentos se ven iguales en ella.',
          'Porque no influye en el resultado final.',
        ],
        correctAnswer: 0,
        explanation:
          'La piel modifica la forma en que vemos el pigmento implantado, ya que actúa como un sistema óptico vivo.',
      },
      {
        id: 'piel-2',
        question: 'El pigmento implantado se observa:',
        options: [
          'De forma directa, sin intervención de la piel.',
          'Siempre a través de la piel.',
          'Solo a través del frasco.',
          'Sin relación con la luz.',
        ],
        correctAnswer: 1,
        explanation:
          'En micropigmentación, el pigmento no se percibe de forma aislada. Siempre se observa a través de la piel.',
      },
      {
        id: 'piel-3',
        question: '¿Qué puede hacer la piel con la luz?',
        options: [
          'Filtrarla, absorberla y dispersarla.',
          'Convertirla en anestesia.',
          'Eliminar el pigmento inmediatamente.',
          'Cambiar el diseño de cejas.',
        ],
        correctAnswer: 0,
        explanation: 'La piel interactúa con la luz de varias formas, afectando la percepción del color final.',
      },
      {
        id: 'piel-4',
        question: '¿Qué ocurre si el pigmento queda demasiado superficial?',
        options: [
          'Puede perderse con mayor facilidad por renovación epidérmica.',
          'Se vuelve automáticamente más oscuro.',
          'Se transforma en negro.',
          'No cicatriza nunca.',
        ],
        correctAnswer: 0,
        explanation:
          'Si el pigmento queda en zonas muy superficiales, puede eliminarse con mayor facilidad por los procesos de renovación de la piel.',
      },
      {
        id: 'piel-5',
        question: '¿Cuál es una idea clave de este módulo?',
        options: [
          'El resultado depende solo del pigmento.',
          'La piel transforma la percepción del pigmento.',
          'La luz no tiene importancia.',
          'El subtono siempre desaparece.',
        ],
        correctAnswer: 1,
        explanation: 'El color final depende de la interacción entre pigmento, piel, luz y profundidad.',
      },
    ],
  },
  {
    id: 'melanina',
    moduleNumber: 3,
    title: 'Melanina, fototipo y subtono',
    description: 'Aprende la diferencia entre tono, fototipo y matiz para analizar mejor cada piel.',
    questions: [
      {
        id: 'melanina-1',
        question: '¿Qué función óptica cumple la melanina?',
        options: [
          'Actúa como un filtro que modifica la percepción del pigmento.',
          'Elimina todos los tonos cálidos.',
          'Convierte cualquier pigmento en negro.',
          'No influye en la micropigmentación.',
        ],
        correctAnswer: 0,
        explanation: 'La melanina influye en cómo se percibe el color implantado porque filtra y modula la luz.',
      },
      {
        id: 'melanina-2',
        question: '¿Qué diferencia hay entre fototipo y subtono?',
        options: [
          'Son exactamente lo mismo.',
          'El fototipo describe respuesta al sol; el subtono describe el matiz cromático de la piel.',
          'El subtono solo existe en pieles claras.',
          'El fototipo define siempre el pigmento exacto.',
        ],
        correctAnswer: 1,
        explanation:
          'El fototipo ayuda a entender cómo responde la piel al sol, pero el subtono se relaciona con el matiz de fondo de la piel.',
      },
      {
        id: 'melanina-3',
        question: '¿Qué puede aportar la feomelanina?',
        options: ['Matices cálidos, amarillos o rojizos.', 'Solo tonos azules.', 'Ausencia total de color.', 'Transparencia absoluta.'],
        correctAnswer: 0,
        explanation: 'La feomelanina está relacionada con matices cálidos, amarillentos o rojizos.',
      },
      {
        id: 'melanina-4',
        question: '¿Qué puede indicar un subtono frío?',
        options: [
          'Matices rosados, azulados, violáceos o grisáceos.',
          'Ausencia de melanina.',
          'Que siempre se debe usar negro.',
          'Que la piel no cambia el color.',
        ],
        correctAnswer: 0,
        explanation: 'Los subtonos fríos suelen mostrar matices rosados, azulados, violáceos o grisáceos.',
      },
      {
        id: 'melanina-5',
        question: '¿Por qué no conviene elegir pigmento solo por fototipo?',
        options: [
          'Porque el fototipo no existe.',
          'Porque el fototipo no reemplaza el análisis de matiz, subtono y contexto de piel.',
          'Porque todos los fototipos usan el mismo color.',
          'Porque el fototipo solo aplica a labios.',
        ],
        correctAnswer: 1,
        explanation:
          'El fototipo es una referencia útil, pero no debe sustituir el análisis del subtono, matiz, profundidad y características de la piel.',
      },
    ],
  },
  {
    id: 'profundidad',
    moduleNumber: 4,
    title: 'Profundidad y efecto Tyndall',
    description: 'Refuerza por qué la profundidad puede alterar la percepción del pigmento.',
    questions: [
      {
        id: 'profundidad-1',
        question: '¿Por qué la profundidad puede cambiar la percepción del color?',
        options: [
          'Porque la luz atraviesa más tejido y se dispersa de forma diferente.',
          'Porque el pigmento desaparece de inmediato.',
          'Porque la piel deja de tener melanina.',
          'Porque el Color Index cambia.',
        ],
        correctAnswer: 0,
        explanation:
          'Cuando el pigmento está más profundo, la luz debe atravesar más tejido, lo que puede modificar la percepción final del color.',
      },
      {
        id: 'profundidad-2',
        question: '¿Qué puede ocurrir cuando el pigmento queda demasiado profundo?',
        options: [
          'Puede percibirse más frío, grisáceo o azulado.',
          'Siempre se vuelve más dorado.',
          'Se convierte en una ceja perfecta.',
          'No cambia visualmente.',
        ],
        correctAnswer: 0,
        explanation:
          'La profundidad excesiva puede favorecer una percepción más fría o grisácea por la forma en que la luz interactúa con el tejido.',
      },
      {
        id: 'profundidad-3',
        question: '¿Qué explica el efecto Tyndall en este contexto?',
        options: [
          'Por qué ciertos colores se perciben más fríos cuando están más profundos.',
          'Por qué todos los pigmentos son orgánicos.',
          'Por qué la piel no cicatriza.',
          'Por qué el pigmento cambia de marca.',
        ],
        correctAnswer: 0,
        explanation:
          'El efecto Tyndall ayuda a comprender por qué la luz puede hacer que un pigmento profundo se perciba más frío.',
      },
      {
        id: 'profundidad-4',
        question: 'Cuando una ceja se ve grisácea por profundidad, significa que:',
        options: [
          'El pigmento necesariamente se volvió azul.',
          'La percepción visual cambió por la interacción de luz, piel y profundidad.',
          'La piel no tiene subtono.',
          'La luz no participa en el resultado.',
        ],
        correctAnswer: 1,
        explanation:
          'El pigmento no necesariamente cambió a azul; la percepción puede alterarse por cómo la luz se dispersa en la piel.',
      },
      {
        id: 'profundidad-5',
        question: '¿Cuál es una zona más adecuada para la implantación estable en micropigmentación?',
        options: ['Dermis superficial.', 'Hipodermis profunda.', 'Superficie externa sin penetración.', 'Tejido graso.'],
        correctAnswer: 0,
        explanation: 'La dermis superficial permite mejor equilibrio entre estabilidad, naturalidad y comportamiento óptico.',
      },
    ],
  },
  {
    id: 'colorimetria',
    moduleNumber: 5,
    title: 'Colorimetría aplicada',
    description: 'Practica conceptos de cálidos, fríos, neutros, marrones y neutralización.',
    questions: [
      {
        id: 'color-1',
        question: '¿Qué es neutralizar en colorimetría?',
        options: [
          'Usar siempre el pigmento más oscuro.',
          'Aplicar una lógica de compensación entre colores opuestos o dominantes.',
          'Eliminar la piel.',
          'Usar cualquier tono sin análisis.',
        ],
        correctAnswer: 1,
        explanation: 'La neutralización busca compensar dominantes no deseadas mediante criterio cromático.',
      },
      {
        id: 'color-2',
        question: '¿Por qué el marrón es importante en cejas?',
        options: [
          'Porque es un color simple y puro del espectro.',
          'Porque se construye por una combinación compleja de señales cromáticas.',
          'Porque no cambia nunca en la piel.',
          'Porque no depende de la luz.',
        ],
        correctAnswer: 1,
        explanation:
          'El marrón no es un color espectral puro y depende de equilibrio entre componentes cálidos, fríos, saturación, piel y luz.',
      },
      {
        id: 'color-3',
        question: 'Una ceja demasiado rojiza puede requerir analizar:',
        options: [
          'Si existe dominante cálida, oxidación, composición del pigmento o error de neutralización.',
          'Únicamente el largo de la ceja.',
          'Solo el número de aguja.',
          'La temperatura corporal del cliente.',
        ],
        correctAnswer: 0,
        explanation:
          'Un resultado rojizo puede tener varias causas, por eso debe analizarse desde pigmento, piel, técnica y evolución del color.',
      },
      {
        id: 'color-4',
        question: '¿Qué significa trabajar con criterio de color?',
        options: [
          'Copiar fórmulas sin observar la piel.',
          'Analizar pigmento, piel, luz, subtono y profundidad antes de decidir.',
          'Usar siempre el mismo marrón.',
          'Elegir el color solo por moda.',
        ],
        correctAnswer: 1,
        explanation: 'El criterio profesional implica observar varios factores antes de seleccionar o corregir un color.',
      },
      {
        id: 'color-5',
        question: '¿Por qué no existen fórmulas universales perfectas?',
        options: [
          'Porque cada piel, pigmento, luz y profundidad pueden modificar el resultado.',
          'Porque todos los pigmentos son iguales.',
          'Porque la colorimetría no aplica a cejas.',
          'Porque la melanina no influye.',
        ],
        correctAnswer: 0,
        explanation:
          'La variabilidad de la piel y del procedimiento impide que una fórmula funcione igual en todos los casos.',
      },
    ],
  },
  {
    id: 'pigmentologia',
    moduleNumber: 6,
    title: 'Pigmentología avanzada',
    description: 'Estudia composición del pigmento, Color Index, carrier, pH y comportamiento del color.',
    questions: [
      {
        id: 'pigmento-1',
        question: '¿Qué permite identificar el Color Index?',
        options: [
          'Qué pigmentos o colorantes están presentes en una formulación.',
          'La edad exacta del cliente.',
          'La profundidad exacta de implantación.',
          'El tiempo exacto de cicatrización.',
        ],
        correctAnswer: 0,
        explanation: 'El Color Index ayuda a reconocer componentes pigmentarios presentes en una tinta o pigmento.',
      },
      {
        id: 'pigmento-2',
        question: '¿Qué diferencia general puede existir entre pigmentos orgánicos e inorgánicos?',
        options: [
          'Pueden tener comportamientos distintos en intensidad, estabilidad y degradación.',
          'Son siempre idénticos.',
          'Los orgánicos no tienen color.',
          'Los inorgánicos no se usan jamás.',
        ],
        correctAnswer: 0,
        explanation: 'La composición del pigmento influye en su comportamiento, estabilidad y resultado visual.',
      },
      {
        id: 'pigmento-3',
        question: '¿Qué es el carrier?',
        options: [
          'El vehículo o medio que ayuda a transportar y dispersar los pigmentos.',
          'El diseño de cejas.',
          'El fototipo de piel.',
          'Un tipo de aguja.',
        ],
        correctAnswer: 0,
        explanation:
          'El carrier es parte de la formulación y ayuda a mantener y transportar las partículas pigmentarias.',
      },
      {
        id: 'pigmento-4',
        question: '¿Por qué conviene revisar la composición del pigmento?',
        options: [
          'Para entender mejor sus posibles dominantes y comportamiento.',
          'Para ignorar el subtono.',
          'Para elegir siempre el más oscuro.',
          'Para evitar estudiar colorimetría.',
        ],
        correctAnswer: 0,
        explanation:
          'Conocer la composición ayuda a tomar decisiones más fundamentadas sobre uso, corrección y evolución del color.',
      },
      {
        id: 'pigmento-5',
        question: '¿Qué actitud profesional es recomendable frente a marcas que no entregan información clara?',
        options: [
          'Evaluar con cautela y preferir marcas transparentes.',
          'Usarlas sin revisar nada.',
          'Mezclarlas sin criterio.',
          'Ignorar cualquier ficha técnica.',
        ],
        correctAnswer: 0,
        explanation:
          'La transparencia de información es importante para trabajar con mayor seguridad y criterio profesional.',
      },
    ],
  },
  {
    id: 'correccion',
    moduleNumber: 7,
    title: 'Corrección y neutralización',
    description: 'Analiza criterios para comprender virajes fríos, cálidos, rojizos, grisáceos o apagados.',
    questions: [
      {
        id: 'correccion-1',
        question: 'Antes de corregir una ceja alterada, lo primero es:',
        options: [
          'Analizar la causa probable del cambio.',
          'Cubrirla inmediatamente con negro.',
          'Elegir cualquier corrector.',
          'Ignorar la profundidad.',
        ],
        correctAnswer: 0,
        explanation:
          'Antes de corregir es necesario analizar si el cambio viene de profundidad, pigmento, piel, luz, oxidación o técnica.',
      },
      {
        id: 'correccion-2',
        question: 'Una ceja grisácea no siempre significa:',
        options: [
          'Que se deba al mismo problema en todos los casos.',
          'Que hay que analizar profundidad y composición.',
          'Que puede influir la percepción óptica.',
          'Que la luz puede participar.',
        ],
        correctAnswer: 0,
        explanation:
          'No todas las cejas grisáceas tienen la misma causa. Por eso se requiere análisis antes de decidir una corrección.',
      },
      {
        id: 'correccion-3',
        question: '¿Por qué es riesgoso corregir sin criterio?',
        options: [
          'Porque se pueden sumar dominantes y empeorar el resultado.',
          'Porque la ceja desaparece siempre.',
          'Porque la piel deja de tener melanina.',
          'Porque el Color Index se borra.',
        ],
        correctAnswer: 0,
        explanation:
          'Una corrección sin análisis puede añadir más temperatura, saturación o profundidad de forma inadecuada.',
      },
      {
        id: 'correccion-4',
        question: '¿Qué variable debe considerarse al analizar una ceja rojiza?',
        options: [
          'Dominante cálida, oxidación, composición del pigmento y evolución del color.',
          'Solo el tamaño del espejo.',
          'Solo el diseño inicial.',
          'La hora del día únicamente.',
        ],
        correctAnswer: 0,
        explanation:
          'Un resultado rojizo puede estar relacionado con varios factores y debe analizarse antes de aplicar una corrección.',
      },
      {
        id: 'correccion-5',
        question: '¿Cuál es la idea central de la corrección profesional?',
        options: [
          'Corregir desde análisis, no desde impulso.',
          'Aplicar siempre más pigmento.',
          'Usar siempre el color más oscuro.',
          'Neutralizar sin observar.',
        ],
        correctAnswer: 0,
        explanation: 'La corrección profesional parte del análisis del caso, no de una respuesta automática.',
      },
    ],
  },
];

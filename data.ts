export interface Sentence {
  id: string;
  spanish: string;
  armenian: string;
}

export interface Paragraph {
  id: string;
  sentences: Sentence[];
}

export interface QuizOption {
  spanish: string;
  armenian: string;
}

export interface QuizQuestion {
  id: string;
  spanishQuestion: string;
  armenianQuestion: string;
  options: QuizOption[];
  correctAnswerIndex: number;
  explanation: {
    spanish: string;
    armenian: string;
  };
}

export interface VocabularyWord {
  id: string;
  spanish: string;
  armenian: string;
  conjugationPresent3rdPerson?: string; // e.g. "aprende"
  conjugationArmenian?: string; // e.g. "սովորում է"
  exampleSentence?: string; // Spanish example from text or related
  exampleTranslation?: string; // Armenian translation
}

export const READING_TEXT: Paragraph[] = [
  {
    id: "p1",
    sentences: [
      {
        id: "s1-1",
        spanish: "Lucía es una niña muy buena.",
        armenian: "Լուչիան շատ բարի աղջիկ է:"
      },
      {
        id: "s1-2",
        spanish: "Por la mañana, Lucía se despierta temprano.",
        armenian: "Առավոտյան Լուչիան արթնանում է վաղ:"
      },
      {
        id: "s1-3",
        spanish: "Ella lava su cara y prepara el desayuno con su mamá.",
        armenian: "Նա լվանում է իր դեմքը և մայրիկի հետ նախաճաշ պատրաստում:"
      }
    ]
  },
  {
    id: "p2",
    sentences: [
      {
        id: "s2-1",
        spanish: "Después, Lucía quiere aprender español.",
        armenian: "Հետո Լուչիան ուզում է իսպաներեն սովորել:"
      },
      {
        id: "s2-2",
        spanish: "Ella escribe palabras nuevas en su cuaderno.",
        armenian: "Նա իր տետրում նոր բառեր է գրում:"
      },
      {
        id: "s2-3",
        spanish: "Su profesora explica la lección, y Lucía entiende bien.",
        armenian: "Նրա ուսուցչուհին բացատրում է դասը, և Լուչիան լավ է հասկանում:"
      },
      {
        id: "s2-4",
        spanish: "Si no entiende algo, la profesora ayuda a Lucía.",
        armenian: "Եթե նա ինչ-որ բան չի հասկանում, ուսուցչուհին օգնում է Լուչիային:"
      }
    ]
  },
  {
    id: "p3",
    sentences: [
      {
        id: "s3-1",
        spanish: "En la clase, los niños repiten las palabras: aprender, escribir, dormir, descansar, caminar.",
        armenian: "Դասարանում երեխաները կրկնում են բառերը՝ սովորել, գրել, քնել, հանգստանալ, քայլել:"
      }
    ]
  },
  {
    id: "p4",
    sentences: [
      {
        id: "s4-1",
        spanish: "Después de la escuela, Lucía camina en el parque.",
        armenian: "Դպրոցից հետո Լուչիան քայլում է այգում:"
      },
      {
        id: "s4-2",
        spanish: "Ella encuentra una flor bonita.",
        armenian: "Նա մի գեղեցիկ ծաղիկ է գտնում:"
      },
      {
        id: "s4-3",
        spanish: "También ve un pájaro que puede volar muy alto.",
        armenian: "Նաև տեսնում է մի թռչուն, որը կարող է շատ բարձր թռչել:"
      }
    ]
  },
  {
    id: "p5",
    sentences: [
      {
        id: "s5-1",
        spanish: "Por la tarde, Lucía prepara la tarea.",
        armenian: "Կեսօրից հետո Լուչիան պատրաստում է տնային աշխատանքը:"
      },
      {
        id: "s5-2",
        spanish: "Ella sabe muchas palabras, pero quiere aprender más.",
        armenian: "Նա շատ բառեր գիտի, բայց ուզում է ավելի շատ սովորել:"
      },
      {
        id: "s5-3",
        spanish: "Lucía empieza a leer un texto y después termina la tarea.",
        armenian: "Լուչիան սկսում է տեքստ կարդալ և հետո ավարտում է տնային աշխատանքը:"
      }
    ]
  },
  {
    id: "p6",
    sentences: [
      {
        id: "s6-1",
        spanish: "Por la noche, Lucía quiere descansar.",
        armenian: "Երեկոյան Լուչիան ուզում է հանգստանալ:"
      },
      {
        id: "s6-2",
        spanish: "Ella ama a su familia.",
        armenian: "Նա սիրում է իր ընտանիքին:"
      },
      {
        id: "s6-3",
        spanish: "Después de cenar, Lucía duerme tranquila.",
        armenian: "Ընթրիքից հետո Լուչիան հանգիստ քնում է:"
      }
    ]
  }
];

export const VOCABULARY_LIST: VocabularyWord[] = [
  {
    id: "v1",
    spanish: "aprender",
    armenian: "սովորել",
    conjugationPresent3rdPerson: "aprende",
    conjugationArmenian: "սովորում է",
    exampleSentence: "Lucía quiere aprender español.",
    exampleTranslation: "Լուչիան ուզում է իսպաներեն սովորել:"
  },
  {
    id: "v2",
    spanish: "escribir",
    armenian: "գրել",
    conjugationPresent3rdPerson: "escribe",
    conjugationArmenian: "գրում է",
    exampleSentence: "Ella escribe palabras nuevas.",
    exampleTranslation: "Նա նոր բառեր է գրում:"
  },
  {
    id: "v3",
    spanish: "descansar",
    armenian: "հանգստանալ",
    conjugationPresent3rdPerson: "descansa",
    conjugationArmenian: "հանգստանում է",
    exampleSentence: "Por la noche, Lucía quiere descansar.",
    exampleTranslation: "Երեկոյան Լուչիան ուզում է հանգստանալ:"
  },
  {
    id: "v4",
    spanish: "dormir",
    armenian: "քնել",
    conjugationPresent3rdPerson: "duerme",
    conjugationArmenian: "քնում է",
    exampleSentence: "Después de cenar, Lucía duerme tranquila.",
    exampleTranslation: "Ընթրիքից հետո Լուչիան հանգիստ քնում է:"
  },
  {
    id: "v5",
    spanish: "despertarse",
    armenian: "արթնանալ",
    conjugationPresent3rdPerson: "se despierta",
    conjugationArmenian: "արթնանում է",
    exampleSentence: "Lucía se despierta temprano.",
    exampleTranslation: "Լուչիան արթնանում է վաղ:"
  },
  {
    id: "v6",
    spanish: "lavar",
    armenian: "լվանալ",
    conjugationPresent3rdPerson: "lava",
    conjugationArmenian: "լվանում է",
    exampleSentence: "Ella lava su cara.",
    exampleTranslation: "Նա լվանում է իր դեմքը:"
  },
  {
    id: "v7",
    spanish: "preparar",
    armenian: "պատրաստել",
    conjugationPresent3rdPerson: "prepara",
    conjugationArmenian: "պատրաստում է",
    exampleSentence: "Ella prepara el desayuno.",
    exampleTranslation: "Նա պատրաստում է նախաճաշը:"
  },
  {
    id: "v8",
    spanish: "amar",
    armenian: "սիրել",
    conjugationPresent3rdPerson: "ama",
    conjugationArmenian: "սիրում է",
    exampleSentence: "Ella ama a su familia.",
    exampleTranslation: "Նա սիրում է իր ընտանիքին:"
  },
  {
    id: "v9",
    spanish: "querer",
    armenian: "ուզել / ցանկանալ",
    conjugationPresent3rdPerson: "quiere",
    conjugationArmenian: "ուզում է",
    exampleSentence: "Ella quiere aprender más.",
    exampleTranslation: "Նա ուզում է ավելի շատ սովորել:"
  },
  {
    id: "v10",
    spanish: "poder",
    armenian: "կարողանալ",
    conjugationPresent3rdPerson: "puede",
    conjugationArmenian: "կարող է",
    exampleSentence: "Un pájaro que puede volar muy alto.",
    exampleTranslation: "Մի թռչուն, որը կարող է շատ բարձր թռչել:"
  },
  {
    id: "v11",
    spanish: "saber",
    armenian: "իմանալ",
    conjugationPresent3rdPerson: "sabe",
    conjugationArmenian: "գիտի",
    exampleSentence: "Ella sabe muchas palabras.",
    exampleTranslation: "Նա շատ բառեր գիտի:"
  },
  {
    id: "v12",
    spanish: "entender",
    armenian: "հասկանալ",
    conjugationPresent3rdPerson: "entiende",
    conjugationArmenian: "հասկանում է",
    exampleSentence: "Lucía entiende bien la lección.",
    exampleTranslation: "Լուչիան լավ է հասկանում դասը:"
  },
  {
    id: "v13",
    spanish: "ayudar",
    armenian: "օգնել",
    conjugationPresent3rdPerson: "ayuda",
    conjugationArmenian: "օգնում է",
    exampleSentence: "La profesora ayuda a Lucía.",
    exampleTranslation: "Ուսուցչուհին օգնում է Լուչիային:"
  },
  {
    id: "v14",
    spanish: "empezar",
    armenian: "սկսել",
    conjugationPresent3rdPerson: "empieza",
    conjugationArmenian: "սկսում է",
    exampleSentence: "Lucía empieza a leer un texto.",
    exampleTranslation: "Լուչիան սկսում է տեքստ կարդալ:"
  },
  {
    id: "v15",
    spanish: "terminar",
    armenian: "ավարտել",
    conjugationPresent3rdPerson: "termina",
    conjugationArmenian: "ավարտում է",
    exampleSentence: "Ella termina la tarea.",
    exampleTranslation: "Նա ավարտում է տնային աշխատանքը:"
  },
  {
    id: "v16",
    spanish: "encontrar",
    armenian: "գտնել",
    conjugationPresent3rdPerson: "encuentra",
    conjugationArmenian: "գտնում է",
    exampleSentence: "Ella encuentra una flor bonita.",
    exampleTranslation: "Նա մի գեղեցիկ ծաղիկ է գտնում:"
  },
  {
    id: "v17",
    spanish: "caminar",
    armenian: "քայլել",
    conjugationPresent3rdPerson: "camina",
    conjugationArmenian: "քայլում է",
    exampleSentence: "Lucía camina en el parque.",
    exampleTranslation: "Լուչիան քայլում է այգում:"
  },
  {
    id: "v18",
    spanish: "volar",
    armenian: "թռչել",
    conjugationPresent3rdPerson: "vuela",
    conjugationArmenian: "թռչում է",
    exampleSentence: "El pájaro puede volar muy alto.",
    exampleTranslation: "Թռչունը կարող է շատ բարձր թռչել:"
  },
  {
    id: "v19",
    spanish: "explicar",
    armenian: "բացատրել",
    conjugationPresent3rdPerson: "explica",
    conjugationArmenian: "բացատրում է",
    exampleSentence: "Su profesora explica la lección.",
    exampleTranslation: "Նրա ուսուցչուհին բացատրում է դասը:"
  },
  {
    id: "v20",
    spanish: "repetir",
    armenian: "կրկնել",
    conjugationPresent3rdPerson: "repiten",
    conjugationArmenian: "կրկնում են",
    exampleSentence: "Los niños repiten las palabras.",
    exampleTranslation: "Երեխաները կրկնում են բառերը:"
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    spanishQuestion: "¿Cómo es Lucía?",
    armenianQuestion: "Ինչպիսի՞ աղջիկ է Լուչիան:",
    options: [
      {
        spanish: "Es una niña perezosa.",
        armenian: "Նա ծույլ աղջիկ է:"
      },
      {
        spanish: "Es una niña muy buena.",
        armenian: "Նա շատ բարի աղջիկ է:"
      },
      {
        spanish: "Es una niña malcriada.",
        armenian: "Նա չլսող աղջիկ է:"
      }
    ],
    correctAnswerIndex: 1,
    explanation: {
      spanish: "El texto dice: 'Lucía es una niña muy buena.'",
      armenian: "Տեքստում ասվում է. «Լուչիան շատ բարի աղջիկ է»:"
    }
  },
  {
    id: "q2",
    spanishQuestion: "¿Qué hace Lucía por la mañana antes de aprender español?",
    armenianQuestion: "Ի՞նչ է անում Լուչիան առավոտյան նախքան իսպաներեն սովորելը:",
    options: [
      {
        spanish: "Juega con sus amigos en la calle.",
        armenian: "Ընկերների հետ խաղում է փողոցում:"
      },
      {
        spanish: "Lava su cara y prepara el desayuno con su mamá.",
        armenian: "Լվանում է իր դեմքը և մայրիկի հետ նախաճաշ պատրաստում:"
      },
      {
        spanish: "Lee un libro grande en la cama.",
        armenian: "Մահճակալին պառկած մեծ գիրք է կարդում:"
      }
    ],
    correctAnswerIndex: 1,
    explanation: {
      spanish: "El texto dice: 'Ella lava su cara y prepara el desayuno con su mamá.'",
      armenian: "Տեքստում ասվում է. «Նա լվանում է իր դեմքը և մայրիկի հետ նախաճաշ պատրաստում»:"
    }
  },
  {
    id: "q3",
    spanishQuestion: "¿Dónde escribe Lucía las palabras nuevas?",
    armenianQuestion: "Որտե՞ղ է Լուչիան գրում նոր բառերը:",
    options: [
      {
        spanish: "En la mesa de la cocina.",
        armenian: "Խոհանոցի սեղանին:"
      },
      {
        spanish: "En la pared de su cuarto.",
        armenian: "Իր սենյակի պատին:"
      },
      {
        spanish: "En su cuaderno.",
        armenian: "Իր տետրում:"
      }
    ],
    correctAnswerIndex: 2,
    explanation: {
      spanish: "El texto dice: 'Ella escribe palabras nuevas en su cuaderno.'",
      armenian: "Տեքստում ասվում է. «Նա իր տետրում նոր բառեր է գրում»:"
    }
  },
  {
    id: "q4",
    spanishQuestion: "¿Qué encuentra Lucía en el parque después de la escuela?",
    armenianQuestion: "Ի՞նչ է գտնում Լուչիան այգում դպրոցից հետո:",
    options: [
      {
        spanish: "Encuentra una flor bonita.",
        armenian: "Մի գեղեցիկ ծաղիկ է գտնում:"
      },
      {
        spanish: "Encuentra una pelota roja.",
        armenian: "Մի կարմիր գնդակ է գտնում:"
      },
      {
        spanish: "Encuentra un perrito pequeño.",
        armenian: "Մի փոքրիկ շնիկ է գտնում:"
      }
    ],
    correctAnswerIndex: 0,
    explanation: {
      spanish: "El texto dice: 'Ella encuentra una flor bonita.'",
      armenian: "Տեքստում ասվում է. «Նա մի գեղեցիկ ծաղիկ է գտնում»:"
    }
  },
  {
    id: "q5",
    spanishQuestion: "¿Cómo duerme Lucía por la noche?",
    armenianQuestion: "Ինչպե՞ս է քնում Լուչիան երեկոյան:",
    options: [
      {
        spanish: "Duerme preocupada por la lección.",
        armenian: "Քնում է՝ անհանգստանալով դասի համար:"
      },
      {
        spanish: "Duerme tranquila.",
        armenian: "Հանգիստ քնում է:"
      },
      {
        spanish: "Duerme con la luz encendida.",
        armenian: "Լույսը վառած է քնում:"
      }
    ],
    correctAnswerIndex: 1,
    explanation: {
      spanish: "El texto dice: 'Después de cenar, Lucía duerme tranquila.'",
      armenian: "Տեքստում ասվում է. «Ընթրիքից հետո Լուչիան հանգիստ քնում է»:"
    }
  }
];

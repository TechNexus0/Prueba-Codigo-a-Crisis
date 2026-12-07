// Banco de retos. Cada pregunta tiene una sola respuesta correcta.
const BRAND = {
  "title": "NEON FIREWALL",
  "subtitle": "Defiende el núcleo digital",
  "tagline": "CENTRO DE CIBERDEFENSA",
  "accent": "#e88550",
  "dark": "#251f37",
  "intro": "Un ataque alteró el motor de retos. Encuentra los errores antes de recuperar el sistema."
};
const LEVELS = [
  {
    "id": 1,
    "name": "Acceso",
    "questions": [
      {
        "id": "B-N1-P1",
        "text": "¿Qué significa que un dato sea booleano?",
        "options": [
          "Una imagen",
          "Verdadero o falso",
          "Un archivo SQL",
          "Una fecha"
        ],
        "correct": 1
      },
      {
        "id": "B-N1-P2",
        "text": "¿Cuál componente admite ingreso de texto?",
        "options": [
          "TextInput",
          "Text",
          "Image",
          "View"
        ],
        "correct": 0
      },
      {
        "id": "B-N1-P3",
        "text": "¿Qué operador se usa en AND lógico?",
        "options": [
          "||",
          "!",
          "&&",
          "==="
        ],
        "correct": 2
      },
      {
        "id": "B-N1-P4",
        "text": "¿Qué acción evita modificar directamente un arreglo de estado?",
        "options": [
          "Mutar con push",
          "Reasignar una constante",
          "Crear una copia con spread",
          "Ignorar cambios"
        ],
        "correct": 2
      }
    ]
  },
  {
    "id": 2,
    "name": "Escudo",
    "questions": [
      {
        "id": "B-N2-P1",
        "text": "¿Cuál es el propósito de un criterio de aceptación?",
        "options": [
          "Decorar interfaces",
          "Definir comportamiento verificable",
          "Instalar Node",
          "Compartir WiFi"
        ],
        "correct": 1
      },
      {
        "id": "B-N2-P2",
        "text": "¿Qué indica un índice fuera de rango?",
        "options": [
          "Acceso a posición inexistente",
          "Clave correcta",
          "Buen rendimiento",
          "Modo oscuro"
        ],
        "correct": 0
      },
      {
        "id": "B-N2-P3",
        "text": "¿Qué ocurre si no se limpia un intervalo duplicado?",
        "options": [
          "Nunca pasa nada",
          "Puede aumentar varias veces",
          "Se crea una BD",
          "Se pierde JSX"
        ],
        "correct": 1
      },
      {
        "id": "B-N2-P4",
        "text": "¿Qué permite la evaluación ternaria?",
        "options": [
          "Elegir entre dos expresiones",
          "Crear disco",
          "Exportar un PDF",
          "Eliminar hooks"
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": 3,
    "name": "Respuesta",
    "questions": [
      {
        "id": "B-N3-P1",
        "text": "¿Qué identificador debe ser estable en listas?",
        "options": [
          "key",
          "fontSize",
          "padding",
          "margin"
        ],
        "correct": 0
      },
      {
        "id": "B-N3-P2",
        "text": "¿Qué representa una transición de estado?",
        "options": [
          "Cambio de condición de la app",
          "Cambio de computador",
          "Tipo de imagen",
          "Modo avión"
        ],
        "correct": 0
      },
      {
        "id": "B-N3-P3",
        "text": "¿Cuál es el resultado de 4 + 3 * 2?",
        "options": [
          "14",
          "10",
          "12",
          "7"
        ],
        "correct": 1
      },
      {
        "id": "B-N3-P4",
        "text": "¿Cómo se comprueba un defecto corregido?",
        "options": [
          "Solo leyendo el título",
          "Ejecutando el caso que fallaba",
          "Cambiando el color",
          "Reiniciando el PC"
        ],
        "correct": 1
      }
    ]
  }
];
module.exports = { BRAND, LEVELS };

window.lessonData = {
  "id": "sqai-decyzje-01",
  "title": "Od grafu przyczynowo-skutkowego do tablicy decyzyjnej",
  "review": "Wróć do pierwszej części lekcji. Zapisz dane i sprawdź założenia na prostszym przykładzie.",
  "reflection": "Jak zmieni się graf, jeżeli kupon będzie działać również bez aktywnego konta?",
  "questions": [
    {
      "prompt": "Ile kombinacji obejmuje R1?",
      "why": "Dwa niezależne warunki mają po dwie wartości.",
      "answer": 4.0,
      "hints": [
        "Policz kreski w R1.",
        "Dla każdej wartości B rozważ obie wartości C."
      ],
      "kind": "quick"
    },
    {
      "prompt": "Ile trójek spełnia warunek przyznania rabatu?",
      "why": "R3 obejmuje dwie, R4 jedną.",
      "answer": 3.0,
      "hints": [
        "Wybierz kolumny z decyzją 1.",
        "Dodaj ich liczebności."
      ]
    },
    {
      "prompt": "Ile trójek daje różne wyniki obu formuł?",
      "why": "Przy A = 0 i C = 1 wartość B jest dowolna.",
      "answer": 2.0,
      "hints": [
        "Kiedy sam kupon wystarcza w drugiej formule?",
        "Ustal A = 0 i C = 1. Zmień B."
      ]
    },
    {
      "prompt": "Ile kombinacji ma pięć niezależnych warunków binarnych?",
      "why": "Każdy z pięciu warunków podwaja liczbę kombinacji.",
      "answer": 32.0,
      "kind": "check"
    },
    {
      "prompt": "Ile kombinacji reprezentuje kolumna z trzema niezależnymi warunkami dowolnymi i resztą ustaloną?",
      "why": "Każda z trzech dowolnych wartości daje dwie możliwości.",
      "answer": 8.0,
      "kind": "check"
    }
  ]
};

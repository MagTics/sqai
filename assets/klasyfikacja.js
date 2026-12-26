window.lessonData = {
  "id": "sqai-klasyfikacja-01",
  "title": "Jak opisać test bez mieszania kryteriów?",
  "review": "Wróć do pierwszej części lekcji. Zapisz dane i sprawdź założenia na prostszym przykładzie.",
  "reflection": "Opisz jeden test na pięciu niezależnych osiach klasyfikacji.",
  "questions": [
    {
      "prompt": "Czy przegląd wymagań wymaga wykonania badanego programu?",
      "why": "To przykład testowania statycznego.",
      "choices": [
        "Nie",
        "Tak"
      ],
      "answer": 0,
      "hints": [
        "Co jest obiektem przeglądu?",
        "Czy wymagania są wykonywalnym programem?"
      ],
      "kind": "quick"
    },
    {
      "prompt": "Który test odtwarza awarię po poprawce?",
      "why": "Celem jest potwierdzenie skuteczności naprawy.",
      "choices": [
        "Dymny z definicji",
        "Obciążeniowy",
        "Potwierdzający"
      ],
      "answer": 2,
      "hints": [
        "Dlaczego powtarzasz próbę?",
        "Czy badasz dokładnie wcześniejszą awarię?"
      ]
    },
    {
      "prompt": "Ile z 200 wyszukiwań musi spełnić limit, aby osiągnąć co najmniej 95%? Podaj minimum.",
      "why": "0,95 razy 200 daje 190.",
      "answer": 190.0,
      "hints": [
        "Oblicz udział wymaganych wyników.",
        "Pięć procent z 200 to 10."
      ]
    },
    {
      "prompt": "Dane dobrano tak, by wykonać każdą gałąź programu. Jakiej techniki użyto?",
      "why": "Znajomość struktury sterowania wyznaczyła dane.",
      "choices": [
        "Czarnoskrzynkowej",
        "Białoskrzynkowej"
      ],
      "answer": 1,
      "kind": "check"
    },
    {
      "prompt": "Po zmianie eksportu sprawdzamy działający wcześniej import. Jaki jest cel?",
      "why": "Badamy możliwy skutek uboczny zmiany.",
      "choices": [
        "Wykrycie regresji",
        "Potwierdzenie naprawy eksportu"
      ],
      "answer": 0,
      "kind": "check"
    }
  ]
};

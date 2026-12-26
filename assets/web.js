window.lessonData = {
  "id": "sqai-web-02",
  "title": "Automatyzacja testów przeglądarkowych",
  "review": "Wróć do pierwszej części lekcji. Zapisz dane i sprawdź założenia na prostszym przykładzie.",
  "reflection": "Które asercje pozostaną potrzebne po zmianie narzędzia?",
  "questions": [
    {
      "prompt": "Co decyduje o wykryciu niepoprawnego wyniku?",
      "why": "Test potrzebuje kryterium oceny.",
      "choices": [
        "Samo nagranie kliknięć",
        "Porównanie z oczekiwaniem"
      ],
      "answer": 1,
      "hints": [
        "Czy program może wyświetlić złą kwotę po właściwych kliknięciach?",
        "Która operacja sprawdza treść?"
      ],
      "kind": "quick"
    },
    {
      "prompt": "Ile kwot sprawdza jeden pełny przebieg testu w przykładzie?",
      "why": "Istotne są stan początkowy, zmiana i powrót.",
      "answer": 3.0,
      "hints": [
        "Czy pierwsza cena też jest porównywana?",
        "Policz elementy listy w pętli."
      ]
    },
    {
      "prompt": "Czy obecność fragmentu „50 zł” wyklucza kwotę „150 zł”?",
      "why": "Ciąg 50 zł jest końcowym fragmentem dłuższego napisu.",
      "choices": [
        "Tak",
        "Nie"
      ],
      "answer": 1,
      "hints": [
        "Porównaj znaki od końca.",
        "Odróżnij zawieranie od równości."
      ]
    },
    {
      "prompt": "Co oznacza przekroczenie czasu oczekiwania?",
      "why": "Przyczyną może być również problem środowiska lub lokalizatora.",
      "choices": [
        "Warunku nie zaobserwowano w limicie",
        "Na pewno błędny cennik"
      ],
      "answer": 0,
      "kind": "check"
    },
    {
      "prompt": "Czy test podglądu potwierdza trwałe zapisanie zamówienia?",
      "why": "Test nie obejmuje wysłania i ponownego odczytu.",
      "choices": [
        "Tak",
        "Nie"
      ],
      "answer": 1,
      "kind": "check"
    }
  ]
};

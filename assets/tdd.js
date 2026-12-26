window.lessonData = {
  "id": "sqai-tdd-01-2",
  "title": "Wytwarzanie sterowane testami",
  "review": "Wróć do pierwszej części lekcji. Zapisz dane i sprawdź założenia na prostszym przykładzie.",
  "reflection": "Jak sprawdzić, czy refaktoryzacja zmieniła działanie funkcji?",
  "questions": [
    {
      "prompt": "Co powinno spowodować pierwsze niepowodzenie testu?",
      "why": "Test musi dotrzeć do asercji.",
      "choices": [
        "Nieprawidłowa nazwa pliku",
        "Niespełnione oczekiwanie"
      ],
      "answer": 1,
      "hints": [
        "Czy moduł został zaimportowany?",
        "Odróżnij problem uruchomienia od wyniku funkcji."
      ],
      "kind": "quick"
    },
    {
      "prompt": "Ile złotych zapłacą dwie osoby z materiałami?",
      "why": "Dwie osoby płacą po 40 zł.",
      "answer": 80,
      "hints": [
        "Oblicz cenę jednostkową.",
        "Dopłata dotyczy każdej osoby."
      ]
    },
    {
      "prompt": "Który przypadek ujawni stałą kwotę 30 zł?",
      "why": "Dwie osoby powinny zapłacić 60 zł.",
      "choices": [
        "Dwie osoby bez materiałów",
        "Jedna osoba bez materiałów"
      ],
      "answer": 0,
      "hints": [
        "Znajdź inną cenę niż 30 zł.",
        "Pomnóż stawkę przez liczbę osób."
      ]
    },
    {
      "prompt": "Czy refaktoryzacja powinna sama zmienić wymagane zachowanie?",
      "why": "Zmienia się struktura kodu.",
      "choices": [
        "Nie",
        "Tak"
      ],
      "answer": 0,
      "kind": "check"
    },
    {
      "prompt": "Jakiego wyjątku oczekujemy dla grupy o zerowej liczebności?",
      "why": "Tak określono kontrakt funkcji.",
      "choices": [
        "KeyError",
        "ValueError"
      ],
      "answer": 1,
      "kind": "check"
    }
  ]
};

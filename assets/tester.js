window.lessonData = {
  "id": "sqai-tester-01",
  "title": "Warsztat testera i zasady testowania",
  "review": "Wróć do pierwszej części lekcji. Zapisz dane i sprawdź założenia na prostszym przykładzie.",
  "reflection": "Jak uzupełnić zestaw testów po dodaniu obsługi kolejnego kraju?",
  "questions": [
    {
      "prompt": "Które zdanie jest obserwacją?",
      "why": "Odczyt ekranu nie przesądza o przyczynie.",
      "choices": [
        "Ekran pokazuje 9.00",
        "Baza przechowuje zły czas",
        "Autor pomylił strefy"
      ],
      "answer": 0,
      "hints": [
        "Co widzi użytkownik?",
        "Które zdanie nie wymaga znajomości implementacji?"
      ],
      "kind": "quick"
    },
    {
      "prompt": "Ile konfiguracji tworzą 4 przeglądarki, 3 strefy i 2 języki, jeśli wszystkie połączenia są możliwe?",
      "why": "Dla każdej przeglądarki mamy sześć par języka i strefy.",
      "answer": 24.0,
      "hints": [
        "Rozważ jedną przeglądarkę.",
        "Pomnóż liczby niezależnych wyborów."
      ]
    },
    {
      "prompt": "Który zabieg ułatwi ocenę wpływu strefy?",
      "why": "Stałe pozostałe warunki ułatwiają interpretację.",
      "choices": [
        "Zmiana tylko strefy",
        "Zmiana strefy i wersji planu"
      ],
      "answer": 0,
      "hints": [
        "Jaki czynnik badasz?",
        "Jak wykluczyć zmianę danych?"
      ]
    },
    {
      "prompt": "Kiedy można wykryć sprzeczne wymagania?",
      "why": "Wymagania można porównać bez wykonania programu.",
      "choices": [
        "Dopiero po wdrożeniu",
        "Podczas ich przeglądu"
      ],
      "answer": 1,
      "kind": "check"
    },
    {
      "prompt": "Wszystkie testy przeszły. Czy wyklucza to defekty poza badanym zakresem?",
      "why": "Wynik nie obejmuje niewykonanych przypadków.",
      "choices": [
        "Nie",
        "Tak"
      ],
      "answer": 0,
      "kind": "check"
    }
  ]
};

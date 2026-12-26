window.lessonData = {
  "id": "sqai-gui-01-2",
  "title": "Testowanie interfejsu",
  "review": "Wróć do pierwszej części lekcji. Zapisz dane i sprawdź założenia na prostszym przykładzie.",
  "reflection": "Jak wykazać różnicę między błędem podglądu a błędem zapisu?",
  "questions": [
    {
      "prompt": "Skąd wyprowadzono oczekiwaną wysokość obrazu?",
      "why": "Pomiary źródłowe są niezależne od edytora.",
      "choices": [
        "Z wyniku programu",
        "Z proporcji oryginału"
      ],
      "answer": 1,
      "hints": [
        "Co było znane przed próbą?",
        "Rozważ początkowe wymiary."
      ],
      "kind": "quick"
    },
    {
      "prompt": "Jaka jest wysokość obrazu o proporcjach 3 do 2 po ustawieniu szerokości 900 pikseli?",
      "why": "900 × 2/3 = 600.",
      "answer": 600,
      "hints": [
        "Który wymiar odpowiada trzem częściom?",
        "Podziel szerokość przez trzy i pomnóż przez dwa."
      ]
    },
    {
      "prompt": "Co umożliwia odtworzenie przykładowej rozbieżności?",
      "why": "Wynik zależy od stanu opcji.",
      "choices": [
        "Sekwencja działań wraz ze stanem opcji",
        "Sam rozmiar końcowy"
      ],
      "answer": 0,
      "hints": [
        "Czy ten sam rozmiar bywa prawidłowy?",
        "Który krok zmienia znaczenie wyniku?"
      ]
    },
    {
      "prompt": "Co jest bezpośrednią obserwacją?",
      "why": "Wartość można odczytać z ekranu.",
      "choices": [
        "Programista pominął warunek",
        "Edytor pokazuje 800 pikseli"
      ],
      "answer": 1,
      "kind": "check"
    },
    {
      "prompt": "Czy działanie myszy potwierdza obsługę klawiaturą?",
      "why": "Potrzebne są osobne próby.",
      "choices": [
        "Nie",
        "Tak"
      ],
      "answer": 0,
      "kind": "check"
    }
  ]
};

window.lessonData = {
  "id": "sqai-kombinacje-01",
  "title": "Testowanie kombinatoryczne i tablice ortogonalne",
  "review": "Wróć do pierwszej części lekcji. Zapisz dane i sprawdź założenia na prostszym przykładzie.",
  "reflection": "Które dodatkowe konfiguracje wybierzesz, jeżeli najwięcej reklamacji dotyczy przelewów?",
  "questions": [
    {
      "prompt": "Ile różnych par kolumn można wybrać z trzech kolumn?",
      "why": "Są to pary 1–2, 1–3 oraz 2–3.",
      "answer": 3.0,
      "hints": [
        "Czy kolejność kolumn ma znaczenie?",
        "Połącz każdą kolumnę z kolejnymi."
      ],
      "kind": "quick"
    },
    {
      "prompt": "Ile różnych par wartości, liczonych osobno dla każdej pary kolumn, obejmują T1–T4?",
      "why": "Trzy pary kolumn mają po cztery kombinacje.",
      "answer": 12.0,
      "hints": [
        "Policz pary w dwóch pierwszych kolumnach.",
        "Powtórz rachunek dla wszystkich par kolumn."
      ]
    },
    {
      "prompt": "Ile par wartości traci zestaw T1–T4 po usunięciu T2?",
      "why": "T2 wnosi po jednej unikatowej parze dla każdej pary kolumn.",
      "answer": 3.0,
      "hints": [
        "Sprawdź, czy pary się powtarzają.",
        "Każdy wiersz wyznacza trzy pary."
      ]
    },
    {
      "prompt": "Ile pełnych konfiguracji tworzą cztery parametry o trzech wartościach każdy, bez ograniczeń?",
      "why": "Iloczyn czterech trójek wynosi 81.",
      "answer": 81.0,
      "kind": "check"
    },
    {
      "prompt": "Czy pełne pokrycie par gwarantuje każdą trójkę przy trzech niezależnych parametrach binarnych?",
      "why": "T1–T4 stanowią kontrprzykład.",
      "choices": [
        "Nie",
        "Tak"
      ],
      "answer": 0,
      "kind": "check"
    }
  ]
};

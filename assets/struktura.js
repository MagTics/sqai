window.lessonData = {
  "id": "sqai-struktura-01",
  "title": "Pokrycie kodu i testowanie przejść między stanami",
  "review": "Wróć do pierwszej części lekcji. Zapisz dane i sprawdź założenia na prostszym przykładzie.",
  "reflection": "Jakie twierdzenie o jakości da się uzasadnić samym raportem pokrycia?",
  "questions": [
    {
      "prompt": "Ile wyników logicznych ma pojedyncza decyzja w funkcji oplata?",
      "why": "Warunek jest prawdziwy albo fałszywy.",
      "answer": 2.0,
      "hints": [
        "Czy liczba instrukcji wyznacza liczbę wyników?",
        "Rozważ wartości True i False."
      ],
      "kind": "quick"
    },
    {
      "prompt": "Które wywołanie ujawni błędną kwotę początkową 15 zamiast 12?",
      "why": "Dla abonenta kwota początkowa zostaje zastąpiona zerem.",
      "choices": [
        "oplata(False)",
        "oplata(True)"
      ],
      "answer": 0,
      "hints": [
        "Która instrukcja nadpisuje kwotę?",
        "Wybierz przebieg pomijający zerowanie."
      ]
    },
    {
      "prompt": "Ile par stan–zdarzenie opisuje tabela po rozwinięciu alternatyw?",
      "why": "Trzy stany oraz dwa zdarzenia w każdym stanie dają sześć par.",
      "answer": 6.0,
      "hints": [
        "Rozwiń wiersze z wyrazem „lub”.",
        "Policz możliwości dla każdego stanu."
      ]
    },
    {
      "prompt": "Wykonano 9 z 12 rozpatrywanych gałęzi. Podaj procent pokrycia.",
      "why": "9 podzielone przez 12 daje 0,75.",
      "answer": 75.0,
      "kind": "check"
    },
    {
      "prompt": "Czy test zbudowany wyłącznie na podstawie tabeli stanów w wymaganiach jest czarnoskrzynkowy?",
      "why": "Podstawą jest opis zachowania, bez wglądu w kod.",
      "choices": [
        "Nie",
        "Tak"
      ],
      "answer": 1,
      "kind": "check"
    }
  ]
};

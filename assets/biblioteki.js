window.lessonData = {
  "id": "sqai-biblioteki-02",
  "title": "Dobór bibliotek i testy aplikacji na Androida",
  "review": "Wróć do pierwszej części lekcji. Zapisz dane i sprawdź założenia na prostszym przykładzie.",
  "reflection": "Które testy zachowają sens po zastąpieniu widoków interfejsem Compose?",
  "questions": [
    {
      "prompt": "Gdzie najprościej sprawdzić czystą funkcję w Kotlinie bez zależności od Androida?",
      "why": "Do obliczenia nie potrzeba urządzenia.",
      "choices": [
        "Wyłącznie na telefonie",
        "W lokalnym teście JVM"
      ],
      "answer": 1,
      "hints": [
        "Czy funkcja wyświetla ekran?",
        "Jakie zależności ma obliczenie?"
      ],
      "kind": "quick"
    },
    {
      "prompt": "Która biblioteka służy do sprawdzania klasycznych widoków Androida?",
      "why": "Espresso umożliwia wyszukiwanie i ocenę widoków.",
      "choices": [
        "Espresso",
        "Jest",
        "PHPUnit"
      ],
      "answer": 0,
      "hints": [
        "W jakim środowisku działa widok?",
        "Wskaż narzędzie używające onView."
      ]
    },
    {
      "prompt": "Ile osób bez materiałów zapłaci łącznie 120 zł?",
      "why": "120 podzielone przez 30 daje 4.",
      "answer": 4.0,
      "hints": [
        "Ile płaci jedna osoba?",
        "Podziel sumę przez stawkę podstawową."
      ]
    },
    {
      "prompt": "Czy poprawna cena wystarcza do potwierdzenia odtworzenia wszystkich pól?",
      "why": "Wiele zestawów danych prowadzi do tej samej kwoty.",
      "choices": [
        "Nie",
        "Tak"
      ],
      "answer": 0,
      "kind": "check"
    },
    {
      "prompt": "Które narzędzie wybierzesz dla testów jednostkowych PHP?",
      "why": "PHPUnit należy do ekosystemu PHP.",
      "choices": [
        "Espresso",
        "PHPUnit"
      ],
      "answer": 1,
      "kind": "check"
    }
  ]
};

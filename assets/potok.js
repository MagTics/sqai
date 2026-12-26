window.lessonData = {
  "id": "sqai-potok-01",
  "title": "Ciągłe testowanie w potoku CI/CD",
  "review": "Wróć do pierwszej części lekcji. Zapisz dane i sprawdź założenia na prostszym przykładzie.",
  "reflection": "Jakie przesłanki uzasadniają wstrzymanie zapisów mimo pomyślnego wyniku testów jednostkowych?",
  "questions": [
    {
      "prompt": "Co wykonuje pokazany plik konfiguracji?",
      "why": "Polecenie uruchamia unittest w katalogu końcowego etapu TDD.",
      "choices": [
        "Wdrożenie formularza",
        "Testy Androida",
        "Testy modułu Python"
      ],
      "answer": 2,
      "hints": [
        "Sprawdź pole run.",
        "Który interpreter jest uruchamiany?"
      ],
      "kind": "quick"
    },
    {
      "prompt": "Czy 0 wykonanych testów potwierdza poprawność cennika?",
      "why": "Żaden przypadek nie dostarczył wyniku.",
      "choices": [
        "Tak",
        "Nie"
      ],
      "answer": 1,
      "hints": [
        "Czy porównano wartości?",
        "Sprawdź liczbę wykonanych metod."
      ]
    },
    {
      "prompt": "Co sprawdzić, gdy skrypt nie połączył się z lokalnym serwerem?",
      "why": "Bez połączenia test nie dotarł do obliczeń.",
      "choices": [
        "Dostępność środowiska",
        "Stawkę za materiały"
      ],
      "answer": 0,
      "hints": [
        "Kiedy wystąpiła przeszkoda?",
        "Czy załadowano formularz?"
      ]
    },
    {
      "prompt": "Czy po udanym teście funkcji Python można pominąć weryfikację niezależnego kodu JavaScript?",
      "why": "Wykonano inną implementację.",
      "choices": [
        "Tak",
        "Nie"
      ],
      "answer": 1,
      "kind": "check"
    },
    {
      "prompt": "Który model zakłada automatyczne wdrożenie każdej zmiany spełniającej warunki?",
      "why": "Automatyczne wdrożenie stanowi dodatkowy etap po integracji.",
      "choices": [
        "Ciągłe wdrażanie",
        "Sama ciągła integracja"
      ],
      "answer": 0,
      "kind": "check"
    }
  ]
};

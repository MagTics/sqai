window.lessonData = {
  "id": "sqai-po-co-01",
  "title": "Po co testować oprogramowanie?",
  "review": "Wróć do pierwszej części lekcji. Zapisz dane i sprawdź założenia na prostszym przykładzie.",
  "reflection": "Jakie skutki ma pomylenie ponowienia operacji z nowym zamówieniem?",
  "questions": [
    {
      "prompt": "Co zaobserwowała podróżna?",
      "why": "Widok rachunku jest obserwacją. Przyczyna pozostaje nieznana.",
      "choices": [
        "Dwie pozycje na rachunku",
        "Defekt w bazie danych",
        "Błąd programisty"
      ],
      "answer": 0,
      "hints": [
        "Co można zobaczyć bez kodu?",
        "Oddziel objaw od hipotezy o miejscu defektu."
      ],
      "kind": "quick"
    },
    {
      "prompt": "Ile rozliczonych obciążeń powinno łącznie odpowiadać jednemu skutecznie opłaconemu zamówieniu po dwóch ponowieniach?",
      "why": "Ponowienia dotyczą tej samej transakcji.",
      "answer": 1.0,
      "hints": [
        "Policz zamówienia.",
        "Czy identyfikator się zmienił?"
      ]
    },
    {
      "prompt": "Który dowód pozwala ocenić liczbę przydziałów miejsca?",
      "why": "Rejestr pozwala porównać przydziały dla numeru miejsca i przejazdu.",
      "choices": [
        "Stan baterii",
        "Rejestr przydziałów",
        "Komunikat powitalny"
      ],
      "answer": 1,
      "hints": [
        "Co jest przedmiotem oceny?",
        "Gdzie zapisano powiązanie osoby z miejscem?"
      ]
    },
    {
      "prompt": "W edytorze po otwarciu znika zapisany akapit. Co stwierdzono?",
      "why": "Widoczne zachowanie odbiega od oczekiwanego.",
      "choices": [
        "Przyczynę defektu",
        "Awarię"
      ],
      "answer": 1,
      "kind": "check"
    },
    {
      "prompt": "Co stanowi wyrocznię dla terminu zajęć?",
      "why": "Harmonogram określa wymagany termin.",
      "choices": [
        "Zatwierdzony harmonogram",
        "Poprzedni widok aplikacji"
      ],
      "answer": 0,
      "kind": "check"
    }
  ]
};

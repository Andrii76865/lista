# Lista zadań (To-Do App)

Krótka, responsywna aplikacja internetowa do zarządzania zadaniami do wykonania. 
Aplikacja została stworzona w ramach projektu zaliczeniowego.

## 🔗 Linki
- **Wersja live (działająca aplikacja):** [https://github.com/Andrii76865/lista.git]
- **Wideo prezentujące aplikację:** [https://youtu.be/Oqp3fAOdoRc]

## 🛠 Zastosowane technologie
- HTML5 (semantyczne tagi, formularze)
- CSS3 (Flexbox, responsywny design, zmienne CSS)
- JavaScript (Vanilla JS, manipulacja DOM)
- LocalStorage (trwały zapis danych w przeglądarce)

## ⚡ Główne funkcjonalności
- **Dodawanie zadań:** Użytkownik może dodać zadanie podając tytuł, opis, datę, priorytet oraz status.
- **Wyświetlanie:** Zadania są prezentowane w formie estetycznych kart, z kolorystycznym oznaczeniem priorytetu.
- **Usuwanie:** Możliwość usunięcia zadania z listy (z potwierdzeniem akcji).
- **Edycja (Opcja na 3.5):** Aplikacja **pozwala na edycję** istniejących elementów. Kliknięcie "Edytuj" ładuje dane do formularza w celu ich poprawy.
- **Trwałość danych:** Dane nie znikają po odświeżeniu strony (zapis w LocalStorage).
- **Walidacja formularza:** Sprawdzanie poprawności i kompletności wpisanych danych przed zapisem + komunikaty dla użytkownika.

## 🚀 Instrukcja uruchomienia
Aplikacja nie wymaga instalacji żadnych dodatkowych pakietów ani serwera backendowego.
1. Pobierz repozytorium na swój dysk.
2. Otwórz plik `index.html` w dowolnej nowoczesnej przeglądarce internetowej.
3. Alternatywnie - wejdź na link wersji "Live" umieszczony powyżej.

## 📂 Gdzie znajduje się kluczowy kod?
Cała logika aplikacji znajduje się w pliku `script.js`:
- `form.onsubmit` - odpowiada za walidację oraz dodawanie nowych / aktualizację edytowanych zadań.
- `window.ed = i => {...}` - funkcja ładująca dane zadania do formularza w celu edycji.
- `window.del = i => {...}` - funkcja usuwająca zadanie z tablicy.
- `save()` i `draw()` - funkcje odpowiednio zapisujące stan do LocalStorage i odrysowujące listę na nowo w drzewie DOM.
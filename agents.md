# Wytyczne Projektowe i Instrukcje dla Agenta — Bischop Łódź

Ten dokument definiuje cele, wymagania techniczne, strukturę projektu i zasady wdrożenia dla agenta AI, którego zadaniem jest przygotowanie nowoczesnego, statycznego landing page'a dla firmy wynajmującej auta **"Bischop"** z siedzibą w **Łodzi**.

---

## 1. Informacje o Projekcie i Biznesie

*   **Nazwa firmy:** Bischop Wynajem Aut (Wypożyczalnia Samochodów Bischop)
*   **Adres:** ul. Rzgowska 266, 93-338 Łódź, Polska
*   **Telefon:** +48 609 655 555 (odpowiada za umawianie/rezerwację aut)
*   **Link do wizytówki Google:** [Wizytówka Google](https://share.google/CnYCX52MKcyaE690P)
*   **Facebook:** [Profil Facebook](https://www.facebook.com/profile.php?id=100083366281399#)
*   **Umawianie / Rezerwacja:** Wyłącznie telefonicznie (strona ma kierować ruch na kontakt telefoniczny).
*   **Profil działalności:** Wynajem samochodów (osobowe, miejskie, premium, SUV-y). Usługi skierowane do klientów indywidualnych oraz biznesowych w Łodzi i okolicach.
*   **Cel strony:** Konwersja odwiedzających — głównym celem jest skłonienie użytkownika do bezpośredniego kontaktu telefonicznego w celu rezerwacji samochodu.

---

## 2. Wymagania Techniczne (Tech Stack & Quality Guidelines)

*   **Czysty, semantyczny HTML5:**
    *   Użycie tagów semantycznych: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<figure>`.
    *   Optymalizacja pod kątem SEO (odpowiednia hierarchia nagłówków `h1`, `h2`, `h3`).
*   **Własny CSS (Custom CSS) jako osobny plik:**
    *   **BEZ zewnętrznych frameworków CSS** (całkowity brak Tailwind CSS, Bootstrap itp.). Wszystkie style muszą znajdować się w pliku `style.css` znajdującym się w tym samym folderze co plik HTML.
    *   Stosowanie nowoczesnego CSS: Zmienne CSS (`--primary`, `--bg-color`, itp.), Flexbox, CSS Grid.
    *   Płynne przejścia (`transition`), estetyczne cienie, nowoczesna typografia.
*   **Podejście Mobile-First:**
    *   Style w CSS muszą być pisane zaczynając od najmniejszych ekranów (widoków mobilnych, bez media queries dla małych ekranów).
    *   Dopiero dla większych ekranów (tablet, desktop) należy nadpisywać style wewnątrz `@media (min-width: ...px)`.
*   **Strukturyzowane dane Schema.org (JSON-LD):**
    *   W nagłówku `<head>` strony `src/index.html` musi znajdować się poprawny skrypt ze strukturyzowanymi danymi typu `AutoRental`.
    *   Dane muszą zawierać: nazwę firmy, adres w Łodzi, geolokalizację (szerokość/długość geograficzna), telefon, godziny otwarcia, zakres cenowy oraz obsługiwany obszar.
*   **Lekki JavaScript (Vanilla JS):**
    *   Skrypty w pliku `src/app.js` (umieszczonym obok pliku HTML) do obsługi interaktywnych elementów: menu mobilnego (hamburger), płynnego przewijania, obsługi formularza.
    *   Brak ciężkich zależności zewnętrznych.

---

## 3. Struktura Plików w Projekcie

Wszystkie pliki wchodzące w skład strony internetowej (HTML, CSS, JS) muszą znajdować się w katalogu `src/`:
```
BISCHOP/
├── agents.md          # Niniejszy plik (Wytyczne i instrukcje dla agenta)
└── src/               # Folder zawierający kompletną stronę
    ├── index.html     # Statyczny dokument HTML5 z wdrożonym JSON-LD
    ├── style.css      # Własny plik CSS (obok index.html)
    └── app.js         # Czysty JavaScript do interakcji na stronie (obok index.html)
```

---

## 4. Wytyczne Dotyczące Treści i Sekcji na Stronie

Landing page powinien zawierać następujące sekcje:
1.  **Header:** Logo "Bischop", nawigacja (Flota, O nas, Jak to działa, Kontakt) oraz wyraźny, widoczny przycisk szybkiego kontaktu telefonicznego.
2.  **Hero Section:** Silny nagłówek z jasną informacją o lokalizacji (np. "Wypożyczalnia Samochodów w Łodzi — Bischop"), atrakcyjne hasło, główne wezwanie do działania (CTA - "Zadzwoń i zarezerwuj" lub "Zadzwoń teraz" kierujące na link `tel:+48609655555`) oraz zdjęcie flagowego auta.
3.  **Zalety / Dlaczego my:** Przejrzyste karty z ikonami (np. szybkie umawianie przez telefon, brak ukrytych opłat, podstawienie auta w Łodzi, elastyczne warunki).
4.  **Nasza Flota:** Prezentacja aut podzielona na kategorie (np. Ekonomiczne, Premium, SUV) wraz z cenami za dobę, specyfikacją (skrzynia, paliwo) i przyciskiem Call-To-Action "Zarezerwuj telefonicznie" (link `tel:+48609655555`).
5.  **Jak to działa:** Prosty proces 3-krokowy (1. Wybierz auto, 2. Zadzwoń pod numer +48 609 655 555, 3. Odbierz lub odbierz podstawione auto w Łodzi).
6.  **Opinie Klientów:** Społeczny dowód słuszności (referencje zadowolonych klientów z Łodzi).
7.  **Dane Kontaktowe i Lokalizacja:** Dane adresowe (ul. Rzgowska 266, Łódź), bezpośredni link do wizytówki Google i profilu Facebook, godziny otwarcia. Strona powinna jasno wskazywać kontakt telefoniczny jako jedyną metodę rezerwacji (brak formularza rezerwacji online).
8.  **Footer:** Prawa autorskie, linki prawne, powtórzenie kontaktu telefonicznego oraz odnośniki social media.

---

## 5. Implementacja Schema.org (Wzór dla Agenta)

W sekcji `<head>` pliku `src/index.html` należy osadzić następujący format danych JSON-LD:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "AutoRental",
  "name": "Bischop Wynajem Aut Łódź",
  "image": "https://bischop.pl/assets/images/logo.png",
  "@id": "https://bischop.pl/#business",
  "url": "https://bischop.pl",
  "telephone": "+48 609 655 555",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rzgowska 266",
    "addressLocality": "Łódź",
    "postalCode": "93-338",
    "addressCountry": "PL"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 51.7078,
    "longitude": 19.4811
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "opens": "08:00",
    "closes": "20:00"
  },
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Łódź"
  },
  "sameAs": [
    "https://www.facebook.com/profile.php?id=100083366281399#",
    "https://share.google/CnYCX52MKcyaE690P"
  ]
}
</script>
```

---

## 6. Lista Zadań dla Agenta (Checklista Wdrożeniowa)

- [ ] **Krok 1: Przebudowa struktury HTML (`src/index.html`)**
  - [ ] Całkowite usunięcie importów Tailwind CSS (w tym skryptu Tailwind CDN).
  - [ ] Stworzenie semantycznej struktury HTML5 zgodnej z punktem 4.
  - [ ] Osadzenie danych Schema.org (JSON-LD) dla `AutoRental` w Łodzi w tagu `<head>`.
  - [ ] Przypisanie unikalnych identyfikatorów ID i klas pod własny arkusz stylów.
- [ ] **Krok 2: Opracowanie własnych stylów CSS (`src/style.css`)**
  - [ ] Zdefiniowanie zmiennych CSS dla kolorystyki jasnej (jasny motyw / Light Mode, z wyraźnym, czytelnym i kontrastowym kolorem akcentowym).
  - [ ] Przygotowanie podstawowego arkusza stylów w podejściu mobile-first (dla ekranów smartfonów, bez reguł `@media`).
  - [ ] Dodanie reguł `@media (min-width: 768px)` i `@media (min-width: 1024px)` dla poprawnego i estetycznego wyświetlania na tabletach i komputerach.
  - [ ] Implementacja responsywnego layoutu (użycie flexboxa oraz CSS Grid) dla floty i kart zalet.
- [ ] **Krok 3: Implementacja logiki JS (`src/app.js`)**
  - [ ] Obsługa otwierania i zamykania menu mobilnego na mniejszych ekranach.
  - [ ] Obsługa płynnego przewijania (smooth scroll) dla linków kotwiczących.
  - [ ] Podstawowa walidacja formularza kontaktowego.
- [ ] **Krok 4: Weryfikacja i testy**
  - [ ] Sprawdzenie poprawności struktury HTML i zgodności ze standardem W3C.
  - [ ] Sprawdzenie poprawności Schema.org (JSON-LD).
  - [ ] Testy responsywności na urządzeniach mobilnych i desktopowych.

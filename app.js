(() => {
  "use strict";

  const DEFAULT_GITHUB_OWNER = "ab-hy";
  const DEFAULT_GITHUB_REPO = "character-studio";
  const GITHUB_API_ROOT = "https://api.github.com";
  const GITHUB_DATA_ROOT = "data";
  const GIST_BACKUP_FILENAME = "reremi-world-designer.rwd";
  const GIST_BACKUP_DESCRIPTION = "Reremi WD workspace sync";
  const SHARED_WORLD_FILENAME = "reremi-shared-world.rwd";
  const SHARED_WORLD_FORMAT = "reremi/world-share";
  const GIST_DELETION_TYPES = new Set(["worlds", "characters", "relationships", "maps", "familyTrees", "loreFiles"]);
  const DB_NAME = "character-studio";
  const DB_VERSION = 1;
  const STORE_NAME = "workspace";
  const THEMES = ["dark", "light", "black"];
  const DEFAULT_THEME = "light";
  const DEFAULT_ACCENT_COLOR = "#263e0f";
  const DEFAULT_LANGUAGE = "en";
  const MAX_VERSION_HISTORY = 5;
  const RELEASE_NOTES_SEEN_KEY = "reremi-v2026.2-release-notes-seen";
  const POLISH_TRANSLATIONS = {
    "Character Studio": "Studio Postaci",
    "World": "Świat",
    "Filter workspace by world": "Filtruj widok według świata",
    "Search workspace": "Przeszukaj obszar roboczy",
    "Search all content...": "Szukaj we wszystkich treściach...",
    "Search by name, notes, relationships, and lore.": "Szukaj według nazw, notatek, relacji i wiedzy o świecie.",
    "Content type": "Rodzaj treści",
    "All content": "Cała zawartość",
    "Unassigned": "Nieprzypisane",
    "Start typing to search...": "Zacznij pisać, aby wyszukać...",
    "No results found.": "Nie znaleziono wyników.",
    "Search results": "Wyniki wyszukiwania",
    "Create...": "Utwórz...",
    "Choose what to create.": "Wybierz, co chcesz utworzyć.",
    "Choose a world for this content.": "Wybierz świat dla tej zawartości.",
    "Select a world": "Wybierz świat",
    "Current world": "Bieżący świat",
    "Create a world first to create content in a world.": "Najpierw utwórz świat, aby dodawać w nim zawartość.",
    "Choose a valid world before creating content.": "Wybierz prawidłowy świat przed utworzeniem zawartości.",
    "Relationship": "Relacja",
    "Worldbase folder": "Folder Bazy świata",
    "Reremi WD overview": "Przegląd Reremi WD",
    "Overview": "Przegląd",
    "New in v2026.2": "Nowości w wersji 2026.2",
    "Search": "Wyszukiwanie",
    "Character tags": "Tagi postaci",
    "Live formatting preview": "Podgląd formatowania na żywo",
    "Colored text": "Kolorowy tekst",
    "New backup options": "Nowe opcje kopii zapasowej",
    "Github Gist sync": "Synchronizacja GitHub Gist",
    "Fun zone": "Strefa zabawy",
    "Worldbase folders": "Foldery Bazy świata",
    "Link between Worldbase files": "Łącza między plikami Bazy świata",
    "Reremi now shows an overview of your entire archive when opened": "Po otwarciu Reremi wyświetla teraz przegląd całego archiwum",
    "You can now search in your archive": "Możesz teraz przeszukiwać całe archiwum",
    "Tags can hold values and group characters, letting you easily filter by tag": "Tagi mogą zawierać wartości i grupować postacie, co ułatwia filtrowanie według tagów",
    "Text will now preview formatting while still editing it": "Formatowanie tekstu jest teraz widoczne na żywo podczas edycji",
    "Add color to your text with": "Dodawaj kolory do tekstu za pomocą",
    "color formatting": "formatowania koloru",
    "Export selected worlds to .RWD": "Eksportuj wybrane światy do pliku .RWD",
    "Sync files between devices": "Synchronizuj pliki między urządzeniami",
    "Share a read-only snapshot of your world": "Udostępniaj kopię świata tylko do odczytu",
    "Group Worldbase files into folders": "Grupuj pliki Worldbase w folderach",
    "Enabled linking between Worldbase files via": "Umożliwia łączenie plików Worldbase za pomocą",
    "Worldbase file link": "link do pliku Worldbase",
    "Add some spice to your life with the Fun zone": "Dodaj życiu trochę pikanterii dzięki Strefie zabawy",
    "View previous changes to Worldbase and Character files and restore them": "Przeglądaj poprzednie zmiany plików Bazy świata i postaci oraz je przywracaj",
    "And a lot more of minor refinements...": "I wiele innych drobnych ulepszeń...",
    "Version history": "Historia wersji",
    "Character version history": "Historia wersji postaci",
    "Worldbase version history": "Historia wersji pliku Bazy świata",
    "Preview": "Podgląd",
    "Preview version": "Podgląd wersji",
    "Back to version history": "Wróć do historii wersji",
    "No differences between this saved version and the current version.": "Brak różnic między tą zapisaną wersją a wersją bieżącą.",
    "Text box title": "Tytuł pola tekstowego",
    "Automatic character links": "Automatyczne łącza do postaci",
    "Content": "Treść",
    "Enabled": "Włączone",
    "Disabled": "Wyłączone",
    "Image in saved version": "Obraz w zapisanej wersji",
    "Image in current version": "Obraz w bieżącej wersji",
    "File in saved version": "Plik w zapisanej wersji",
    "File in current version": "Plik w bieżącej wersji",
    "Image attachments": "Załączone obrazy",
    "Portrait filename": "Nazwa pliku portretu",
    " [personal]": " [osobisty]",
    "Information": "Informacje",
    "Untitled resource": "Zasób bez nazwy",
    "No previous versions yet. Previous versions are saved when you make changes.": "Brak poprzednich wersji. Są one zapisywane podczas wprowadzania zmian.",
    "Restoring a version saves the current content as a version too.": "Przywrócenie wersji zapisuje również bieżącą zawartość w historii.",
    "Restore this version": "Przywróć tę wersję",
    "Restore version?": "Przywrócić wersję?",
    "The current version will be saved in history before restoring this version.": "Bieżąca wersja zostanie zapisana w historii przed przywróceniem tej wersji.",
    "Version restored.": "Wersja została przywrócona.",
    "Up to 5 previous versions are kept.": "Przechowywanych jest maksymalnie 5 poprzednich wersji.",
    "Unknown date": "Nieznana data",
    "Loading your workspace…": "Wczytywanie obszaru roboczego…",
    "At a glance": "W skrócie",
    "Worlds": "Światy",
    "Your worlds": "Twoje światy",
    "Recent edits": "Ostatnie zmiany",
    "Unfinished profiles": "Niedokończone profile",
    "No worlds yet": "Nie ma jeszcze światów",
    "Create a world to organize characters and Worldbase notes.": "Utwórz świat, aby uporządkować postacie i notatki w Bazie świata.",
    "No recent edits yet.": "Brak ostatnich zmian.",
    "All profiles are looking complete.": "Wszystkie profile wyglądają na ukończone.",
    "Name missing": "Brak imienia",
    "Description needed": "Brak opisu",
    "Continue editing": "Kontynuuj edycję",
    "Open characters": "Otwórz postacie",
    "Open relationships": "Otwórz relacje",
    "Open family trees": "Otwórz drzewa rodzinne",
    "Open Worldbase files": "Otwórz pliki Bazy świata",
    "Character": "Postać",
    "Worldbase": "Baza świata",
    "Worldbase file": "Plik Bazy świata",
    "Workspace": "Obszar roboczy",
    "Characters": "Postacie",
    "Relationships": "Relacje",
    "Tag": "Tag",
    "＋ Add new tag...": "＋ Dodaj nowy tag...",
    "Add new tag": "Dodaj nowy tag",
    "Add tag": "Dodaj tag",
    "Tag name": "Nazwa tagu",
    "Show tag for this character only": "Pokaż tag tylko dla tej postaci",
    "Enter a tag name.": "Wpisz nazwę tagu.",
    "Choose a tag before saving a value.": "Wybierz tag przed zapisaniem wartości.",
    "A tag with that name already exists. Select it from the list.": "Tag o tej nazwie już istnieje. Wybierz go z listy.",
    "Filter by tag": "Filtruj według tagu",
    "Show characters with any selected tag.": "Pokaż postacie z dowolnym wybranym tagiem.",
    "Personal tags": "Tagi osobiste",
    "All values": "Wszystkie wartości",
    "No value": "Brak wartości",
    "Tag value": "Wartość tagu",
    "No tags available in this world.": "Brak tagów w tym świecie.",
    "No tags available.": "Brak dostępnych tagów.",
    "No characters match the selected tags.": "Żadne postacie nie pasują do wybranych tagów.",
    "Clear tag filter": "Wyczyść filtr tagów",
    "Clear": "Wyczyść",
    "Apply": "Zastosuj",
    "Compatibility": "Zgodność",
    "Compatibility rate": "Wskaźnik zgodności",
    "Compatibility based on character names and information values.": "Zgodność obliczana na podstawie imion postaci i wartości informacji.",
    "Relationship chart zoom": "Powiększenie wykresu relacji",
    "Zoom in": "Powiększ",
    "Zoom out": "Pomniejsz",
    "Fit": "Dopasuj",
    "Fit relationship chart": "Dopasuj wykres relacji",
    "Relationship chart": "Wykres relacji",
    "Drag or use arrow keys to move the chart. Use the buttons or Ctrl+scroll to zoom.": "Przeciągnij lub użyj klawiszy strzałek, aby przesunąć wykres. Użyj przycisków lub Ctrl+kółko myszy, aby zmienić powiększenie.",
    "Family tree": "Drzewo rodzinne",
    "Family trees": "Drzewa rodzinne",
    "World lore": "Wiedza o świecie",
    "Auto-save on": "Automatyczny zapis włączony",
    "Saved in browser": "Zapisano w przeglądarce",
    "Saving in browser…": "Zapisywanie w przeglądarce…",
    "Browser save failed": "Nie udało się zapisać w przeglądarce",
    "Settings": "Ustawienia",
    "GitHub Gist sync (beta)": "Synchronizacja GitHub Gist (beta)",
    "File-based import and export": "Import i eksport plików",
    "GitHub Gist token": "Token GitHub Gist",
    "Validate token": "Sprawdź token",
    "Validating…": "Sprawdzanie…",
    "Token validated and saved in this browser.": "Token sprawdzony i zapisany w tej przeglądarce.",
    "Create a classic token with the gist scope in GitHub settings.": "Utwórz klasyczny token z zakresem gist w ustawieniach GitHub.",
    "The token is saved in this browser and persists after reload. It is not encrypted; anyone who can run code on this site may be able to access it. Clear the field to remove it.": "Token jest zapisywany w tej przeglądarce i pozostaje po odświeżeniu strony. Nie jest szyfrowany; kod uruchomiony w tej witrynie może uzyskać do niego dostęp. Wyczyść pole, aby go usunąć.",
    "GitHub secret Gists are unlisted, not private; anyone with the link can view them.": "Tajne Gisty GitHub nie są publicznie widoczne na liście, ale każdy, kto ma link, może je wyświetlić.",
    "Warning! Github Gist sync is in beta. Remember to make a local copy before syncing in case of data loss.": "Ostrzeżenie! Synchronizacja GitHub Gist jest w wersji beta. Pamiętaj, aby przed synchronizacją utworzyć lokalną kopię na wypadek utraty danych.",
    "Review GitHub Gist sync": "Sprawdź synchronizację GitHub Gist",
    "Choose whether to download the GitHub data or upload the browser workspace. Downloading merges GitHub data into this browser and does not change GitHub. Uploading updates the Gist with the browser workspace.": "Wybierz, czy pobrać dane GitHub, czy przesłać obszar roboczy przeglądarki. Pobranie scala dane z GitHub w tej przeglądarce i nie zmienia GitHub. Przesłanie aktualizuje Gist danymi z obszaru roboczego przeglądarki.",
    "No readable workspace backup was found in GitHub. You can upload the browser workspace to create or update its Gist, or cancel. GitHub will only be changed if you choose Upload browser data.": "Nie znaleziono w GitHub czytelnej kopii obszaru roboczego. Możesz przesłać obszar roboczy przeglądarki, aby utworzyć lub zaktualizować jego Gist, albo anulować. Dane GitHub zostaną zmienione tylko po wybraniu opcji Prześlij dane z przeglądarki.",
    "Upload was not authorized; GitHub was not changed.": "Nie zatwierdzono wysyłania; dane GitHub nie zostały zmienione.",
    "Upload browser data": "Prześlij dane z przeglądarki",
    "Download GitHub data": "Pobierz dane z GitHub",
    "Sync cancelled. No GitHub data was changed.": "Synchronizacja anulowana. Dane w GitHub nie zostały zmienione.",
    "The GitHub Gist backup is too large to read safely.": "Kopia GitHub Gist jest zbyt duża, aby bezpiecznie ją odczytać.",
    "The GitHub Gist backup contains invalid deletion markers.": "Kopia GitHub Gist zawiera nieprawidłowe oznaczenia usunięcia.",
    "The GitHub Gist backup contains an invalid deletion marker.": "Kopia GitHub Gist zawiera nieprawidłowe oznaczenie usunięcia.",
    "The GitHub Gist does not contain valid RWD data.": "GitHub Gist nie zawiera prawidłowych danych RWD.",
    "The GitHub Gist backup could not be downloaded.": "Nie udało się pobrać kopii z GitHub Gist.",
    "The browser workspace is newer than GitHub Gist. Use Sync now to upload it.": "Obszar roboczy w przeglądarce jest nowszy niż GitHub Gist. Użyj opcji Synchronizuj teraz, aby go wysłać.",
    "Downloaded and merged GitHub Gist data.": "Pobrano i scalono dane z GitHub Gist.",
    "GitHub Gist is up to date.": "GitHub Gist jest aktualny.",
    "The GitHub Gist keeps changing. Sync again to review the latest backup.": "GitHub Gist ciągle się zmienia. Uruchom synchronizację ponownie, aby sprawdzić najnowszą kopię.",
    "Sync now": "Synchronizuj teraz",
    "Data synced": "Dane zsynchronizowane",
    "Syncing…": "Synchronizowanie…",
    "Enter a GitHub token with the gist scope.": "Wpisz token GitHub z zakresem gist.",
    "GitHub Gist token is not connected.": "Token GitHub Gist nie jest połączony.",
    "Data synced to GitHub Gist.": "Dane zsynchronizowano z GitHub Gist.",
    "Sync finished, but changes were made while it was uploading. Sync again to include them.": "Synchronizacja zakończona, ale podczas wysyłania wprowadzono zmiany. Zsynchronizuj ponownie, aby je uwzględnić.",
    "World information": "Informacje o świecie",
    "Select a world to view its information.": "Wybierz świat, aby wyświetlić informacje o nim.",
    "Linked files": "Powiązane pliki",
    "None": "Brak",
    "File": "Plik",
    "Untitled": "Bez nazwy",
    "Coming soon!": "Wkrótce!",
    "Open shared world": "Otwórz udostępniony świat",
    "Return to my workspace": "Wróć do mojego obszaru roboczego",
    "Viewing a read-only public snapshot": "Oglądasz publiczną kopię tylko do odczytu",
    "World sharing": "Udostępnianie światów",
    "Share a world": "Udostępnij świat",
    "Publish read-only snapshots that anyone with the code can view. Published worlds are public on GitHub; do not include private information.": "Publikuj kopie tylko do odczytu, które może wyświetlić każda osoba z kodem. Udostępnione światy są publiczne w GitHubie; nie umieszczaj w nich prywatnych informacji.",
    "Select a world to share": "Wybierz świat do udostępnienia",
    "Reremi link": "Link Reremi",
    "Removed world share": "Udostępnienie usuniętego świata",
    "No public snapshot has been published for this world.": "Nie opublikowano jeszcze publicznej kopii tego świata.",
    "Create a world before sharing it.": "Utwórz świat, zanim go udostępnisz.",
    "A validated GitHub Gist token is required. Validate one in Settings → Import and export.": "Wymagany jest sprawdzony token GitHub Gist. Sprawdź go w Ustawienia → Import i eksport.",
    "Paste a share code or GitHub Gist URL. The public snapshot opens in read-only mode and does not change your workspace.": "Wklej kod udostępnienia lub adres URL GitHub Gist. Publiczna kopia otworzy się w trybie tylko do odczytu i nie zmieni Twojego obszaru roboczego.",
    "GitHub Gist code or URL": "Kod lub adres URL GitHub Gist",
    "Revoke public share?": "Cofnąć udostępnienie publiczne?",
    "Copied.": "Skopiowano.",
    "Select and copy the code from the field.": "Zaznacz i skopiuj kod z pola.",
    "Publish public snapshot": "Opublikuj publiczną kopię",
    "Update public snapshot": "Zaktualizuj publiczną kopię",
    "Public snapshot code": "Kod publicznej kopii",
    "Copy code": "Kopiuj kod",
    "Revoke public share": "Cofnij udostępnienie publiczne",
    "Open a shared world": "Otwórz udostępniony świat",
    "Paste a share code or GitHub Gist URL.": "Wklej kod udostępnienia lub adres URL GitHub Gist.",
    "Share code or Gist URL": "Kod udostępnienia lub adres URL Gist",
    "Load shared world": "Wczytaj udostępniony świat",
    "Enter a valid GitHub Gist code or URL.": "Wpisz prawidłowy kod lub adres URL GitHub Gist.",
    "This code is not a public Reremi world share.": "Ten kod nie wskazuje publicznego udostępnionego świata Reremi.",
    "This public share contains invalid world data.": "To publiczne udostępnienie zawiera nieprawidłowe dane świata.",
    "Public Gist sharing requires a validated GitHub Gist token.": "Udostępnianie przez publiczny Gist wymaga sprawdzonego tokenu GitHub Gist.",
    "GitHub did not create a public share.": "GitHub nie utworzył publicznego udostępnienia.",
    "Save or cancel current edits before sharing or opening a shared world.": "Zapisz lub anuluj bieżące zmiany przed udostępnieniem lub otwarciem udostępnionego świata.",
    "Save or cancel current edits before opening a shared world.": "Zapisz lub anuluj bieżące zmiany przed otwarciem udostępnionego świata.",
    "Anyone with this code can view this public snapshot. The code is not an access password; GitHub public Gists may be discoverable.": "Każda osoba z tym kodem może wyświetlić publiczną kopię. Kod nie jest hasłem dostępu; publiczne Gisty GitHub mogą być wyszukiwalne.",
    "Updating replaces the snapshot at the same code. Revoking deletes that public Gist.": "Aktualizacja zastępuje kopię pod tym samym kodem. Cofnięcie udostępnienia usuwa ten publiczny Gist.",
    "The public world snapshot was published.": "Opublikowano publiczną kopię świata.",
    "The public world snapshot was updated.": "Zaktualizowano publiczną kopię świata.",
    "The public share exists, but its code could not be saved in this browser.": "Udostępnienie publiczne istnieje, ale nie udało się zapisać jego kodu w tej przeglądarce.",
    "The public world share was revoked.": "Cofnięto publiczne udostępnienie świata.",
    "The share was revoked, but its removal could not be saved in this browser.": "Cofnięto udostępnienie, ale nie udało się zapisać jego usunięcia w tej przeglądarce.",
    "Could not load the public world snapshot.": "Nie udało się wczytać publicznej kopii świata.",
    "Could not read the public world snapshot safely.": "Nie można bezpiecznie odczytać publicznej kopii świata.",
    "Open documentation": "Otwórz dokumentację",
    "Show keyboard shortcuts": "Pokaż skróty klawiaturowe",
    "Keyboard shortcuts": "Skróty klawiaturowe",
    "Open Settings": "Otwórz ustawienia",
    "Focus world selector": "Przejdź do wyboru świata",
    "Go to Overview": "Przejdź do ekranu głównego",
    "Open world information": "Otwórz informacje o świecie",
    "Move through the current list": "Poruszaj się po bieżącej liście",
    "Open character filters": "Otwórz filtry postaci",
    "Clear character filters": "Wyczyść filtry postaci",
    "Create in the current view": "Utwórz element w bieżącym widoku",
    "Create a world": "Utwórz świat",
    "Delete the selected item": "Usuń wybrany element",
    "Review GitHub sync choices": "Sprawdź opcje synchronizacji GitHub",
    "Open world sharing": "Otwórz udostępnianie świata",
    "YOUR LIBRARY": "TWOJA BIBLIOTEKA",
    "Select a character to edit their details.": "Wybierz postać, aby edytować jej szczegóły.",
    "Lore files are saved with their world.": "Pliki z wiedzą są zapisywane w przypisanym świecie.",
    "Close dialog": "Zamknij okno",
    "Add character": "Dodaj postać",
    "Add family tree": "Dodaj drzewo rodzinne",
    "Add lore text file": "Dodaj plik z wiedzą",
    "Characters ": "Postacie ",
    "ALL WORLDS": "WSZYSTKIE ŚWIATY",
    "Open": "Otwórz",
    "Download": "Pobierz",
    "Open in a new tab": "Otwórz w nowej karcie",
    "Download file": "Pobierz plik",
    "Open photo": "Otwórz zdjęcie",
    "＋ Add": "＋ Dodaj",
    "Edit character": "Edytuj postać",
    "Information": "Informacje",
    "Reset options": "Opcje resetowania",
    "World transfer": "Transfer między światami",
    "Transfer between worlds": "Przenoszenie między światami",
    "Move data between worlds": "Przenieś dane między światami",
    "Move or copy all content assigned to one world. The worlds themselves stay in place.": "Przenieś lub skopiuj całą zawartość przypisaną do jednego świata. Same światy pozostaną bez zmian.",
    "Source world": "Świat źródłowy",
    "Destination world": "Świat docelowy",
    "Transfer mode": "Tryb transferu",
    "Content assigned to this world": "Zawartość przypisana do tego świata",
    "Legacy maps": "Starsze mapy relacji",
    "Connections follow transferred characters; connections to characters outside the source world stay linked.": "Relacje pozostają połączone z przenoszonymi postaciami; relacje z postaciami spoza świata źródłowego pozostają połączone.",
    "Copying adds Worldbase files to the destination as shared files; their text and references are unchanged.": "Kopiowanie dodaje pliki Bazy świata do świata docelowego jako współdzielone pliki; ich tekst i odnośniki pozostają bez zmian.",
    "Files saved outside this browser are not changed.": "Pliki zapisane poza tą przeglądarką nie zostaną zmienione.",
    "Move world contents?": "Przenieść zawartość świata?",
    "Copy world contents?": "Skopiować zawartość świata?",
    "Move all content from the source world to the destination? This cannot be undone.": "Przenieść całą zawartość ze świata źródłowego do docelowego? Tej operacji nie można cofnąć.",
    "Copy all content from the source world to the destination? Existing content will stay unchanged.": "Skopiować całą zawartość ze świata źródłowego do docelowego? Istniejąca zawartość pozostanie bez zmian.",
    "Move content": "Przenieś zawartość",
    "Copy content": "Skopiuj zawartość",
    "Choose two different worlds.": "Wybierz dwa różne światy.",
    "Save or cancel current edits before transferring world content.": "Zapisz lub anuluj bieżące zmiany przed przeniesieniem zawartości świata.",
    "World content moved.": "Zawartość świata została przeniesiona.",
    "World content copied.": "Zawartość świata została skopiowana.",
    "Remove currently selected world": "Usuń wybrany świat",
    "Remove world": "Usuń świat",
    "Choose what to do with this world and its contents.": "Wybierz, co zrobić z tym światem i jego zawartością.",
    "Remove current world and all of its connected contents": "Usuń bieżący świat i całą jego powiązaną zawartość",
    "Unlink contents from world": "Odłącz zawartość od świata",
    "Removing contents also deletes shared Worldbase files and connections to characters in other worlds. Other trees and maps lose references to deleted characters.": "Usunięcie zawartości usuwa także współdzielone pliki Bazy świata i połączenia z postaciami w innych światach. Inne drzewa i mapy tracą odniesienia do usuniętych postaci.",
    "Unlinking keeps contents and their other world assignments. Files saved outside the browser are not changed.": "Odłączenie zachowuje zawartość i jej przypisania do innych światów. Pliki zapisane poza przeglądarką nie są zmieniane.",
    "Remove world and contents?": "Usunąć świat i zawartość?",
    "This deletes the world and its connected contents, including shared files and connections. This cannot be undone. Files saved outside the browser are not changed.": "Spowoduje to usunięcie świata i powiązanej zawartości, w tym współdzielonych plików i połączeń. Tej operacji nie można cofnąć. Pliki zapisane poza przeglądarką nie są zmieniane.",
    "Unlink and remove world?": "Odłączyć zawartość i usunąć świat?",
    "This removes the world but keeps its contents and their other world assignments. Files saved outside the browser are not changed.": "Spowoduje to usunięcie świata przy zachowaniu zawartości i jej przypisań do innych światów. Pliki zapisane poza przeglądarką nie są zmieniane.",
    "Remove world and contents": "Usuń świat i zawartość",
    "Unlink and remove world": "Odłącz i usuń świat",
    "World and connected contents removed.": "Świat i powiązana zawartość zostały usunięte.",
    "World removed; contents kept.": "Świat został usunięty, a zawartość zachowana.",
    "Select a world before removing it.": "Wybierz świat przed jego usunięciem.",
    "General": "Ogólne",
    "Debug": "Debugowanie",
    "Download RWDexplorer to view data inside of .rwd files.": "Pobierz RWDexplorer, aby przeglądać dane w plikach .rwd.",
    "Worldbase": "Baza świata",
    "Worldbase formatting": "Formatowanie bazy świata",
    "Automatically link to character": "Automatycznie twórz odnośniki do postaci",
    "Enable this in a file's metadata to link exact character names automatically. Family tree names still require their tag.": "Włącz tę opcję w metadanych pliku, aby automatycznie tworzyć odnośniki do dokładnych nazw postaci. Nazwy drzew rodzinnych nadal wymagają znacznika.",
    "Add Worldbase folder": "Dodaj folder Bazy świata",
    "New Worldbase folder": "Nowy folder Bazy świata",
    "Folder name": "Nazwa folderu",
    "No folder": "Bez folderu",
    "Create folder": "Utwórz folder",
    "Folder settings": "Ustawienia folderu",
    "Drag to move within this world": "Przeciągnij, aby przenieść w obrębie tego świata",
    "Drop here to move to the top level": "Upuść tutaj, aby przenieść na najwyższy poziom",
    "Items can only be moved within the same world.": "Elementy można przenosić tylko w obrębie tego samego świata.",
    "A folder cannot be moved into itself or its subfolders.": "Nie można przenieść folderu do niego samego ani do jego podfolderów.",
    "Save folder": "Zapisz folder",
    "Delete folder": "Usuń folder",
    "Delete folder?": "Usunąć folder?",
    "Notes and subfolders will be moved to the parent folder.": "Notatki i podfoldery zostaną przeniesione do folderu nadrzędnego.",
    "Enter a folder name.": "Wpisz nazwę folderu.",
    "A folder with that name already exists here.": "Folder o tej nazwie już tutaj istnieje.",
    "Select a valid world and folder.": "Wybierz prawidłowy świat i folder.",
    "Create a world before adding a folder.": "Utwórz świat przed dodaniem folderu.",
    "Folders": "Foldery",
    "Unassigned notes": "Nieprzypisane notatki",
    "The .rwd file contains invalid Worldbase folders.": "Plik .rwd zawiera nieprawidłowe foldery Bazy świata.",
    "Character text formatting": "Formatowanie tekstu postaci",
    "Embedded file contents": "Zawartość osadzonego pliku",
    "Link to a Worldbase file by its exact name (Files in the current world are preferred; duplicate names may be ambiguous)": "Odnośnik do pliku Bazy świata według jego dokładnej nazwy (pliki z bieżącego świata są preferowane; powtarzające się nazwy mogą być niejednoznaczne)",
    "Image width in px or %": "Szerokość obrazu w px lub %",
    "Worldbase files": "Pliki bazy świata",
    "Created": "Utworzono",
    "Last edited": "Ostatnia edycja",
    "Add a relation": "Dodaj relację",
    "Add ancestor": "Dodaj przodka",
    "Add descendant": "Dodaj potomka",
    "Show all connections": "Pokaż wszystkie relacje",
    "Show relationship chart": "Pokaż wykres relacji",
    "No connections for this character yet.": "Ta postać nie ma jeszcze relacji.",
    "Insert image": "Wstaw obraz",
    "Choose an image file.": "Wybierz plik obrazu.",
    "The editor was closed before the image could be inserted.": "Edytor został zamknięty przed wstawieniem obrazu.",
    "Worldbase file not found or ambiguous": "Nie znaleziono pliku Bazy świata lub nazwa jest niejednoznaczna",
    "Image unavailable": "Obraz jest niedostępny",
    "Title": "Tytuł",
    "Data": "Dane",
    "Edit": "Edytuj",
    "Delete text box?": "Usunąć pole tekstowe?",
    "Delete character": "Usuń postać",
    "Lore file metadata": "Metadane pliku wiedzy",
    "Delete file": "Usuń plik",
    "All worlds": "Wszystkie światy",
    "＋ Add new world…": "＋ Dodaj nowy świat…",
    "No world": "Brak świata",
    "No world assigned": "Nie przypisano świata",
    "Your character library": "Twoja biblioteka postaci",
    "Create a character to keep their portrait, notes, and reference files together.": "Utwórz postać, aby przechowywać jej portret, notatki i pliki referencyjne w jednym miejscu.",
    "Add a character": "Dodaj postać",
    "Add a character to start building this world.": "Dodaj postać, aby rozpocząć tworzenie tego świata.",
    "Create characters in the Characters tab, then connect them here.": "Utwórz postacie na karcie Postacie, a następnie połącz je tutaj.",
    "Characters assigned to this world will appear here.": "Pojawią się tu postacie przypisane do tego świata.",
    "Add characters to begin": "Dodaj postacie, aby rozpocząć",
    "CHARACTER": "POSTAĆ",
    "Character details": "Szczegóły postaci",
    "Draft changes automatically save in this browser.": "Zmiany są automatycznie zapisywane w tej przeglądarce.",
    "Delete character": "Usuń postać",
    "Name": "Nazwa",
    "Character name": "Nazwa postaci",
    "World name": "Nazwa świata",
    "↑ Change portrait": "↑ Zmień portret",
    "Character text": "Tekst postaci",
    "Description is required": "Opis jest wymagany",
    "Required": "Wymagane",
    "＋ Add text box": "＋ Dodaj pole tekstowe",
    "Text box title": "Tytuł pola tekstowego",
    "Write a description...": "Napisz opis…",
    "Add details...": "Dodaj szczegóły…",
    "Delete text box": "Usuń pole tekstowe",
    "Required description cannot be deleted": "Nie można usunąć wymaganego opisu",
    "Delete": "Usuń",
    "Additional resources": "Dodatkowe zasoby",
    "No files added yet.": "Nie dodano jeszcze żadnych plików.",
    "＋ Add files": "＋ Dodaj pliki",
    "Delete file": "Usuń plik",
    "Add file details": "Szczegóły pliku",
    "Description": "Opis",
    "Add a description (optional)": "Dodaj opis (opcjonalnie)",
    "Cancel": "Anuluj",
    "Add file": "Dodaj plik",
    "Enter a name for this file.": "Podaj nazwę pliku.",
    "Untitled character": "Postać bez nazwy",
    "New character": "Nowa postać",
    "New text box": "Nowe pole tekstowe",
    "Add a world": "Dodaj świat",
    "World name cannot be empty.": "Nazwa świata nie może być pusta.",
    "A world with that name already exists.": "Świat o tej nazwie już istnieje.",
    "Add world": "Dodaj świat",
    "New characters will belong to it.": "Nowe postacie będą do niego przypisane.",
    "Choose an image file for the character portrait.": "Wybierz plik graficzny jako portret postaci.",
    "Add at least two characters to create a connection.": "Dodaj co najmniej dwie postacie, aby utworzyć relację.",
    "CHARACTER CONNECTIONS": "RELACJE POSTACI",
    "All worlds": "Wszystkie światy",
    "Selected world": "Wybrany świat",
    "＋ Add connection": "＋ Dodaj relację",
    "Add a connection to draw a tie between characters.": "Dodaj relację, aby połączyć postacie.",
    "Connections": "Relacje",
    "Rename or remove any connection": "Zmień nazwę lub usuń relację",
    "Add a connection": "Dodaj relację",
    "Connection": "Relacja",
    "Connection name": "Nazwa relacji",
    "Connection name between": "Nazwa relacji między",
    "Line color": "Kolor linii",
    "Lavender line": "Lawendowa linia",
    "Sky line": "Błękitna linia",
    "Coral line": "Koralowa linia",
    "Gold line": "Złota linia",
    "Sage line": "Szałwiowa linia",
    "Rose line": "Różowa linia",
    "Blue line": "Niebieska linia",
    "Ivory line": "Kość słoniowa",
    "Lavender": "Lawendowy",
    "Sky": "Błękitny",
    "Coral": "Koralowy",
    "Gold": "Złoty",
    "Sage": "Szałwiowy",
    "Rose": "Różowy",
    "Blue": "Niebieski",
    "Ivory": "Kość słoniowa",
    "Remove": "Usuń",
    "First character": "Pierwsza postać",
    "Second character": "Druga postać",
    "e.g. Friends, rivals, family": "np. Przyjaciele, rywale, rodzina",
    "Choose two different characters.": "Wybierz dwie różne postacie.",
    "Enter a name for this connection.": "Podaj nazwę tej relacji.",
    "Connection name cannot be empty.": "Nazwa relacji nie może być pusta.",
    "Connection added.": "Dodano relację.",
    "Connection removed.": "Usunięto relację.",
    "Rename or remove any connection": "Zmień nazwę lub usuń relację",
    "Character relationship connections": "Relacje między postaciami",
    "Create a family tree": "Utwórz drzewo rodzinne",
    "Start a named tree to add characters and connect ancestors with descendants.": "Utwórz nazwane drzewo, aby dodawać postacie i łączyć przodków z potomkami.",
    "＋ New family tree": "＋ Nowe drzewo rodzinne",
    "FAMILY TREE": "DRZEWO RODZINNE",
    "Add a character": "Dodaj postać",
    "Add the first character": "Dodaj pierwszą postać",
    "New family tree": "Nowe drzewo rodzinne",
    "Tree name": "Nazwa drzewa",
    "e.g. The Alder family": "np. Rodzina Kowalskich",
    "Create tree": "Utwórz drzewo",
    "Enter a name for this family tree.": "Podaj nazwę drzewa rodzinnego.",
    "A family tree with that name already exists.": "Drzewo rodzinne o tej nazwie już istnieje.",
    "No available characters": "Brak dostępnych postaci",
    "Every character is already in this tree.": "Wszystkie postacie są już w tym drzewie.",
    "Create a character in the Characters tab before adding one here.": "Najpierw utwórz postać na karcie Postacie.",
    "Go to Characters": "Przejdź do postaci",
    "Choose an ancestor for the selected character.": "Wybierz przodka wybranej postaci.",
    "Choose a descendant for the selected character.": "Wybierz potomka wybranej postaci.",
    "Choose the first character in this tree.": "Wybierz pierwszą postać w tym drzewie.",
    "Add ancestor": "Dodaj przodka",
    "Add descendant": "Dodaj potomka",
    "Choose which relative to add. The arrow points from ancestor to descendant.": "Wybierz krewnego do dodania. Strzałka wskazuje kierunek od przodka do potomka.",
    "Family tree metadata": "Metadane drzewa rodzinnego",
    "Overview of this family tree and its members.": "Przegląd drzewa rodzinnego i jego członków.",
    "Character metadata": "Metadane postaci",
    "Metadata": "Metadane",
    "Basic information about this character and their saved content.": "Podstawowe informacje o postaci i jej zapisanych materiałach.",
    "Created": "Utworzono",
    "Last edited": "Ostatnia edycja",
    "Portrait": "Portret",
    "No portrait": "Brak portretu",
    "Resources": "Zasoby",
    "Members": "Członkowie",
    "Delete family tree": "Usuń drzewo rodzinne",
    "Family tree metadata": "Metadane drzewa rodzinnego",
    "Delete tree": "Usuń drzewo",
    "Delete family tree?": "Usunąć drzewo rodzinne?",
    "Characters will remain in the library.": "Postacie pozostaną w bibliotece.",
    "Remove character from tree?": "Usunąć postać z drzewa?",
    "The character will remain in the library.": "Postać pozostanie w bibliotece.",
    "Remove from tree": "Usuń z drzewa",
    "Character deleted.": "Usunięto postać.",
    "Family tree deleted.": "Usunięto drzewo rodzinne.",
    "Character removed from family tree.": "Usunięto postać z drzewa rodzinnego.",
    "No file selected": "Nie wybrano pliku",
    "No file selected.": "Nie wybrano pliku.",
    "No file selected": "Nie wybrano pliku",
    "WORLD LORE": "WIEDZA O ŚWIECIE",
    "Your world lore": "Wiedza o świecie",
    "Choose a world to add lore, or create a world first.": "Wybierz świat, aby dodać wiedzę, albo najpierw utwórz świat.",
    "Create a text file to start documenting this world.": "Utwórz plik tekstowy, aby zacząć opisywać ten świat.",
    "Lore file name": "Nazwa pliku z wiedzą",
    "Formatting legend": "Legenda formatowania",
    "Formatted lore content": "Sformatowana treść wiedzy",
    "World lore formatting": "Formatowanie wiedzy o świecie",
    "Formatting appears as you type in the editor. Formatting markers stay visible while editing.": "Formatowanie pojawia się podczas pisania w edytorze. Znaczniki formatowania są widoczne podczas edycji.",
    "<@character name>": "<@nazwa postaci>",
    "<!family tree name>": "<!nazwa drzewa rodzinnego>",
    "Link to a character": "Link do postaci",
    "Open a family tree": "Otwórz drzewo rodzinne",
    "Bold": "Pogrubienie",
    "Muted gray": "Wyszarzenie",
    "Italic": "Kursywa",
    "Underline": "Podkreślenie",
    "Superscript": "Indeks górny",
    "Subscript": "Indeks dolny",
    "Header": "Nagłówek",
    "Smaller header": "Mniejszy nagłówek",
    "Smallest header": "Najmniejszy nagłówek",
    "Delete lore text file?": "Usunąć plik z wiedzą?",
    "This cannot be undone.": "Tej operacji nie można cofnąć.",
    "Lore text file deleted.": "Usunięto plik z wiedzą.",
    "Create a world before adding world lore.": "Utwórz świat, zanim dodasz wiedzę o świecie.",
    "Choose a valid world before adding world lore.": "Wybierz prawidłowy świat, aby dodać wiedzę.",
    "Character": "Postać",
    "Family tree": "Drzewo rodzinne",
    "Appearance": "Wygląd",
    "Theme": "Motyw",
    "Dark": "Ciemny",
    "Light": "Jasny",
    "Black": "Czarny",
    "Accent color": "Kolor akcentu",
    "Choose accent color": "Wybierz kolor akcentu",
    "Language": "Język",
    "English": "Angielski",
    "Polish": "Polski",
    "Fun zone": "Strefa zabawy",
    "Compatibility tester": "Tester zgodności",
    "Fag mode": "Tryb tęczowy",
    "Reset preferences": "Resetuj preferencje",
    "Preferences reset to defaults.": "Przywrócono domyślne preferencje.",
    "Changes are automatically saved in this browser. Export a complete backup or import a .rwd database file.": "Zmiany są automatycznie zapisywane w tej przeglądarce. Wyeksportuj pełną kopię zapasową lub zaimportuj bazę danych .rwd.",
    "Import and export": "Import i eksport",
    "Export database (.rwd)": "Eksportuj bazę danych (.rwd)",
    "Import database (.rwd)": "Importuj bazę danych (.rwd)",
    "Made by abhy. v.0.1a": "Autor: abhy. v.0.1a",
    "Created by abhy.": "Autor: abhy.",
    "Reset database": "Resetuj bazę danych",
    "Export database": "Eksport bazy danych",
    "Choose worlds to export": "Wybierz światy do eksportu",
    "Select all worlds": "Zaznacz wszystkie światy",
    "No worlds available. The complete database will be exported.": "Brak światów. Zostanie wyeksportowana cała baza danych.",
    "Select at least one world to export.": "Wybierz co najmniej jeden świat do eksportu.",
    "Cancel": "Anuluj",
    "Export .rwd": "Eksportuj .rwd",
    "Import database": "Import bazy danych",
    "Replace everything": "Zastąp wszystko",
    "Add / merge": "Dodaj / scal",
    "Back up current data?": "Utworzyć kopię zapasową bieżących danych?",
    "Would you like to download a copy of the current browser database before replacing it?": "Czy chcesz pobrać kopię obecnej bazy z przeglądarki przed jej zastąpieniem?",
    "Cancel import": "Anuluj import",
    "Replace without backup": "Zastąp bez kopii zapasowej",
    "Download backup & replace": "Pobierz kopię i zastąp",
    "Reset database?": "Zresetować bazę danych?",
    "This clears all materials stored in this browser. Download a backup first if you want to keep them.": "Spowoduje to usunięcie wszystkich materiałów zapisanych w tej przeglądarce. Jeśli chcesz je zachować, najpierw pobierz kopię zapasową.",
    "A previously connected data folder will be disconnected. Files in that folder will not be deleted.": "Wcześniej połączony folder danych zostanie odłączony. Pliki w tym folderze nie zostaną usunięte.",
    "Continue": "Kontynuuj",
    "Back up before reset?": "Utworzyć kopię przed resetowaniem?",
    "Would you like to download the current database as a .rwd file before resetting?": "Czy chcesz pobrać bieżącą bazę danych jako plik .rwd przed resetowaniem?",
    "Cancel reset": "Anuluj resetowanie",
    "Reset without backup": "Resetuj bez kopii zapasowej",
    "Download backup & reset": "Pobierz kopię i resetuj",
    "Browser database reset. Files in the selected folder were left untouched.": "Zresetowano bazę w przeglądarce. Pliki w wybranym folderze pozostały bez zmian.",
    "The selected file is not valid .rwd data.": "Wybrany plik nie zawiera prawidłowych danych .rwd.",
    "Replace everything replaces all browser materials.": "Zastąp wszystko zamienia wszystkie materiały w przeglądarce.",
    "Add / merge adds new items and updates matching worlds, characters, connections, trees, and lore files.": "Dodaj / scal dodaje nowe elementy i aktualizuje pasujące światy, postacie, relacje, drzewa i pliki z wiedzą.",
    "Replaced browser data from the .rwd file.": "Zastąpiono dane w przeglądarce danymi z pliku .rwd.",
    "Merged .rwd data into this browser.": "Scalono dane .rwd z danymi tej przeglądarki.",
    "The .rwd file is incomplete or invalid.": "Plik .rwd jest niekompletny lub nieprawidłowy.",
    "The .rwd file contains invalid family trees.": "Plik .rwd zawiera nieprawidłowe drzewa rodzinne.",
    "The .rwd file contains invalid world lore.": "Plik .rwd zawiera nieprawidłową wiedzę o świecie.",
    "The .rwd file contains an invalid world.": "Plik .rwd zawiera nieprawidłowy świat.",
    "The .rwd file contains an invalid character.": "Plik .rwd zawiera nieprawidłową postać.",
    "The .rwd file contains an invalid map.": "Plik .rwd zawiera nieprawidłową mapę.",
    "The .rwd file contains an invalid connection.": "Plik .rwd zawiera nieprawidłową relację.",
    "The .rwd file contains an invalid lore text file.": "Plik .rwd zawiera nieprawidłowy plik z wiedzą.",
    "The .rwd file contains an invalid family tree.": "Plik .rwd zawiera nieprawidłowe drzewo rodzinne.",
    "The .rwd file contains invalid appearance settings.": "Plik .rwd zawiera nieprawidłowe ustawienia wyglądu.",
    "The .rwd file contains invalid appearance settings.": "Plik .rwd zawiera nieprawidłowe ustawienia wyglądu.",
    "Connect private GitHub repo": "Połącz z prywatnym repozytorium GitHub",
    "GitHub version changed": "Wersja GitHub uległa zmianie",
    "Cancel": "Anuluj",
    "Override & save": "Zastąp i zapisz",
    "Connect & load": "Połącz i wczytaj",
    "Connecting…": "Łączenie…",
    "GitHub not connected": "Nie połączono z GitHub",
    "Keep this browser’s data": "Zachowaj dane tej przeglądarki",
    "Load from GitHub": "Wczytaj z GitHub",
    "Delete character?": "Usunąć postać?",
    "Delete family tree?": "Usunąć drzewo rodzinne?",
    "Remove character from tree?": "Usunąć postać z drzewa?",
    "Delete file": "Usuń plik",
    "Close": "Zamknij",
    "Loading…": "Wczytywanie…",
    "Saving…": "Zapisywanie…",
    "Save cancelled. No GitHub changes were made.": "Anulowano zapis. Nie wprowadzono zmian w GitHub.",
    "Connection added.": "Dodano relację.",
    "Choose a data folder": "Wybierz folder danych",
    "Select a data folder": "Wybierz folder danych",
    "Folder access unavailable": "Dostęp do folderu jest niedostępny",
    "Reconnect data folder": "Połącz ponownie folder danych",
    "Folder unavailable": "Folder jest niedostępny",
    "Appearance settings": "Ustawienia wyglądu",
    "Folder saving requires a browser with local folder access, such as Chrome or Edge.": "Zapisywanie w folderze wymaga przeglądarki z dostępem do folderów lokalnych, takiej jak Chrome lub Edge.",
    "Allow folder access to save Character Studio files.": "Zezwól na dostęp do folderu, aby zapisywać pliki Studio Postaci.",
    "The selected folder has invalid lore file data.": "Wybrany folder zawiera nieprawidłowe dane plików z wiedzą.",
    "The selected folder contains an invalid lore file entry.": "Wybrany folder zawiera nieprawidłowy wpis pliku z wiedzą.",
    "The selected character is no longer available.": "Wybrana postać jest już niedostępna.",
    "The selected family-tree character is no longer available.": "Wybrana postać z drzewa rodzinnego jest już niedostępna.",
    "Enter a valid GitHub owner and repository name.": "Podaj prawidłowego właściciela i nazwę repozytorium GitHub.",
    "Enter a fine-grained GitHub token with Contents read/write permission.": "Podaj token GitHub z precyzyjnymi uprawnieniami odczytu i zapisu zawartości.",
    "Connect to the private GitHub repository first.": "Najpierw połącz się z prywatnym repozytorium GitHub.",
    "Enter a name before saving to GitHub.": "Podaj nazwę przed zapisaniem w GitHub.",
    "Enter a name for this connection.": "Podaj nazwę tej relacji.",
    "Select a valid world to export.": "Wybierz prawidłowy świat do eksportu.",
    "No characters in this world yet.": "W tym świecie nie ma jeszcze postaci.",
    "No characters in this tree.": "W tym drzewie nie ma postaci.",
    "Your world lore": "Wiedza o świecie",
    "No file selected": "Nie wybrano pliku",
    "Current world": "Bieżący świat",
    "All materials": "Wszystkie materiały",
    "Untitled world": "Świat bez nazwy",
    "Untitled family tree": "Drzewo rodzinne bez nazwy",
    "Untitled Worldbase file": "Plik Bazy świata bez nazwy",
    "Go to Characters": "Przejdź do postaci",
    "Character relationship connections": "Relacje między postaciami",
    "Choose two characters in": "Wybierz dwie postacie w",
    "and name their relationship.": "i nadaj nazwę ich relacji.",
    "First character": "Pierwsza postać",
    "Second character": "Druga postać",
    "Delete family tree?": "Usunąć drzewo rodzinne?",
    "Delete lore text file?": "Usunąć plik z wiedzą?",
    "Worlds": "Światy",
    "Choose which worlds and their materials to include in the export.": "Wybierz światy i ich materiały do uwzględnienia w eksporcie.",
    "No worlds available. The complete database will be exported.": "Brak światów. Zostanie wyeksportowana cała baza danych.",
    "Select valid worlds to export.": "Wybierz prawidłowe światy do eksportu.",
    "Connected to the private repository.": "Połączono z prywatnym repozytorium.",
    "Connected and loaded private data from GitHub.": "Połączono i wczytano prywatne dane z GitHub.",
    "Loaded the selected folder’s data. Review it, then save again if needed.": "Wczytano dane z wybranego folderu. Sprawdź je i w razie potrzeby zapisz ponownie.",
    "Folder": "Folder",
    "Your data folder is ready. Save a character or connection to write files.": "Folder danych jest gotowy. Zapisz postać lub relację, aby zapisać pliki.",
    "Add a description before saving this character.": "Dodaj opis przed zapisaniem postaci.",
    "No lore for": "Brak wiedzy o świecie",
    "Add a character to begin": "Dodaj postać, aby rozpocząć",
    "The selected folder has an unsupported or incomplete workspace.json file.": "Wybrany folder zawiera nieobsługiwany lub niekompletny plik workspace.json.",
    "The selected folder contains an invalid lore file entry.": "Wybrany folder zawiera nieprawidłowy wpis pliku z wiedzą.",
    "Choose a data folder before saving.": "Wybierz folder danych przed zapisaniem.",
    "The selected folder has an unsupported or incomplete workspace.json file.": "Wybrany folder zawiera nieobsługiwany lub niekompletny plik workspace.json.",
    "A text file is missing for this lore entry.": "Brakuje pliku tekstowego dla tego wpisu wiedzy.",
    "The selected folder has an unsupported or incomplete workspace.json file.": "Wybrany folder zawiera nieobsługiwany lub niekompletny plik workspace.json.",
    "Settings": "Ustawienia",
    "Settings are saved automatically in this browser.": "Ustawienia są automatycznie zapisywane w tej przeglądarce.",
    "GitHub version changed": "Wersja GitHub uległa zmianie",
    "These files differ from the versions loaded or last saved by this browser:": "Te pliki różnią się od wersji wczytanych lub ostatnio zapisanych przez tę przeglądarkę:",
    "Overriding replaces the changed files in the private repository with this browser’s version. Cancel to leave GitHub unchanged.": "Zastąpienie zapisze zmienione pliki w prywatnym repozytorium w wersji z tej przeglądarki. Anuluj, aby nie zmieniać danych w GitHub.",
    "Load private repository data?": "Wczytać dane z prywatnego repozytorium?",
    "This will replace the characters and maps currently stored in this browser with the versions in": "Zastąpi to postacie i mapy zapisane w tej przeglądarce wersjami z",
    "Keep this browser’s data": "Zachowaj dane tej przeglądarki",
    "Load from GitHub": "Wczytaj z GitHub",
    "Connect private GitHub repo": "Połącz z prywatnym repozytorium GitHub",
    "Character files and maps are stored under data/ in your private repository. The GitHub token is used only to access that repository.": "Pliki postaci i mapy są przechowywane w folderze data/ prywatnego repozytorium. Token GitHub służy wyłącznie do uzyskiwania dostępu do tego repozytorium.",
    "GitHub settings": "Ustawienia GitHub",
    "Repository owner": "Właściciel repozytorium",
    "Repository name": "Nazwa repozytorium",
    "Fine-grained personal access token": "Token dostępu osobistego z precyzyjnymi uprawnieniami",
    "For safety, reconnect and enter the token again after a page reload. Do not paste it into the repository or a public issue.": "Ze względów bezpieczeństwa po ponownym wczytaniu strony połącz się ponownie i wpisz token. Nie wklejaj go do repozytorium ani publicznego zgłoszenia.",
    "Create a fine-grained token in GitHub settings, limited to this repository with Contents: read and write.": "Utwórz token z precyzyjnymi uprawnieniami w ustawieniach GitHub, ograniczony do tego repozytorium i uprawnień Contents: read and write.",
    "Enter the repository owner, name, and token below. The token stays in memory in this tab and is never saved to the repo or browser storage.": "Wpisz poniżej właściciela repozytorium, jego nazwę i token. Token pozostaje w pamięci tej karty i nie jest zapisywany w repozytorium ani pamięci przeglądarki.",
    "Connect to load the existing private data into this browser.": "Połącz się, aby wczytać istniejące prywatne dane do tej przeglądarki.",
    "GitHub token": "Token GitHub",
    "GitHub not connected": "Nie połączono z GitHub",
    "Enter a valid GitHub owner and repository name.": "Podaj prawidłowego właściciela i nazwę repozytorium GitHub.",
    "Enter a fine-grained GitHub token with Contents read/write permission.": "Podaj token GitHub z precyzyjnymi uprawnieniami odczytu i zapisu zawartości.",
    "Save cancelled. No GitHub changes were made.": "Anulowano zapis. Nie wprowadzono zmian w GitHub.",
    "Override & save": "Zastąp i zapisz",
    "Connected to": "Połączono z",
    "All worlds": "Wszystkie światy",
    "No connections in this world yet.": "W tym świecie nie ma jeszcze relacji.",
    "Add a connection to draw a tie between characters.": "Dodaj relację, aby połączyć postacie.",
    "Add a character to begin building this world.": "Dodaj postać, aby rozpocząć tworzenie tego świata.",
    "Family trees": "Drzewa rodzinne",
    "Family tree": "Drzewo rodzinne",
    "World lore": "Wiedza o świecie",
    "Text box title": "Tytuł pola tekstowego",
    "Add details...": "Dodaj szczegóły…",
    "Write a description...": "Napisz opis…",
    "Choose a valid world before adding world lore.": "Wybierz prawidłowy świat, aby dodać wiedzę.",
    "The selected family-tree character is no longer available.": "Wybrana postać z drzewa rodzinnego jest już niedostępna.",
    "A resource for": "Zasób dla",
    "is invalid.": "jest nieprawidłowy.",
    "All materials": "Wszystkie materiały",
    "Name": "Nazwa",
    "World": "Świat",
    "Title": "Tytuł",
    "Connection name": "Nazwa relacji",
    "Photo": "Zdjęcie",
    "Required": "Wymagane",
    "Description": "Opis",
    "Import and export": "Import i eksport",
    "Appearance": "Wygląd",
    "Language": "Język",
    "Reset preferences": "Resetuj preferencje",
    "Export database": "Eksport bazy danych",
    "Import database": "Import bazy danych",
    "Delete file": "Usuń plik",
    "The arrow points from ancestor to descendant.": "Strzałka wskazuje kierunek od przodka do potomka.",
    "Add ancestor": "Dodaj przodka",
    "Add descendant": "Dodaj potomka",
    "Ancestor": "Przodek",
    "Descendant": "Potomek",
    "Save": "Zapisz",
    "Click Edit to add a character.": "Kliknij Edytuj, aby dodać postać.",
    "A character in this family tree is no longer available. Cancel editing and try again.": "Postać w tym drzewie rodzinnym nie jest już dostępna. Anuluj edycję i spróbuj ponownie.",
    "Character removed. Save to keep your changes.": "Postać usunięta. Zapisz, aby zachować zmiany.",
    "Save character": "Zapisz postać",
    "Save relationships": "Zapisz relacje",
    "Saving…": "Zapisywanie…",
    "Choose a data folder": "Wybierz folder danych",
    "The .rwd file is incomplete or invalid.": "Plik .rwd jest niekompletny lub nieprawidłowy.",
    "This is not a supported Character Studio .rwd file.": "To nie jest obsługiwany plik .rwd Studio Postaci.",
    "The .rwd file contains invalid family trees.": "Plik .rwd zawiera nieprawidłowe drzewa rodzinne.",
    "The .rwd file contains an invalid character.": "Plik .rwd zawiera nieprawidłową postać.",
    "The .rwd file contains an invalid connection.": "Plik .rwd zawiera nieprawidłową relację.",
    "The .rwd file contains invalid appearance settings.": "Plik .rwd zawiera nieprawidłowe ustawienia wyglądu.",
    "The selected file is not valid .rwd data.": "Wybrany plik nie zawiera prawidłowych danych .rwd.",
    "The file is larger than GitHub’s 100 MB file limit.": "Plik przekracza limit GitHub wynoszący 100 MB.",
    "GitHub did not return a version for the file.": "GitHub nie zwrócił wersji pliku.",
    "The private repository is missing a file.": "W prywatnym repozytorium brakuje pliku.",
    "Could not read browser storage.": "Nie udało się odczytać pamięci przeglądarki.",
    "Could not save your changes in this browser.": "Nie udało się zapisać zmian w tej przeglądarce.",
    "Could not open browser storage.": "Nie udało się otworzyć pamięci przeglądarki.",
    "Select a valid world to export.": "Wybierz prawidłowy świat do eksportu.",
    "Select valid worlds to export.": "Wybierz prawidłowe światy do eksportu.",
    "Select at least one world to export.": "Wybierz co najmniej jeden świat do eksportu.",
    "The selected folder has invalid lore file data.": "Wybrany folder zawiera nieprawidłowe dane plików z wiedzą.",
    "The selected folder contains an invalid lore file entry.": "Wybrany folder zawiera nieprawidłowy wpis pliku z wiedzą.",
    "Missing text file for lore entry": "Brakuje pliku tekstowego dla wpisu wiedzy",
    "No file selected": "Nie wybrano pliku",
    "Add text box": "Dodaj pole tekstowe",
    "Add files": "Dodaj pliki",
    "World lore file": "Plik z wiedzą o świecie",
    "No file selected": "Nie wybrano pliku"
  };
  const RELATIONSHIP_COLORS = [
    { name: "Lavender", hex: "#b89ae7" },
    { name: "Sky", hex: "#79c8d6" },
    { name: "Coral", hex: "#e28b7d" },
    { name: "Gold", hex: "#e6be72" },
    { name: "Sage", hex: "#8fc49a" },
    { name: "Rose", hex: "#e78eae" },
    { name: "Blue", hex: "#759fe3" },
    { name: "Ivory", hex: "#e8ddd0" }
  ];
  const POLISH_TO_ENGLISH = Object.entries(POLISH_TRANSLATIONS).reduce((reverse, [english, polish]) => {
    if (!reverse[polish] && english.trim() === english) reverse[polish] = english;
    return reverse;
  }, {});
  const LOCALIZABLE_ATTRIBUTES = ["aria-label", "title", "placeholder"];
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const state = {
    characters: [],
    maps: [],
    relationships: [],
    familyTrees: [],
    editingCharacterId: null,
    editSnapshot: null,
    loreFiles: [],
    worlds: [],
    selectedCharacterId: null,
    characterTagFilters: [],
    selectedMapId: null,
    selectedFamilyTreeId: null,
    selectedLoreFileId: null,
    selectedWorldId: "all",
    view: "overview",
    worldShares: {},
    connectMode: false,
    connectFrom: null,
    githubOwner: DEFAULT_GITHUB_OWNER,
    githubRepo: DEFAULT_GITHUB_REPO,
    githubToken: "",
    gistId: "",
    gistToken: "",
    gistWorkspaceUpdatedAt: "",
    gistDeletions: [],
    theme: DEFAULT_THEME,
    accentColor: DEFAULT_ACCENT_COLOR,
    language: DEFAULT_LANGUAGE,
    compatibilityTester: false,
    rainbowHover: false,
    savePending: false
  };
  let db;
  let persistTimer;
  let gistSyncRevision = 0;
  let gistSyncedRevision = -1;
  let gistSyncPending = false;
  let gistDownloadPending = false;
  let gistDownloadPromise = null;
  let readOnlyShareMode = false;
  let dataDirectoryHandle = null;
  let localizationObserver;
  const familyTreeDrafts = new Map();
  const collapsedLoreFolders = new Set();
  const relationshipViewport = { zoom: 1, x: 0, y: 0 };

  function polishCount(count, forms) {
    const lastTwo = count % 100;
    const last = count % 10;
    if (count === 1) return forms[0];
    if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return forms[1];
    return forms[2];
  }

  function translateCount(text, language) {
    let match = text.match(/^(\d+) characters?$/);
    if (match) {
      const count = Number(match[1]);
      if (language === "pl") return `${count} ${polishCount(count, ["postać", "postacie", "postaci"])}`;
      return `${count} ${count === 1 ? "character" : "characters"}`;
    }
    match = text.match(/^(\d+) connections?$/);
    if (match) {
      const count = Number(match[1]);
      if (language === "pl") return `${count} ${polishCount(count, ["relacja", "relacje", "relacji"])}`;
      return `${count} ${count === 1 ? "connection" : "connections"}`;
    }
    match = text.match(/^(\d+) files?$/);
    if (match) {
      const count = Number(match[1]);
      if (language === "pl") return `${count} ${polishCount(count, ["plik", "pliki", "plików"])}`;
      return `${count} ${count === 1 ? "file" : "files"}`;
    }
    match = text.match(/^(\d+) characters? · (\d+) connections?$/);
    if (match) {
      return language === "pl"
        ? `${translateCount(`${match[1]} characters`, language)} · ${translateCount(`${match[2]} connections`, language)}`
        : `${translateCount(`${match[1]} characters`, language)} · ${translateCount(`${match[2]} connections`, language)}`;
    }
    match = text.match(/^(\d+) postać$|^(\d+) postacie$|^(\d+) postaci$/);
    if (match && language === "en") {
      const count = Number(match[1] || match[2] || match[3]);
      return `${count} ${count === 1 ? "character" : "characters"}`;
    }
    match = text.match(/^(\d+) relacja$|^(\d+) relacje$|^(\d+) relacji$/);
    if (match && language === "en") {
      const count = Number(match[1] || match[2] || match[3]);
      return `${count} ${count === 1 ? "connection" : "connections"}`;
    }
    match = text.match(/^(\d+) plik$|^(\d+) pliki$|^(\d+) plików$/);
    if (match && language === "en") {
      const count = Number(match[1] || match[2] || match[3]);
      return `${count} ${count === 1 ? "file" : "files"}`;
    }
    return null;
  }

  function translatePattern(text, language) {
    let match;
    if (language === "pl") {
      if ((match = text.match(/^· (\d+) words · (\d+) characters$/))) {
        const words = Number(match[1]);
        const characters = Number(match[2]);
        return `· ${words} ${polishCount(words, ["słowo", "słowa", "słów"])} · ${characters} ${polishCount(characters, ["znak", "znaki", "znaków"])}`;
      }
      if ((match = text.match(/^CHARACTER CONNECTIONS · (.+)$/))) {
        const world = match[1] === "ALL WORLDS" ? "WSZYSTKIE ŚWIATY" : match[1];
        return `RELACJE POSTACI · ${world}`;
      }
      if ((match = text.match(/^No characters in (.+)$/))) return `Brak postaci w ${match[1]}`;
      if ((match = text.match(/^No lore for (.+)$/))) return `Brak wiedzy o świecie ${match[1]}`;
      if ((match = text.match(/^No connections in (.+) yet\.$/))) return `Brak relacji w świecie ${match[1]}.`;
      if ((match = text.match(/^Choose two characters in (.+) and name their relationship\.$/))) {
        const view = match[1] === "the current view" ? "bieżącym widoku" : `świecie ${match[1]}`;
        return `Wybierz dwie postacie w ${view} i nadaj nazwę ich relacji.`;
      }
      if ((match = text.match(/^World “(.+)” added\. New characters will belong to it\.$/))) return `Dodano świat „${match[1]}”. Nowe postacie będą do niego przypisane.`;
      if ((match = text.match(/^Character “(.+)” was not found\.$/))) return `Nie znaleziono postaci „${match[1]}”.`;
      if ((match = text.match(/^More than one character is named “(.+)”\.$/))) return `Więcej niż jedna postać ma nazwę „${match[1]}”.`;
      if ((match = text.match(/^Family tree “(.+)” was not found\.$/))) return `Nie znaleziono drzewa rodzinnego „${match[1]}”.`;
      if ((match = text.match(/^More than one family tree is named “(.+)”\.$/))) return `Więcej niż jedno drzewo rodzinne ma nazwę „${match[1]}”.`;
      if ((match = text.match(/^Worldbase file “(.+)” was not found\.$/))) return `Nie znaleziono pliku Bazy świata „${match[1]}”.`;
      if ((match = text.match(/^More than one Worldbase file is named “(.+)”\.$/))) return `Więcej niż jeden plik Bazy świata ma nazwę „${match[1]}”.`;
      if ((match = text.match(/^Delete (.+) from the library\? It will also be removed from connections and family trees\.$/))) return `Usunąć ${match[1]} z biblioteki? Zostanie również usunięta z relacji i drzew rodzinnych.`;
      if ((match = text.match(/^Delete (.+)\? Characters will remain in the library\.$/))) return `Usunąć ${match[1]}? Postacie pozostaną w bibliotece.`;
      if ((match = text.match(/^Remove (.+) from (.+)\? The character will remain in the library\.$/))) return `Usunąć ${match[1]} z drzewa ${match[2]}? Postać pozostanie w bibliotece.`;
      if ((match = text.match(/^Family tree metadata for (.+)$/))) return `Metadane drzewa rodzinnego: ${match[1]}`;
      if ((match = text.match(/^Delete the public snapshot for (.+)\? Anyone using its code will lose access\.$/))) {
        return `Usunąć publiczną kopię świata „${match[1]}”? Każda osoba korzystająca z tego kodu utraci do niej dostęp.`;
      }
      if ((match = text.match(/^Delete (.+)$/))) return `Usuń ${match[1]}`;
      if ((match = text.match(/^Remove character from family tree$/))) return "Usuń postać z drzewa rodzinnego";
      if ((match = text.match(/^Exported (.+)\.$/))) return `Wyeksportowano ${match[1]}.`;
      if ((match = text.match(/^Saved in browser$/))) return "Zapisano w przeglądarce";
      if ((match = text.match(/^Saved relationships to (.+)\.$/))) return `Zapisano relacje w ${match[1]}.`;
      if ((match = text.match(/^Saved (.+) to private GitHub repo (.+)\.$/))) return `Zapisano ${match[1]} w prywatnym repozytorium GitHub ${match[2]}.`;
      if ((match = text.match(/^Saved (.+) to (.+)\/characters\.$/))) return `Zapisano ${match[1]} w folderze ${match[2]}/characters.`;
      if ((match = text.match(/^Saved map to private GitHub repo (.+)\/data\/maps\/(.+)\.$/))) return `Zapisano mapę w prywatnym repozytorium GitHub ${match[1]}/data/maps/${match[2]}.`;
      if ((match = text.match(/^Connected to ([^ ]+)$/))) return `Połączono z ${match[1]}`;
      if ((match = text.match(/^Connected to the private GitHub repo (.+)\.$/))) return `Połączono z prywatnym repozytorium GitHub ${match[1]}.`;
      if ((match = text.match(/^Loaded Character Studio data from (.+)\.$/))) return `Wczytano dane Studio Postaci z ${match[1]}.`;
      if ((match = text.match(/^Folder (.+) is ready\. Save a character or connection to write files\.$/))) return `Folder ${match[1]} jest gotowy. Zapisz postać lub relację, aby zapisać pliki.`;
      if ((match = text.match(/^(\d+) characters, (\d+) worlds, (\d+) relationships, (\d+) family trees, and (\d+) lore files were found in this \.rwd file\.$/))) {
        const worldCount = Number(match[2]);
        const worldForm = polishCount(worldCount, ["świat", "światy", "światów"]);
        return `W pliku .rwd znaleziono: ${translateCount(`${match[1]} characters`, "pl")}, ${worldCount} ${worldForm}, ${translateCount(`${match[3]} connections`, "pl")}, ${match[4]} ${polishCount(Number(match[4]), ["drzewo rodzinne", "drzewa rodzinne", "drzew rodzinnych"])}, ${translateCount(`${match[5]} files`, "pl")} z wiedzą.`;
      }
      if ((match = text.match(/^Add (ancestor|descendant)$/))) return `Dodaj ${match[1] === "ancestor" ? "przodka" : "potomka"}`;
      if ((match = text.match(/^Missing text file for lore entry (.+)\.$/))) return `Brakuje pliku tekstowego dla wpisu wiedzy ${match[1]}.`;
      if ((match = text.match(/^The portrait for (.+) is invalid\.$/))) return `Portret postaci ${match[1]} jest nieprawidłowy.`;
      if ((match = text.match(/^The resources for (.+) are invalid\.$/))) return `Zasoby postaci ${match[1]} są nieprawidłowe.`;
      if ((match = text.match(/^A resource for (.+) is invalid\.$/))) return `Zasób postaci ${match[1]} jest nieprawidłowy.`;
      if ((match = text.match(/^The family tree (.+) contains an invalid character\.$/))) return `Drzewo rodzinne ${match[1]} zawiera nieprawidłową postać.`;
      if ((match = text.match(/^The family tree (.+) contains an invalid connection\.$/))) return `Drzewo rodzinne ${match[1]} zawiera nieprawidłową relację.`;
      if ((match = text.match(/^Could not load the selected data folder: (.+)$/))) return `Nie udało się wczytać wybranego folderu danych: ${match[1]}`;
      if ((match = text.match(/^Browser storage is unavailable, so the app cannot keep local changes: (.+)$/))) return `Pamięć przeglądarki jest niedostępna, więc aplikacja nie może zachować zmian: ${match[1]}`;
      if ((match = text.match(/^Could not load the selected data folder: (.+)$/))) return `Nie udało się wczytać wybranego folderu danych: ${match[1]}`;
      if ((match = text.match(/^Browser storage is unavailable, so the app cannot keep local changes: (.+)$/))) return `Pamięć przeglądarki jest niedostępna, więc aplikacja nie może zachować zmian: ${match[1]}`;
      if ((match = text.match(/^Missing character\.json in (.+)\.$/))) return `Brak pliku character.json w ${match[1]}.`;
      if ((match = text.match(/^Missing map\.json in (.+)\.$/))) return `Brak pliku map.json w ${match[1]}.`;
    } else {
      if ((match = text.match(/^RELACJE POSTACI · (.+)$/))) {
        const world = match[1] === "WSZYSTKIE ŚWIATY" ? "ALL WORLDS" : match[1];
        return `CHARACTER CONNECTIONS · ${world}`;
      }
      if ((match = text.match(/^Brak postaci w (.+)$/))) return `No characters in ${match[1]}`;
      if ((match = text.match(/^Brak wiedzy o świecie (.+)$/))) return `No lore for ${match[1]}`;
      if ((match = text.match(/^Brak relacji w świecie (.+)\.$/))) return `No connections in ${match[1]} yet.`;
      if ((match = text.match(/^Wybierz dwie postacie w (.+) i nadaj nazwę ich relacji\.$/))) {
        const view = match[1] === "bieżącym widoku" ? "the current view" : match[1].replace(/^świecie /, "");
        return `Choose two characters in ${view} and name their relationship.`;
      }
      if ((match = text.match(/^Dodano świat „(.+)”\. Nowe postacie będą do niego przypisane\.$/))) return `World “${match[1]}” added. New characters will belong to it.`;
      if ((match = text.match(/^Nie znaleziono postaci „(.+)”\.$/))) return `Character “${match[1]}” was not found.`;
      if ((match = text.match(/^Więcej niż jedna postać ma nazwę „(.+)”\.$/))) return `More than one character is named “${match[1]}”.`;
      if ((match = text.match(/^Nie znaleziono drzewa rodzinnego „(.+)”\.$/))) return `Family tree “${match[1]}” was not found.`;
      if ((match = text.match(/^Więcej niż jedno drzewo rodzinne ma nazwę „(.+)”\.$/))) return `More than one family tree is named “${match[1]}”.`;
      if ((match = text.match(/^Nie znaleziono pliku Bazy świata „(.+)”\.$/))) return `Worldbase file “${match[1]}” was not found.`;
      if ((match = text.match(/^Więcej niż jeden plik Bazy świata ma nazwę „(.+)”\.$/))) return `More than one Worldbase file is named “${match[1]}”.`;
      if ((match = text.match(/^Wyeksportowano (.+)\.$/))) return `Exported ${match[1]}.`;
      if ((match = text.match(/^Usunąć publiczną kopię świata „(.+)”\? Każda osoba korzystająca z tego kodu utraci do niej dostęp\.$/))) {
        return `Delete the public snapshot for ${match[1]}? Anyone using its code will lose access.`;
      }
      if ((match = text.match(/^Zapisano relacje w (.+)\.$/))) return `Saved relationships to ${match[1]}.`;
      if ((match = text.match(/^Zapisano (.+) w folderze (.+)\/characters\.$/))) return `Saved ${match[1]} to ${match[2]}/characters.`;
      if ((match = text.match(/^Zapisano mapę w prywatnym repozytorium GitHub (.+)\/data\/maps\/(.+)\.$/))) return `Saved map to private GitHub repo ${match[1]}/data/maps/${match[2]}.`;
      if ((match = text.match(/^Połączono z (.+)$/))) return `Connected to ${match[1]}`;
      if ((match = text.match(/^Wczytano dane Studio Postaci z (.+)\.$/))) return `Loaded Character Studio data from ${match[1]}.`;
      if ((match = text.match(/^Folder (.+) jest gotowy\. Zapisz postać lub relację, aby zapisać pliki\.$/))) return `Folder ${match[1]} is ready. Save a character or connection to write files.`;
      if ((match = text.match(/^W pliku \.rwd znaleziono: (.+), (\d+) (.+), (.+), (\d+) (.+), (.+) z wiedzą\.$/))) {
        return `${match[1]}, ${match[2]} ${match[3]}, ${match[4]}, ${match[5]} ${match[6]}, ${match[7]} lore files were found in this .rwd file.`;
      }
      if ((match = text.match(/^· (\d+) (słowo|słowa|słów) · (\d+) (znak|znaki|znaków)$/))) {
        return `· ${match[1]} words · ${match[3]} characters`;
      }
      if ((match = text.match(/^Nie udało się wczytać wybranego folderu danych: (.+)$/))) return `Could not load the selected data folder: ${match[1]}`;
      if ((match = text.match(/^Pamięć przeglądarki jest niedostępna, więc aplikacja nie może zachować zmian: (.+)$/))) return `Browser storage is unavailable, so the app cannot keep local changes: ${match[1]}`;
    }
    return null;
  }

  function translateInterfaceText(value) {
    const text = String(value || "");
    const leading = text.match(/^\s*/)?.[0] || "";
    const trailing = text.match(/\s*$/)?.[0] || "";
    const core = text.slice(leading.length, text.length - trailing.length || undefined);
    if (!core) return text;
    const language = state.language === "pl" ? "pl" : "en";
    const translation = language === "pl" ? POLISH_TRANSLATIONS[core] : POLISH_TO_ENGLISH[core];
    const translated = translation || translateCount(core, language) || translatePattern(core, language);
    return translated ? `${leading}${translated}${trailing}` : text;
  }

  function isUserContentText(node) {
    const parent = node.parentElement;
    return !parent || Boolean(parent.closest(
      "textarea, [data-user-content], .lore-preview, .character-card-name, .resource-name, .resource-description, .relationship-character, .relationship-pair, .relationship-line, .family-tree-node, .family-character-choice > span, .lore-file-option, .family-tree-option > span:first-child, .family-tree-header h1"
    ));
  }

  function isUserContentElement(element) {
    return element.matches("[data-user-content], .character-card-name, .resource-name, .resource-description, .relationship-character, .relationship-pair, .relationship-line, .family-tree-node, .family-tree-header h1");
  }

  function translateNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!isUserContentText(node)) {
        const translated = translateInterfaceText(node.nodeValue);
        if (translated !== node.nodeValue) node.nodeValue = translated;
      }
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (!isUserContentElement(node)) {
      for (const attribute of LOCALIZABLE_ATTRIBUTES) {
        if (node.hasAttribute(attribute)) {
          const current = node.getAttribute(attribute);
          const translated = translateInterfaceText(current);
          if (translated !== current) node.setAttribute(attribute, translated);
        }
      }
    }
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach(translateNode);
  }

  function applyLanguage() {
    document.documentElement.lang = state.language === "pl" ? "pl" : "en";
    document.title = "Reremi World Designer";
    translateNode(document.body);
    translateRelationshipViewport();
  }

  function translateRelationshipViewport() {
    $$("#relationship-stage, .relationship-zoom-controls, .relationship-zoom-controls button").forEach(translateNode);
  }

  function observeLanguageChanges() {
    localizationObserver?.disconnect();
    localizationObserver = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "childList") record.addedNodes.forEach(translateNode);
        else if (record.type === "characterData") translateNode(record.target);
        else if (record.type === "attributes" && !isUserContentElement(record.target)) {
          const current = record.target.getAttribute(record.attributeName);
          const translated = translateInterfaceText(current);
          if (translated !== current) record.target.setAttribute(record.attributeName, translated);
        }
      }
    });
    localizationObserver.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: LOCALIZABLE_ATTRIBUTES
    });
    applyLanguage();
  }

  function uid() {
    return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function openDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => request.result.createObjectStore(STORE_NAME);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Could not open browser storage."));
    });
  }

  function readStoredState() {
    return new Promise((resolve, reject) => {
      const request = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get("state");
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error("Could not read browser storage."));
    });
  }

  function readStoredDataDirectory() {
    return new Promise((resolve, reject) => {
      const request = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get("dataDirectory");
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error("Could not read the selected data folder."));
    });
  }

  function persistDataDirectory(handle) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(handle, "dataDirectory");
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error || new Error("Could not remember the selected data folder."));
      tx.onabort = () => reject(tx.error || new Error("Saving the selected data folder was aborted."));
    });
  }

  function setBrowserSaveStatus(message, saved = false, failed = false) {
    const status = $("#browser-save-status");
    const text = $("#browser-save-status-text");
    if (!status || !text) return;
    text.textContent = failed ? translateInterfaceText(message) : "";
    status.hidden = !failed;
    status.classList.toggle("connected", saved);
    status.classList.toggle("error", failed);
  }

  function renderGistSyncButton() {
    const button = $("#gist-sync-button");
    if (!button) return;
    button.hidden = readOnlyShareMode || !state.gistToken;
    if (!state.gistToken) return;
    const synced = !gistDownloadPending && gistSyncedRevision === gistSyncRevision;
    const icon = $(".gist-sync-icon, .gist-sync-status-dot", button);
    const label = $(".gist-sync-label", button);
    button.classList.toggle("is-synced", synced);
    button.classList.toggle("is-syncing", gistSyncPending);
    button.disabled = gistSyncPending || gistDownloadPending || synced;
    if (synced) {
      icon.className = "gist-sync-status-dot";
      icon.textContent = "";
      label.textContent = translateInterfaceText("Data synced");
    } else {
      icon.className = "gist-sync-icon";
      icon.textContent = "↻";
      label.textContent = translateInterfaceText(gistSyncPending || gistDownloadPending ? "Syncing…" : "Sync now");
    }
    button.setAttribute("aria-label", label.textContent);
  }

  function markGistDirty(updatedAt = new Date().toISOString()) {
    if (readOnlyShareMode) return;
    state.gistWorkspaceUpdatedAt = updatedAt;
    gistSyncRevision += 1;
    renderGistSyncButton();
  }

  function persistState({ clear = false } = {}) {
    if (readOnlyShareMode) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      if (clear) store.clear();
      store.put({
        characters: state.characters,
        maps: state.maps,
        relationships: state.relationships,
        familyTrees: state.familyTrees,
        loreFiles: state.loreFiles,
        worlds: state.worlds,
        selectedCharacterId: state.selectedCharacterId,
        selectedMapId: state.selectedMapId,
        selectedFamilyTreeId: state.selectedFamilyTreeId,
        selectedLoreFileId: state.selectedLoreFileId,
        selectedWorldId: state.selectedWorldId,
        githubOwner: state.githubOwner,
        githubRepo: state.githubRepo,
        gistId: state.gistId,
        gistToken: state.gistToken,
        gistWorkspaceUpdatedAt: state.gistWorkspaceUpdatedAt,
        gistDeletions: state.gistDeletions,
        worldShares: state.worldShares,
        preferences: {
          theme: state.theme,
          accentColor: state.accentColor,
          language: state.language,
          compatibilityTester: state.compatibilityTester,
          rainbowHover: state.rainbowHover
        }
      }, "state");
      tx.oncomplete = () => {
        setBrowserSaveStatus("Saved in browser", true);
        resolve();
      };
      tx.onerror = () => {
        setBrowserSaveStatus("Browser save failed", false, true);
        reject(tx.error || new Error("Could not save your changes in this browser."));
      };
      tx.onabort = () => {
        setBrowserSaveStatus("Browser save failed", false, true);
        reject(tx.error || new Error("Browser storage transaction was aborted."));
      };
    });
  }

  function schedulePersist({ syncWorkspace = true } = {}) {
    if (readOnlyShareMode) return;
    clearTimeout(persistTimer);
    if (syncWorkspace) markGistDirty();
    setBrowserSaveStatus("Saving in browser…");
    persistTimer = setTimeout(() => persistState().catch(showError), 180);
  }

  function validHexColor(value) {
    return typeof value === "string" && /^#[\da-f]{6}$/i.test(value);
  }

  function applyAppearance() {
    const root = document.documentElement;
    root.dataset.theme = THEMES.includes(state.theme) ? state.theme : DEFAULT_THEME;
    root.dataset.rainbowHover = state.rainbowHover ? "true" : "false";
    const themeColor = state.theme === "light" ? "#f5efe7" : state.theme === "black" ? "#101214" : "#211813";
    $('meta[name="theme-color"]')?.setAttribute("content", themeColor);
    root.style.setProperty("--accent", validHexColor(state.accentColor) ? state.accentColor : DEFAULT_ACCENT_COLOR);
    const hex = root.style.getPropertyValue("--accent").slice(1);
    const [red, green, blue] = [0, 2, 4].map(index => parseInt(hex.slice(index, index + 2), 16) / 255)
      .map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
    const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    const darkContrast = (luminance + 0.05) / (0.013 + 0.05);
    const lightContrast = (0.88 + 0.05) / (luminance + 0.05);
    root.style.setProperty("--accent-contrast", darkContrast >= lightContrast ? "#261b2e" : "#f7f1ea");
  }

  function escapeHtml(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function formatDate(value) {
    if (!value) return "Not saved yet";
    const locale = state.language === "pl" ? "pl-PL" : "en";
    return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error || new Error(`Could not read ${file.name}.`));
      reader.readAsDataURL(file);
    });
  }

  function editableTextOffsets(editor) {
    const selection = document.getSelection();
    if (!selection?.rangeCount || !editor.contains(selection.anchorNode) || !editor.contains(selection.focusNode)) return null;
    const offsetFor = (node, offset) => {
      const range = document.createRange();
      range.selectNodeContents(editor);
      range.setEnd(node, offset);
      return range.toString().length;
    };
    return {
      start: Math.min(offsetFor(selection.anchorNode, selection.anchorOffset), offsetFor(selection.focusNode, selection.focusOffset)),
      end: Math.max(offsetFor(selection.anchorNode, selection.anchorOffset), offsetFor(selection.focusNode, selection.focusOffset))
    };
  }

  function setEditableTextSelection(editor, start, end = start) {
    const pointAt = offset => {
      const walker = document.createTreeWalker(editor, NodeFilter.SHOW_TEXT);
      let remaining = Math.max(0, offset);
      let lastNode = null;
      let node;
      while ((node = walker.nextNode())) {
        lastNode = node;
        if (remaining <= node.length) return [node, remaining];
        remaining -= node.length;
      }
      if (lastNode) return [lastNode, lastNode.length];
      const emptyText = document.createTextNode("");
      editor.append(emptyText);
      return [emptyText, 0];
    };
    const selection = document.getSelection();
    const range = document.createRange();
    const [startNode, startOffset] = pointAt(start);
    const [endNode, endOffset] = pointAt(end);
    range.setStart(startNode, startOffset);
    range.setEnd(endNode, endOffset);
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function insertEditableText(editor, text, offsets = null) {
    editor.focus();
    const currentOffsets = offsets || editableTextOffsets(editor) || { start: editor.textContent.length, end: editor.textContent.length };
    setEditableTextSelection(editor, currentOffsets.start, currentOffsets.end);
    const selection = document.getSelection();
    if (!selection?.rangeCount) return;
    const range = selection.getRangeAt(0);
    range.deleteContents();
    const textNode = document.createTextNode(text);
    range.insertNode(textNode);
    range.setStartAfter(textNode);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
    editor.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function bindEditableNewlines(editor) {
    editor.addEventListener("keydown", event => {
      if (!editor.isContentEditable || event.key !== "Enter" || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      insertEditableText(editor, "\n", editableTextOffsets(editor));
    });
  }

  function bindImageInsertion(editor, input, button, owner, activate = () => {}) {
    let savedSelection = null;
    const rememberSelection = () => {
      if (editor.isContentEditable) {
        savedSelection = editableTextOffsets(editor) || savedSelection;
      } else if (typeof editor.selectionStart === "number") {
        savedSelection = { start: editor.selectionStart, end: editor.selectionEnd };
      } else {
        savedSelection = null;
      }
    };
    const insert = async (files, selection = savedSelection) => {
      if (!files.length) return;
      if (files.some(file => !file.type.startsWith("image/"))) {
        showToast("Choose an image file.", true);
        return;
      }
      try {
        const dataUrls = await Promise.all(files.map(fileToDataUrl));
        if (!editor.isConnected) {
          showToast("The editor was closed before the image could be inserted.", true);
          return;
        }
        activate();
        const tokens = dataUrls.map(dataUrl => {
          const id = uid();
          owner.images = { ...(owner.images || {}), [id]: dataUrl };
          return `[[image:${id}]]`;
        });
        if (editor.isContentEditable) {
          insertEditableText(editor, tokens.join("\n"), selection || editableTextOffsets(editor) || { start: editor.textContent.length, end: editor.textContent.length });
        } else {
          editor.setRangeText(tokens.join("\n"), selection?.start ?? editor.selectionStart, selection?.end ?? editor.selectionEnd, "end");
          editor.dispatchEvent(new Event("input", { bubbles: true }));
          editor.focus();
        }
      } catch (error) {
        showError(error);
      }
    };
    ["keyup", "mouseup", "input", "blur"].forEach(eventName => editor.addEventListener(eventName, rememberSelection));
    button.addEventListener("pointerdown", rememberSelection);
    button.addEventListener("click", () => input.click());
    input.addEventListener("change", () => {
      const files = [...input.files];
      input.value = "";
      void insert(files, savedSelection);
    });
    editor.addEventListener("paste", event => {
      const images = [...(event.clipboardData?.files || [])].filter(file => file.type.startsWith("image/"));
      if (!images.length) return;
      event.preventDefault();
      const selection = editor.isContentEditable
        ? editableTextOffsets(editor)
        : typeof editor.selectionStart === "number"
          ? { start: editor.selectionStart, end: editor.selectionEnd }
          : null;
      void insert(images, selection);
    });
  }

  function dataUrlToBlob(dataUrl) {
    const [header, encoded = ""] = dataUrl.split(",", 2);
    const mime = header.match(/^data:([^;]+)/)?.[1] || "application/octet-stream";
    const binary = atob(encoded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }

  function blobToDataUrl(blob, type = blob.type) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error || new Error("Could not read a saved file."));
      reader.readAsDataURL(type && blob.type !== type ? new Blob([blob], { type }) : blob);
    });
  }

  function safeLocalFolderName(value, fallback) {
    const name = String(value || "")
      .normalize("NFKC")
      .trim()
      .replace(/\s+/g, "_")
      .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "_")
      .replace(/[. ]+$/g, "")
      .slice(0, 120);
    return name && name !== "." && name !== ".." ? name : fallback;
  }

  function safeLocalFileName(value, fallback) {
    const name = String(value || "")
      .normalize("NFKC")
      .trim()
      .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "_")
      .replace(/[. ]+$/g, "")
      .slice(0, 180);
    return name && name !== "." && name !== ".." ? name : fallback;
  }

  function uniqueFolderNames(items, fallbackPrefix) {
    const used = new Set();
    return items.map(item => {
      const base = safeLocalFolderName(item.name, fallbackPrefix);
      let folderName = base;
      let suffix = 2;
      while (used.has(folderName.toLocaleLowerCase())) {
        folderName = `${base}_${suffix++}`;
      }
      used.add(folderName.toLocaleLowerCase());
      return { item, folderName };
    });
  }

  async function writeDirectoryFile(directory, name, contents) {
    const fileHandle = await directory.getFileHandle(name, { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(contents);
    await writable.close();
  }

  async function readDirectoryJson(directory, name) {
    let fileHandle;
    try {
      fileHandle = await directory.getFileHandle(name);
    } catch (error) {
      if (error?.name === "NotFoundError") return null;
      throw error;
    }
    return JSON.parse(await (await fileHandle.getFile()).text());
  }

  function folderStatus(message, connected = false) {
    const status = $("#folder-status");
    const text = $("#folder-status-text");
    if (!status || !text) return;
    text.textContent = message;
    status.classList.toggle("connected", connected);
  }

  async function requestDirectoryPermission(handle) {
    let permission = await handle.queryPermission({ mode: "readwrite" });
    if (permission !== "granted") permission = await handle.requestPermission({ mode: "readwrite" });
    if (permission !== "granted") throw new Error("Allow folder access to save Character Studio files.");
  }

  async function loadWorkspaceFromFolder(directory) {
    const workspace = await readDirectoryJson(directory, "workspace.json");
    if (!workspace) return false;
    if (workspace.format !== "character-studio/workspace-v1" || !Array.isArray(workspace.characters) || !Array.isArray(workspace.maps)) {
      throw new Error("The selected folder has an unsupported or incomplete workspace.json file.");
    }

    const charactersDirectory = await directory.getDirectoryHandle("characters");
    const mapsDirectory = await directory.getDirectoryHandle("maps");
    const characters = await Promise.all(workspace.characters.map(async entry => {
      const characterDirectory = await charactersDirectory.getDirectoryHandle(entry.folder);
      const manifest = await readDirectoryJson(characterDirectory, "character.json");
      if (!manifest) throw new Error(`Missing character.json in ${entry.folder}.`);
      const photoDataUrl = manifest.photo
        ? await blobToDataUrl(await (await characterDirectory.getFileHandle(manifest.photo)).getFile(), manifest.photoType)
        : "";
      const resources = await Promise.all((manifest.resources || []).map(async resource => ({
        id: resource.id,
        name: resource.name,
        description: resource.description || "",
        type: resource.type || "application/octet-stream",
        size: resource.size || 0,
        dataUrl: await blobToDataUrl(await (await characterDirectory.getFileHandle(resource.file)).getFile(), resource.type)
      })));
      const character = {
        id: manifest.id,
        name: manifest.name,
        worldId: manifest.worldId || null,
        text: manifest.text || "",
        textBoxes: manifest.textBoxes,
        info: manifest.info,
        photoDataUrl,
        photoName: manifest.photoName || "",
        resources,
        createdAt: manifest.createdAt,
        updatedAt: manifest.updatedAt,
        metadata: manifest.metadata
      };
      normalizeCharacterTextBoxes(character);
      return character;
    }));
    const maps = await Promise.all(workspace.maps.map(async entry => {
      const mapDirectory = await mapsDirectory.getDirectoryHandle(entry.folder);
      const manifest = await readDirectoryJson(mapDirectory, "map.json");
      if (!manifest) throw new Error(`Missing map.json in ${entry.folder}.`);
      return manifest;
    }));
    if (workspace.loreFiles !== undefined && !Array.isArray(workspace.loreFiles)) {
      throw new Error("The selected folder has invalid lore file data.");
    }
    const loreFiles = await Promise.all((workspace.loreFiles || []).map(async entry => {
      if (!entry || typeof entry.id !== "string" || typeof entry.name !== "string" ||
          (entry.worldId != null && typeof entry.worldId !== "string") ||
          (entry.autoLinkCharacters !== undefined && typeof entry.autoLinkCharacters !== "boolean")) {
        throw new Error("The selected folder contains an invalid lore file entry.");
      }
      let content = entry.content;
      if (typeof content !== "string") {
        if (typeof entry.file !== "string") throw new Error(`Missing text file for lore entry ${entry.name}.`);
        const loreDirectory = await directory.getDirectoryHandle("lore");
        const fileHandle = await loreDirectory.getFileHandle(safeLocalFileName(entry.file, "lore.txt"));
        content = await (await fileHandle.getFile()).text();
      }
      return { ...entry, content };
    }));

    const relationships = normalizeRelationships(
      Array.isArray(workspace.relationships) ? workspace.relationships : migrateLegacyRelationships(maps)
    );
    const familyTrees = Array.isArray(workspace.familyTrees) ? workspace.familyTrees : [];
    const worlds = Array.isArray(workspace.worlds) ? workspace.worlds : [];
    const nextArchive = { characters, maps, relationships, familyTrees, loreFiles, worlds };
    for (const type of GIST_DELETION_TYPES) {
      const nextIds = new Set((nextArchive[type] || []).map(item => item.id));
      recordGistDeletions(type, state[type].filter(item => !nextIds.has(item.id)));
    }
    clearGistDeletionsForArchive(nextArchive);
    state.characters = characters;
    state.maps = maps;
    state.relationships = relationships;
    state.familyTrees = familyTrees;
    familyTreeDrafts.clear();
    state.loreFiles = loreFiles;
    state.worlds = worlds;
    state.selectedCharacterId = workspace.selectedCharacterId || characters[0]?.id || null;
    state.selectedMapId = workspace.selectedMapId || maps[0]?.id || null;
    state.selectedFamilyTreeId = workspace.selectedFamilyTreeId || state.familyTrees[0]?.id || null;
    state.selectedLoreFileId = workspace.selectedLoreFileId || state.loreFiles[0]?.id || null;
    state.selectedWorldId = workspace.selectedWorldId || "all";
    return true;
  }

  async function saveWorkspaceToFolder() {
    if (!dataDirectoryHandle) throw new Error("Choose a data folder before saving.");
    const charactersDirectory = await dataDirectoryHandle.getDirectoryHandle("characters", { create: true });
    const mapsDirectory = await dataDirectoryHandle.getDirectoryHandle("maps", { create: true });
    const loreDirectory = await dataDirectoryHandle.getDirectoryHandle("lore", { create: true });
    const characterEntries = uniqueFolderNames(state.characters, "Untitled_character");
    const mapEntries = uniqueFolderNames(state.maps, "Untitled_map");
    const savedCharacters = [];
    const savedMaps = [];
    const savedLoreFiles = [];

    for (const { item: character, folderName } of characterEntries) {
      const characterDirectory = await charactersDirectory.getDirectoryHandle(folderName, { create: true });
      let photo = null;
      let photoType = "";
      if (character.photoDataUrl) {
        photo = `portrait-${character.id}_${safeLocalFileName(character.photoName, "image")}`;
        const photoBlob = dataUrlToBlob(character.photoDataUrl);
        photoType = photoBlob.type;
        await writeDirectoryFile(characterDirectory, photo, photoBlob);
      }
      const resources = [];
      for (const resource of character.resources || []) {
        const file = `${resource.id}_${safeLocalFileName(resource.name, "resource")}`;
        await writeDirectoryFile(characterDirectory, file, dataUrlToBlob(resource.dataUrl));
        resources.push({
          id: resource.id,
          name: resource.name,
          description: resource.description || "",
          type: resource.type || "application/octet-stream",
          size: resource.size || 0,
          file
        });
      }
      await writeDirectoryFile(characterDirectory, "character.json", JSON.stringify({
        format: "character-studio/character-v1",
        id: character.id,
        name: character.name,
        worldId: character.worldId || null,
        worldName: worldById(character.worldId)?.name || "",
        text: character.text,
        textBoxes: character.textBoxes,
        info: character.info,
        metadata: character.metadata,
        createdAt: character.createdAt,
        updatedAt: character.updatedAt,
        photo,
        photoType,
        photoName: character.photoName || "",
        resources
      }, null, 2));
      savedCharacters.push({ id: character.id, name: character.name, folder: folderName });
    }

    for (const { item: map, folderName } of mapEntries) {
      const mapDirectory = await mapsDirectory.getDirectoryHandle(folderName, { create: true });
      await writeDirectoryFile(mapDirectory, "map.json", JSON.stringify({
        format: "character-studio/map-v1",
        id: map.id,
        name: map.name,
        worldId: map.worldId || null,
        viewport: normalizeMapViewport(map),
        nodes: map.nodes,
        links: map.links,
        createdAt: map.createdAt,
        updatedAt: map.updatedAt
      }, null, 2));
      savedMaps.push({ id: map.id, name: map.name, folder: folderName });
    }
    for (const file of state.loreFiles) {
      const fileName = `lore-${safeLocalFileName(file.id, "file")}.txt`;
      await writeDirectoryFile(loreDirectory, fileName, new Blob([file.content], { type: "text/plain;charset=utf-8" }));
      savedLoreFiles.push({
        id: file.id,
        worldId: file.worldId || null,
        worldIds: loreWorldIds(file),
        folderIds: file.folderIds || {},
        images: file.images || {},
        autoLinkCharacters: file.autoLinkCharacters === true,
        metadata: file.metadata,
        name: file.name,
        file: fileName,
        createdAt: file.createdAt,
        updatedAt: file.updatedAt
      });
    }

    await writeDirectoryFile(dataDirectoryHandle, "workspace.json", JSON.stringify({
      format: "character-studio/workspace-v1",
      worlds: state.worlds,
      characters: savedCharacters,
      maps: savedMaps,
      relationships: state.relationships,
      familyTrees: state.familyTrees,
      loreFiles: savedLoreFiles,
      selectedCharacterId: state.selectedCharacterId,
      selectedMapId: state.selectedMapId,
      selectedFamilyTreeId: state.selectedFamilyTreeId,
      selectedLoreFileId: state.selectedLoreFileId,
      selectedWorldId: state.selectedWorldId
    }, null, 2));
  }

  async function chooseDataFolder() {
    if (!window.showDirectoryPicker) {
      throw new Error("Folder saving requires a browser with local folder access, such as Chrome or Edge.");
    }
    folderStatus("Select Desktop/app/files in the folder picker");
    let handle;
    try {
      handle = await window.showDirectoryPicker({ id: "character-studio-files", mode: "readwrite" });
    } catch (error) {
      if (error?.name === "AbortError") {
        folderStatus(dataDirectoryHandle ? `Folder: ${dataDirectoryHandle.name}` : "Choose a data folder", Boolean(dataDirectoryHandle));
        return null;
      }
      throw error;
    }
    await requestDirectoryPermission(handle);
    dataDirectoryHandle = handle;
    await persistDataDirectory(handle);
    const loaded = await loadWorkspaceFromFolder(handle);
    if (loaded) {
      await persistState();
      markGistDirty();
    }
    folderStatus(`Folder: ${handle.name}`, true);
    render();
    showToast(loaded
      ? `Loaded Character Studio data from ${handle.name}.`
      : `Folder ${handle.name} is ready. Save a character or connection to write files.`);
    return { loaded };
  }

  async function ensureDataFolder() {
    if (!dataDirectoryHandle) {
      const selection = await chooseDataFolder();
      if (!selection) return { ready: false, loaded: false };
      return { ready: true, ...selection };
    }
    await requestDirectoryPermission(dataDirectoryHandle);
    folderStatus(`Folder: ${dataDirectoryHandle.name}`, true);
    return { ready: true, loaded: false };
  }

  function showToast(message, isError = false, duration = 3600) {
    const toast = document.createElement("div");
    toast.className = `toast${isError ? " error" : ""}`;
    toast.textContent = translateInterfaceText(message);
    $("#toast-region").append(toast);
    setTimeout(() => toast.remove(), duration);
  }

  function showError(error) {
    console.error(error);
    showToast(error instanceof Error ? error.message : String(error), true, 6000);
  }

  function characterById(id) {
    return state.characters.find(character => character.id === id);
  }

  function normalizeCharacterTextBoxes(character) {
    const textBoxes = Array.isArray(character.textBoxes) ? character.textBoxes.filter(box => box && typeof box === "object") : [];
    const description = textBoxes.find(box => box.required === true) || textBoxes.find(box => box.title === "Description");
    const normalizeImages = images => images && typeof images === "object" && !Array.isArray(images)
      ? Object.fromEntries(Object.entries(images).filter(([, value]) => typeof value === "string"))
      : {};
    const descriptionBox = {
      id: typeof description?.id === "string" ? description.id : uid(),
      title: "Description",
      content: typeof description?.content === "string"
        ? description.content
        : typeof description?.text === "string" ? description.text : String(character.text || ""),
      required: true,
      images: normalizeImages(description?.images)
    };
    character.textBoxes = [
      descriptionBox,
      ...textBoxes.filter(box => box !== description).map(box => ({
        id: typeof box.id === "string" ? box.id : uid(),
        title: typeof box.title === "string" && box.title.trim() ? box.title : "New text box",
        content: typeof box.content === "string" ? box.content : typeof box.text === "string" ? box.text : "",
        required: false,
        images: normalizeImages(box.images)
      }))
    ];
    character.text = descriptionBox.content;
    character.info = (Array.isArray(character.info) ? character.info : []).filter(item => item && typeof item === "object").map(item => ({
      id: typeof item.id === "string" ? item.id : uid(),
      title: typeof item.title === "string" ? item.title : "",
      value: typeof item.value === "string" ? item.value : "",
      ...(item.localOnly === true ? { localOnly: true } : {})
    }));
    return character.textBoxes;
  }

  function normalizeMapViewport(map) {
    const viewport = map.viewport && typeof map.viewport === "object" ? map.viewport : {};
    map.viewport = {
      x: Number.isFinite(viewport.x) ? viewport.x : 0,
      y: Number.isFinite(viewport.y) ? viewport.y : 0,
      zoom: Number.isFinite(viewport.zoom) ? Math.min(2.5, Math.max(0.5, viewport.zoom)) : 1
    };
    return map.viewport;
  }

  function characterTextBoxesMarkup(character) {
    return character.textBoxes.map(box => `
      <section class="character-textbox" data-text-box-id="${escapeHtml(box.id)}">
        <div class="textbox-heading">
          ${box.required
            ? `<div class="textbox-fixed-title"><h3>Description</h3></div>`
            : `<input class="text-input text-box-title" data-text-box-title value="${escapeHtml(box.title)}" maxlength="80" aria-label="Text box title" placeholder="Text box title">`}
          <button type="button" class="button button-secondary insert-image" data-insert-image>Insert image</button>
          <input type="file" data-image-input accept="image/*" multiple hidden>
          <button type="button" class="remove-textbox" data-remove-text-box aria-label="Delete ${escapeHtml(box.title)} text box" title="${box.required ? "Required description cannot be deleted" : "Delete text box"}"${box.required ? " disabled" : ""}>Delete</button>
        </div>
        <div class="text-area inline-format-editor" data-text-box-content contenteditable="plaintext-only" role="textbox" aria-multiline="true" aria-required="${box.required}" aria-label="${escapeHtml(box.title)}" data-placeholder="${escapeHtml(translateInterfaceText(box.required ? "Write a description..." : "Add details..."))}">${renderEditableTextMarkup(box.content)}</div>
      </section>`).join("");
  }

  function infoRowsMarkup(character) {
    const tagOptions = characterTagOptions(character);
    return (character.info || []).map(item => `
      <div class="info-row" data-info-id="${escapeHtml(item.id)}">
        <select class="select-input" data-info-title aria-label="Tag">
          <option value="" disabled hidden${item.title ? "" : " selected"}>${escapeHtml(translateInterfaceText("Tag"))}</option>
          ${tagOptions.map(tag => `<option value="${escapeHtml(tag.name)}" data-local-only="${tag.localOnly}"${item.title === tag.name ? " selected" : ""} data-user-content>${escapeHtml(tag.name)}</option>`).join("")}
          ${item.title && !tagOptions.some(tag => tag.name === item.title) ? `<option value="${escapeHtml(item.title)}" selected data-local-only="${item.localOnly === true}" data-user-content>${escapeHtml(item.title)}</option>` : ""}
          <option value="__add_new_character_tag__" data-add-new-tag>${escapeHtml(translateInterfaceText("＋ Add new tag..."))}</option>
        </select>
        <input class="text-input" data-info-value value="${escapeHtml(item.value)}" maxlength="300" placeholder="Data" aria-label="Information data">
        <button type="button" class="remove-textbox" data-remove-info>Delete</button>
      </div>`).join("");
  }

  function characterTagOptions(character) {
    const tags = new Map();
    for (const owner of state.characters) {
      if ((owner.worldId || null) !== (character.worldId || null)) continue;
      for (const item of Array.isArray(owner.info) ? owner.info : []) {
        const name = typeof item?.title === "string" ? item.title.trim() : "";
        if (!name || (item.localOnly === true && owner.id !== character.id)) continue;
        const key = name.toLocaleLowerCase();
        const tag = { name, localOnly: item.localOnly === true };
        const current = tags.get(key);
        if (!current || (current.localOnly && !tag.localOnly)) tags.set(key, tag);
      }
    }
    return [...tags.values()].sort((a, b) => a.name.localeCompare(b.name));
  }

  function showAddCharacterTagDialog(character, item) {
    showModal(`
      <h2>Add new tag</h2>
      <div class="field">
        <label for="new-character-tag-name">Tag name</label>
        <input class="text-input" id="new-character-tag-name" maxlength="80" autocomplete="off">
      </div>
      <label class="settings-switch" for="new-character-tag-local-only">
        <span>${escapeHtml(translateInterfaceText("Show tag for this character only"))}</span>
        <input type="checkbox" id="new-character-tag-local-only">
        <span class="settings-switch-control" aria-hidden="true"></span>
      </label>
      <div class="modal-actions">
        <button type="button" class="button button-secondary" data-dismiss>Cancel</button>
        <button type="button" class="button button-primary" id="confirm-new-character-tag">Add tag</button>
      </div>`);
    const nameInput = $("#new-character-tag-name");
    nameInput.focus();
    $("#confirm-new-character-tag").addEventListener("click", () => {
      const name = nameInput.value.trim();
      if (!name) {
        showToast("Enter a tag name.", true);
        nameInput.focus();
        return;
      }
      const normalizedName = name.toLocaleLowerCase();
      if (characterTagOptions(character).some(tag => tag.name.toLocaleLowerCase() === normalizedName)) {
        showToast("A tag with that name already exists. Select it from the list.", true);
        nameInput.focus();
        return;
      }
      item.title = name;
      if ($("#new-character-tag-local-only").checked) item.localOnly = true;
      else delete item.localOnly;
      markUpdated(character);
      closeModal();
      renderCharacterDetail();
      $(`[data-info-id="${CSS.escape(item.id)}"] [data-info-title]`)?.focus();
    });
  }

  function worldById(id) {
    return state.worlds.find(world => world.id === id);
  }

  function buildWorldTransferResult(workspace, sourceWorldId, targetWorldId, mode, makeId, timestamp) {
    if (!sourceWorldId || !targetWorldId || sourceWorldId === targetWorldId || !["move", "copy"].includes(mode)) {
      throw new Error(translateInterfaceText("Choose two different worlds."));
    }
    const result = structuredClone({
      worlds: workspace.worlds || [],
      characters: workspace.characters || [],
      relationships: workspace.relationships || [],
      maps: workspace.maps || [],
      familyTrees: workspace.familyTrees || [],
      loreFiles: workspace.loreFiles || []
    });
    const sourceWorld = result.worlds.find(world => world.id === sourceWorldId);
    const targetWorld = result.worlds.find(world => world.id === targetWorldId);
    if (!sourceWorld || !targetWorld) throw new Error(translateInterfaceText("Choose two different worlds."));

    const sourceCharacterIds = new Set(result.characters
      .filter(character => character.worldId === sourceWorldId)
      .map(character => character.id));
    const characterIdMap = new Map();
    if (mode === "copy") {
      const copiedCharacters = result.characters
        .filter(character => sourceCharacterIds.has(character.id))
        .map(character => {
          const copy = structuredClone(character);
          copy.id = makeId();
          copy.worldId = targetWorldId;
          if ("worldName" in copy) copy.worldName = targetWorld.name;
          copy.createdAt = timestamp;
          copy.updatedAt = timestamp;
          characterIdMap.set(character.id, copy.id);
          return copy;
        });
      result.characters.push(...copiedCharacters);
    } else {
      for (const character of result.characters) {
        if (!sourceCharacterIds.has(character.id)) continue;
        character.worldId = targetWorldId;
        if ("worldName" in character) character.worldName = targetWorld.name;
        character.updatedAt = timestamp;
      }
    }

    if (mode === "copy") {
      const copiedRelationships = result.relationships
        .filter(relationship => sourceCharacterIds.has(relationship.characterAId) || sourceCharacterIds.has(relationship.characterBId))
        .map(relationship => ({
          ...structuredClone(relationship),
          id: makeId(),
          worldId: relationship.worldId === sourceWorldId ? targetWorldId : relationship.worldId,
          characterAId: characterIdMap.get(relationship.characterAId) || relationship.characterAId,
          characterBId: characterIdMap.get(relationship.characterBId) || relationship.characterBId,
          createdAt: timestamp,
          updatedAt: timestamp
        }));
      result.relationships.push(...copiedRelationships);
    } else {
      for (const relationship of result.relationships) {
        if (relationship.worldId === sourceWorldId) {
          relationship.worldId = targetWorldId;
          relationship.updatedAt = timestamp;
        }
      }
    }

    const sourceTrees = result.familyTrees.filter(tree => tree.worldId === sourceWorldId);
    const familyTreeIdMap = new Map();
    if (mode === "copy") {
      const copiedTrees = sourceTrees.map(tree => {
        const copy = structuredClone(tree);
        copy.id = makeId();
        copy.worldId = targetWorldId;
        copy.createdAt = timestamp;
        copy.updatedAt = timestamp;
        const nodeIdMap = new Map(copy.nodes.map(node => [node.id, makeId()]));
        copy.nodes = copy.nodes.map(node => ({
          ...node,
          id: nodeIdMap.get(node.id),
          characterId: characterIdMap.get(node.characterId) || node.characterId
        }));
        copy.links = copy.links.map(link => ({
          ...link,
          ancestorId: nodeIdMap.get(link.ancestorId) || link.ancestorId,
          descendantId: nodeIdMap.get(link.descendantId) || link.descendantId
        }));
        familyTreeIdMap.set(tree.id, copy.id);
        return copy;
      });
      result.familyTrees.push(...copiedTrees);
    } else {
      for (const tree of sourceTrees) {
        tree.worldId = targetWorldId;
        tree.updatedAt = timestamp;
      }
    }

    const sourceMaps = result.maps.filter(map => map.worldId === sourceWorldId);
    const mapIdMap = new Map();
    if (mode === "copy") {
      const copiedMaps = sourceMaps.map(map => {
        const copy = structuredClone(map);
        copy.id = makeId();
        copy.worldId = targetWorldId;
        copy.createdAt = timestamp;
        copy.updatedAt = timestamp;
        const nodeIdMap = new Map((copy.nodes || []).map(node => [node.id, makeId()]));
        copy.nodes = (copy.nodes || []).map(node => ({
          ...node,
          id: nodeIdMap.get(node.id),
          characterId: characterIdMap.get(node.characterId) || node.characterId
        }));
        copy.links = (copy.links || []).map(link => {
          const nextLink = { ...link };
          for (const key of ["from", "to", "source", "target", "fromId", "toId"]) {
            if (nodeIdMap.has(nextLink[key])) nextLink[key] = nodeIdMap.get(nextLink[key]);
            else if (characterIdMap.has(nextLink[key])) nextLink[key] = characterIdMap.get(nextLink[key]);
          }
          return nextLink;
        });
        mapIdMap.set(map.id, copy.id);
        return copy;
      });
      result.maps.push(...copiedMaps);
    } else {
      for (const map of sourceMaps) {
        map.worldId = targetWorldId;
        map.updatedAt = timestamp;
      }
    }

    const sourceFolders = Array.isArray(sourceWorld.loreFolders) ? sourceWorld.loreFolders : [];
    const targetFolders = Array.isArray(targetWorld.loreFolders) ? targetWorld.loreFolders : [];
    targetWorld.loreFolders = targetFolders;
    const folderIdMap = new Map();
    const visitingFolderIds = new Set();
    function transferFolder(folderId) {
      if (folderIdMap.has(folderId)) return folderIdMap.get(folderId);
      const folder = sourceFolders.find(item => item.id === folderId);
      if (!folder || visitingFolderIds.has(folderId)) return "";
      visitingFolderIds.add(folderId);
      const parentId = folder.parentId ? transferFolder(folder.parentId) : "";
      visitingFolderIds.delete(folderId);
      const existing = targetFolders.find(item => (item.parentId || "") === parentId &&
        item.name.toLocaleLowerCase() === String(folder.name || "").toLocaleLowerCase());
      const targetFolderId = existing?.id || makeId();
      if (!existing) targetFolders.push({ ...structuredClone(folder), id: targetFolderId, parentId: parentId || null });
      folderIdMap.set(folderId, targetFolderId);
      return targetFolderId;
    }
    for (const folder of sourceFolders) transferFolder(folder.id);

    for (const file of result.loreFiles) {
      const assignedWorldIds = Array.isArray(file.worldIds) ? file.worldIds : file.worldId ? [file.worldId] : [];
      if (!assignedWorldIds.includes(sourceWorldId)) continue;
      const priorWorldIds = [...new Set(assignedWorldIds)];
      const targetFolderId = file.folderIds?.[targetWorldId];
      const sourceFolderId = file.folderIds?.[sourceWorldId];
      if (mode === "move") {
        file.worldIds = [...new Set([...priorWorldIds.filter(id => id !== sourceWorldId), targetWorldId])];
        if (file.worldId === sourceWorldId) file.worldId = targetWorldId;
      } else {
        file.worldIds = [...new Set([...priorWorldIds, targetWorldId])];
      }
      if (!file.worldIds.includes(file.worldId)) file.worldId = file.worldIds[0] || null;
      const folderIds = { ...(file.folderIds || {}) };
      if (mode === "move") delete folderIds[sourceWorldId];
      if (!targetFolderId && sourceFolderId && folderIdMap.has(sourceFolderId)) {
        folderIds[targetWorldId] = folderIdMap.get(sourceFolderId);
      }
      if (Object.keys(folderIds).length) file.folderIds = folderIds;
      else delete file.folderIds;
      file.updatedAt = timestamp;
    }
    if (mode === "move") sourceWorld.loreFolders = [];

    return { ...result, characterIdMap, familyTreeIdMap, mapIdMap };
  }

  function visibleCharacters() {
    return state.selectedWorldId === "all"
      ? state.characters
      : state.characters.filter(character => character.worldId === state.selectedWorldId);
  }

  function characterTagFilterOptions() {
    const characters = visibleCharacters();
    const tags = new Map();
    for (const character of characters) {
      for (const item of Array.isArray(character.info) ? character.info : []) {
        const name = typeof item?.title === "string" ? item.title.trim() : "";
        if (!name) continue;
        const personal = item?.localOnly === true;
        const key = `${personal ? "personal" : "tag"}:${name.toLocaleLowerCase()}`;
        if (!tags.has(key)) tags.set(key, { key, name, personal, values: new Map() });
        const value = String(item?.value || "").trim();
        const valueKey = value.toLocaleLowerCase();
        if (!tags.get(key).values.has(valueKey)) tags.get(key).values.set(valueKey, value);
      }
    }
    return [...tags.values()]
      .map(tag => ({ ...tag, values: [...tag.values.values()].sort((a, b) => a.localeCompare(b)) }))
      .sort((a, b) => Number(a.personal) - Number(b.personal) || a.name.localeCompare(b.name));
  }

  function activeCharacterTagFilters() {
    const options = new Map(characterTagFilterOptions().map(option => [option.key, option]));
    const filters = [];
    for (const filter of Array.isArray(state.characterTagFilters) ? state.characterTagFilters : []) {
      if (typeof filter === "string") {
        if (filter === "personal") {
          filters.push(...[...options.values()].filter(option => option.personal).map(option => ({ key: option.key, value: null })));
        } else if (options.has(filter)) filters.push({ key: filter, value: null });
        continue;
      }
      if (!filter || typeof filter.key !== "string" || !options.has(filter.key)) continue;
      const option = options.get(filter.key);
      if (filter.value == null) {
        filters.push({ key: filter.key, value: null });
        continue;
      }
      const value = option.values.find(item => item.toLocaleLowerCase() === String(filter.value).trim().toLocaleLowerCase());
      if (value !== undefined) filters.push({ key: filter.key, value });
    }
    return filters;
  }

  function characterHasTagFilter(character, filter) {
    const info = Array.isArray(character.info) ? character.info : [];
    const name = filter.key.slice(filter.key.indexOf(":") + 1);
    const personal = filter.key.startsWith("personal:");
    return info.some(item => item && (item.localOnly === true) === personal &&
      String(item.title || "").trim().toLocaleLowerCase() === name &&
      (filter.value === null || String(item.value || "").trim().toLocaleLowerCase() === filter.value.toLocaleLowerCase()));
  }

  function filteredVisibleCharacters() {
    const filters = activeCharacterTagFilters();
    if (!filters.length) return visibleCharacters();
    return visibleCharacters().filter(character => filters.some(key => characterHasTagFilter(character, key)));
  }

  function showCharacterTagFilter() {
    const options = characterTagFilterOptions();
    const selected = new Map(activeCharacterTagFilters().map(filter => [filter.key, filter]));
    const emptyMessage = state.selectedWorldId === "all" ? "No tags available." : "No tags available in this world.";
    const renderOption = option => {
      const filter = selected.get(option.key);
      const selectedValue = filter?.value ?? null;
      return `
        <div class="character-tag-filter-option">
          <label>
            <input type="checkbox" data-character-tag-filter value="${escapeHtml(option.key)}"${filter ? " checked" : ""}>
            <span data-user-content>${escapeHtml(option.name)}</span>
          </label>
          <select class="select-input" data-character-tag-filter-value aria-label="${escapeHtml(translateInterfaceText("Tag value"))}">
            <option value="all" data-filter-all${selectedValue === null ? " selected" : ""}>${escapeHtml(translateInterfaceText("All values"))}</option>
            ${option.values.map((value, index) => `<option value="${index}" data-filter-value="${escapeHtml(value)}" data-user-content${selectedValue !== null && value.toLocaleLowerCase() === selectedValue.toLocaleLowerCase() ? " selected" : ""}>${value ? escapeHtml(value) : escapeHtml(translateInterfaceText("No value"))}</option>`).join("")}
          </select>
        </div>`;
    };
    const sharedOptions = options.filter(option => !option.personal);
    const personalOptions = options.filter(option => option.personal);
    showModal(`
      <h2>Filter by tag</h2>
      <div class="character-tag-filter-list">
        ${options.length ? `${sharedOptions.map(renderOption).join("")}${personalOptions.length ? `<div class="character-tag-filter-group-title">${escapeHtml(translateInterfaceText("Personal tags"))}</div>${personalOptions.map(renderOption).join("")}` : ""}` : `<p class="character-tag-filter-empty">${escapeHtml(translateInterfaceText(emptyMessage))}</p>`}
      </div>
      <div class="modal-actions">
        <button type="button" class="button button-secondary" id="clear-character-tag-filter"${activeCharacterTagFilters().length ? "" : " disabled"}>Clear</button>
        <button type="button" class="button button-secondary" data-dismiss>Cancel</button>
        <button type="button" class="button button-primary" id="apply-character-tag-filter">Apply</button>
      </div>`);
    $("#clear-character-tag-filter").addEventListener("click", () => {
      state.characterTagFilters = [];
      closeModal();
      renderCharacterCards();
    });
    $("#apply-character-tag-filter").addEventListener("click", () => {
      state.characterTagFilters = $$('[data-character-tag-filter]:checked').map(input => {
        const selectedOption = input.closest(".character-tag-filter-option").querySelector("[data-character-tag-filter-value]").selectedOptions[0];
        return { key: input.value, value: selectedOption.hasAttribute("data-filter-all") ? null : selectedOption.dataset.filterValue };
      });
      closeModal();
      renderCharacterCards();
    });
    $$('[data-character-tag-filter-value]').forEach(select => select.addEventListener("change", () => {
      select.closest(".character-tag-filter-option").querySelector("[data-character-tag-filter]").checked = true;
    }));
  }

  function loreWorldIds(file) {
    return Array.isArray(file.worldIds) ? file.worldIds : file.worldId ? [file.worldId] : [];
  }

  function loreFolders(worldId) {
    const folders = worldById(worldId)?.loreFolders;
    return Array.isArray(folders) ? folders : [];
  }

  function loreFolderOptions(worldId, selectedId = "") {
    const folders = loreFolders(worldId);
    const options = [];
    function addChildren(parentId, prefix) {
      for (const folder of folders.filter(item => (item.parentId || "") === parentId)) {
        const path = prefix ? `${prefix} / ${folder.name}` : folder.name;
        options.push(`<option value="${escapeHtml(folder.id)}"${folder.id === selectedId ? " selected" : ""} data-user-content>${escapeHtml(path)}</option>`);
        addChildren(folder.id, path);
      }
    }
    addChildren("", "");
    return `<option value="">${escapeHtml(translateInterfaceText("No folder"))}</option>${options.join("")}`;
  }

  function loreFolderId(file, worldId) {
    const id = file.folderIds?.[worldId];
    return loreFolders(worldId).some(folder => folder.id === id) ? id : "";
  }

  function loreFolderMoveError(worldId, folderId, parentId, name) {
    if (!worldById(worldId)) return "Select a valid world and folder.";
    const folders = loreFolders(worldId);
    if (folderId && !folders.some(folder => folder.id === folderId)) return "Select a valid world and folder.";
    const seen = new Set();
    let currentId = parentId;
    while (currentId) {
      if (currentId === folderId || seen.has(currentId)) return "A folder cannot be moved into itself or its subfolders.";
      seen.add(currentId);
      const current = folders.find(folder => folder.id === currentId);
      if (!current) return "Select a valid world and folder.";
      currentId = current.parentId;
    }
    if (folders.some(folder => folder.id !== folderId && (folder.parentId || "") === (parentId || "") &&
        folder.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
      return "A folder with that name already exists here.";
    }
    return null;
  }

  function moveLoreFile(file, worldId, folderId) {
    if (!worldById(worldId) || !loreWorldIds(file).includes(worldId) ||
        (folderId && !loreFolders(worldId).some(folder => folder.id === folderId))) {
      showToast("Select a valid world and folder.", true);
      return false;
    }
    if (loreFolderId(file, worldId) === folderId) return false;
    if (!file.folderIds) file.folderIds = {};
    if (folderId) file.folderIds = { ...file.folderIds, [worldId]: folderId };
    else delete file.folderIds[worldId];
    expandLoreFileFolders(file, worldId);
    markUpdated(file);
    return true;
  }

  function expandLoreFileFolders(file, worldId) {
    let id = loreFolderId(file, worldId);
    const folders = loreFolders(worldId);
    while (id) {
      collapsedLoreFolders.delete(`${worldId}:${id}`);
      id = folders.find(folder => folder.id === id)?.parentId || "";
    }
  }

  function visibleLoreFiles() {
    return state.selectedWorldId === "all"
      ? state.loreFiles
      : state.loreFiles.filter(file => loreWorldIds(file).includes(state.selectedWorldId));
  }

  function visibleFamilyTrees() {
    return state.selectedWorldId === "all"
      ? state.familyTrees
      : state.familyTrees.filter(tree => tree.worldId === state.selectedWorldId);
  }

  function normalizeGlobalSearchText(value) {
    return String(value || "").normalize("NFKD").replace(/\p{M}/gu, "").toLocaleLowerCase().replace(/\u0142/g, "l");
  }

  function globalSearchWorldIds(item) {
    return [...new Set((Array.isArray(item) ? item : [item])
      .filter(id => typeof id === "string" && worldById(id)))];
  }

  function relationshipWorldIds(relationship) {
    const characterA = characterById(relationship.characterAId);
    const characterB = characterById(relationship.characterBId);
    if (!characterA || !characterB) return [];
    const worldsA = globalSearchWorldIds([characterA.worldId]);
    const worldsB = globalSearchWorldIds([characterB.worldId]);
    return worldsA.filter(id => worldsB.includes(id));
  }

  function globalSearchResults(query, typeFilter, worldFilter) {
    const terms = normalizeGlobalSearchText(query).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    const results = [];
    const matches = fields => {
      const text = normalizeGlobalSearchText(fields.filter(Boolean).join(" "));
      return terms.every(term => text.includes(term));
    };
    const add = (type, label, fields, worldIds, id, routeWorldId) => {
      const worlds = globalSearchWorldIds(worldIds);
      if (typeFilter !== "all" && typeFilter !== type) return;
      if (worldFilter === "__unassigned__" ? worlds.length > 0 : worldFilter !== "all" && !worlds.includes(worldFilter)) return;
      if (!matches(fields)) return;
      const detail = fields.slice(1).find(field => field && terms.some(term => normalizeGlobalSearchText(field).includes(term))) || "";
      results.push({
        type,
        typeLabel: ({ character: "Characters", relationship: "Connection", familyTree: "Family tree", loreFile: "Worldbase file", world: "World" })[type],
        label: label || "Untitled",
        detail: detail.replace(/\s+/g, " ").trim().slice(0, 180),
        worldId: worldById(routeWorldId) ? routeWorldId : worlds[0] || null,
        id
      });
    };

    for (const character of state.characters) {
      const fields = [
        character.name,
        character.text,
        ...(character.textBoxes || []).flatMap(box => [box.title, box.content]),
        ...(character.info || []).flatMap(item => [item.title, item.value]),
        ...(character.resources || []).flatMap(resource => [resource.name, resource.description])
      ];
      add("character", character.name || "Untitled character", fields, [character.worldId], character.id, character.worldId);
    }

    for (const relationship of state.relationships) {
      const characterA = characterById(relationship.characterAId);
      const characterB = characterById(relationship.characterBId);
      if (!characterA || !characterB) continue;
      const worldIds = relationshipWorldIds(relationship);
      add("relationship", relationship.name || `${characterA.name || "Untitled character"} ↔ ${characterB.name || "Untitled character"}`,
        [relationship.name, characterA.name, characterB.name], worldIds, relationship.id, worldIds[0]);
    }

    for (const tree of state.familyTrees) {
      const members = (tree.nodes || []).map(node => characterById(node.characterId)?.name || "");
      add("familyTree", tree.name || "Untitled family tree", [tree.name, ...members], [tree.worldId], tree.id, tree.worldId);
    }

    for (const file of state.loreFiles) {
      const worldIds = loreWorldIds(file);
      const worldNames = globalSearchWorldIds(worldIds).map(id => worldById(id)?.name || "");
      add("loreFile", file.name || "Untitled Worldbase file", [file.name, file.content, ...worldNames], worldIds,
        file.id, worldFilter !== "all" && worldFilter !== "__unassigned__" ? worldFilter : worldIds[0]);
    }

    for (const world of state.worlds) {
      add("world", world.name || "Untitled world", [world.name, world.description], [world.id], world.id, world.id);
    }

    return results;
  }

  function inferTreeWorlds() {
    for (const tree of state.familyTrees) {
      if (tree.worldId !== undefined) continue;
      const counts = new Map();
      for (const node of tree.nodes || []) {
        const id = characterById(node.characterId)?.worldId;
        if (id) counts.set(id, (counts.get(id) || 0) + 1);
      }
      tree.worldId = [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || null;
    }
  }

  function renderWorldFilter() {
    const filter = $("#world-filter");
    filter.innerHTML = `
      <option value="all">ALL WORLDS</option>
      ${state.worlds.map(world => `<option value="${escapeHtml(world.id)}" data-user-content>${escapeHtml(world.name)}</option>`).join("")}
      <option value="__add_new_world__">＋ Add new world…</option>`;
    filter.value = state.selectedWorldId;
    const info = $("#open-world-info");
    info.disabled = !worldById(state.selectedWorldId);
    info.setAttribute("aria-label", translateInterfaceText("World information"));
    info.title = translateInterfaceText("World information");
  }

  function migrateLegacyRelationships(maps = state.maps) {
    const migrated = [];
    const byPair = new Map();
    for (const map of maps) {
      const links = Array.isArray(map.links) ? map.links : [];
      for (const link of links) {
        const from = map.nodes?.find(node => node.id === link.from);
        const to = map.nodes?.find(node => node.id === link.to);
        const fromCharacter = characterById(from?.characterId);
        const toCharacter = characterById(to?.characterId);
        if (!fromCharacter || !toCharacter || fromCharacter.id === toCharacter.id) continue;
        const ids = [fromCharacter.id, toCharacter.id].sort();
        const key = `${map.id}:${ids.join(":")}`;
        let relationship = byPair.get(key);
        if (!relationship) {
          relationship = {
            id: uid(),
            worldId: fromCharacter.worldId === toCharacter.worldId ? fromCharacter.worldId || null : null,
            characterAId: ids[0],
            characterBId: ids[1],
            name: "",
            color: RELATIONSHIP_COLORS[0].hex
          };
          byPair.set(key, relationship);
          migrated.push(relationship);
        }
        const label = typeof link.label === "string" ? link.label.trim() : "";
        if (label && !relationship.name) relationship.name = label;
      }
    }
    return migrated;
  }

  function normalizeRelationships(relationships) {
    if (!Array.isArray(relationships)) return [];
    return relationships.filter(relationship =>
      relationship &&
      typeof relationship.id === "string" &&
      typeof relationship.characterAId === "string" &&
      typeof relationship.characterBId === "string" &&
      relationship.characterAId !== relationship.characterBId
    ).map(relationship => ({
      id: relationship.id,
      worldId: typeof relationship.worldId === "string" ? relationship.worldId : null,
      characterAId: relationship.characterAId,
      characterBId: relationship.characterBId,
      name: typeof relationship.name === "string" ? relationship.name : "",
      color: RELATIONSHIP_COLORS.some(color => color.hex === relationship.color)
        ? relationship.color
        : RELATIONSHIP_COLORS[0].hex
    }));
  }

  function visibleRelationships(characters = visibleCharacters()) {
    const visibleIds = new Set(characters.map(character => character.id));
    return state.relationships.filter(relationship =>
      visibleIds.has(relationship.characterAId) &&
      visibleIds.has(relationship.characterBId)
    );
  }

  function currentCharacter() {
    return characterById(state.selectedCharacterId);
  }

  function markUpdated(item) {
    item.updatedAt = new Date().toISOString();
    schedulePersist();
  }

  function versionSnapshot(item) {
    const snapshot = structuredClone(item);
    for (const key of ["id", "createdAt", "updatedAt", "githubRevision"]) delete snapshot[key];
    if (snapshot.metadata && typeof snapshot.metadata === "object" && !Array.isArray(snapshot.metadata)) {
      snapshot.metadata = { ...snapshot.metadata };
      delete snapshot.metadata.versionHistory;
      if (!Object.keys(snapshot.metadata).length) delete snapshot.metadata;
    }
    return snapshot;
  }

  function stableVersionValue(value) {
    if (Array.isArray(value)) return value.map(stableVersionValue);
    if (value && typeof value === "object") {
      return Object.keys(value).sort().reduce((result, key) => {
        result[key] = stableVersionValue(value[key]);
        return result;
      }, Object.create(null));
    }
    return value;
  }

  function sameVersionSnapshot(left, right) {
    return JSON.stringify(stableVersionValue(versionSnapshot(left))) ===
      JSON.stringify(stableVersionValue(versionSnapshot(right)));
  }

  function versionHistory(item) {
    const history = item?.metadata?.versionHistory;
    return Array.isArray(history)
      ? history.filter(version => version && typeof version === "object" &&
        typeof version.snapshot === "object" && version.snapshot && !Array.isArray(version.snapshot))
      : [];
  }

  function addVersionHistory(item, previousVersion) {
    const metadata = item.metadata && typeof item.metadata === "object" && !Array.isArray(item.metadata)
      ? item.metadata
      : {};
    const savedAt = previousVersion.updatedAt || previousVersion.createdAt || new Date().toISOString();
    item.metadata = {
      ...metadata,
      versionHistory: [
        { savedAt, snapshot: versionSnapshot(previousVersion) },
        ...versionHistory(item).slice(0, MAX_VERSION_HISTORY - 1)
      ]
    };
  }

  function addVersionHistoryIfChanged(item, previousVersion) {
    if (sameVersionSnapshot(item, previousVersion)) return false;
    addVersionHistory(item, previousVersion);
    return true;
  }

  function restoreVersion(item, version) {
    const nextVersion = versionSnapshot(version?.snapshot || {});
    if (sameVersionSnapshot(item, nextVersion)) return false;
    addVersionHistory(item, item);
    const preserved = {
      id: item.id,
      createdAt: item.createdAt,
      updatedAt: new Date().toISOString()
    };
    const restoredMetadata = nextVersion.metadata && typeof nextVersion.metadata === "object" && !Array.isArray(nextVersion.metadata)
      ? { ...nextVersion.metadata }
      : {};
    const history = versionHistory(item);
    if (history.length) restoredMetadata.versionHistory = history;
    if (Object.keys(restoredMetadata).length) preserved.metadata = restoredMetadata;
    if (item.githubRevision !== undefined) preserved.githubRevision = item.githubRevision;
    Object.keys(item).forEach(key => delete item[key]);
    Object.assign(item, nextVersion, preserved);
    return true;
  }

  function versionPreview(type, snapshot) {
    const content = type === "character"
      ? (snapshot.textBoxes || []).find(box => box.required)?.content || snapshot.text || ""
      : snapshot.content || "";
    return String(content).replace(/\s+/g, " ").trim().slice(0, 220);
  }

  function versionDiffOperations(savedText, currentText) {
    const savedLines = String(savedText || "").replace(/\r\n?/g, "\n");
    const currentLines = String(currentText || "").replace(/\r\n?/g, "\n");
    const oldLines = savedLines ? savedLines.split("\n") : [];
    const newLines = currentLines ? currentLines.split("\n") : [];
    let prefix = 0;
    while (prefix < oldLines.length && prefix < newLines.length && oldLines[prefix] === newLines[prefix]) prefix++;
    let suffix = 0;
    while (suffix < oldLines.length - prefix && suffix < newLines.length - prefix &&
      oldLines[oldLines.length - 1 - suffix] === newLines[newLines.length - 1 - suffix]) suffix++;

    const oldMiddle = oldLines.slice(prefix, oldLines.length - suffix);
    const newMiddle = newLines.slice(prefix, newLines.length - suffix);
    const operations = oldLines.slice(0, prefix).map(text => ({ kind: "context", text }));
    if (oldMiddle.length * newMiddle.length <= 160000) {
      const columns = newMiddle.length + 1;
      const lengths = new Uint32Array((oldMiddle.length + 1) * columns);
      for (let oldIndex = oldMiddle.length - 1; oldIndex >= 0; oldIndex--) {
        const row = oldIndex * columns;
        const nextRow = (oldIndex + 1) * columns;
        for (let newIndex = newMiddle.length - 1; newIndex >= 0; newIndex--) {
          lengths[row + newIndex] = oldMiddle[oldIndex] === newMiddle[newIndex]
            ? lengths[nextRow + newIndex + 1] + 1
            : Math.max(lengths[nextRow + newIndex], lengths[row + newIndex + 1]);
        }
      }
      let oldIndex = 0;
      let newIndex = 0;
      while (oldIndex < oldMiddle.length || newIndex < newMiddle.length) {
        if (oldIndex < oldMiddle.length && newIndex < newMiddle.length && oldMiddle[oldIndex] === newMiddle[newIndex]) {
          operations.push({ kind: "context", text: oldMiddle[oldIndex] });
          oldIndex++;
          newIndex++;
        } else if (oldIndex < oldMiddle.length && (newIndex >= newMiddle.length ||
          lengths[(oldIndex + 1) * columns + newIndex] >= lengths[oldIndex * columns + newIndex + 1])) {
          operations.push({ kind: "removed", text: oldMiddle[oldIndex++] });
        } else {
          operations.push({ kind: "added", text: newMiddle[newIndex++] });
        }
      }
    } else {
      oldMiddle.forEach(text => operations.push({ kind: "removed", text }));
      newMiddle.forEach(text => operations.push({ kind: "added", text }));
    }
    newLines.slice(newLines.length - suffix).forEach(text => operations.push({ kind: "context", text }));
    return operations;
  }

  function versionDiffMarkup(savedText, currentText) {
    const operations = versionDiffOperations(savedText, currentText);
    if (!operations.some(operation => operation.kind !== "context")) return "";
    const ranges = [];
    operations.forEach((operation, index) => {
      if (operation.kind === "context") return;
      const start = Math.max(0, index - 3);
      const end = Math.min(operations.length - 1, index + 3);
      const lastRange = ranges[ranges.length - 1];
      if (lastRange && start <= lastRange.end + 1) lastRange.end = Math.max(lastRange.end, end);
      else ranges.push({ start, end });
    });
    const visible = [];
    let cursor = 0;
    ranges.forEach(range => {
      if (range.start > cursor) visible.push({ kind: "ellipsis", text: "" });
      visible.push(...operations.slice(range.start, range.end + 1));
      cursor = range.end + 1;
    });
    return visible.map(operation => operation.kind === "ellipsis"
      ? `<div class="version-diff-ellipsis" aria-hidden="true">⋯</div>`
      : `<div class="version-diff-line version-diff-${operation.kind}"><span class="version-diff-gutter" aria-hidden="true">${operation.kind === "removed" ? "−" : operation.kind === "added" ? "+" : " "}</span><code>${escapeHtml(operation.text || " ")}</code></div>`
    ).join("");
  }

  function versionDiffSectionMarkup(label, savedText, currentText) {
    const diff = versionDiffMarkup(savedText, currentText);
    return diff
      ? `<section class="version-preview-section"><h3>${escapeHtml(translateInterfaceText(label))}</h3><div class="version-diff">${diff}</div></section>`
      : "";
  }

  function versionImageNames(images) {
    return images && typeof images === "object" && !Array.isArray(images)
      ? Object.keys(images).sort()
      : [];
  }

  function versionImageDiffTexts(savedImages, currentImages) {
    const oldImages = savedImages && typeof savedImages === "object" && !Array.isArray(savedImages) ? savedImages : {};
    const newImages = currentImages && typeof currentImages === "object" && !Array.isArray(currentImages) ? currentImages : {};
    const names = [...new Set([...versionImageNames(oldImages), ...versionImageNames(newImages)])].sort();
    const oldLines = [];
    const newLines = [];
    names.forEach(name => {
      const inOld = Object.prototype.hasOwnProperty.call(oldImages, name);
      const inNew = Object.prototype.hasOwnProperty.call(newImages, name);
      if (inOld && inNew && oldImages[name] !== newImages[name]) {
        oldLines.push(`${name} — ${translateInterfaceText("Image in saved version")}`);
        newLines.push(`${name} — ${translateInterfaceText("Image in current version")}`);
      } else {
        if (inOld) oldLines.push(name);
        if (inNew) newLines.push(name);
      }
    });
    return { saved: oldLines.join("\n"), current: newLines.join("\n") };
  }

  function versionTextBoxes(snapshot) {
    const boxes = Array.isArray(snapshot.textBoxes) ? snapshot.textBoxes.filter(box => box && typeof box === "object") : [];
    return boxes.length
      ? boxes
      : [{ required: true, title: "Description", content: String(snapshot.text || ""), images: {} }];
  }

  function versionTextBoxTitle(box) {
    return box.required ? translateInterfaceText("Description") : box.title || translateInterfaceText("New text box");
  }

  function versionTextBoxKey(box) {
    return box.required ? "description" : typeof box.id === "string" ? `id:${box.id}` : "";
  }

  function versionListValue(value) {
    return String(value || "").replace(/\r\n?/g, "\n").replace(/\n/g, " ↵ ");
  }

  function versionInfoLines(snapshot) {
    return (Array.isArray(snapshot.info) ? snapshot.info : []).filter(item => item && typeof item === "object").map(item => {
      const title = item.title || translateInterfaceText("Tag");
      const value = item.value ? `: ${versionListValue(item.value)}` : "";
      const personal = item.localOnly === true ? translateInterfaceText(" [personal]") : "";
      return `${title}${value}${personal}`;
    });
  }

  function versionResourceLines(snapshot, counterpart, side) {
    const resources = Array.isArray(snapshot.resources) ? snapshot.resources.filter(resource => resource && typeof resource === "object") : [];
    const otherResources = Array.isArray(counterpart.resources) ? counterpart.resources.filter(resource => resource && typeof resource === "object") : [];
    return resources.map(resource => {
      const other = typeof resource.id === "string" ? otherResources.find(candidate => candidate.id === resource.id) : null;
      const attachmentChanged = other && (resource.dataUrl !== other.dataUrl || resource.type !== other.type || resource.size !== other.size);
      const attachmentNote = attachmentChanged ? ` — ${translateInterfaceText(side === "saved" ? "File in saved version" : "File in current version")}` : "";
      const description = resource.description ? ` — ${versionListValue(resource.description)}` : "";
      return `${versionListValue(resource.name || translateInterfaceText("Untitled resource"))}${description}${attachmentNote}`;
    });
  }

  function versionComparisonContentMarkup(type, saved, current) {
    const sections = [];
    const addDiff = (label, savedText, currentText) => {
      const section = versionDiffSectionMarkup(label, savedText, currentText);
      if (section) sections.push(section);
    };
    addDiff("Name", saved.name, current.name);

    if (type !== "character") {
      addDiff("Worlds", loreWorldIds(saved).map(id => state.worlds.find(world => world.id === id)?.name || translateInterfaceText("Unassigned")).join("\n"),
        loreWorldIds(current).map(id => state.worlds.find(world => world.id === id)?.name || translateInterfaceText("Unassigned")).join("\n"));
      addDiff("Content", saved.content, current.content);
      addDiff("Automatic character links", translateInterfaceText(saved.autoLinkCharacters === true ? "Enabled" : "Disabled"),
        translateInterfaceText(current.autoLinkCharacters === true ? "Enabled" : "Disabled"));
      const images = versionImageDiffTexts(saved.images, current.images);
      addDiff("Image attachments", images.saved, images.current);
    } else {
      const savedWorld = state.worlds.find(world => world.id === saved.worldId)?.name || translateInterfaceText("Unassigned");
      const currentWorld = state.worlds.find(world => world.id === current.worldId)?.name || translateInterfaceText("Unassigned");
      addDiff("World", savedWorld, currentWorld);

      const oldBoxes = versionTextBoxes(saved);
      const newBoxes = versionTextBoxes(current);
      const matchedOldBoxes = new Set();
      newBoxes.forEach((box, index) => {
        const key = versionTextBoxKey(box);
        let previous = key ? oldBoxes.find(candidate => !matchedOldBoxes.has(candidate) && versionTextBoxKey(candidate) === key) : null;
        if (!previous && !key) {
          const title = versionTextBoxTitle(box);
          previous = oldBoxes.find(candidate => !matchedOldBoxes.has(candidate) && !versionTextBoxKey(candidate) && versionTextBoxTitle(candidate) === title);
        }
        const title = versionTextBoxTitle(box);
        if (!previous) {
          addDiff(title, "", box.content);
          const images = versionImageDiffTexts({}, box.images);
          addDiff("Image attachments", images.saved, images.current);
          return;
        }
        matchedOldBoxes.add(previous);
        const oldTitle = versionTextBoxTitle(previous);
        if (!box.required && oldTitle !== title) addDiff("Text box title", oldTitle, title);
        addDiff(title || oldTitle, previous.content, box.content);
        const images = versionImageDiffTexts(previous.images, box.images);
        addDiff("Image attachments", images.saved, images.current);
      });
      oldBoxes.forEach(box => {
        if (matchedOldBoxes.has(box)) return;
        addDiff(versionTextBoxTitle(box), box.content, "");
        const images = versionImageDiffTexts(box.images, {});
        addDiff("Image attachments", images.saved, images.current);
      });

      addDiff("Information", versionInfoLines(saved).join("\n"), versionInfoLines(current).join("\n"));
      addDiff("Resources", versionResourceLines(saved, current, "saved").join("\n"), versionResourceLines(current, saved, "current").join("\n"));
      if (saved.photoDataUrl !== current.photoDataUrl) {
        const savedPortrait = saved.photoDataUrl
          ? translateInterfaceText("Image in saved version")
          : translateInterfaceText("No portrait");
        const currentPortrait = current.photoDataUrl
          ? translateInterfaceText("Image in current version")
          : translateInterfaceText("No portrait");
        addDiff("Portrait", savedPortrait, currentPortrait);
      }
      addDiff("Portrait filename", saved.photoName, current.photoName);
    }

    return sections.length
      ? `<div class="version-preview-diff"><div class="version-preview-sections">${sections.join("")}</div></div>`
      : `<p class="version-preview-no-differences">${escapeHtml(translateInterfaceText("No differences between this saved version and the current version."))}</p>`;
  }

  function showVersionPreview(type, id, index) {
    const item = type === "character"
      ? characterById(id)
      : state.loreFiles.find(file => file.id === id);
    const selectedVersion = versionHistory(item)[index];
    if (!item || !selectedVersion) return;
    const snapshot = selectedVersion.snapshot;
    const currentSnapshot = versionSnapshot(item);
    const itemName = snapshot.name || item.name || translateInterfaceText(type === "character" ? "Untitled character" : "Untitled Worldbase file");
    const savedAt = typeof selectedVersion.savedAt === "string" && Number.isFinite(Date.parse(selectedVersion.savedAt))
      ? formatDate(selectedVersion.savedAt)
      : translateInterfaceText("Unknown date");
    showModal(`
      <h2>${escapeHtml(translateInterfaceText("Preview version"))}</h2>
      <p class="version-preview-subtitle"><strong data-user-content>${escapeHtml(itemName)}</strong> · ${escapeHtml(savedAt)}</p>
      <div class="version-preview-content">${versionComparisonContentMarkup(type, snapshot, currentSnapshot)}</div>
      <div class="modal-actions">
        <button type="button" class="button button-secondary" id="version-preview-back">${escapeHtml(translateInterfaceText("Back to version history"))}</button>
        ${readOnlyShareMode ? "" : `<button type="button" class="button button-primary" id="version-preview-restore">${escapeHtml(translateInterfaceText("Restore this version"))}</button>`}
      </div>`);
    $("#version-preview-back").addEventListener("click", () => showVersionHistory(type, id));
    if (readOnlyShareMode) return;
    $("#version-preview-restore").addEventListener("click", async () => {
      if (!await confirmDestructiveAction(
        "Restore version?",
        "The current version will be saved in history before restoring this version.",
        "Restore this version"
      )) {
        showVersionPreview(type, id, index);
        return;
      }
      const currentItem = type === "character" ? characterById(id) : state.loreFiles.find(file => file.id === id);
      if (!currentItem || !restoreVersion(currentItem, selectedVersion)) {
        showVersionHistory(type, id);
        return;
      }
      if (type === "character") normalizeCharacterTextBoxes(currentItem);
      schedulePersist();
      if (type === "character") render();
      else renderWorldLore();
      showToast("Version restored.");
      showVersionHistory(type, id);
    });
  }

  function showVersionHistory(type, id) {
    const item = type === "character"
      ? characterById(id)
      : state.loreFiles.find(file => file.id === id);
    if (!item) return;
    const history = versionHistory(item);
    const title = type === "character" ? "Character version history" : "Worldbase version history";
    const itemName = item.name || translateInterfaceText(type === "character" ? "Untitled character" : "Untitled Worldbase file");
    const versionsMarkup = history.length
      ? `<div class="version-history-list">${history.map((version, index) => {
        const snapshot = version.snapshot;
        const savedAt = typeof version.savedAt === "string" && Number.isFinite(Date.parse(version.savedAt))
          ? formatDate(version.savedAt)
          : translateInterfaceText("Unknown date");
        const preview = versionPreview(type, snapshot);
        return `<article class="version-history-entry">
          <div class="version-history-heading"><strong data-user-content>${escapeHtml(snapshot.name || itemName)}</strong><time>${escapeHtml(savedAt)}</time></div>
          ${preview ? `<p data-user-content>${escapeHtml(preview)}</p>` : ""}
          <button type="button" class="button button-secondary" data-history-preview="${index}">${escapeHtml(translateInterfaceText("Preview"))}</button>
        </article>`;
      }).join("")}</div>`
      : `<p>${escapeHtml(translateInterfaceText("No previous versions yet. Previous versions are saved when you make changes."))}</p>`;
    showModal(`
      <h2>${escapeHtml(translateInterfaceText(title))}</h2>
      ${versionsMarkup}
      <p class="version-history-retention-note">${escapeHtml(translateInterfaceText("Up to 5 previous versions are kept."))}</p>
      <div class="modal-actions"><button type="button" class="button button-secondary" data-dismiss>${escapeHtml(translateInterfaceText("Close"))}</button></div>`);
    $$('[data-history-preview]', $("#modal-content")).forEach(button => button.addEventListener("click", () => {
      showVersionPreview(type, id, Number(button.dataset.historyPreview));
    }));
    if (readOnlyShareMode) return;
  }

  function portraitMarkup(character, className = "portrait") {
    const photo = character?.photoDataUrl;
    return `<div class="${className}${photo ? "" : " placeholder"}">${photo
      ? `<img src="${escapeHtml(photo)}" alt="${escapeHtml(character.name || "Character portrait")}">`
      : "<span aria-hidden=\"true\">◯</span>"}</div>`;
  }

  function unfinishedCharacterFields(character) {
    const description = (character.textBoxes || []).find(box => box.required)?.content ?? character.text;
    return [
      !String(character.name || "").trim() ? "Name missing" : "",
      !String(description || "").trim() ? "Description needed" : ""
    ].filter(Boolean);
  }

  function overviewWorldCounts(worldId) {
    const characters = state.characters.filter(character => character.worldId === worldId);
    const characterIds = new Set(characters.map(character => character.id));
    return {
      characters: characters.length,
      relationships: state.relationships.filter(relationship =>
        characterIds.has(relationship.characterAId) && characterIds.has(relationship.characterBId)
      ).length,
      familyTrees: state.familyTrees.filter(tree => tree.worldId === worldId).length,
      loreFiles: state.loreFiles.filter(file => loreWorldIds(file).includes(worldId)).length
    };
  }

  function overviewRecentEdits() {
    const edits = [];
    const add = (type, item, name, worldId) => {
      const timestamp = Date.parse(item.updatedAt || item.createdAt || "");
      if (!Number.isFinite(timestamp)) return;
      edits.push({ type, id: item.id, name, worldId, timestamp });
    };
    for (const character of state.characters) {
      add("character", character, character.name || "Untitled character", character.worldId);
    }
    for (const file of state.loreFiles) {
      const worldIds = loreWorldIds(file).filter(id => worldById(id));
      const worldId = worldIds.includes(state.selectedWorldId) ? state.selectedWorldId : worldIds[0] || null;
      add("loreFile", file, file.name || "Untitled Worldbase file", worldId);
    }
    return edits.sort((a, b) => b.timestamp - a.timestamp).slice(0, 6);
  }

  function renderWorldOverview() {
    const overview = $("#overview-view");
    const unfinished = state.characters
      .map(character => ({ character, fields: unfinishedCharacterFields(character) }))
      .filter(item => item.fields.length);
    const recent = overviewRecentEdits();
    const stats = [
      ["Worlds", state.worlds.length],
      ["Characters", state.characters.length],
      ["Relationships", state.relationships.length],
      ["Family trees", state.familyTrees.length],
      ["Worldbase files", state.loreFiles.length]
    ];
    const linkTypes = [
      ["characters", "Characters", "characters"],
      ["maps", "Relationships", "relationships"],
      ["familyTrees", "Family trees", "familyTrees"],
      ["worldLore", "Worldbase files", "loreFiles"]
    ];
    overview.innerHTML = `
      <header class="overview-header">
        <h1 id="overview-title">${escapeHtml(translateInterfaceText("Overview"))}</h1>
        <button type="button" class="button button-primary" data-overview-create>＋ ${escapeHtml(translateInterfaceText("Create..."))}</button>
      </header>
      <section class="overview-stats" aria-label="${escapeHtml(translateInterfaceText("At a glance"))}">
        ${stats.map(([label, count]) => `<article class="overview-stat"><span>${escapeHtml(translateInterfaceText(label))}</span><strong>${count}</strong></article>`).join("")}
      </section>
      <div class="overview-columns">
        <section class="overview-section" aria-labelledby="overview-worlds-title">
          <div class="overview-section-heading"><h2 id="overview-worlds-title">${escapeHtml(translateInterfaceText("Your worlds"))}</h2><span>${state.worlds.length}</span></div>
          ${state.worlds.length ? `<div class="overview-world-grid">
            ${state.worlds.map(world => {
              const counts = overviewWorldCounts(world.id);
              return `<article class="overview-world-card">
                <div class="overview-world-card-header"><h3 data-user-content>${escapeHtml(world.name)}</h3></div>
                <div class="overview-world-links">
                  ${linkTypes.map(([view, label, countKey]) => `<button type="button" class="overview-link" data-overview-world="${escapeHtml(world.id)}" data-overview-view="${view}" aria-label="${escapeHtml(`${translateInterfaceText(`Open ${label.toLowerCase()}`)}: ${world.name}`)}"><span>${escapeHtml(translateInterfaceText(label))}</span><strong>${counts[countKey]}</strong></button>`).join("")}
                </div>
              </article>`;
            }).join("")}
          </div>` : `<div class="overview-empty-worlds"><h3>${escapeHtml(translateInterfaceText("No worlds yet"))}</h3><p>${escapeHtml(translateInterfaceText("Create a world to organize characters and Worldbase notes."))}</p><button type="button" class="button button-primary" data-overview-create>＋ ${escapeHtml(translateInterfaceText("Create..."))}</button></div>`}
        </section>
        <aside class="overview-side-panels">
          <section class="overview-section" aria-labelledby="overview-recent-title">
            <div class="overview-section-heading"><h2 id="overview-recent-title">${escapeHtml(translateInterfaceText("Recent edits"))}</h2></div>
            <div class="overview-list-card">
              ${recent.length ? `<div class="overview-list-items">${recent.map(item => `<button type="button" class="overview-list-item" data-overview-recent="${item.type}" data-overview-id="${escapeHtml(item.id)}"><span><strong data-user-content>${escapeHtml(item.name)}</strong><small>${escapeHtml(translateInterfaceText(item.type === "character" ? "Character" : "Worldbase file"))} · ${escapeHtml(formatDate(new Date(item.timestamp).toISOString()))}</small></span><span aria-hidden="true">↗</span></button>`).join("")}</div>` : `<div class="overview-empty">${escapeHtml(translateInterfaceText("No recent edits yet."))}</div>`}
            </div>
          </section>
          <section class="overview-section" aria-labelledby="overview-unfinished-title">
            <div class="overview-section-heading"><h2 id="overview-unfinished-title">${escapeHtml(translateInterfaceText("Unfinished profiles"))}</h2><span>${unfinished.length}</span></div>
            <div class="overview-list-card">
              ${unfinished.length ? `<div class="overview-list-items">${unfinished.slice(0, 6).map(({ character, fields }) => `<button type="button" class="overview-list-item" data-overview-incomplete="${escapeHtml(character.id)}"><span><strong data-user-content>${escapeHtml(character.name || "Untitled character")}</strong><small>${escapeHtml(fields.map(field => translateInterfaceText(field)).join(" · "))}</small></span><span>${escapeHtml(translateInterfaceText("Continue editing"))}</span></button>`).join("")}</div>` : `<div class="overview-empty">${escapeHtml(translateInterfaceText("All profiles are looking complete."))}</div>`}
            </div>
          </section>
        </aside>
      </div>`;
  }

  function showOverviewCreateMenu() {
    if (readOnlyShareMode) return;
    const currentWorld = worldById(state.selectedWorldId);
    const worldSelection = currentWorld
      ? `<p>${escapeHtml(translateInterfaceText("Current world"))}: <strong data-user-content>${escapeHtml(currentWorld.name)}</strong></p>`
      : state.worlds.length
        ? `<p>${escapeHtml(translateInterfaceText("Choose a world for this content."))}</p>
          <label class="field" for="create-world-select">
            <span>${escapeHtml(translateInterfaceText("World"))}</span>
            <select class="select-input" id="create-world-select">
              <option value="">${escapeHtml(translateInterfaceText("Select a world"))}</option>
              ${state.worlds.map(world => `<option value="${escapeHtml(world.id)}" data-user-content>${escapeHtml(world.name)}</option>`).join("")}
            </select>
          </label>`
        : `<p>${escapeHtml(translateInterfaceText("Create a world first to create content in a world."))}</p>`;
    const types = [
      ["world", "World"],
      ["character", "Character"],
      ["relationship", "Relationship"],
      ["familyTree", "Family tree"],
      ["loreFile", "Worldbase file"],
      ["loreFolder", "Worldbase folder"]
    ];
    const hasWorld = Boolean(currentWorld);
    showModal(`
      <h2>${escapeHtml(translateInterfaceText("Create..."))}</h2>
      <p>${escapeHtml(translateInterfaceText("Choose what to create."))}</p>
      ${worldSelection}
      <div class="create-options" id="create-options">
        ${types.map(([type, label]) => `<button type="button" class="button button-secondary" data-create-type="${type}"${type !== "world" && !hasWorld ? " disabled" : ""}>${escapeHtml(translateInterfaceText(label))}</button>`).join("")}
      </div>
      <div class="modal-actions"><button type="button" class="button button-secondary" data-dismiss>${escapeHtml(translateInterfaceText("Cancel"))}</button></div>`);

    const worldSelect = $("#create-world-select");
    worldSelect?.addEventListener("change", () => {
      const selectedWorld = Boolean(worldById(worldSelect.value));
      $$("#create-options [data-create-type]").forEach(button => {
        button.disabled = button.dataset.createType !== "world" && !selectedWorld;
      });
    });
    $$("#create-options [data-create-type]").forEach(button => {
      button.addEventListener("click", () => createFromOverview(button.dataset.createType));
    });
  }

  function createFromOverview(type) {
    if (readOnlyShareMode) return;
    if (type === "world") {
      closeModal();
      addWorld();
      return;
    }
    const targetWorld = worldById($("#create-world-select")?.value || state.selectedWorldId);
    if (!targetWorld) {
      showToast("Choose a valid world before creating content.", true);
      return;
    }
    const views = {
      character: "characters",
      relationship: "maps",
      familyTree: "familyTrees",
      loreFile: "worldLore",
      loreFolder: "worldLore"
    };
    if (!views[type]) return;
    closeModal();
    state.selectedWorldId = targetWorld.id;
    state.view = views[type];
    state.relationshipFilterId = null;
    schedulePersist({ syncWorkspace: false });
    render();
    if (type === "character") addCharacter();
    else if (type === "relationship") showAddRelationship();
    else if (type === "familyTree") addFamilyTree();
    else if (type === "loreFile") addLoreFile(targetWorld.id);
    else if (type === "loreFolder") showLoreFolderDialog(targetWorld.id);
  }

  function openOverviewWorldContent(worldId, view) {
    if (!worldById(worldId)) return;
    state.selectedWorldId = worldId;
    state.view = view;
    state.relationshipFilterId = null;
    if (view === "characters") {
      state.selectedCharacterId = state.characters.find(character => character.worldId === worldId)?.id || null;
    }
    schedulePersist({ syncWorkspace: false });
    render();
  }

  function openOverviewRecentItem(type, id) {
    const item = type === "character"
      ? characterById(id)
      : type === "loreFile" ? state.loreFiles.find(file => file.id === id) : null;
    if (!item) return;
    const loreWorldIdsForItem = type === "loreFile"
      ? loreWorldIds(item).filter(worldId => worldById(worldId))
      : [];
    const loreWorldId = loreWorldIdsForItem.includes(state.selectedWorldId)
      ? state.selectedWorldId
      : loreWorldIdsForItem[0];
    state.selectedWorldId = type === "character"
      ? (worldById(item.worldId) ? item.worldId : "all")
      : (loreWorldId || "all");
    state.view = type === "character" ? "characters" : "worldLore";
    if (type === "character") {
      state.selectedCharacterId = item.id;
    }
    else state.selectedLoreFileId = item.id;
    schedulePersist({ syncWorkspace: false });
    render();
  }

  function openIncompleteCharacter(id) {
    const character = characterById(id);
    if (!character) return;
    state.selectedWorldId = worldById(character.worldId) ? character.worldId : "all";
    state.selectedCharacterId = character.id;
    state.editingCharacterId = character.id;
    state.editSnapshot = { data: structuredClone(character) };
    state.view = "characters";
    schedulePersist({ syncWorkspace: false });
    render();
    $("#character-name")?.focus();
  }

  function render() {
    $("#overview-view").classList.toggle("hidden", state.view !== "overview");
    $("#characters-view").classList.toggle("hidden", state.view !== "characters");
    $("#maps-view").classList.toggle("hidden", state.view !== "maps");
    $("#family-tree-view").classList.toggle("hidden", state.view !== "familyTrees");
    $("#world-lore-view").classList.toggle("hidden", state.view !== "worldLore");
    $("#characters-tab").classList.toggle("active", state.view === "characters");
    $("#maps-tab").classList.toggle("active", state.view === "maps");
    $("#family-trees-tab").classList.toggle("active", state.view === "familyTrees");
    $("#world-lore-tab").classList.toggle("active", state.view === "worldLore");
    renderWorldFilter();
    renderWorldOverview();
    renderCharacters();
    renderRelationships();
    renderFamilyTrees();
    renderWorldLore();
    applyReadOnlyPresentation();
  }

  function applyReadOnlyPresentation() {
    if (!readOnlyShareMode) return;
    document.body.classList.add("read-only-share");
    $("#read-only-share-status").hidden = false;
    $("#exit-shared-world").hidden = false;
    $("#open-settings").hidden = true;
    $("#open-world-info").hidden = true;
    $(".world-switcher").hidden = true;
    $("#world-filter").disabled = true;
    $("#gist-sync-button").hidden = true;
    const viewOnlyButtons = "[data-family-tree], [data-lore-file], .lore-folder-toggle, .lore-reference, [data-overview-world], [data-overview-recent]";
    $$("button", $("#app")).forEach(button => {
      button.hidden = !button.matches(viewOnlyButtons);
      if (button.hidden) button.disabled = true;
    });
    $$("input, textarea, select", $("#app")).forEach(control => {
      control.disabled = true;
    });
    $$("[draggable='true']", $("#app")).forEach(element => {
      element.draggable = false;
    });
    $("#lore-root-drop").hidden = true;
  }

  function applySharedWorldArchive(archive) {
    const world = archive.worlds[0];
    state.characters = archive.characters;
    state.maps = archive.maps;
    state.relationships = archive.relationships;
    state.familyTrees = archive.familyTrees;
    state.loreFiles = archive.loreFiles;
    state.worlds = archive.worlds;
    state.selectedCharacterId = archive.selectedCharacterId || archive.characters[0]?.id || null;
    state.selectedMapId = archive.selectedMapId || archive.maps[0]?.id || null;
    state.selectedFamilyTreeId = archive.selectedFamilyTreeId || archive.familyTrees[0]?.id || null;
    state.selectedLoreFileId = archive.selectedLoreFileId || archive.loreFiles[0]?.id || null;
    state.selectedWorldId = world.id;
    state.view = "overview";
    state.editingCharacterId = null;
    state.editSnapshot = null;
    state.worldShares = {};
    state.githubOwner = DEFAULT_GITHUB_OWNER;
    state.githubRepo = DEFAULT_GITHUB_REPO;
    state.gistId = "";
    state.gistToken = "";
    state.gistDeletions = [];
    inferTreeWorlds();
    for (const character of state.characters) normalizeCharacterTextBoxes(character);
  }

  function exitSharedWorld() {
    const url = new URL(window.location.href);
    url.searchParams.delete("share");
    window.location.assign(url.href);
  }

  function renderCharacters() {
    renderCharacterCards();
  }

  function renderCharacterCards(renderDetail = true) {
    const list = $("#character-list");
    const characters = filteredVisibleCharacters();
    if (!characters.some(character => character.id === state.selectedCharacterId) &&
        (!state.editingCharacterId || state.editingCharacterId !== state.selectedCharacterId)) {
      state.selectedCharacterId = characters[0]?.id || null;
    }
    $("#character-count").textContent = characters.length;
    list.innerHTML = characters.length ? characters.map(character => `
      <article class="character-card${character.id === state.selectedCharacterId ? " selected" : ""}" data-character-id="${escapeHtml(character.id)}">
        ${portraitMarkup(character)}
        <span class="character-card-name" data-user-content>${escapeHtml(character.name || "Untitled character")}</span>
        <button class="metadata-mini" data-character-info="${escapeHtml(character.id)}" aria-label="Character metadata" title="Character metadata">i</button>
      </article>
    `).join("") : activeCharacterTagFilters().length
      ? `<p class="character-filter-empty">${escapeHtml(translateInterfaceText("No characters match the selected tags."))}</p>`
      : "";
    const filterButton = $("#filter-character-tags");
    const filterActive = activeCharacterTagFilters().length > 0;
    filterButton.classList.toggle("active", filterActive);
    filterButton.setAttribute("aria-pressed", String(filterActive));
    list.querySelectorAll(".character-card").forEach(card => {
      card.addEventListener("click", event => {
        if (event.target.closest("[data-character-info]")) return;
        state.selectedCharacterId = card.dataset.characterId;
        schedulePersist();
        render();
      });
    });
    list.querySelectorAll("[data-character-info]").forEach(button => {
      button.addEventListener("click", event => {
        event.stopPropagation();
        showCharacterMetadata(button.dataset.characterInfo);
      });
    });
    if (renderDetail) renderCharacterDetail();
  }

  function renderCharacterDetail() {
    const panel = $("#character-detail");
    const character = currentCharacter();
    if (character && !Array.isArray(character.info)) character.info = [];
    if (!character) {
      if (visibleCharacters().length && activeCharacterTagFilters().length) {
        panel.innerHTML = `
          <div class="empty-state">
            <h2>No characters match the selected tags.</h2>
            <button type="button" class="button button-secondary" id="clear-character-tag-filter-detail">Clear tag filter</button>
          </div>`;
        $("#clear-character-tag-filter-detail").addEventListener("click", () => {
          state.characterTagFilters = [];
          renderCharacterCards();
        });
        return;
      }
      const world = worldById(state.selectedWorldId);
      panel.innerHTML = `
        <div class="empty-state">
          <h2>${world ? `No characters in ${escapeHtml(world.name)}` : "Your character library"}</h2>
          <p>${world ? "Add a character to start building this world." : "Create a character to keep their portrait, notes, and reference files together."}</p>
          <button class="button button-primary" id="empty-add-character">Add a character</button>
        </div>`;
      $("#empty-add-character").addEventListener("click", addCharacter);
      return;
    }

    if (state.editingCharacterId !== character.id) {
      renderCharacterView(panel, character);
      return;
    }

    panel.innerHTML = `
      <div class="character-editor">
        <div class="detail-topline">
          <div class="character-edit-heading"><h2>Edit character</h2><button type="button" class="icon-button lore-help" id="character-markup-help" aria-label="${escapeHtml(translateInterfaceText("Character text formatting"))}" title="${escapeHtml(translateInterfaceText("Character text formatting"))}">?</button></div>
          <div class="detail-actions"><button type="button" class="button button-secondary" id="cancel-character-edit">Cancel</button><button type="button" class="button button-primary" id="finish-character-edit">Save</button></div>
        </div>
        <div class="character-heading">
          <div class="portrait-column">
            ${portraitMarkup(character, "portrait large-portrait")}
            <label class="upload-button">↑ Change portrait<input id="character-photo" type="file" accept="image/*"></label>
          </div>
          <div>
            <div class="field" style="margin:0">
              <label for="character-name">Name</label>
              <input class="text-input" id="character-name" value="${escapeHtml(character.name)}" maxlength="120" placeholder="Character name">
            </div>
            <div class="field" style="margin:12px 0 0;max-width:520px">
              <label for="character-world">World</label>
              <select class="select-input" id="character-world">
                <option value="">No world</option>
                ${state.worlds.map(world => `<option value="${escapeHtml(world.id)}" data-user-content${character.worldId === world.id ? " selected" : ""}>${escapeHtml(world.name)}</option>`).join("")}
              </select>
            </div>
          </div>
        </div>
        <div class="section-heading info-heading"><h3>Information</h3><button type="button" class="button button-secondary" id="add-info">＋ Add</button></div>
        <div id="info-list">${infoRowsMarkup(character)}</div>
        <div class="character-textboxes" id="character-textboxes">${characterTextBoxesMarkup(character)}</div>
        <div class="add-row"><button type="button" class="button button-secondary" id="add-character-textbox">＋ Add</button></div>
        <div class="section-heading"><h3>Additional resources</h3><span>${character.resources.length} file${character.resources.length === 1 ? "" : "s"}</span></div>
        <div class="resource-list" id="resource-list">${resourceRowsMarkup(character)}</div>
        <div class="add-row"><label class="add-resource">＋ Add files<input id="add-resources" type="file" multiple></label></div>
      </div>`;

    $("#character-markup-help").addEventListener("click", showCharacterMarkupLegend);
    $("#cancel-character-edit").addEventListener("click", () => {
      const snapshot = state.editSnapshot;
      state.editingCharacterId = null;
      state.editSnapshot = null;
      if (snapshot?.isNew) {
        state.characters = state.characters.filter(item => item.id !== character.id);
        state.relationships = state.relationships.filter(item => item.characterAId !== character.id && item.characterBId !== character.id);
        state.selectedCharacterId = visibleCharacters()[0]?.id || null;
      } else if (snapshot?.data) {
        Object.keys(character).forEach(key => delete character[key]);
        Object.assign(character, snapshot.data);
      }
      schedulePersist();
      render();
    });
    $("#finish-character-edit").addEventListener("click", () => {
      const snapshot = state.editSnapshot;
      const infoItemMissingTag = character.info.find(item => infoItemNeedsTag(item));
      if (infoItemMissingTag) {
        showToast("Choose a tag before saving a value.", true);
        $(`[data-info-id="${CSS.escape(infoItemMissingTag.id)}"] [data-info-title]`)?.focus();
        return;
      }
      character.info = character.info.filter(item => item.title.trim() || item.value.trim());
      character.textBoxes = character.textBoxes.filter(box => box.required || box.content.trim());
      if (!snapshot?.isNew && snapshot?.data) addVersionHistoryIfChanged(character, snapshot.data);
      state.editSnapshot = null;
      markUpdated(character);
      state.editingCharacterId = null;
      renderCharacterDetail();
      renderCharacterCards(false);
    });
    $("#character-name").addEventListener("input", event => {
      character.name = event.target.value;
      markUpdated(character);
      renderCharacterCards(false);
    });
    $("#character-world").addEventListener("change", event => {
      character.worldId = event.target.value || null;
      if (state.selectedWorldId !== "all") {
        state.selectedWorldId = character.worldId || "all";
      }
      markUpdated(character);
      render();
    });
    $$(".info-row", $("#info-list")).forEach(element => {
      const item = character.info.find(entry => entry.id === element.dataset.infoId);
      $("[data-info-title]", element).addEventListener("change", event => {
        const option = event.target.selectedOptions[0];
        if (option?.dataset.addNewTag !== undefined) {
          event.target.value = item.title;
          showAddCharacterTagDialog(character, item);
          return;
        }
        item.title = event.target.value;
        if (option?.dataset.localOnly === "true") item.localOnly = true;
        else delete item.localOnly;
        markUpdated(character);
        renderCharacterDetail();
        $(`[data-info-id="${CSS.escape(item.id)}"] [data-info-title]`)?.focus();
      });
      $("[data-info-value]", element).addEventListener("input", event => {
        item.value = event.target.value;
        markUpdated(character);
        renderCharacterCards(false);
      });
      $("[data-remove-info]", element).addEventListener("click", () => {
        character.info = character.info.filter(entry => entry.id !== item.id);
        markUpdated(character);
        renderCharacterDetail();
        renderCharacterCards(false);
      });
    });
    $("#add-info").addEventListener("click", () => {
      const item = { id: uid(), title: "", value: "" };
      character.info.push(item);
      markUpdated(character);
      renderCharacterDetail();
      $(`[data-info-id="${CSS.escape(item.id)}"] [data-info-title]`)?.focus();
    });
    $$(".character-textbox", $("#character-textboxes")).forEach(element => {
      const box = character.textBoxes.find(item => item.id === element.dataset.textBoxId);
      $("[data-text-box-title]", element)?.addEventListener("input", event => {
        box.title = event.target.value;
        markUpdated(character);
      });
      const editor = $("[data-text-box-content]", element);
      bindEditableNewlines(editor);
      editor.addEventListener("input", () => {
        box.content = editor.textContent;
        editor.removeAttribute("aria-invalid");
        if (box.required) character.text = box.content;
        refreshEditableText(editor, box.content);
        markUpdated(character);
      });
      bindImageInsertion(editor, $("[data-image-input]", element), $("[data-insert-image]", element), box);
      $("[data-remove-text-box]", element)?.addEventListener("click", async () => {
        if (box.required) return;
        if (!await confirmDestructiveAction("Delete text box?", `Delete ${box.title || "this text box"}? This cannot be undone.`, "Delete text box")) return;
        character.textBoxes = character.textBoxes.filter(item => item.id !== box.id);
        markUpdated(character);
        renderCharacterDetail();
      });
    });
    $("#add-character-textbox").addEventListener("click", () => addCharacterTextBox(character.id));
    $("#character-photo").addEventListener("change", async event => {
      const file = event.target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) return showToast("Choose an image file for the character portrait.", true);
      try {
        character.photoDataUrl = await fileToDataUrl(file);
        character.photoName = file.name;
        markUpdated(character);
        render();
      } catch (error) { showError(error); }
    });
    $("#add-resources").addEventListener("change", async event => {
      const files = [...(event.target.files || [])];
      event.target.value = "";
      for (const file of files) {
        const details = await promptResourceDetails(file);
        if (!details) break;
        try {
          character.resources.push({
            id: uid(),
            name: details.name,
            description: details.description,
            type: file.type || "application/octet-stream",
            size: file.size,
            dataUrl: await fileToDataUrl(file)
          });
          markUpdated(character);
          renderCharacterDetail();
        } catch (error) {
          showError(error);
        }
      }
    });
    $("#resource-list").querySelectorAll("[data-remove-resource]").forEach(button => {
      button.addEventListener("click", () => {
        character.resources = character.resources.filter(resource => resource.id !== button.dataset.removeResource);
        markUpdated(character);
        renderCharacterDetail();
      });
    });
    wireResourceViewing(character);
  }

  function wireResourceViewing(character) {
    const resourceById = id => character.resources.find(resource => resource.id === id);
    $("#resource-list").querySelectorAll("[data-open-resource]").forEach(button => {
      button.addEventListener("click", () => {
        const resource = resourceById(button.dataset.openResource);
        if (resource?.dataUrl) openDataUrl(resource.dataUrl);
      });
    });
    $("#resource-list").querySelectorAll("[data-download-resource]").forEach(button => {
      button.addEventListener("click", () => {
        const resource = resourceById(button.dataset.downloadResource);
        if (resource?.dataUrl) downloadDataUrl(resource.dataUrl, resource.name);
      });
    });
    $("#resource-list").querySelectorAll(".resource-preview").forEach((image, index) => {
      image.addEventListener("click", () => openDataUrl(image.getAttribute("src")));
    });
    const portrait = $(".large-portrait img");
    if (portrait) {
      portrait.title = "Open photo";
      portrait.addEventListener("click", () => openDataUrl(character.photoDataUrl));
    }
  }

  function renderCharacterView(panel, character) {
    const boxes = character.textBoxes;
    const info = (character.info || []).filter(item => item.title.trim() || item.value.trim());
    panel.innerHTML = `
      <div class="character-editor character-view">
        <div class="detail-topline">
          <div></div>
          <div class="detail-actions"><button type="button" class="button button-secondary" id="show-character-relationships">Show relationship chart</button><button type="button" class="button button-secondary" id="edit-character">Edit</button></div>
        </div>
        <div class="character-heading">
          ${portraitMarkup(character, "portrait large-portrait")}
          <div>
            <h2 class="view-name" data-user-content>${escapeHtml(character.name || "Untitled character")}</h2>
            ${info.map(characterInfoMarkup).filter(Boolean).join("")}
          </div>
        </div>
        ${boxes.map(box => `
          <section class="character-textbox view-textbox">
            <h3 data-user-content>${escapeHtml(box.required ? "Description" : box.title)}</h3>
            <div class="view-text" data-user-content>${box.content.trim() ? renderCharacterText(box, character.worldId) : "—"}</div>
          </section>`).join("")}
        ${character.resources.length ? `
          <div class="section-heading"><h3>Additional resources</h3><span>${character.resources.length} file${character.resources.length === 1 ? "" : "s"}</span></div>
          <div class="resource-list" id="resource-list">${resourceRowsMarkup(character, true)}</div>` : ""}
      </div>`;
    $("#show-character-relationships").addEventListener("click", () => {
      state.relationshipFilterId = character.id;
      state.view = "maps";
      render();
    });
    panel.onclick = event => {
      const reference = event.target.closest("[data-lore-reference]");
      if (reference && panel.contains(reference)) {
        const embeddedWorld = reference.closest(".embedded-lore")?.dataset.loreWorld;
        navigateLoreReference(reference.dataset.loreReference, reference.dataset.loreName, embeddedWorld || character.worldId);
      }
    };
    $("#edit-character").addEventListener("click", () => {
      state.editingCharacterId = character.id;
      state.editSnapshot = { isNew: false, data: structuredClone(character) };
      renderCharacterDetail();
    });
    if ($("#resource-list")) wireResourceViewing(character);
    else {
      const portrait = $(".large-portrait img");
      if (portrait) portrait.addEventListener("click", () => openDataUrl(character.photoDataUrl));
    }
  }

  function infoItemNeedsTag(item) {
    return !String(item?.title || "").trim() && Boolean(String(item?.value || "").trim());
  }

  function characterInfoMarkup(item) {
    const title = String(item.title || "").trim();
    const value = String(item.value || "");
    if (!title) return "";
    return value.trim()
      ? `<p class="view-meta"><span data-user-content>${escapeHtml(title)}</span> <strong data-user-content>${escapeHtml(value)}</strong></p>`
      : `<p class="view-meta"><strong data-user-content>${escapeHtml(title)}</strong></p>`;
  }

  function openDataUrl(dataUrl) {
    const url = URL.createObjectURL(dataUrlToBlob(dataUrl));
    window.open(url, "_blank", "noopener");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  function downloadDataUrl(dataUrl, filename) {
    const url = URL.createObjectURL(dataUrlToBlob(dataUrl));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename || "file";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function resourceRowsMarkup(character, readOnly = false) {
    if (!character.resources.length) return `<p style="margin:0;color:#969ca8;font-size:11px">No files added yet.</p>`;
    return character.resources.map(resource => {
      const isImage = resource.type?.startsWith("image/") || resource.dataUrl?.startsWith("data:image/");
      const preview = isImage
        ? `<img class="resource-preview" src="${escapeHtml(resource.dataUrl)}" alt="${escapeHtml(resource.name)}">`
        : `<span class="resource-icon" aria-hidden="true">${escapeHtml((resource.name.split(".").pop() || "FILE").slice(0, 4).toUpperCase())}</span>`;
      return `
        <div class="resource-row">
          ${preview}
          <span class="resource-details">
            <span class="resource-name" title="${escapeHtml(resource.name)}">${escapeHtml(resource.name)}</span>
            ${resource.description ? `<span class="resource-description">${escapeHtml(resource.description)}</span>` : ""}
          </span>
          <span class="resource-size">${formatBytes(resource.size || 0)}</span>
          <button type="button" class="button button-secondary resource-action" data-open-resource="${escapeHtml(resource.id)}" title="Open in a new tab">Open</button>
          <button type="button" class="button button-secondary resource-action" data-download-resource="${escapeHtml(resource.id)}" title="Download file">Download</button>
          ${readOnly ? "" : `<button type="button" class="button-danger resource-delete" data-remove-resource="${escapeHtml(resource.id)}" aria-label="Delete ${escapeHtml(resource.name)}" title="Delete file">Delete</button>`}
        </div>`;
    }).join("");
  }

  function promptResourceDetails(file) {
    return new Promise(resolve => {
      showModal(`
        <h2>Add file details</h2>
        <p>${escapeHtml(file.name)} · ${formatBytes(file.size)}</p>
        <div class="field">
          <label for="resource-name-input">Name</label>
          <input class="text-input" id="resource-name-input" maxlength="255" value="${escapeHtml(file.name)}">
        </div>
        <div class="field">
          <label for="resource-description-input">Description</label>
          <textarea class="text-area resource-description-input" id="resource-description-input" maxlength="1000" placeholder="Add a description (optional)"></textarea>
        </div>
        <div class="modal-actions">
          <button type="button" class="button button-secondary" id="cancel-resource-details">Cancel</button>
          <button type="button" class="button button-primary" id="confirm-resource-details">Add file</button>
        </div>`);
      const finish = details => {
        $("#modal").removeEventListener("close", onClose);
        closeModal();
        resolve(details);
      };
      const onClose = () => resolve(null);
      $("#modal").addEventListener("close", onClose, { once: true });
      $("#cancel-resource-details").addEventListener("click", () => finish(null));
      $("#confirm-resource-details").addEventListener("click", () => {
        const name = $("#resource-name-input").value.trim();
        if (!name) {
          showToast("Enter a name for this file.", true);
          $("#resource-name-input").focus();
          return;
        }
        finish({
          name,
          description: $("#resource-description-input").value.trim()
        });
      });
      $("#resource-name-input").focus();
      $("#resource-name-input").select();
    });
  }

  function addCharacter() {
    const now = new Date().toISOString();
    const character = {
      id: uid(),
      name: "New character",
      worldId: state.selectedWorldId === "all" ? null : state.selectedWorldId,
      text: "",
      textBoxes: [{ id: uid(), title: "Description", content: "", required: true }],
      info: [],
      photoDataUrl: "",
      photoName: "",
      resources: [],
      createdAt: now,
      updatedAt: now
    };
    state.characters.push(character);
    state.editingCharacterId = character.id;
    state.editSnapshot = { isNew: true };
    state.selectedCharacterId = character.id;
    schedulePersist();
    render();
    $("#character-name")?.focus();
    $("#character-name")?.select();
  }

  function addCharacterTextBox(characterId) {
    const character = characterById(characterId);
    if (!character) return;
    const box = { id: uid(), title: "New text box", content: "", required: false };
    character.textBoxes.push(box);
    markUpdated(character);
    renderCharacterDetail();
    const title = $(`[data-text-box-id="${CSS.escape(box.id)}"] [data-text-box-title]`);
    title?.focus();
    title?.select();
  }

  function addWorld() {
    showModal(`
      <h2>Add a world</h2>
      <div class="field"><label for="modal-world-name">World name</label><input id="modal-world-name" class="text-input" maxlength="120" placeholder="World name"></div>
      <div class="modal-actions"><button type="button" class="button button-secondary" data-dismiss>Cancel</button><button type="button" class="button button-primary" id="confirm-world-name">Add world</button></div>`);
    const input = $("#modal-world-name");
    const create = () => {
      const name = input.value.trim();
      if (!name) {
        showToast("World name cannot be empty.", true);
        input.focus();
        return;
      }
      if (state.worlds.some(world => world.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
        showToast("A world with that name already exists.", true);
        input.focus();
        return;
      }
      const world = { id: uid(), name, createdAt: new Date().toISOString() };
      state.worlds.push(world);
      state.selectedWorldId = world.id;
      state.selectedCharacterId = null;
      schedulePersist();
      closeModal();
      render();
      showToast(`World “${name}” added. New characters will belong to it.`);
    };
    $("#confirm-world-name").addEventListener("click", create);
    input.addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); create(); } });
    setTimeout(() => input.focus(), 20);
  }

  async function saveCharacterLocally(characterId) {
    if (state.savePending) return;
    const character = characterById(characterId);
    if (!character) return showError(new Error("The selected character is no longer available."));
    if (!validateCharacterDescription(character)) return;
    state.savePending = true;
    const buttons = $$("#save-character, #save-character-bottom");
    buttons.forEach(button => { button.disabled = true; button.textContent = "Saving…"; });
    try {
      const folder = await ensureDataFolder();
      if (!folder.ready) return;
      if (folder.loaded) {
        showToast("Loaded the selected folder’s data. Review it, then save again if needed.");
        return;
      }
      await saveWorkspaceToFolder();
      await persistState();
      showToast(`Saved ${character.name || "character"} to ${dataDirectoryHandle.name}/characters.`);
    } catch (error) {
      folderStatus("Folder access unavailable");
      showError(error);
    } finally {
      state.savePending = false;
      renderCharacterDetail();
    }
  }

  function validateCharacterDescription(character) {
    const description = character.textBoxes.find(box => box.required);
    const editor = description
      ? $(`[data-text-box-id="${CSS.escape(description.id)}"] [data-text-box-content]`)
      : null;
    if (!description?.content.trim()) {
      editor?.setAttribute("aria-invalid", "true");
      editor?.focus();
      showToast("Add a description before saving this character.", true);
      return false;
    }
    editor?.removeAttribute("aria-invalid");
    return true;
  }

  function relationshipChartSize(count) {
    return {
      width: Math.max(1200, count * 60),
      height: Math.max(700, count * 48)
    };
  }

  function relationshipPoint(index, count, size) {
    if (count === 1) return { x: size.width / 2, y: size.height / 2 };
    if (count <= 4) {
      const columns = Math.min(2, count);
      const rows = Math.ceil(count / columns);
      const row = Math.floor(index / columns);
      const rowCount = Math.min(columns, count - row * columns);
      const column = index % columns;
      return {
        x: size.width / 2 + (column - (rowCount - 1) / 2) * 250,
        y: size.height / 2 + (row - (rows - 1) / 2) * 180
      };
    }
    const angle = -Math.PI / 2 + index * 2 * Math.PI / count;
    const radius = Math.min(size.width, size.height) * 0.37;
    return {
      x: size.width / 2 + Math.cos(angle) * radius,
      y: size.height / 2 + Math.sin(angle) * radius
    };
  }

  function renderRelationships() {
    const panel = $("#relationship-view");
    const characters = visibleCharacters().slice().sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    const allRelationships = visibleRelationships(characters);
    if (state.relationshipFilterId && !characters.some(character => character.id === state.relationshipFilterId)) state.relationshipFilterId = null;
    const filterId = state.relationshipFilterId;
    const relationships = filterId
      ? allRelationships.filter(item => item.characterAId === filterId || item.characterBId === filterId)
      : allRelationships;
    const charactersById = new Map();
    if (relationships.length) {
      for (const character of state.characters) {
        if (!charactersById.has(character.id)) charactersById.set(character.id, character);
      }
    }
    const characterIndexes = new Map();
    if (allRelationships.length) {
      characters.forEach((character, index) => {
        if (!characterIndexes.has(character.id)) characterIndexes.set(character.id, index);
      });
    }
    const chartSize = relationshipChartSize(characters.length);
    const worldName = state.selectedWorldId === "all"
      ? "All worlds"
      : worldById(state.selectedWorldId)?.name || "Selected world";

    panel.innerHTML = `
      <header class="relationships-header">
        <div>
          <h1>Relationships <span class="count">${relationships.length}</span></h1>
        </div>
        <div class="relationships-actions">
          <button class="button button-primary" id="add-relationship" ${characters.length < 2 ? "disabled" : ""}>＋ Add connection</button>
        </div>
      </header>
      ${characters.length ? `
        <div class="relationship-stage" id="relationship-stage" tabindex="0" aria-label="Relationship chart" aria-describedby="relationship-navigation-hint">
          <div class="relationship-zoom-controls" role="group" aria-label="Relationship chart zoom">
            <button type="button" class="button button-secondary" id="relationship-zoom-out" aria-label="Zoom out" title="Zoom out">−</button>
            <output id="relationship-zoom-level" aria-live="polite">100%</output>
            <button type="button" class="button button-secondary" id="relationship-zoom-in" aria-label="Zoom in" title="Zoom in">+</button>
            <button type="button" class="button button-secondary" id="relationship-zoom-fit" aria-label="Fit relationship chart" title="Fit relationship chart">Fit</button>
          </div>
          <div class="relationship-chart" id="relationship-chart" style="width:${chartSize.width}px;height:${chartSize.height}px">
            <svg class="relationship-lines" viewBox="0 0 ${chartSize.width} ${chartSize.height}" preserveAspectRatio="none" role="img" aria-label="Character relationship connections">
              ${allRelationships.map(relationship => relationshipLineMarkup(relationship, characterIndexes, characters.length, chartSize)).join("")}
            </svg>
            <div class="relationship-characters">
              ${characters.map((character, index) => relationshipCharacterMarkup(character, relationshipPoint(index, characters.length, chartSize), chartSize)).join("")}
            </div>
          </div>
        </div>
        <p hidden id="relationship-navigation-hint">Drag or use arrow keys to move the chart. Use the buttons or Ctrl+scroll to zoom.</p>
        <section class="relationship-list">
          <div class="section-heading"><h2>Connections</h2>${filterId ? `<button type="button" class="button button-secondary" id="show-all-connections">Show all connections</button>` : ""}</div>
          ${relationships.length ? `<div class="relationship-rows">${relationships.map(relationship => relationshipMarkup(relationship, charactersById)).join("")}</div>` : `<div class="relationship-empty-list"><p>${filterId ? "No connections for this character yet." : `No connections in ${escapeHtml(worldName)} yet.`}</p><p class="relationship-stage-hint">Add a connection to draw a tie between characters.</p></div>`}
        </section>` : `
        <div class="empty-state relationship-empty">
          <h2>${state.selectedWorldId === "all" ? "Add characters to begin" : `No characters in ${escapeHtml(worldName)}`}</h2>
          <p>${state.selectedWorldId === "all" ? "Create characters in the Characters tab, then connect them here." : "Characters assigned to this world will appear here."}</p>
        </div>`}`;

    translateRelationshipViewport();
    requestAnimationFrame(fitRelationshipChart);
    $("#add-relationship")?.addEventListener("click", showAddRelationship);
    bindRelationshipViewport(panel);
    bindRelationshipHighlights(panel);
    $$(".relationship-character[data-character-id]", panel).forEach(element => {
      element.addEventListener("click", () => {
        state.relationshipFilterId = state.relationshipFilterId === element.dataset.characterId ? null : element.dataset.characterId;
        renderRelationships();
      });
    });
    $$("#show-all-connections", panel).forEach(button => button.addEventListener("click", () => {
      state.relationshipFilterId = null;
      renderRelationships();
    }));
    $$("[data-relationship-name]", panel).forEach(input => {
      input.addEventListener("change", () => {
        const relationship = state.relationships.find(item => item.id === input.dataset.relationshipName);
        const name = input.value.trim();
        if (!relationship || !name) {
          if (relationship) input.value = relationship.name;
          showToast("Connection name cannot be empty.", true);
          return;
        }
        relationship.name = name;
        markUpdated(relationship);
        renderRelationships();
      });
    });
    $$("[data-remove-relationship]", panel).forEach(button => {
      button.addEventListener("click", () => {
        recordGistDeletions("relationships", [button.dataset.removeRelationship]);
        state.relationships = state.relationships.filter(item => item.id !== button.dataset.removeRelationship);
        schedulePersist();
        renderRelationships();
        showToast("Connection removed.");
      });
    });
    $$("[data-relationship-color]", panel).forEach(button => {
      button.addEventListener("click", () => {
        const relationship = state.relationships.find(item => item.id === button.dataset.relationshipColor);
        if (!relationship) return;
        relationship.color = button.dataset.color;
        markUpdated(relationship);
        renderRelationships();
      });
    });
  }

  function renderFamilyTrees() {
    const list = $("#family-tree-list");
    const panel = $("#family-tree-panel");
    const trees = visibleFamilyTrees();
    if (!trees.some(item => item.id === state.selectedFamilyTreeId)) state.selectedFamilyTreeId = trees[0]?.id || null;
    $("#family-tree-count").textContent = trees.length;
    list.innerHTML = trees.map(tree => `
      <div class="family-tree-entry">
        <button type="button" class="family-tree-option${tree.id === state.selectedFamilyTreeId ? " selected" : ""}" data-family-tree="${escapeHtml(tree.id)}">
          <span data-user-content>${escapeHtml(tree.name)}</span><small>${tree.nodes.length} character${tree.nodes.length === 1 ? "" : "s"}</small>
        </button>
        <button type="button" class="family-tree-info" data-family-tree-info="${escapeHtml(tree.id)}" aria-label="Family tree metadata for ${escapeHtml(tree.name)}" title="Family tree metadata">i</button>
      </div>`).join("");
    $$("[data-family-tree]", list).forEach(button => {
      button.addEventListener("click", () => {
        state.selectedFamilyTreeId = button.dataset.familyTree;
        schedulePersist();
        renderFamilyTrees();
      });
    });
    $$("[data-family-tree-info]", list).forEach(button => {
      button.addEventListener("click", () => showFamilyTreeMetadata(button.dataset.familyTreeInfo));
    });

    const savedTree = trees.find(item => item.id === state.selectedFamilyTreeId);
    if (!savedTree) {
      panel.innerHTML = `
        <div class="empty-state family-tree-empty">
          <h2>Create a family tree</h2>
          <p>Start a named tree to add characters and connect ancestors with descendants.</p>
          <button type="button" class="button button-primary" id="empty-add-family-tree">＋ New family tree</button>
        </div>`;
      $("#empty-add-family-tree").addEventListener("click", addFamilyTree);
      return;
    }

    const editing = familyTreeDrafts.has(savedTree.id);
    const tree = familyTreeDrafts.get(savedTree.id) || savedTree;
    panel.innerHTML = `
      <header class="family-tree-header">
        <div>
          <h1 data-user-content>${escapeHtml(tree.name)}</h1>
        </div>
        <div class="detail-actions">${editing
          ? `<button type="button" class="button button-secondary" id="cancel-family-tree-edit">Cancel</button><button type="button" class="button button-primary" id="save-family-tree-edit">Save</button>`
          : `<button type="button" class="button button-secondary" id="edit-family-tree">Edit</button>`}</div>
      </header>
      ${tree.nodes.length ? familyTreeChartMarkup(tree, editing) : editing ? `
        <div class="family-tree-root-empty">
          <button type="button" class="family-tree-root-add" id="add-family-root" aria-label="Add the first character">
            <span aria-hidden="true">+</span>
            <span>Add a character</span>
          </button>
        </div>` : `<div class="family-tree-root-empty"><p>Click Edit to add a character.</p></div>`}`;
    $("#edit-family-tree")?.addEventListener("click", () => {
      familyTreeDrafts.set(savedTree.id, structuredClone(savedTree));
      renderFamilyTrees();
    });
    $("#cancel-family-tree-edit")?.addEventListener("click", () => {
      familyTreeDrafts.delete(savedTree.id);
      renderFamilyTrees();
    });
    $("#save-family-tree-edit")?.addEventListener("click", () => {
      const draft = familyTreeDrafts.get(savedTree.id);
      if (!draft) return;
      if (draft.nodes.some(node => !characterById(node.characterId))) {
        showError(new Error("A character in this family tree is no longer available. Cancel editing and try again."));
        return;
      }
      savedTree.nodes = draft.nodes;
      savedTree.links = draft.links;
      familyTreeDrafts.delete(savedTree.id);
      markUpdated(savedTree);
      renderFamilyTrees();
    });
    $("#add-family-root")?.addEventListener("click", () => showFamilyCharacterPicker(tree.id));
    $$("[data-family-node]", panel).forEach(button => {
      button.addEventListener("click", () => showFamilyNodeOptions(tree.id, button.dataset.familyNode));
    });
    $$("[data-delete-family-node]", panel).forEach(button => {
      button.addEventListener("click", () => deleteFamilyTreeMember(tree.id, button.dataset.deleteFamilyNode));
    });
  }

  function renderEditableTextMarkup(text) {
    const source = String(text || "");
    const pattern = /<@([^<>]+)>|<!([^<>]+)>|\*\*([\s\S]+?)\*\*|\/\/([\s\S]+?)\/\/|~~([\s\S]+?)~~|__([\s\S]+?)__|\^\^([\s\S]+?)\^\^|\)\)([\s\S]+?)\(\(|````([\s\S]+?)````|```([\s\S]+?)```|``([\s\S]+?)``|\[\[image:[\w-]+(?:\|\d+(?:\.\d+)?(?:px|%))?\]\]|<<([^<>]+)>>|>>([^<>]+)<<|<c#([\da-f]{6})>([\s\S]+?)<\/>/gi;
    const wrap = (open, content, close, tag, className = "") =>
      `<span class="format-marker">${escapeHtml(open)}</span><${tag}${className ? ` class="${className}"` : ""}>${escapeHtml(content)}</${tag}><span class="format-marker">${escapeHtml(close)}</span>`;
    let markup = "";
    let lastIndex = 0;
    for (const match of source.matchAll(pattern)) {
      markup += escapeHtml(source.slice(lastIndex, match.index));
      if (match[3] !== undefined) markup += wrap("**", match[3], "**", "strong");
      else if (match[4] !== undefined) markup += wrap("//", match[4], "//", "span", "inline-format-muted");
      else if (match[5] !== undefined) markup += wrap("~~", match[5], "~~", "em");
      else if (match[6] !== undefined) markup += wrap("__", match[6], "__", "u");
      else if (match[7] !== undefined) markup += wrap("^^", match[7], "^^", "sup");
      else if (match[8] !== undefined) markup += wrap("))", match[8], "((", "sub");
      else if (match[9] !== undefined) markup += wrap("````", match[9], "````", "span", "inline-format-heading inline-format-heading-smallest");
      else if (match[10] !== undefined) markup += wrap("```", match[10], "```", "span", "inline-format-heading inline-format-heading-small");
      else if (match[11] !== undefined) markup += wrap("``", match[11], "``", "span", "inline-format-heading");
      else if (match[14] !== undefined) markup += `<span class="format-marker">${escapeHtml(`<c#${match[14]}>`)}</span><span style="color: #${match[14]}">${escapeHtml(match[15])}</span><span class="format-marker">&lt;/&gt;</span>`;
      else markup += escapeHtml(match[0]);
      lastIndex = match.index + match[0].length;
    }
    return markup + escapeHtml(source.slice(lastIndex));
  }

  function refreshEditableText(editor, source) {
    const offsets = editableTextOffsets(editor);
    editor.innerHTML = renderEditableTextMarkup(source);
    if (offsets) setEditableTextSelection(editor, offsets.start, offsets.end);
  }

  function renderLoreMarkup(text, images = {}, autoLinkCharacters = false) {
    const source = String(text || "");
    const names = autoLinkCharacters
      ? [...new Set(state.characters.map(character => character.name).filter(name => typeof name === "string" && name.trim() === name && name))]
        .sort((a, b) => b.length - a.length)
      : [];
    const namePattern = names.length
      ? new RegExp(`(^|[^\\p{L}\\p{M}\\p{N}_])(${names.map(name => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\p{L}\\p{M}\\p{N}_])`, "gu")
      : null;
    const renderPlain = (text, lineBreaks = true) => {
      const escapeText = value => lineBreaks ? escapeHtml(value).replace(/\n/g, "<br>") : escapeHtml(value);
      if (!namePattern) return escapeText(text);
      let result = "";
      let last = 0;
      const protectedPattern = /<[@!][^<>]+>|<<[^<>]+>>|\[\[image:[\w-]+(?:\|\d+(?:\.\d+)?(?:px|%))?\]\]/g;
      const renderNames = part => {
        let markup = "";
        let index = 0;
        for (const match of part.matchAll(namePattern)) {
          const name = escapeHtml(match[2]);
          markup += escapeText(part.slice(index, match.index) + match[1]);
          markup += `<button type="button" class="lore-reference" data-lore-reference="character" data-lore-name="${name}">${name}</button>`;
          index = match.index + match[0].length;
        }
        return markup + escapeText(part.slice(index));
      };
      for (const match of text.matchAll(protectedPattern)) {
        result += renderNames(text.slice(last, match.index));
        result += escapeText(match[0]);
        last = match.index + match[0].length;
      }
      return result + renderNames(text.slice(last));
    };
    const pattern = /<@([^<>]+)>|<!([^<>]+)>|\*\*([\s\S]+?)\*\*|\/\/([\s\S]+?)\/\/|~~([\s\S]+?)~~|__([\s\S]+?)__|\^\^([\s\S]+?)\^\^|\)\)([\s\S]+?)\(\(|````([\s\S]+?)````|```([\s\S]+?)```|``([\s\S]+?)``|\[\[image:([\w-]+)(?:\|(\d+(?:\.\d+)?(?:px|%)))?\]\]|<<([^<>]+)>>|<c#([\da-f]{6})>([\s\S]+?)<\/>/gi;
    let markup = "";
    let lastIndex = 0;
    for (const match of source.matchAll(pattern)) {
      markup += renderPlain(source.slice(lastIndex, match.index));
      const content = renderPlain(match[3] || match[4] || match[5] || match[6] || match[7] || match[8] || match[9] || match[10] || match[11] || "", false);
      if (match[1] !== undefined) {
        markup += `<button type="button" class="lore-reference" data-lore-reference="character" data-lore-name="${escapeHtml(match[1].trim())}">${escapeHtml(match[1].trim())}</button>`;
      } else if (match[2] !== undefined) {
        markup += `<button type="button" class="lore-reference" data-lore-reference="familyTree" data-lore-name="${escapeHtml(match[2].trim())}">${escapeHtml(match[2].trim())}</button>`;
      } else if (match[14] !== undefined) {
        markup += `<button type="button" class="lore-reference" data-lore-reference="lore" data-lore-name="${escapeHtml(match[14].trim())}">${escapeHtml(match[14].trim())}</button>`;
      } else if (match[12] !== undefined) {
        markup += images[match[12]] ? `<img class="lore-image"${match[13] ? ` style="width: ${match[13]}"` : ""} src="${escapeHtml(images[match[12]])}" alt="Pasted image">` : `<span class="missing-reference">${escapeHtml(translateInterfaceText("Image unavailable"))}</span>`;
      } else if (match[3] !== undefined) markup += `<strong>${content}</strong>`;
      else if (match[4] !== undefined) markup += `<span class="lore-muted">${content}</span>`;
      else if (match[5] !== undefined) markup += `<em>${content}</em>`;
      else if (match[6] !== undefined) markup += `<u>${content}</u>`;
      else if (match[7] !== undefined) markup += `<sup>${content}</sup>`;
      else if (match[8] !== undefined) markup += `<sub>${content}</sub>`;
      else if (match[9] !== undefined) markup += `<h4 class="lore-heading lore-heading-smallest">${content}</h4>`;
      else if (match[10] !== undefined) markup += `<h3 class="lore-heading lore-heading-small">${content}</h3>`;
      else if (match[15] !== undefined) markup += `<span style="color: #${match[15]}">${renderLoreMarkup(match[16], images, autoLinkCharacters)}</span>`;
      else markup += `<h2 class="lore-heading">${content}</h2>`;
      lastIndex = match.index + match[0].length;
    }
    return markup + renderPlain(source.slice(lastIndex));
  }

  function resolveLoreFile(name, worldId) {
    const matches = state.loreFiles.filter(file => file.name === name);
    const scoped = worldId ? matches.filter(file => loreWorldIds(file).includes(worldId)) : [];
    const candidates = scoped.length ? scoped : matches;
    return { file: candidates.length === 1 ? candidates[0] : null, ambiguous: candidates.length > 1 };
  }

  function renderCharacterText(box, worldId) {
    const source = String(box.content || "");
    const pattern = /<!([^<>]+)>|<<([^<>]+)>>|>>([^<>]+)<</g;
    let markup = "";
    let lastIndex = 0;
    for (const match of source.matchAll(pattern)) {
      markup += renderLoreMarkup(source.slice(lastIndex, match.index), box.images);
      if (match[1] !== undefined || match[2] !== undefined) {
        const name = (match[1] ?? match[2]).trim();
        const type = match[1] !== undefined ? "familyTree" : "lore";
        markup += `<button type="button" class="lore-reference" data-lore-reference="${type}" data-lore-name="${escapeHtml(name)}">${escapeHtml(name)}</button>`;
      } else if (match[3] !== undefined) {
        const name = match[3].trim();
        const { file } = resolveLoreFile(name, worldId);
        markup += file
          ? `<div class="embedded-lore" data-lore-world="${escapeHtml(loreWorldIds(file).includes(worldId) ? worldId : loreWorldIds(file)[0] || "")}">${renderLoreMarkup(file.content, file.images, file.autoLinkCharacters === true)}</div>`
          : `<span class="missing-reference">${escapeHtml(translateInterfaceText("Worldbase file not found or ambiguous"))}: ${escapeHtml(name)}</span>`;
      }
      lastIndex = match.index + match[0].length;
    }
    return markup + renderLoreMarkup(source.slice(lastIndex), box.images);
  }

  function renderWorldLore() {
    const list = $("#lore-file-list");
    const panel = $("#lore-panel");
    const loreFiles = visibleLoreFiles();
    $("#lore-file-count").textContent = loreFiles.length;
    if (!loreFiles.some(file => file.id === state.selectedLoreFileId)) {
      state.selectedLoreFileId = loreFiles[0]?.id || null;
    }
    const fileMarkup = (file, worldId = "") => `
      <div class="lore-file-entry">
        <button type="button" class="lore-file-option${file.id === state.selectedLoreFileId ? " selected" : ""}" data-lore-file="${escapeHtml(file.id)}"${worldId ? ` draggable="true" data-lore-drag-kind="file" data-world-id="${escapeHtml(worldId)}" data-lore-drag-id="${escapeHtml(file.id)}" title="Drag to move within this world"` : ""}>
          <span aria-hidden="true">▤</span><span data-user-content>${escapeHtml(file.name || translateInterfaceText("Untitled Worldbase file"))}</span>
        </button>
        <button type="button" class="family-tree-info" data-lore-info="${escapeHtml(file.id)}" aria-label="Lore file metadata" title="Lore file metadata">i</button>
      </div>`;
    const worldMarkup = world => {
      const worldFiles = loreFiles.filter(file => loreWorldIds(file).includes(world.id));
      const folders = loreFolders(world.id);
      const folderContents = parentId => {
        const children = folders.filter(folder => (folder.parentId || "") === parentId);
        const nestedFolders = children.map(folder => {
          const expanded = !collapsedLoreFolders.has(`${world.id}:${folder.id}`);
          return `<div class="lore-folder">
            <div class="lore-folder-row">
              <button type="button" class="lore-folder-toggle" data-lore-folder-toggle="${escapeHtml(folder.id)}" data-world-id="${escapeHtml(world.id)}" draggable="true" data-lore-drag-kind="folder" data-lore-drag-id="${escapeHtml(folder.id)}" data-lore-drop-world="${escapeHtml(world.id)}" data-lore-drop-folder="${escapeHtml(folder.id)}" title="Drag to move within this world" aria-expanded="${expanded}"><span aria-hidden="true">${expanded ? "▾" : "▸"}</span><svg class="lore-folder-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 7.5V6.5a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"></path></svg><span data-user-content>${escapeHtml(folder.name)}</span></button>
              <button type="button" class="family-tree-info" data-lore-folder-settings="${escapeHtml(folder.id)}" data-world-id="${escapeHtml(world.id)}" aria-label="Folder settings" title="Folder settings">⋯</button>
            </div>
            ${expanded ? `<div class="lore-folder-contents">${folderContents(folder.id)}</div>` : ""}
          </div>`;
        }).join("");
        return nestedFolders + worldFiles.filter(file => loreFolderId(file, world.id) === parentId).map(file => fileMarkup(file, world.id)).join("");
      };
      return `<div class="lore-world-group">${state.selectedWorldId === "all" ? `<h2 class="lore-world-heading" data-user-content>${escapeHtml(world.name)}</h2>` : ""}${folderContents("")}</div>`;
    };
    const worlds = state.worlds.filter(world => state.selectedWorldId === "all" || world.id === state.selectedWorldId);
    const unassigned = loreFiles.filter(file => !loreWorldIds(file).some(id => worldById(id)));
    list.innerHTML = worlds.map(worldMarkup).join("") + (unassigned.length && state.selectedWorldId === "all"
      ? `<div class="lore-world-group"><h2 class="lore-world-heading">Unassigned notes</h2>${unassigned.map(file => fileMarkup(file)).join("")}</div>` : "");
    let draggedItem = null;
    const rootDrop = $("#lore-root-drop");
    rootDrop.hidden = true;
    const clearDrag = () => {
      draggedItem = null;
      rootDrop.hidden = true;
      rootDrop.classList.remove("lore-drop-target", "lore-drop-invalid");
      $$(".lore-drag-source, .lore-drop-target, .lore-drop-invalid", list).forEach(element => {
        element.classList.remove("lore-drag-source", "lore-drop-target", "lore-drop-invalid");
      });
    };
    const dropError = (item, worldId, folderId) => {
      if (item.worldId !== worldId) return "Items can only be moved within the same world.";
      if (item.kind === "folder") {
        const folder = loreFolders(worldId).find(entry => entry.id === item.id);
        return folder ? loreFolderMoveError(worldId, folder.id, folderId, folder.name) : "Select a valid world and folder.";
      }
      const file = state.loreFiles.find(entry => entry.id === item.id);
      if (!file || !loreWorldIds(file).includes(worldId) || !worldById(worldId) ||
          (folderId && !loreFolders(worldId).some(folder => folder.id === folderId))) {
        return "Select a valid world and folder.";
      }
      return null;
    };
    $$("[data-lore-drag-kind]", list).forEach(source => {
      source.addEventListener("dragstart", event => {
        if (!event.dataTransfer) return;
        draggedItem = { kind: source.dataset.loreDragKind, id: source.dataset.loreDragId, worldId: source.dataset.worldId };
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("application/x-reremi-worldbase", "move");
        source.classList.add("lore-drag-source");
        rootDrop.dataset.loreDropWorld = draggedItem.worldId;
        rootDrop.hidden = false;
      });
      source.addEventListener("dragend", clearDrag);
    });
    [...$$("[data-lore-drop-world]", list), rootDrop].forEach(target => {
      target.ondragover = event => {
        if (!draggedItem) return;
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
        const invalid = Boolean(dropError(draggedItem, target.dataset.loreDropWorld, target.dataset.loreDropFolder));
        target.classList.toggle("lore-drop-target", !invalid);
        target.classList.toggle("lore-drop-invalid", invalid);
      };
      target.ondragleave = event => {
        if (event.relatedTarget && target.contains(event.relatedTarget)) return;
        target.classList.remove("lore-drop-target", "lore-drop-invalid");
      };
      target.ondrop = event => {
        if (!draggedItem) return;
        event.preventDefault();
        const item = draggedItem;
        const worldId = target.dataset.loreDropWorld;
        const folderId = target.dataset.loreDropFolder;
        const error = dropError(item, worldId, folderId);
        clearDrag();
        if (error) return showToast(error, true);
        if (item.kind === "file") {
          const file = state.loreFiles.find(entry => entry.id === item.id);
          if (moveLoreFile(file, worldId, folderId)) renderWorldLore();
        } else {
          const folder = loreFolders(worldId).find(entry => entry.id === item.id);
          if ((folder.parentId || "") === folderId) return;
          folder.parentId = folderId || null;
          if (folderId) collapsedLoreFolders.delete(`${worldId}:${folderId}`);
          schedulePersist();
          renderWorldLore();
        }
      };
    });
    $$("[data-lore-folder-toggle]", list).forEach(button => button.addEventListener("click", () => {
      const id = `${button.dataset.worldId}:${button.dataset.loreFolderToggle}`;
      if (collapsedLoreFolders.has(id)) collapsedLoreFolders.delete(id);
      else collapsedLoreFolders.add(id);
      renderWorldLore();
      $(`[data-lore-folder-toggle="${CSS.escape(button.dataset.loreFolderToggle)}"][data-world-id="${CSS.escape(button.dataset.worldId)}"]`, list)?.focus();
    }));
    $$("[data-lore-folder-settings]", list).forEach(button => button.addEventListener("click", () => {
      showLoreFolderDialog(button.dataset.worldId, button.dataset.loreFolderSettings);
    }));
    $$("[data-lore-info]", list).forEach(button => {
      button.addEventListener("click", () => showLoreMetadata(button.dataset.loreInfo));
    });
    $$("[data-lore-file]", list).forEach(button => {
      button.addEventListener("click", () => {
        state.selectedLoreFileId = button.dataset.loreFile;
        schedulePersist();
        renderWorldLore();
      });
    });

    const file = loreFiles.find(item => item.id === state.selectedLoreFileId);
    if (!file) {
      panel.innerHTML = `
        <div class="empty-state lore-empty">
          <h2>No file selected</h2>
        </div>`;
      return;
    }

    panel.innerHTML = `
      <div class="lore-sheet">
        <div class="lore-sheet-header">
          <input class="lore-name" id="lore-file-name" aria-label="Lore file name" maxlength="120" placeholder="Title" value="${escapeHtml(file.name)}">
          <button type="button" class="button button-secondary" id="lore-insert-image">Insert image</button>
          <input type="file" id="lore-image-input" accept="image/*" multiple hidden>
        </div>
        <div class="lore-editor" id="lore-editor">
          <div class="lore-preview" id="lore-preview" tabindex="0" aria-label="Formatted lore content">${renderLoreMarkup(file.content, file.images, file.autoLinkCharacters === true)}</div>
        </div>
      </div>`;

    let nameBaseline = null;
    let nameHistoryCaptured = false;
    $("#lore-file-name").addEventListener("focus", () => {
      nameBaseline = structuredClone(file);
      nameHistoryCaptured = false;
    });
    $("#lore-file-name").addEventListener("input", event => {
      const nextName = event.target.value;
      if (nextName !== file.name && !nameHistoryCaptured) {
        addVersionHistory(file, nameBaseline || file);
        nameHistoryCaptured = true;
      }
      file.name = nextName;
      file.updatedAt = new Date().toISOString();
      const selectedLabel = $(`[data-lore-file="${CSS.escape(file.id)}"] span:last-child`, list);
      if (selectedLabel) selectedLabel.textContent = file.name || translateInterfaceText("Untitled Worldbase file");
      schedulePersist();
    });
    $("#lore-file-name").addEventListener("blur", () => {
      nameBaseline = null;
      nameHistoryCaptured = false;
    });
    const preview = $("#lore-preview");
    let savedCaret = file.content.length;
    let contentBaseline = null;
    let contentHistoryCaptured = false;
    const openEditor = (moveToEnd = true) => {
      if (readOnlyShareMode) return;
      if (!preview.isContentEditable) {
        contentBaseline = structuredClone(file);
        contentHistoryCaptured = false;
        preview.contentEditable = "plaintext-only";
        preview.setAttribute("role", "textbox");
        preview.setAttribute("aria-multiline", "true");
        preview.classList.add("is-editing");
        preview.innerHTML = renderEditableTextMarkup(file.content);
      }
      preview.focus();
      const caret = moveToEnd ? file.content.length : savedCaret;
      setEditableTextSelection(preview, caret);
    };
    preview.addEventListener("click", event => {
      if (preview.isContentEditable) return;
      const reference = event.target.closest("[data-lore-reference]");
      if (reference) {
        event.stopPropagation();
        const worldIds = loreWorldIds(file);
        const referenceWorld = worldIds.includes(state.selectedWorldId) ? state.selectedWorldId : worldIds[0];
        navigateLoreReference(reference.dataset.loreReference, reference.dataset.loreName, referenceWorld);
        return;
      }
      openEditor();
    });
    preview.addEventListener("keydown", event => {
      if (preview.isContentEditable) return;
      if (event.target.closest("[data-lore-reference]")) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openEditor();
        event.stopImmediatePropagation();
      }
    });
    bindEditableNewlines(preview);
    preview.addEventListener("input", () => {
      const nextContent = preview.textContent;
      if (nextContent !== file.content && !contentHistoryCaptured) {
        addVersionHistory(file, contentBaseline || file);
        contentHistoryCaptured = true;
      }
      file.content = nextContent;
      file.updatedAt = new Date().toISOString();
      refreshEditableText(preview, file.content);
      schedulePersist();
    });
    bindImageInsertion(preview, $("#lore-image-input"), $("#lore-insert-image"), file, () => {
      if (!preview.isContentEditable) openEditor(false);
    });
    preview.addEventListener("blur", () => {
      if (!preview.isContentEditable) return;
      savedCaret = editableTextOffsets(preview)?.start ?? file.content.length;
      preview.removeAttribute("contenteditable");
      preview.removeAttribute("role");
      preview.removeAttribute("aria-multiline");
      preview.classList.remove("is-editing");
      preview.innerHTML = renderLoreMarkup(file.content, file.images, file.autoLinkCharacters === true);
      preview.tabIndex = 0;
      contentBaseline = null;
      contentHistoryCaptured = false;
    });
  }

  function worldLinkedFiles(world) {
    const fromCharacters = state.characters
      .filter(character => character.worldId === world.id)
      .flatMap(character => [
        ...(character.resources || []).map(resource => ({ name: resource.name, dataUrl: resource.dataUrl, owner: character.name })),
        ...(character.textBoxes || []).flatMap(box => Object.entries(box.images || {}).map(([, dataUrl], index) => {
          const extension = (/^data:image\/([\w+]+)/.exec(dataUrl)?.[1] || "png").replace("jpeg", "jpg").replace("svg+xml", "svg");
          return { name: `image-${index + 1}.${extension}`, dataUrl, owner: character.name };
        }))
      ]);
    const fromLore = state.loreFiles
      .filter(file => loreWorldIds(file).includes(world.id))
      .flatMap(file => Object.entries(file.images || {}).map(([id, dataUrl], index) => {
        const extension = (/^data:image\/([\w+]+)/.exec(dataUrl)?.[1] || "png").replace("jpeg", "jpg").replace("svg+xml", "svg");
        return { name: `image-${index + 1}.${extension}`, dataUrl, owner: file.name };
      }));
    return [...fromCharacters, ...fromLore];
  }

  function loreTextCounts(file) {
    const text = String(file.content || "").replace(/\[\[image:[\w-]+(?:\|\d+(?:\.\d+)?(?:px|%))?\]\]/g, "");
    return { words: text.trim() ? text.trim().split(/\s+/).length : 0, characters: text.length };
  }

  function worldInfoMarkup(world) {
    const characters = state.characters.filter(character => character.worldId === world.id);
    const characterIds = new Set(characters.map(character => character.id));
    const relationships = state.relationships.filter(item => characterIds.has(item.characterAId) && characterIds.has(item.characterBId));
    const trees = state.familyTrees.filter(tree => tree.worldId === world.id);
    const lore = state.loreFiles.filter(file => loreWorldIds(file).includes(world.id));
    const dates = [world.updatedAt, world.createdAt, ...characters.map(item => item.updatedAt), ...lore.map(item => item.updatedAt)].filter(Boolean).sort();
    const linked = worldLinkedFiles(world);
    const list = items => items.length ? `<ul class="world-info-list">${items.map(name => `<li data-user-content>${escapeHtml(name || "Untitled")}</li>`).join("")}</ul>` : "<p class=\"world-info-empty\">None</p>";
    return `
      <div class="world-info-dialog">
        <h2>${escapeHtml(translateInterfaceText("World information"))}: <span data-user-content>${escapeHtml(world.name)}</span></h2>
        <div class="world-info">
          <div class="metadata-list">
            <div class="metadata-row"><span>Created</span><span>${world.createdAt ? escapeHtml(formatDate(world.createdAt)) : "—"}</span></div>
            <div class="metadata-row"><span>Last edited</span><span>${dates.length ? escapeHtml(formatDate(dates[dates.length - 1])) : "—"}</span></div>
          </div>
          <div class="section-heading"><h3>Characters</h3><span>${characters.length}</span></div>
          ${list(characters.map(item => item.name || translateInterfaceText("Untitled")))}
          <div class="section-heading"><h3>Relationships</h3><span>${relationships.length}</span></div>
          <div class="section-heading"><h3>Family trees</h3><span>${trees.length}</span></div>
          ${list(trees.map(tree => tree.name || translateInterfaceText("Untitled")))}
          <div class="section-heading"><h3>Worldbase files</h3><span>${lore.length}</span></div>
          ${lore.length ? `<ul class="world-info-list">${lore.map(file => { const counts = loreTextCounts(file); return `<li><span data-user-content>${escapeHtml(file.name || translateInterfaceText("Untitled Worldbase file"))}</span> <span class="world-info-owner">· ${counts.words} words · ${counts.characters} characters</span></li>`; }).join("")}</ul>` : "<p class=\"world-info-empty\">None</p>"}
          <div class="section-heading"><h3>Linked files</h3><span>${linked.length}</span></div>
          ${linked.length ? `<ul class="world-info-list">${linked.map((item, index) => `<li><button type="button" class="link-button" data-linked-file="${index}" data-user-content>${escapeHtml(item.name || translateInterfaceText("File"))}</button> <span class="world-info-owner" data-user-content>· ${escapeHtml(item.owner || translateInterfaceText("Untitled"))}</span></li>`).join("")}</ul>` : "<p class=\"world-info-empty\">None</p>"}
        </div>
      </div>`;
  }

  function showWorldInfo() {
    const world = worldById(state.selectedWorldId);
    if (!world) {
      showToast("Select a world to view its information.", true);
      return;
    }
    const linked = worldLinkedFiles(world);
    showModal(worldInfoMarkup(world));
    $$("[data-linked-file]", $("#modal-content")).forEach(button => button.addEventListener("click", () => {
      const resource = linked[Number(button.dataset.linkedFile)];
      if (resource) downloadDataUrl(resource.dataUrl, resource.name);
    }));
  }

  function navigateLoreReference(type, name, loreWorldId) {
    if (type === "character") {
      const matching = state.characters.filter(character => character.name === name);
      const scoped = matching.filter(character => character.worldId === loreWorldId);
      const character = scoped.length === 1 ? scoped[0] : matching.length === 1 ? matching[0] : null;
      if (!character) {
        showToast(matching.length ? `More than one character is named “${name}”.` : `Character “${name}” was not found.`, true);
        return;
      }
      state.selectedWorldId = character.worldId || "all";
      state.selectedCharacterId = character.id;
      state.view = "characters";
      schedulePersist();
      render();
      return;
    }

    if (type === "lore") {
      const { file, ambiguous } = resolveLoreFile(name, loreWorldId);
      if (!file) {
        showToast(ambiguous ? `More than one Worldbase file is named “${name}”.` : `Worldbase file “${name}” was not found.`, true);
        return;
      }
      if (state.selectedWorldId !== "all" && !loreWorldIds(file).includes(state.selectedWorldId)) {
        state.selectedWorldId = loreWorldIds(file)[0] || "all";
      }
      for (const id of loreWorldIds(file)) {
        if (state.selectedWorldId === "all" || state.selectedWorldId === id) expandLoreFileFolders(file, id);
      }
      state.selectedLoreFileId = file.id;
      state.view = "worldLore";
      schedulePersist();
      render();
      return;
    }

    const trees = state.familyTrees.filter(tree => tree.name === name);
    if (trees.length !== 1) {
      showToast(trees.length ? `More than one family tree is named “${name}”.` : `Family tree “${name}” was not found.`, true);
      return;
    }
    state.selectedFamilyTreeId = trees[0].id;
    if (state.selectedWorldId !== "all" && trees[0].worldId !== state.selectedWorldId) state.selectedWorldId = trees[0].worldId || "all";
    state.view = "familyTrees";
    schedulePersist();
    render();
  }

  function showLoreMarkupLegend() {
    showMarkupLegend(false);
  }

  function showCharacterMarkupLegend() {
    showMarkupLegend(true);
  }

  function showMarkupLegend(character) {
    const entries = [
      ["<@Character name>"],
      ["<!Family tree name>"],
      ["<<Worldbase file name>>", "Link to a Worldbase file by its exact name (Files in the current world are preferred; duplicate names may be ambiguous)"],
      ...(character ? [[">>Worldbase file name<<", "Embedded file contents"]] : []),
      ["[[image:ID|300px]] / [[image:ID|50%]]", "Image width in px or %"],
      ["<c#777777>colored</>"],
      ["**bold**"],
      ["//grayed out//"],
      ["~~italic~~"],
      ["__underline__"],
      ["^^superscript^^"],
      ["))subscript(("],
      ["``header``"],
      ["```smaller header```"],
      ["````smallest header````"]
    ];
    showModal(`
      <h2>${character ? "Character text formatting" : "Worldbase formatting"}</h2>
      <div class="metadata-list lore-legend">${entries.map(([syntax, description]) => `
        <div class="metadata-row"><code>${escapeHtml(syntax)}</code><span class="lore-legend-result">${description ? escapeHtml(translateInterfaceText(description)) : character ? renderCharacterText({ content: syntax }, null) : renderLoreMarkup(syntax)}</span></div>`).join("")}</div>`);
  }

  function showLoreFolderDialog(worldId = state.selectedWorldId, folderId = null) {
    if (!state.worlds.length) {
      showToast("Create a world before adding a folder.", true);
      return;
    }
    const world = worldById(worldId) || (folderId ? null : state.worlds[0]);
    const folder = folderId && loreFolders(world?.id).find(item => item.id === folderId);
    if (!world || (folderId && !folder)) {
      showToast("Select a valid world and folder.", true);
      return;
    }
    showModal(`
      <h2>${folder ? "Folder settings" : "New Worldbase folder"}</h2>
      <div class="field"><label for="lore-folder-world">World</label><select class="select-input" id="lore-folder-world"${folder ? " disabled" : ""}>${state.worlds.map(item =>
        `<option value="${escapeHtml(item.id)}"${item.id === world.id ? " selected" : ""} data-user-content>${escapeHtml(item.name)}</option>`).join("")}</select></div>
      <div class="field"><label for="lore-folder-name">Folder name</label><input class="text-input" id="lore-folder-name" maxlength="120" value="${escapeHtml(folder?.name || "")}"></div>
      <div class="modal-actions">
        ${folder ? '<button type="button" class="button-danger" id="delete-lore-folder">Delete folder</button>' : ""}
        <button type="button" class="button button-secondary" data-dismiss>Cancel</button>
        <button type="button" class="button button-primary" id="save-lore-folder">${folder ? "Save folder" : "Create folder"}</button>
      </div>`);
    $("#save-lore-folder").addEventListener("click", () => {
      const targetWorld = worldById($("#lore-folder-world").value);
      const name = $("#lore-folder-name").value.trim();
      const parentId = folder?.parentId || null;
      if (!name) return showToast("Enter a folder name.", true);
      const error = targetWorld ? loreFolderMoveError(targetWorld.id, folderId, parentId, name) : "Select a valid world and folder.";
      if (error) return showToast(error, true);
      if (folder) Object.assign(folder, { name, parentId });
      else {
        if (!Array.isArray(targetWorld.loreFolders)) targetWorld.loreFolders = [];
        targetWorld.loreFolders.push({ id: uid(), name, parentId });
      }
      if (parentId) collapsedLoreFolders.delete(`${targetWorld.id}:${parentId}`);
      schedulePersist();
      closeModal();
      renderWorldLore();
    });
    $("#delete-lore-folder")?.addEventListener("click", async () => {
      if (!await confirmDestructiveAction("Delete folder?", "Notes and subfolders will be moved to the parent folder.", "Delete folder")) return;
      for (const child of loreFolders(world.id)) {
        if (child.parentId === folder.id) child.parentId = folder.parentId || null;
      }
      for (const file of state.loreFiles) {
        if (file.folderIds?.[world.id] === folder.id) {
          if (folder.parentId) file.folderIds = { ...file.folderIds, [world.id]: folder.parentId };
          else delete file.folderIds[world.id];
        }
      }
      world.loreFolders = loreFolders(world.id).filter(item => item.id !== folder.id);
      collapsedLoreFolders.delete(`${world.id}:${folder.id}`);
      schedulePersist();
      renderWorldLore();
    });
    $("#lore-folder-name").focus();
  }

  function addLoreFile(worldId = state.selectedWorldId) {
    if (worldId === "all") {
      if (!state.worlds.length) {
        showToast("Create a world before adding to the Worldbase.", true);
        return;
      }
      showModal(`
        <h2>New lore text file</h2>
        <p>Choose the world this file belongs to.</p>
        <div class="field"><label for="lore-world-select">World</label><select class="select-input" id="lore-world-select">${state.worlds.map(world =>
          `<option value="${escapeHtml(world.id)}" data-user-content>${escapeHtml(world.name)}</option>`).join("")}</select></div>
        <div class="modal-actions"><button type="button" class="button button-secondary" data-dismiss>Cancel</button><button type="button" class="button button-primary" id="create-lore-file">Create file</button></div>`);
      $("#create-lore-file").addEventListener("click", () => createLoreFile($("#lore-world-select").value));
      return;
    }
    if (!worldById(worldId)) {
      showToast("Choose a valid world before adding to the Worldbase.", true);
      return;
    }
    createLoreFile(worldId);
  }

  function createLoreFile(worldId) {
    const now = new Date().toISOString();
    const file = { id: uid(), worldId, worldIds: [worldId], name: "", content: "", autoLinkCharacters: false, createdAt: now, updatedAt: now };
    state.loreFiles.push(file);
    state.selectedWorldId = worldId;
    state.selectedLoreFileId = file.id;
    schedulePersist();
    closeModal();
    render();
    $("#lore-file-name")?.focus();
    $("#lore-file-name")?.select();
  }

  async function deleteLoreFile(fileId) {
    const file = state.loreFiles.find(item => item.id === fileId);
    if (!file) return;
    if (!await confirmDestructiveAction(
      "Delete lore text file?",
      `Delete ${file.name || translateInterfaceText("Untitled Worldbase file")}? This cannot be undone.`,
      "Delete file"
    )) return;
    recordGistDeletions("loreFiles", [fileId]);
    state.loreFiles = state.loreFiles.filter(item => item.id !== fileId);
    state.selectedLoreFileId = visibleLoreFiles()[0]?.id || null;
    schedulePersist();
    renderWorldLore();
    showToast("Lore text file deleted.");
  }

  function familyTreeChartMarkup(tree, editing) {
    const generations = [...new Set(tree.nodes.map(node => node.generation))].sort((a, b) => a - b);
    const rows = new Map(generations.map(generation => [
      generation,
      tree.nodes.filter(node => node.generation === generation)
    ]));
    const widestRow = Math.max(...[...rows.values()].map(row => row.length));
    const width = Math.max(640, widestRow * 220 + 100);
    const height = Math.max(360, generations.length * 190 + 50);
    const positions = new Map();
    generations.forEach((generation, rowIndex) => {
      const row = rows.get(generation);
      row.forEach((node, columnIndex) => {
        positions.set(node.id, {
          x: width / 2 + (columnIndex - (row.length - 1) / 2) * 220,
          y: 58 + rowIndex * 190 + 60
        });
      });
    });
    const links = tree.links.map(link => {
      const ancestor = positions.get(link.ancestorId);
      const descendant = positions.get(link.descendantId);
      if (!ancestor || !descendant) return "";
      const down = ancestor.y < descendant.y;
      const x1 = ancestor.x, y1 = ancestor.y + (down ? 58 : -58);
      const x2 = descendant.x, y2 = descendant.y + (down ? -58 : 58);
      if (x1 === x2) return `<path d="M${x1} ${y1} V${y2}" marker-end="url(#family-tree-arrow)"></path>`;
      const ym = (y1 + y2) / 2;
      const sx = Math.sign(x2 - x1), sy = Math.sign(y2 - y1);
      const r = Math.min(16, Math.abs(x2 - x1) / 2, Math.abs(y2 - y1) / 4);
      return `<path d="M${x1} ${y1} V${ym - sy * r} Q${x1} ${ym} ${x1 + sx * r} ${ym} H${x2 - sx * r} Q${x2} ${ym} ${x2} ${ym + sy * r} V${y2}" marker-end="url(#family-tree-arrow)"></path>`;
    }).join("");
    const nodes = tree.nodes.map(node => {
      const position = positions.get(node.id);
      const character = characterById(node.characterId);
      if (!character || !position) return "";
      return `<article class="family-tree-node-wrap" style="left:${position.x}px;top:${position.y}px">
        <${editing ? "button type=\"button\"" : "div"} class="family-tree-node"${editing ? ` data-family-node="${escapeHtml(node.id)}" aria-label="Add an ancestor or descendant for ${escapeHtml(character.name || "Untitled character")}" title="Add an ancestor or descendant"` : ""}>
          ${portraitMarkup(character, "portrait family-tree-portrait")}
          <span data-user-content>${escapeHtml(character.name || "Untitled character")}</span>
        </${editing ? "button" : "div"}>
        ${editing ? `<button type="button" class="button-danger family-tree-member-delete" data-delete-family-node="${escapeHtml(node.id)}" aria-label="Remove ${escapeHtml(character.name || "Untitled character")} from family tree" title="Remove from tree">Delete</button>` : ""}
      </article>`;
    }).join("");
    return `<div class="family-tree-scroll">
      <div class="family-tree-chart" style="width:${width}px;height:${height}px">
        <svg class="family-tree-lines" viewBox="0 0 ${width} ${height}" aria-hidden="true">
          <defs><marker id="family-tree-arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z"></path></marker></defs>
          ${links}
        </svg>
        ${nodes}
      </div>
    </div>`;
  }

  function addFamilyTree() {
    showModal(`
      <h2>New family tree</h2>
      <div class="field">
        <input class="text-input" id="family-tree-name" maxlength="120" placeholder="Tree name" aria-label="Tree name">
      </div>
      <div class="modal-actions">
        <button type="button" class="button button-secondary" data-dismiss>Cancel</button>
        <button type="button" class="button button-primary" id="create-family-tree">Create tree</button>
      </div>`);
    const input = $("#family-tree-name");
    const create = () => {
      const name = input.value.trim();
      if (!name) {
        showToast("Enter a name for this family tree.", true);
        input.focus();
        return;
      }
      if (state.familyTrees.some(tree => tree.name.trim().toLocaleLowerCase() === name.toLocaleLowerCase())) {
        showToast("A family tree with that name already exists.", true);
        input.focus();
        return;
      }
      const tree = { id: uid(), name, worldId: state.selectedWorldId === "all" ? null : state.selectedWorldId, nodes: [], links: [] };
      state.familyTrees.push(tree);
      state.selectedFamilyTreeId = tree.id;
      familyTreeDrafts.set(tree.id, structuredClone(tree));
      schedulePersist();
      closeModal();
      renderFamilyTrees();
    };
    $("#create-family-tree").addEventListener("click", create);
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        create();
      }
    });
    input.focus();
  }

  function showFamilyCharacterPicker(treeId, parentNodeId = null, relationType = null) {
    const tree = familyTreeDrafts.get(treeId);
    if (!tree) return;
    const usedCharacters = new Set(tree.nodes.map(node => node.characterId));
    const availableCharacters = state.characters
      .filter(character => !usedCharacters.has(character.id))
      .sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    if (!availableCharacters.length) {
      showModal(`
        <h2>No available characters</h2>
        <p>${state.characters.length ? "Every character is already in this tree." : "Create a character in the Characters tab before adding one here."}</p>
        <div class="modal-actions">
          <button type="button" class="button button-secondary" data-dismiss>Close</button>
          ${state.characters.length ? "" : `<button type="button" class="button button-primary" id="go-to-characters">Go to Characters</button>`}
        </div>`);
      $("#go-to-characters")?.addEventListener("click", () => {
        state.view = "characters";
        closeModal();
        render();
      });
      return;
    }
    const title = relationType
      ? `Add ${relationType}`
      : "Add a character";
    const guidance = relationType === "ancestor"
      ? "Choose an ancestor for the selected character."
      : relationType === "descendant"
        ? "Choose a descendant for the selected character."
        : "Choose the first character in this tree.";
    showModal(`
      <h2>${title}</h2>
      <p>${guidance}</p>
      <div class="family-character-choices">
        ${availableCharacters.map(character => `
          <button type="button" class="family-character-choice" data-family-character="${escapeHtml(character.id)}">
            ${portraitMarkup(character, "portrait family-choice-portrait")}
            <span data-user-content>${escapeHtml(character.name || "Untitled character")}</span>
          </button>`).join("")}
      </div>
      <div class="modal-actions"><button type="button" class="button button-secondary" data-dismiss>Cancel</button></div>`);
    $$("[data-family-character]").forEach(button => {
      button.addEventListener("click", () => {
        const characterId = button.dataset.familyCharacter;
        const newNode = {
          id: uid(),
          characterId,
          generation: 0
        };
        if (parentNodeId && relationType) {
          const parentNode = tree.nodes.find(node => node.id === parentNodeId);
          if (!parentNode) return showError(new Error("The selected family-tree character is no longer available."));
          newNode.generation = parentNode.generation + (relationType === "ancestor" ? 1 : -1);
          tree.links.push(relationType === "ancestor"
            ? { ancestorId: newNode.id, descendantId: parentNode.id }
            : { ancestorId: parentNode.id, descendantId: newNode.id });
        }
        tree.nodes.push(newNode);
        closeModal();
        renderFamilyTrees();
      });
    });
  }

  function showFamilyNodeOptions(treeId, nodeId) {
    const tree = familyTreeDrafts.get(treeId);
    const node = tree?.nodes.find(item => item.id === nodeId);
    const character = node && characterById(node.characterId);
    if (!tree || !node || !character) return;
    showModal(`
      <h2>Add a relation</h2>
      <div class="family-node-actions">
        <button type="button" class="button button-secondary" id="add-family-ancestor">Add ancestor</button>
        <button type="button" class="button button-secondary" id="add-family-descendant">Add descendant</button>
      </div>
      <div class="modal-actions"><button type="button" class="button button-secondary" data-dismiss>Cancel</button></div>`);
    $("#add-family-ancestor").addEventListener("click", () => showFamilyCharacterPicker(tree.id, node.id, "ancestor"));
    $("#add-family-descendant").addEventListener("click", () => showFamilyCharacterPicker(tree.id, node.id, "descendant"));
  }

  function fitRelationshipChart() {
    const stage = $("#relationship-stage");
    const chart = $("#relationship-chart");
    if (!stage || !chart || !stage.clientWidth || !stage.clientHeight) return;
    const fitScale = Math.min(stage.clientWidth / chart.offsetWidth, stage.clientHeight / chart.offsetHeight, 1);
    const maxZoom = Math.max(8, 2 / fitScale);
    relationshipViewport.zoom = Math.max(1, Math.min(maxZoom, relationshipViewport.zoom));
    const scale = fitScale * relationshipViewport.zoom;
    const maxX = Math.max(0, (chart.offsetWidth * scale - stage.clientWidth) / 2);
    const maxY = Math.max(0, (chart.offsetHeight * scale - stage.clientHeight) / 2);
    relationshipViewport.x = Math.max(-maxX, Math.min(maxX, relationshipViewport.x));
    relationshipViewport.y = Math.max(-maxY, Math.min(maxY, relationshipViewport.y));
    const x = (stage.clientWidth - chart.offsetWidth * scale) / 2 + relationshipViewport.x;
    const y = (stage.clientHeight - chart.offsetHeight * scale) / 2 + relationshipViewport.y;
    chart.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    stage.classList.toggle("can-pan", maxX > 0 || maxY > 0);
    $("#relationship-zoom-level").textContent = `${Math.round(relationshipViewport.zoom * 100)}%`;
    $("#relationship-zoom-out").disabled = relationshipViewport.zoom <= 1;
    $("#relationship-zoom-in").disabled = relationshipViewport.zoom >= maxZoom;
  }

  function bindRelationshipViewport(panel) {
    const stage = $("#relationship-stage", panel);
    const chart = $("#relationship-chart", panel);
    if (!stage || !chart) return;

    const zoomAt = (zoom, clientX, clientY) => {
      const fitScale = Math.min(stage.clientWidth / chart.offsetWidth, stage.clientHeight / chart.offsetHeight, 1);
      if (!fitScale) return;
      const nextZoom = Math.max(1, Math.min(Math.max(8, 2 / fitScale), zoom));
      const ratio = nextZoom / relationshipViewport.zoom;
      const bounds = stage.getBoundingClientRect();
      const x = clientX - bounds.left - stage.clientLeft - stage.clientWidth / 2;
      const y = clientY - bounds.top - stage.clientTop - stage.clientHeight / 2;
      relationshipViewport.x = x + (relationshipViewport.x - x) * ratio;
      relationshipViewport.y = y + (relationshipViewport.y - y) * ratio;
      relationshipViewport.zoom = nextZoom;
      fitRelationshipChart();
    };
    const zoomFromCenter = factor => {
      const bounds = stage.getBoundingClientRect();
      zoomAt(relationshipViewport.zoom * factor, bounds.left + stage.clientLeft + stage.clientWidth / 2, bounds.top + stage.clientTop + stage.clientHeight / 2);
    };
    $("#relationship-zoom-in", panel).addEventListener("click", () => zoomFromCenter(1.35));
    $("#relationship-zoom-out", panel).addEventListener("click", () => zoomFromCenter(1 / 1.35));
    $("#relationship-zoom-fit", panel).addEventListener("click", () => {
      relationshipViewport.zoom = 1;
      relationshipViewport.x = 0;
      relationshipViewport.y = 0;
      fitRelationshipChart();
    });
    stage.addEventListener("wheel", event => {
      if (!event.ctrlKey) return;
      event.preventDefault();
      const delta = event.deltaY * (event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? stage.clientHeight : 1);
      zoomAt(relationshipViewport.zoom * Math.exp(-delta * 0.002), event.clientX, event.clientY);
    }, { passive: false });

    let drag = null;
    stage.addEventListener("pointerdown", event => {
      if (event.button !== 0 || !stage.classList.contains("can-pan") || event.target.closest(".relationship-character, .relationship-zoom-controls")) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      stage.setPointerCapture(event.pointerId);
      stage.classList.add("panning");
      event.preventDefault();
    });
    stage.addEventListener("pointermove", event => {
      if (!drag || drag.id !== event.pointerId) return;
      relationshipViewport.x += event.clientX - drag.x;
      relationshipViewport.y += event.clientY - drag.y;
      drag.x = event.clientX;
      drag.y = event.clientY;
      fitRelationshipChart();
    });
    const stopDrag = event => {
      if (!drag || drag.id !== event.pointerId) return;
      drag = null;
      stage.classList.remove("panning");
    };
    stage.addEventListener("pointerup", stopDrag);
    stage.addEventListener("pointercancel", stopDrag);
    stage.addEventListener("lostpointercapture", stopDrag);
    stage.addEventListener("keydown", event => {
      if (event.target.closest(".relationship-zoom-controls")) return;
      const movement = {
        ArrowLeft: [80, 0], ArrowRight: [-80, 0],
        ArrowUp: [0, 80], ArrowDown: [0, -80]
      }[event.key];
      if (!movement || !stage.classList.contains("can-pan")) return;
      event.preventDefault();
      relationshipViewport.x += movement[0];
      relationshipViewport.y += movement[1];
      fitRelationshipChart();
    });
  }

  function bindRelationshipHighlights(panel) {
    const lines = $$("[data-relationship-line]", panel);
    $$(".relationship-character[data-character-id]", panel).forEach(character => {
      const highlight = () => {
        const id = character.dataset.characterId;
        lines.forEach(line => {
          line.classList.toggle(
            "highlighted",
            line.dataset.characterA === id || line.dataset.characterB === id
          );
        });
      };
      const clear = () => lines.forEach(line => line.classList.remove("highlighted"));
      character.addEventListener("pointerenter", highlight);
      character.addEventListener("pointerleave", clear);
      character.addEventListener("focus", highlight);
      character.addEventListener("blur", clear);
    });
  }

  function relationshipLineMarkup(relationship, characterIndexes, characterCount, chartSize) {
    const aIndex = characterIndexes.get(relationship.characterAId);
    const bIndex = characterIndexes.get(relationship.characterBId);
    if (aIndex === undefined || bIndex === undefined) return "";
    const a = relationshipPoint(aIndex, characterCount, chartSize);
    const b = relationshipPoint(bIndex, characterCount, chartSize);
    const name = relationship.name || "Connection";
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy) || 1;
    const unitX = dx / length;
    const unitY = dy / length;
    const start = { x: a.x + unitX * 48, y: a.y + unitY * 48 };
    const end = { x: b.x - unitX * 48, y: b.y - unitY * 48 };
    let angle = Math.atan2(dy, dx) * 180 / Math.PI;
    if (angle > 90 || angle < -90) angle += 180;
    const offsetX = -dy / length * 4;
    const offsetY = dx / length * 4;
    const color = RELATIONSHIP_COLORS.some(option => option.hex === relationship.color)
      ? relationship.color
      : RELATIONSHIP_COLORS[0].hex;
    return `<g class="relationship-line" data-relationship-line data-character-a="${escapeHtml(relationship.characterAId)}" data-character-b="${escapeHtml(relationship.characterBId)}"><line x1="${start.x + offsetX}" y1="${start.y + offsetY}" x2="${end.x + offsetX}" y2="${end.y + offsetY}" style="stroke:${color}"></line><line class="relationship-hit" x1="${start.x + offsetX}" y1="${start.y + offsetY}" x2="${end.x + offsetX}" y2="${end.y + offsetY}"></line><text transform="translate(${(a.x + b.x) / 2 + offsetX} ${(a.y + b.y) / 2 + offsetY}) rotate(${angle})" text-anchor="middle" dominant-baseline="middle">${escapeHtml(name)}</text></g>`;
  }

  function relationshipCharacterMarkup(character, point, chartSize) {
    const style = `left:${point.x / chartSize.width * 100}%;top:${point.y / chartSize.height * 100}%`;
    return `<article class="relationship-character${state.relationshipFilterId === character.id ? " selected" : ""}" data-character-id="${escapeHtml(character.id)}" tabindex="0" style="${style}" title="${escapeHtml(character.name || "Untitled character")}">${portraitMarkup(character, "relationship-portrait")}<span>${escapeHtml(character.name || "Untitled character")}</span></article>`;
  }

  function relationshipCompatibility(characterA, characterB) {
    const tokensFor = character => {
      const values = [character.name, ...(Array.isArray(character.info) ? character.info.map(item => item?.value) : [])];
      const tokens = values.filter(value => typeof value === "string")
        .join(" ")
        .normalize("NFKC")
        .toLowerCase()
        .match(/[\p{L}\p{N}]+/gu) || [];
      return new Set(tokens);
    };
    const tokensA = tokensFor(characterA);
    const tokensB = tokensFor(characterB);
    if (!tokensA.size || !tokensB.size) return 0;

    const tokenSimilarity = (tokenA, tokenB) => {
      const lettersA = Array.from(tokenA);
      const lettersB = Array.from(tokenB);
      const previousRow = Array.from({ length: lettersB.length + 1 }, (_, index) => index);
      for (let indexA = 1; indexA <= lettersA.length; indexA += 1) {
        const currentRow = [indexA];
        for (let indexB = 1; indexB <= lettersB.length; indexB += 1) {
          const substitutionCost = lettersA[indexA - 1] === lettersB[indexB - 1] ? 0 : 1;
          currentRow[indexB] = Math.min(
            currentRow[indexB - 1] + 1,
            previousRow[indexB] + 1,
            previousRow[indexB - 1] + substitutionCost
          );
        }
        previousRow.splice(0, previousRow.length, ...currentRow);
      }
      return 1 - previousRow[lettersB.length] / Math.max(lettersA.length, lettersB.length);
    };
    const bestMatchTotal = (sourceTokens, targetTokens) => [...sourceTokens].reduce((total, sourceToken) => {
      const bestMatch = Math.max(...[...targetTokens].map(targetToken => tokenSimilarity(sourceToken, targetToken)));
      return total + bestMatch;
    }, 0);
    const similarity = (bestMatchTotal(tokensA, tokensB) + bestMatchTotal(tokensB, tokensA)) / (tokensA.size + tokensB.size);
    return Math.round(similarity * 100);
  }

  function relationshipMarkup(relationship, charactersById) {
    const a = charactersById.get(relationship.characterAId);
    const b = charactersById.get(relationship.characterBId);
    if (!a || !b) return "";
    const compatibility = state.compatibilityTester ? relationshipCompatibility(a, b) : null;
    const compatibilityMarkup = compatibility === null
      ? ""
      : `<span class="relationship-compatibility" style="--compatibility-hue:${compatibility * 1.2}" aria-label="${escapeHtml(translateInterfaceText("Compatibility"))}: ${compatibility}%" title="${escapeHtml(translateInterfaceText("Compatibility rate"))}">${compatibility}%</span>`;
    return `<article class="relationship-row" data-search-relationship="${escapeHtml(relationship.id)}">
      <div class="relationship-pair"><span>${escapeHtml(a.name || "Untitled character")}</span><span class="relationship-pair-arrow">↔</span><span>${escapeHtml(b.name || "Untitled character")}</span>${compatibilityMarkup}</div>
      <input class="text-input relationship-name-input" data-relationship-name="${escapeHtml(relationship.id)}" value="${escapeHtml(relationship.name)}" maxlength="120" aria-label="Connection name between ${escapeHtml(a.name)} and ${escapeHtml(b.name)}">
      <div class="relationship-colors" role="group" aria-label="Line color">
        ${RELATIONSHIP_COLORS.map(color => `<button type="button" class="relationship-color-button" data-relationship-color="${escapeHtml(relationship.id)}" data-color="${color.hex}" style="--swatch-color:${color.hex}" aria-label="${color.name} line" title="${color.name}" aria-pressed="${relationship.color === color.hex}"><span></span></button>`).join("")}
      </div>
      <button class="button button-danger" data-remove-relationship="${escapeHtml(relationship.id)}" aria-label="Remove connection between ${escapeHtml(a.name)} and ${escapeHtml(b.name)}">Remove</button>
    </article>`;
  }

  function showAddRelationship() {
    const characters = visibleCharacters().slice().sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    if (characters.length < 2) {
      showToast("Add at least two characters to create a connection.", true);
      return;
    }
    const options = characters.map(character => `<option value="${escapeHtml(character.id)}" data-user-content>${escapeHtml(character.name || "Untitled character")}</option>`).join("");
    showModal(`
      <h2>Add a connection</h2>
      <div class="field"><label for="relationship-character-a">First character</label><select class="select-input" id="relationship-character-a">${options}</select></div>
      <div class="field"><label for="relationship-character-b">Second character</label><select class="select-input" id="relationship-character-b">${options}</select></div>
      <div class="field"><label for="relationship-name">Connection name</label><input class="text-input" id="relationship-name" maxlength="120" placeholder="e.g. Friends, rivals, family"></div>
      <div class="modal-actions"><button type="button" class="button button-secondary" data-dismiss>Cancel</button><button type="button" class="button button-primary" id="confirm-add-relationship">Add connection</button></div>`);
    $("#relationship-character-b").selectedIndex = Math.min(1, characters.length - 1);
    const add = () => {
      const characterAId = $("#relationship-character-a").value;
      const characterBId = $("#relationship-character-b").value;
      const name = $("#relationship-name").value.trim();
      if (characterAId === characterBId) {
        showToast("Choose two different characters.", true);
        return;
      }
      if (!name) {
        showToast("Enter a name for this connection.", true);
        $("#relationship-name").focus();
        return;
      }
      const characterA = characterById(characterAId);
      const characterB = characterById(characterBId);
      state.relationships.push({
        id: uid(),
        worldId: characterA.worldId === characterB.worldId ? characterA.worldId || null : null,
        characterAId,
        characterBId,
        name,
        color: RELATIONSHIP_COLORS[0].hex
      });
      schedulePersist();
      closeModal();
      renderRelationships();
      showToast("Connection added.");
    };
    $("#confirm-add-relationship").addEventListener("click", add);
  }

  async function saveRelationshipsLocally() {
    if (state.savePending) return;
    state.savePending = true;
    const button = $("#save-relationships");
    if (button) { button.disabled = true; button.textContent = "Saving…"; }
    try {
      const folder = await ensureDataFolder();
      if (!folder.ready) return;
      if (folder.loaded) {
        showToast("Loaded the selected folder’s data. Review it, then save again if needed.");
        return;
      }
      await saveWorkspaceToFolder();
      await persistState();
      showToast(`Saved relationships to ${dataDirectoryHandle.name}/workspace.json.`);
    } catch (error) {
      folderStatus("Folder access unavailable");
      showError(error);
    } finally {
      state.savePending = false;
      renderRelationships();
    }
  }

  function showCharacterMetadata(id) {
    const character = characterById(id);
    if (!character) return;
    showModal(`
      <h2>Metadata</h2>
      <div class="metadata-list">
        <div class="metadata-row"><span>Name</span><span data-user-content>${escapeHtml(character.name || "Untitled character")}</span></div>
        <div class="metadata-row"><span>World</span><span>${escapeHtml(worldById(character.worldId)?.name || "No world")}</span></div>
        <div class="metadata-row"><span>Created</span><span>${escapeHtml(formatDate(character.createdAt))}</span></div>
        <div class="metadata-row"><span>Last edited</span><span>${escapeHtml(formatDate(character.updatedAt))}</span></div>
        <div class="metadata-row"><span>Portrait</span><span>${escapeHtml(character.photoName || "No portrait")}</span></div>
        <div class="metadata-row"><span>Resources</span><span>${character.resources.length} file${character.resources.length === 1 ? "" : "s"}</span></div>
      </div>
      <div class="modal-actions"><button type="button" class="button button-secondary" id="show-character-history">${escapeHtml(translateInterfaceText("Version history"))} (${versionHistory(character).length})</button><button type="button" class="button-danger" id="meta-delete">Delete character</button></div>`);
    $("#show-character-history").addEventListener("click", () => showVersionHistory("character", id));
    $("#meta-delete").addEventListener("click", () => { deleteCharacter(id); });
  }

  function showFamilyTreeMetadata(id) {
    const tree = state.familyTrees.find(item => item.id === id);
    if (!tree) return;
    const characters = tree.nodes.map(node => characterById(node.characterId)).filter(Boolean);
    const worlds = [...new Set(characters.map(character => worldById(character.worldId)?.name).filter(Boolean))];
    showModal(`
      <h2>Family tree metadata</h2>
      <div class="metadata-list">
       <div class="metadata-row"><span>Name</span><span data-user-content>${escapeHtml(tree.name)}</span></div>
       <div class="metadata-row"><span>Characters</span><span>${characters.length}</span></div>
       <div class="metadata-row"><span>Connections</span><span>${tree.links.length}</span></div>
       <div class="metadata-row"><span>Worlds</span><span>${escapeHtml(worlds.join(", ") || "No world assigned")}</span></div>
       <div class="metadata-row"><span>Members</span><span>${escapeHtml(characters.map(character => character.name || "Untitled character").join(", ") || "No characters")}</span></div>
      </div>
      <div class="modal-actions"><button type="button" class="button-danger" id="meta-delete">Delete family tree</button></div>`);
    $("#meta-delete").addEventListener("click", () => { deleteFamilyTree(id); });
  }

  function showLoreMetadata(id) {
    const file = state.loreFiles.find(item => item.id === id);
    if (!file) return;
    showModal(`
      <h2>Lore file metadata</h2>
      <div class="metadata-list">
        <div class="metadata-row"><span>Name</span><span data-user-content>${escapeHtml(file.name || translateInterfaceText("Untitled Worldbase file"))}</span></div>
        <div class="metadata-row"><span>Worlds</span><details class="world-select">
          <summary>${loreWorldIds(file).length} selected</summary>
          <div class="world-select-menu">${state.worlds.map(world => `<label><input type="checkbox" data-lore-world="${escapeHtml(world.id)}"${loreWorldIds(file).includes(world.id) ? " checked" : ""}><span data-user-content>${escapeHtml(world.name)}</span></label>`).join("") || "<span>No worlds</span>"}</div>
        </details></div>
        <div id="lore-file-folder-fields" class="lore-folder-fields"></div>
        <div class="metadata-row"><label for="lore-auto-link-characters">Automatically link to character</label><input type="checkbox" class="metadata-switch" role="switch" id="lore-auto-link-characters"${file.autoLinkCharacters === true ? " checked" : ""}></div>
        <div class="metadata-row"><span>Created</span><span>${escapeHtml(formatDate(file.createdAt))}</span></div>
        <div class="metadata-row"><span>Last edited</span><span>${escapeHtml(formatDate(file.updatedAt))}</span></div>
        <div class="metadata-row"><span>Characters</span><span>${(file.content || "").length}</span></div>
      </div>
      <div class="modal-actions"><button type="button" class="button button-secondary" id="show-lore-history">${escapeHtml(translateInterfaceText("Version history"))} (${versionHistory(file).length})</button><button type="button" class="button-danger" id="meta-delete">Delete file</button></div>`);
    $("#show-lore-history").addEventListener("click", () => showVersionHistory("loreFile", id));
    const renderFolderFields = () => {
      $("#lore-file-folder-fields").innerHTML = state.worlds.filter(world => loreWorldIds(file).includes(world.id)).map(world => `
        <div class="metadata-row"><span data-user-content>${escapeHtml(world.name)} — ${escapeHtml(translateInterfaceText("Folders"))}</span><select class="select-input" data-lore-file-folder="${escapeHtml(world.id)}" aria-label="${escapeHtml(`${translateInterfaceText("Folders")}: ${world.name}`)}">${loreFolderOptions(world.id, loreFolderId(file, world.id))}</select></div>`).join("");
      $$("[data-lore-file-folder]").forEach(select => select.addEventListener("change", () => {
        const worldId = select.dataset.loreFileFolder;
        if (moveLoreFile(file, worldId, select.value)) renderWorldLore();
      }));
    };
    renderFolderFields();
    $("#lore-auto-link-characters").addEventListener("change", event => {
      addVersionHistory(file, structuredClone(file));
      file.autoLinkCharacters = event.target.checked;
      markUpdated(file);
      renderWorldLore();
    });
    $$("[data-lore-world]").forEach(box => box.addEventListener("change", () => {
      const ids = $$("[data-lore-world]").filter(item => item.checked).map(item => item.dataset.loreWorld);
      addVersionHistory(file, structuredClone(file));
      file.worldIds = ids;
      file.worldId = ids.includes(file.worldId) ? file.worldId : ids[0] || null;
      if (file.folderIds) {
        for (const id of Object.keys(file.folderIds)) if (!ids.includes(id)) delete file.folderIds[id];
      }
      $(".world-select summary").textContent = `${ids.length} selected`;
      markUpdated(file);
      renderWorldLore();
      renderFolderFields();
    }));
    $("#meta-delete").addEventListener("click", () => { deleteLoreFile(id); });
  }

  function showModal(content) {
    $("#modal").classList.remove("global-search-modal");
    $("#modal").classList.remove("release-notes-modal");
    $("#modal-content").innerHTML = content;
    translateNode($("#modal-content"));
    const dialog = $("#modal");
    dialog.append($("#toast-region"));
    if (!dialog.open) dialog.showModal();
    $("[data-dismiss]", dialog)?.addEventListener("click", closeModal);
  }

  function releaseNotesHaveBeenSeen() {
    try {
      return window.localStorage.getItem(RELEASE_NOTES_SEEN_KEY) === "true";
    } catch {
      return false;
    }
  }

  function resetReleaseNotesPreference() {
    try {
      window.localStorage.removeItem(RELEASE_NOTES_SEEN_KEY);
    } catch {
      // Local storage may be unavailable in restricted browser contexts.
    }
  }

  function showReleaseNotesIfNeeded() {
    if (releaseNotesHaveBeenSeen()) return false;
    try {
      window.localStorage.setItem(RELEASE_NOTES_SEEN_KEY, "true");
    } catch {
      // The announcement can still be shown even if it cannot be remembered.
    }

    const item = (heading, description) =>
      `<li><strong>${escapeHtml(translateInterfaceText(heading))}</strong> - ${escapeHtml(translateInterfaceText(description))}</li>`;
    const colorExample = `<code>&lt;c#777777&gt;</code>${renderLoreMarkup(`<c#777777>${translateInterfaceText("color formatting")}</>`)}<code>&lt;/&gt;</code>`;
    const linkExample = `&lt;&lt;${escapeHtml(translateInterfaceText("Worldbase file link"))}&gt;&gt;`;
    showModal(`
      <h2>New in v2026.2</h2>
      <ul class="release-notes-list">
        ${item("Overview", "Reremi now shows an overview of your entire archive when opened")}
        ${item("Search", "You can now search in your archive")}
        ${item("Character tags", "Tags can hold values and group characters, letting you easily filter by tag")}
        ${item("Live formatting preview", "Text will now preview formatting while still editing it")}
        <li><strong>${escapeHtml(translateInterfaceText("Colored text"))}</strong> - ${escapeHtml(translateInterfaceText("Add color to your text with"))} ${colorExample}</li>
        ${item("New backup options", "Export selected worlds to .RWD")}
        ${item("Github Gist sync", "Sync files between devices")}
        ${item("World sharing", "Share a read-only snapshot of your world")}
        ${item("Worldbase folders", "Group Worldbase files into folders")}
        ${item("Fun zone", "Add some spice to your life with the Fun zone")}
        ${item("Version history", "View previous changes to Worldbase and Character files and restore them")}
        <li><strong>${escapeHtml(translateInterfaceText("Link between Worldbase files"))}</strong> - ${escapeHtml(translateInterfaceText("Enabled linking between Worldbase files via"))} <code>${linkExample}</code></li>
        <li><strong>${escapeHtml(translateInterfaceText("And a lot more of minor refinements..."))}</strong></li>
      </ul>
      <div class="modal-actions"><button type="button" class="button button-primary" data-dismiss>${escapeHtml(translateInterfaceText("Close"))}</button></div>`);
    $("#modal").classList.add("release-notes-modal");
    return true;
  }

  function closeModal() {
    const dialog = $("#modal");
    if (dialog.open) dialog.close();
  }

  function navigateGlobalSearchResult(result) {
    closeModal();
    state.selectedWorldId = result.worldId || "all";
    if (result.type === "character") {
      state.view = "characters";
      state.selectedCharacterId = result.id;
    } else if (result.type === "relationship") {
      state.view = "maps";
      state.relationshipFilterId = null;
    } else if (result.type === "familyTree") {
      state.view = "familyTrees";
      state.selectedFamilyTreeId = result.id;
    } else if (result.type === "loreFile") {
      state.view = "worldLore";
      state.selectedLoreFileId = result.id;
    } else if (result.type === "world") {
      state.selectedWorldId = result.id;
      state.view = "characters";
      state.selectedCharacterId = state.characters.find(character => character.worldId === result.id)?.id || null;
    }
    schedulePersist();
    render();
    if (result.type === "relationship") {
      requestAnimationFrame(() => {
        const row = $$("[data-search-relationship]").find(item => item.dataset.searchRelationship === result.id);
        if (!row) return;
        row.scrollIntoView({ block: "center", behavior: "smooth" });
        row.classList.add("global-search-target");
        setTimeout(() => row.classList.remove("global-search-target"), 1800);
      });
    }
  }

  function renderGlobalSearchResults() {
    const query = $("#global-search-query").value.trim();
    const container = $("#global-search-results");
    if (!query) {
      container.innerHTML = `<p class="global-search-empty">${escapeHtml(translateInterfaceText("Start typing to search..."))}</p>`;
      return;
    }
    const results = globalSearchResults(query, $("#global-search-type").value, $("#global-search-world").value);
    if (!results.length) {
      container.innerHTML = `<p class="global-search-empty">${escapeHtml(translateInterfaceText("No results found."))}</p>`;
      return;
    }
    container.innerHTML = `
      <h3 class="global-search-result-heading">${escapeHtml(translateInterfaceText("Search results"))}<span>${results.length}</span></h3>
      <div class="global-search-result-list">
        ${results.map((result, index) => {
          const worldName = result.worldId ? worldById(result.worldId)?.name : "";
          return `<button type="button" class="global-search-result" data-global-search-result="${index}" aria-label="${escapeHtml(`${translateInterfaceText(result.typeLabel)}: ${result.label}`)}">
            <span class="global-search-result-type">${escapeHtml(translateInterfaceText(result.typeLabel))}</span>
            <strong data-user-content>${escapeHtml(result.label)}</strong>
            ${result.detail ? `<span class="global-search-result-detail" data-user-content>${escapeHtml(result.detail)}</span>` : ""}
            ${result.type !== "world" ? `<span class="global-search-result-world" data-user-content>${escapeHtml(worldName || translateInterfaceText("Unassigned"))}</span>` : ""}
          </button>`;
        }).join("")}
      </div>`;
    const buttons = $$('[data-global-search-result]', container);
    buttons.forEach((button, index) => {
      button.addEventListener("click", () => navigateGlobalSearchResult(results[Number(button.dataset.globalSearchResult)]));
      button.addEventListener("keydown", event => {
        let nextIndex;
        if (event.key === "ArrowDown") nextIndex = (index + 1) % buttons.length;
        else if (event.key === "ArrowUp") nextIndex = (index - 1 + buttons.length) % buttons.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = buttons.length - 1;
        else return;
        event.preventDefault();
        buttons[nextIndex].focus();
      });
    });
  }

  function showGlobalSearch() {
    showModal(`
      <div class="global-search-content">
        <h2>${escapeHtml(translateInterfaceText("Search workspace"))}</h2>
        <p>${escapeHtml(translateInterfaceText("Search by name, notes, relationships, and lore."))}</p>
        <label class="field global-search-query-field" for="global-search-query">
          <span>${escapeHtml(translateInterfaceText("Search workspace"))}</span>
          <input class="text-input" id="global-search-query" type="search" placeholder="${escapeHtml(translateInterfaceText("Search all content..."))}" autocomplete="off">
        </label>
        <div class="global-search-filter-grid">
          <label class="field" for="global-search-type">
            <span>${escapeHtml(translateInterfaceText("Content type"))}</span>
            <select class="select-input" id="global-search-type">
              <option value="all">${escapeHtml(translateInterfaceText("All content"))}</option>
              <option value="character">${escapeHtml(translateInterfaceText("Characters"))}</option>
              <option value="relationship">${escapeHtml(translateInterfaceText("Relationships"))}</option>
              <option value="familyTree">${escapeHtml(translateInterfaceText("Family tree"))}</option>
              <option value="loreFile">${escapeHtml(translateInterfaceText("Worldbase"))}</option>
              <option value="world">${escapeHtml(translateInterfaceText("World"))}</option>
            </select>
          </label>
          <label class="field" for="global-search-world">
            <span>${escapeHtml(translateInterfaceText("World"))}</span>
            <select class="select-input" id="global-search-world">
              <option value="all">${escapeHtml(translateInterfaceText("All worlds"))}</option>
              <option value="__unassigned__">${escapeHtml(translateInterfaceText("Unassigned"))}</option>
              ${state.worlds.map(world => `<option value="${escapeHtml(world.id)}" data-user-content>${escapeHtml(world.name)}</option>`).join("")}
            </select>
          </label>
        </div>
        <div id="global-search-results" class="global-search-results" aria-live="polite"></div>
      </div>`);
    $("#modal").classList.add("global-search-modal");
    const query = $("#global-search-query");
    query.addEventListener("input", renderGlobalSearchResults);
    query.addEventListener("keydown", event => {
      if (event.key === "ArrowDown") {
        const firstResult = $("[data-global-search-result]");
        if (!firstResult) return;
        event.preventDefault();
        firstResult.focus();
        return;
      }
      if (event.key !== "Enter") return;
      event.preventDefault();
      $("[data-global-search-result]")?.click();
    });
    $("#global-search-type").addEventListener("change", renderGlobalSearchResults);
    $("#global-search-world").addEventListener("change", renderGlobalSearchResults);
    renderGlobalSearchResults();
    query.focus();
  }

  function confirmDestructiveAction(title, message, confirmLabel) {
    return new Promise(resolve => {
      showModal(`
        <h2>${escapeHtml(title)}</h2>
        <p>${escapeHtml(message)}</p>
        <div class="modal-actions">
          <button type="button" class="button button-secondary" id="cancel-destructive-action">Cancel</button>
          <button type="button" class="button-danger" id="confirm-destructive-action">${escapeHtml(confirmLabel)}</button>
        </div>`);
      let answered = false;
      const finish = confirmed => {
        if (answered) return;
        answered = true;
        $("#modal").removeEventListener("close", onClose);
        closeModal();
        resolve(confirmed);
      };
      const onClose = () => finish(false);
      $("#modal").addEventListener("close", onClose);
      $("#cancel-destructive-action").addEventListener("click", () => finish(false));
      $("#confirm-destructive-action").addEventListener("click", () => finish(true));
    });
  }

  function removeCharacterReferences(characterIds) {
    state.relationships = state.relationships.filter(relationship =>
      !characterIds.has(relationship.characterAId) && !characterIds.has(relationship.characterBId)
    );
    for (const tree of [...state.familyTrees, ...familyTreeDrafts.values()]) {
      const removedNodeIds = new Set(tree.nodes.filter(node => characterIds.has(node.characterId)).map(node => node.id));
      tree.nodes = tree.nodes.filter(node => !characterIds.has(node.characterId));
      tree.links = tree.links.filter(link =>
        !removedNodeIds.has(link.ancestorId) && !removedNodeIds.has(link.descendantId)
      );
    }
    for (const map of state.maps) {
      const removedNodeIds = new Set((map.nodes || [])
        .filter(node => characterIds.has(node.characterId))
        .map(node => node.id));
      map.nodes = (map.nodes || []).filter(node => !characterIds.has(node.characterId));
      map.links = (map.links || []).filter(link => {
        const endpoints = [link.from, link.to, link.source, link.target, link.fromId, link.toId];
        return !endpoints.some(endpoint => characterIds.has(endpoint) || removedNodeIds.has(endpoint));
      });
    }
  }

  function recordGistDeletions(type, items) {
    if (!GIST_DELETION_TYPES.has(type)) return;
    const deletions = new Map((state.gistDeletions || []).map(item => [gistDeletionKey(item.type, item.id), item]));
    const deletedAt = new Date().toISOString();
    for (const item of items) {
      const id = typeof item === "string" ? item : item?.id;
      if (typeof id === "string" && id) deletions.set(gistDeletionKey(type, id), { type, id, deletedAt });
    }
    state.gistDeletions = [...deletions.values()];
  }

  function clearGistDeletionsForArchive(archive) {
    const present = new Set();
    for (const type of GIST_DELETION_TYPES) {
      for (const item of archive[type] || []) present.add(gistDeletionKey(type, item.id));
    }
    state.gistDeletions = (state.gistDeletions || []).filter(item => !present.has(gistDeletionKey(item.type, item.id)));
  }

  async function deleteCharacter(characterId) {
    const character = characterById(characterId);
    if (!character) return;
    if (!await confirmDestructiveAction(
      "Delete character?",
      `Delete ${character.name || "Untitled character"} from the library? It will also be removed from connections and family trees.`,
      "Delete character"
    )) return;

    recordGistDeletions("characters", [characterId]);
    state.characters = state.characters.filter(item => item.id !== characterId);
    removeCharacterReferences(new Set([characterId]));
    state.selectedCharacterId = visibleCharacters()[0]?.id || null;
    schedulePersist();
    render();
    showToast("Character deleted.");
  }

  async function deleteFamilyTree(treeId) {
    const tree = state.familyTrees.find(item => item.id === treeId);
    if (!tree) return;
    if (!await confirmDestructiveAction(
      "Delete family tree?",
      `Delete ${tree.name}? Characters will remain in the library.`,
      "Delete tree"
    )) return;
    recordGistDeletions("familyTrees", [treeId]);
    state.familyTrees = state.familyTrees.filter(item => item.id !== treeId);
    familyTreeDrafts.delete(treeId);
    if (state.selectedFamilyTreeId === treeId) state.selectedFamilyTreeId = state.familyTrees[0]?.id || null;
    schedulePersist();
    renderFamilyTrees();
    showToast("Family tree deleted.");
  }

  async function deleteFamilyTreeMember(treeId, nodeId) {
    const tree = familyTreeDrafts.get(treeId);
    const node = tree?.nodes.find(item => item.id === nodeId);
    const character = node && characterById(node.characterId);
    if (!tree || !node || !character) return;
    if (!await confirmDestructiveAction(
      "Remove character from tree?",
      `Remove ${character.name || "Untitled character"} from ${tree.name}? The character will remain in the library.`,
      "Remove from tree"
    )) return;
    tree.nodes = tree.nodes.filter(item => item.id !== nodeId);
    tree.links = tree.links.filter(link => link.ancestorId !== nodeId && link.descendantId !== nodeId);
    tree.nodes = tree.nodes.filter(item => tree.links.some(link => link.ancestorId === item.id || link.descendantId === item.id));
    renderFamilyTrees();
    showToast("Character removed. Save to keep your changes.");
  }

  function rwdPayload(worldIds = "all") {
    const payload = {
      format: "reremi/rwd",
      version: 1,
      exportedAt: new Date().toISOString(),
      characters: state.characters,
      worlds: state.worlds,
      relationships: state.relationships,
      familyTrees: state.familyTrees,
      loreFiles: state.loreFiles.map(file => ({ ...file, folderIds: file.folderIds || {} })),
      maps: state.maps,
      selectedCharacterId: state.selectedCharacterId,
      selectedMapId: state.selectedMapId,
      selectedFamilyTreeId: state.selectedFamilyTreeId,
      selectedLoreFileId: state.selectedLoreFileId,
      selectedWorldId: state.selectedWorldId,
      view: state.view,
      githubOwner: state.githubOwner,
      githubRepo: state.githubRepo
    };
    if (worldIds === "all") return payload;
    if (!Array.isArray(worldIds)) throw new Error("Select valid worlds to export.");
    const selectedWorldIds = new Set(worldIds);
    const worlds = state.worlds.filter(world => selectedWorldIds.has(world.id));
    if (selectedWorldIds.size !== worlds.length || selectedWorldIds.size !== worldIds.length) {
      throw new Error("Select valid worlds to export.");
    }
    if (worlds.length === state.worlds.length) return payload;
    if (!worlds.length) throw new Error("Select at least one world to export.");
    const characters = state.characters.filter(character => selectedWorldIds.has(character.worldId));
    const characterIds = new Set(characters.map(character => character.id));
    const familyTrees = state.familyTrees.filter(tree => selectedWorldIds.has(tree.worldId)).map(tree => {
      const nodes = tree.nodes.filter(node => characterIds.has(node.characterId));
      const nodeIds = new Set(nodes.map(node => node.id));
      return {
        ...tree,
        nodes,
        links: tree.links.filter(link => nodeIds.has(link.ancestorId) && nodeIds.has(link.descendantId))
      };
    });
    const maps = state.maps
      .filter(map => selectedWorldIds.has(map.worldId))
      .map(map => ({
        ...map,
        nodes: (map.nodes || []).filter(node => !node.characterId || characterIds.has(node.characterId))
      }));
    return {
      ...payload,
      partialWorldExport: true,
      worlds,
      characters,
      loreFiles: state.loreFiles.filter(file => loreWorldIds(file).some(id => selectedWorldIds.has(id))).map(file => {
        const ids = loreWorldIds(file).filter(id => selectedWorldIds.has(id));
        return {
          ...file,
          worldId: ids.includes(file.worldId) ? file.worldId : ids[0],
          worldIds: ids,
          folderIds: Object.fromEntries(Object.entries(file.folderIds || {}).filter(([id]) => selectedWorldIds.has(id)))
        };
      }),
      relationships: state.relationships.filter(relationship =>
        characterIds.has(relationship.characterAId) && characterIds.has(relationship.characterBId)
      ),
      familyTrees,
      maps,
      selectedCharacterId: characterIds.has(state.selectedCharacterId) ? state.selectedCharacterId : characters[0]?.id || null,
      selectedMapId: maps.some(map => map.id === state.selectedMapId) ? state.selectedMapId : maps[0]?.id || null,
      selectedFamilyTreeId: familyTrees.some(tree => tree.id === state.selectedFamilyTreeId)
        ? state.selectedFamilyTreeId
        : familyTrees[0]?.id || null,
      selectedLoreFileId: state.loreFiles.some(file => file.id === state.selectedLoreFileId && loreWorldIds(file).some(id => selectedWorldIds.has(id)))
        ? state.selectedLoreFileId
        : state.loreFiles.find(file => loreWorldIds(file).some(id => selectedWorldIds.has(id)))?.id || null,
      selectedWorldId: selectedWorldIds.has(state.selectedWorldId) ? state.selectedWorldId : worlds[0]?.id || "all"
    };
  }

  function downloadRwd(worldIds = "all") {
    const filename = `reremi-export-${new Date().toISOString().slice(0, 10)}.rwd`;
    const blob = new Blob([JSON.stringify(rwdPayload(worldIds))], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return filename;
  }

  function validateRwdArchive(value) {
    if (!value || value.format !== "reremi/rwd" || value.version !== 1) {
      throw new Error("This is not a supported Character Studio .rwd file.");
    }
    if (!Array.isArray(value.worlds) || !Array.isArray(value.characters) ||
        !Array.isArray(value.relationships) || !Array.isArray(value.maps)) {
      throw new Error("The .rwd file is incomplete or invalid.");
    }
    if (value.familyTrees !== undefined && !Array.isArray(value.familyTrees)) {
      throw new Error("The .rwd file contains invalid family trees.");
    }
    if (value.loreFiles !== undefined && !Array.isArray(value.loreFiles)) {
      throw new Error("The .rwd file contains invalid world lore.");
    }
    const worlds = value.worlds.map(world => {
      if (!world || typeof world.id !== "string" || typeof world.name !== "string") {
        throw new Error("The .rwd file contains an invalid world.");
      }
      if (world.loreFolders !== undefined) {
        if (!Array.isArray(world.loreFolders)) throw new Error("The .rwd file contains invalid Worldbase folders.");
        const byId = new Map();
        for (const folder of world.loreFolders) {
          if (!folder || typeof folder.id !== "string" || !folder.id || typeof folder.name !== "string" ||
              !folder.name.trim() || (folder.parentId != null && typeof folder.parentId !== "string") || byId.has(folder.id)) {
            throw new Error("The .rwd file contains invalid Worldbase folders.");
          }
          byId.set(folder.id, folder);
        }
        for (const folder of world.loreFolders) {
          const seen = new Set([folder.id]);
          let parentId = folder.parentId;
          while (parentId) {
            if (seen.has(parentId) || !byId.has(parentId)) throw new Error("The .rwd file contains invalid Worldbase folders.");
            seen.add(parentId);
            parentId = byId.get(parentId).parentId;
          }
        }
      }
      return { ...world };
    });
    const characters = value.characters.map(character => {
      if (!character || typeof character.id !== "string" || typeof character.name !== "string") {
        throw new Error("The .rwd file contains an invalid character.");
      }
      if (character.photoDataUrl != null && typeof character.photoDataUrl !== "string") {
        throw new Error(`The portrait for ${character.name} is invalid.`);
      }
      if (character.resources != null && !Array.isArray(character.resources)) {
        throw new Error(`The resources for ${character.name} are invalid.`);
      }
      const resources = (character.resources || []).map(resource => {
        if (!resource || typeof resource.id !== "string" || typeof resource.name !== "string" ||
            typeof resource.dataUrl !== "string" ||
            (resource.description != null && typeof resource.description !== "string")) {
          throw new Error(`A resource for ${character.name} is invalid.`);
        }
        return { ...resource, description: resource.description || "" };
      });
      const imported = {
        ...character,
        photoDataUrl: character.photoDataUrl || "",
        resources
      };
      normalizeCharacterTextBoxes(imported);
      return imported;
    });
    const maps = value.maps.map(map => {
      if (!map || typeof map.id !== "string" || typeof map.name !== "string" ||
          !Array.isArray(map.nodes) || !Array.isArray(map.links)) {
        throw new Error("The .rwd file contains an invalid map.");
      }
      return { ...map, nodes: map.nodes.map(node => ({ ...node })), links: map.links.map(link => ({ ...link })) };
    });
    const relationships = normalizeRelationships(value.relationships);
    if (relationships.length !== value.relationships.length) {
      throw new Error("The .rwd file contains an invalid connection.");
    }
    const loreFiles = (value.loreFiles || []).map(file => {
      if (!file || typeof file.id !== "string" || typeof file.name !== "string" ||
          typeof file.content !== "string" ||
          (file.worldId != null && typeof file.worldId !== "string") ||
          (file.autoLinkCharacters !== undefined && typeof file.autoLinkCharacters !== "boolean")) {
        throw new Error("The .rwd file contains an invalid lore text file.");
      }
      const images = file.images && typeof file.images === "object" && !Array.isArray(file.images)
        ? Object.fromEntries(Object.entries(file.images).filter(([, value]) => typeof value === "string"))
        : {};
      const worldIds = Array.isArray(file.worldIds)
        ? file.worldIds.filter(id => typeof id === "string")
        : file.worldId ? [file.worldId] : [];
      if (file.folderIds !== undefined) {
        if (!file.folderIds || typeof file.folderIds !== "object" || Array.isArray(file.folderIds)) {
          throw new Error("The .rwd file contains invalid Worldbase folders.");
        }
        for (const [worldId, folderId] of Object.entries(file.folderIds)) {
          const world = worlds.find(item => item.id === worldId);
          if (!worldIds.includes(worldId) || typeof folderId !== "string" ||
              !world?.loreFolders?.some(folder => folder.id === folderId)) {
            throw new Error("The .rwd file contains invalid Worldbase folders.");
          }
        }
      }
      return { ...file, worldId: file.worldId || worldIds[0] || null, worldIds, images, autoLinkCharacters: file.autoLinkCharacters === true };
    });
    const characterIds = new Set(characters.map(character => character.id));
    const familyTrees = (value.familyTrees || []).map(tree => {
      if (!tree || typeof tree.id !== "string" || typeof tree.name !== "string" ||
          !Array.isArray(tree.nodes) || !Array.isArray(tree.links)) {
        throw new Error("The .rwd file contains an invalid family tree.");
      }
      const nodeIds = new Set();
      const treeCharacterIds = new Set();
      const nodes = tree.nodes.map(node => {
        if (!node || typeof node.id !== "string" || typeof node.characterId !== "string" ||
            !characterIds.has(node.characterId) || !Number.isFinite(node.generation) ||
            nodeIds.has(node.id) || treeCharacterIds.has(node.characterId)) {
          throw new Error(`The family tree ${tree.name} contains an invalid character.`);
        }
        nodeIds.add(node.id);
        treeCharacterIds.add(node.characterId);
        return { ...node };
      });
      const links = tree.links.map(link => {
        if (!link || typeof link.ancestorId !== "string" || typeof link.descendantId !== "string" ||
            link.ancestorId === link.descendantId || !nodeIds.has(link.ancestorId) || !nodeIds.has(link.descendantId)) {
          throw new Error(`The family tree ${tree.name} contains an invalid connection.`);
        }
        return { ...link };
      });
      return { ...tree, nodes, links };
    });
    const gistDeletions = normalizeGistDeletions(value.gistDeletions);
    const archive = { ...value };
    delete archive.preferences;
    return { ...archive, worlds, characters, maps, relationships, familyTrees, loreFiles, gistDeletions };
  }

  function worldTransferCounts(sourceWorldId) {
    const characterIds = new Set(state.characters
      .filter(character => character.worldId === sourceWorldId)
      .map(character => character.id));
    return {
      characters: characterIds.size,
      relationships: state.relationships.filter(relationship =>
        relationship.worldId === sourceWorldId || characterIds.has(relationship.characterAId) || characterIds.has(relationship.characterBId)
      ).length,
      maps: state.maps.filter(map => map.worldId === sourceWorldId).length,
      familyTrees: state.familyTrees.filter(tree => tree.worldId === sourceWorldId).length,
      loreFiles: state.loreFiles.filter(file => loreWorldIds(file).includes(sourceWorldId)).length,
      folders: loreFolders(sourceWorldId).length
    };
  }

  function showWorldTransferDialog() {
    if (state.worlds.length < 2) return;
    if (state.editingCharacterId || familyTreeDrafts.size) {
      showToast("Save or cancel current edits before transferring world content.", true);
      return;
    }
    const sourceWorldId = worldById(state.selectedWorldId)?.id || state.worlds[0].id;
    const initialTargetId = state.worlds.find(world => world.id !== sourceWorldId)?.id;
    showModal(`
      <h2>Transfer between worlds</h2>
      <p>Move or copy all content assigned to one world. The worlds themselves stay in place.</p>
      <div class="field">
        <label for="world-transfer-source">Source world</label>
        <select class="select-input" id="world-transfer-source">${state.worlds.map(world =>
          `<option value="${escapeHtml(world.id)}"${world.id === sourceWorldId ? " selected" : ""} data-user-content>${escapeHtml(world.name)}</option>`).join("")}</select>
      </div>
      <div class="field">
        <label for="world-transfer-target">Destination world</label>
        <select class="select-input" id="world-transfer-target">${state.worlds.filter(world => world.id !== sourceWorldId).map(world =>
          `<option value="${escapeHtml(world.id)}"${world.id === initialTargetId ? " selected" : ""} data-user-content>${escapeHtml(world.name)}</option>`).join("")}</select>
      </div>
      <div class="field">
        <label>Transfer mode</label>
        <div class="world-transfer-modes">
          <label class="export-world-option"><input type="radio" name="world-transfer-mode" value="move" checked><span>Move content</span></label>
          <label class="export-world-option"><input type="radio" name="world-transfer-mode" value="copy"><span>Copy content</span></label>
        </div>
      </div>
      <div class="world-transfer-summary-wrap">
        <strong>Content assigned to this world</strong>
        <div class="world-transfer-summary">
          <div><strong id="world-transfer-character-count">0</strong><span>Characters</span></div>
          <div><strong id="world-transfer-relationship-count">0</strong><span>Connections</span></div>
          <div><strong id="world-transfer-map-count">0</strong><span>Legacy maps</span></div>
          <div><strong id="world-transfer-tree-count">0</strong><span>Family trees</span></div>
          <div><strong id="world-transfer-lore-count">0</strong><span>Worldbase files</span></div>
          <div><strong id="world-transfer-folder-count">0</strong><span>Folders</span></div>
        </div>
      </div>
      <p class="world-transfer-note">Connections follow transferred characters; connections to characters outside the source world stay linked.</p>
      <p class="world-transfer-note">Copying adds Worldbase files to the destination as shared files; their text and references are unchanged. Files saved outside this browser are not changed.</p>
      <div class="modal-actions">
        <button type="button" class="button button-secondary" data-dismiss>Cancel</button>
        <button type="button" class="button button-primary" id="confirm-world-transfer">Move content</button>
      </div>`);

    const sourceSelect = $("#world-transfer-source");
    const targetSelect = $("#world-transfer-target");
    const renderCounts = () => {
      const counts = worldTransferCounts(sourceSelect.value);
      $("#world-transfer-character-count").textContent = counts.characters;
      $("#world-transfer-relationship-count").textContent = counts.relationships;
      $("#world-transfer-map-count").textContent = counts.maps;
      $("#world-transfer-tree-count").textContent = counts.familyTrees;
      $("#world-transfer-lore-count").textContent = counts.loreFiles;
      $("#world-transfer-folder-count").textContent = counts.folders;
    };
    const renderTargetOptions = preferredId => {
      const options = state.worlds.filter(world => world.id !== sourceSelect.value);
      targetSelect.innerHTML = options.map(world =>
        `<option value="${escapeHtml(world.id)}"${world.id === preferredId ? " selected" : ""} data-user-content>${escapeHtml(world.name)}</option>`).join("");
      if (!options.some(world => world.id === preferredId)) targetSelect.value = options[0]?.id || "";
    };
    const renderMode = () => {
      const mode = $('[name="world-transfer-mode"]:checked').value;
      $("#confirm-world-transfer").textContent = translateInterfaceText(mode === "move" ? "Move content" : "Copy content");
    };
    sourceSelect.addEventListener("change", () => {
      renderTargetOptions(initialTargetId);
      renderCounts();
    });
    $$('[name="world-transfer-mode"]').forEach(input => input.addEventListener("change", renderMode));
    $("#confirm-world-transfer").addEventListener("click", async () => {
      const source = worldById(sourceSelect.value);
      const target = worldById(targetSelect.value);
      if (!source || !target || source.id === target.id) {
        showToast("Choose two different worlds.", true);
        return;
      }
      const mode = $('[name="world-transfer-mode"]:checked').value;
      if (!await confirmWorldTransfer(mode, source, target)) return;
      try {
        await transferWorldContents(source.id, target.id, mode);
      } catch (error) {
        showError(error);
      }
    });
    renderCounts();
  }

  function confirmWorldTransfer(mode, source, target) {
    return new Promise(resolve => {
      const moving = mode === "move";
      showModal(`
        <h2>${moving ? "Move world contents?" : "Copy world contents?"}</h2>
        <p data-user-content>${escapeHtml(source.name)} → ${escapeHtml(target.name)}</p>
        <p>${moving
          ? "Move all content from the source world to the destination? This cannot be undone."
          : "Copy all content from the source world to the destination? Existing content will stay unchanged."}</p>
        <div class="modal-actions">
          <button type="button" class="button button-secondary" id="cancel-world-transfer-confirm">Cancel</button>
          <button type="button" class="button button-primary" id="approve-world-transfer-confirm">${moving ? "Move content" : "Copy content"}</button>
        </div>`);
      let answered = false;
      const finish = approved => {
        if (answered) return;
        answered = true;
        $("#modal").removeEventListener("close", onClose);
        closeModal();
        resolve(approved);
      };
      const onClose = () => finish(false);
      $("#modal").addEventListener("close", onClose);
      $("#cancel-world-transfer-confirm").addEventListener("click", () => finish(false));
      $("#approve-world-transfer-confirm").addEventListener("click", () => finish(true));
    });
  }

  async function transferWorldContents(sourceWorldId, targetWorldId, mode) {
    if (state.editingCharacterId || familyTreeDrafts.size) {
      throw new Error(translateInterfaceText("Save or cancel current edits before transferring world content."));
    }
    clearTimeout(persistTimer);
    persistTimer = null;
    const previousState = structuredClone(state);
    const previousGistSyncRevision = gistSyncRevision;
    try {
      const result = buildWorldTransferResult(state, sourceWorldId, targetWorldId, mode, uid, new Date().toISOString());
      state.worlds = result.worlds;
      state.characters = result.characters;
      state.relationships = result.relationships;
      state.maps = result.maps;
      state.familyTrees = result.familyTrees;
      state.loreFiles = result.loreFiles;
      if (result.characterIdMap.has(state.selectedCharacterId)) {
        state.selectedCharacterId = result.characterIdMap.get(state.selectedCharacterId);
      }
      if (result.familyTreeIdMap.has(state.selectedFamilyTreeId)) {
        state.selectedFamilyTreeId = result.familyTreeIdMap.get(state.selectedFamilyTreeId);
      }
      if (result.mapIdMap.has(state.selectedMapId)) state.selectedMapId = result.mapIdMap.get(state.selectedMapId);
      state.selectedWorldId = targetWorldId;
      markGistDirty();
      await persistState();
    } catch (error) {
      Object.assign(state, previousState);
      gistSyncRevision = previousGistSyncRevision;
      renderGistSyncButton();
      schedulePersist({ syncWorkspace: false });
      render();
      throw error;
    }
    render();
    showToast(mode === "move" ? "World content moved." : "World content copied.");
  }

  async function publishWorldShare(worldId) {
    if (!state.gistToken) throw new Error(translateInterfaceText("Public Gist sharing requires a validated GitHub Gist token."));
    const world = worldById(worldId);
    if (!world) throw new Error(translateInterfaceText("Select a world to share"));
    const existingId = state.worldShares[worldId];
    const changes = {
      description: `Reremi WD public world share: ${world.name}`,
      files: { [SHARED_WORLD_FILENAME]: { content: JSON.stringify(sharedWorldPayload(worldId)) } }
    };
    let gist = null;
    if (existingId) {
      try {
        gist = await gistRequest(`/gists/${encodeURIComponent(existingId)}`, state.gistToken, { method: "PATCH", body: changes });
      } catch (error) {
        if (error.status !== 404) throw error;
        delete state.worldShares[worldId];
      }
    }
    if (!gist) gist = await gistRequest("/gists", state.gistToken, { method: "POST", body: { ...changes, public: true } });
    if (!gist || !isValidGistId(gist.id) || gist.public !== true) {
      throw new Error(translateInterfaceText("GitHub did not create a public share."));
    }
    state.worldShares[worldId] = gist.id;
    let saveError = null;
    try { await persistState(); } catch (error) { saveError = error; }
    return { id: gist.id, updated: Boolean(existingId), saveError };
  }

  async function revokeWorldShare(worldId) {
    const gistId = state.worldShares[worldId];
    if (!gistId) return false;
    if (!state.gistToken) throw new Error(translateInterfaceText("Public Gist sharing requires a validated GitHub Gist token."));
    const world = worldById(worldId);
    if (!await confirmDestructiveAction(
      "Revoke public share?",
      `Delete the public snapshot for ${world?.name || "this world"}? Anyone using its code will lose access.`,
      "Revoke public share"
    )) return false;
    try {
      await gistRequest(`/gists/${encodeURIComponent(gistId)}`, state.gistToken, { method: "DELETE" });
    } catch (error) {
      if (error.status !== 404) throw error;
    }
    delete state.worldShares[worldId];
    let saveError = null;
    try { await persistState(); } catch (error) { saveError = error; }
    return { saveError };
  }

  function showWorldSharingDialog() {
    const canManageShares = !readOnlyShareMode;
    const orphanedShareIds = canManageShares
      ? Object.keys(state.worldShares).filter(worldId => !worldById(worldId))
      : [];
    const hasShareTargets = canManageShares && (state.worlds.length > 0 || orphanedShareIds.length > 0);
    if (state.editingCharacterId || familyTreeDrafts.size) {
      showToast("Save or cancel current edits before sharing or opening a shared world.", true);
      return;
    }
    const selectedWorld = worldById(state.selectedWorldId) || state.worlds[0];
    showModal(`
      <h2>World sharing</h2>
      <section class="world-share-section" aria-label="Open a shared world">
        <h3>Open a shared world</h3>
        <p>Paste a share code or GitHub Gist URL. The public snapshot opens in read-only mode and does not change your workspace.</p>
        <label class="field" for="shared-world-code"><span>Share code or Gist URL</span>
          <input class="text-input" id="shared-world-code" type="text" autocomplete="off" placeholder="GitHub Gist code or URL"></label>
        <p class="world-share-status" id="shared-world-code-status" role="status"></p>
        <div class="modal-actions">
          <button type="button" class="button button-secondary" data-dismiss>Close</button>
          <button type="button" class="button button-primary" id="load-shared-world">Load shared world</button>
        </div>
      </section>
      ${canManageShares ? `
        <section class="world-share-section" aria-label="Share a world">
          <h3>Share a world</h3>
          <p>Publish read-only snapshots that anyone with the code can view. Published worlds are public on GitHub; do not include private information.</p>
          ${hasShareTargets ? `
            <p>Anyone with this code can view this public snapshot. The code is not an access password; GitHub public Gists may be discoverable.</p>
            <label class="field" for="world-share-select">
              <span>Select a world to share</span>
              <select class="select-input" id="world-share-select">${state.worlds.map(world =>
                `<option value="${escapeHtml(world.id)}"${world.id === selectedWorld?.id ? " selected" : ""} data-user-content>${escapeHtml(world.name)}</option>`).join("")}
                ${orphanedShareIds.map(worldId => `<option value="${escapeHtml(worldId)}" data-orphaned>${escapeHtml(translateInterfaceText("Removed world share"))} · ${escapeHtml(worldId.slice(0, 8))}</option>`).join("")}</select>
            </label>
            <p class="world-share-token-warning" id="world-share-token-warning"${state.gistToken ? " hidden" : ""}>A validated GitHub Gist token is required. Validate one in Settings → Import and export.</p>
            <div class="world-share-details" id="world-share-details"></div>
            <p class="world-share-note">Updating replaces the snapshot at the same code. Revoking deletes that public Gist.</p>
            <div class="modal-actions world-share-actions">
              <button type="button" class="button button-secondary" id="revoke-world-share" hidden>Revoke public share</button>
              <button type="button" class="button button-primary" id="publish-world-share"${state.gistToken ? "" : " disabled"}>Publish public snapshot</button>
            </div>`
          : `<p>Create a world before sharing it.</p>`}
        </section>` : ""}`);

    const input = $("#shared-world-code");
    const load = () => {
      let gistId;
      try {
        gistId = normalizeWorldShareCode(input.value);
      } catch (error) {
        $("#shared-world-code-status").textContent = error.message;
        $("#shared-world-code-status").classList.add("error");
        input.focus();
        return;
      }
      window.location.assign(worldShareUrl(gistId));
    };
    $("#load-shared-world").addEventListener("click", load);
    input.addEventListener("keydown", event => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      load();
    });
    input.focus();
    if (!canManageShares) {
      return;
    }
    if (!hasShareTargets) return;

    const select = $("#world-share-select");
    const publish = $("#publish-world-share");
    const revoke = $("#revoke-world-share");
    const details = $("#world-share-details");
    const renderDetails = () => {
      const gistId = state.worldShares[select.value];
      const canPublish = Boolean(state.gistToken && worldById(select.value));
      publish.textContent = translateInterfaceText(gistId ? "Update public snapshot" : "Publish public snapshot");
      publish.disabled = !canPublish;
      revoke.hidden = !gistId;
      details.innerHTML = gistId ? `
        <label class="field" for="world-share-code"><span>${escapeHtml(translateInterfaceText("Public snapshot code"))}</span>
          <input class="text-input" id="world-share-code" type="text" readonly value="${escapeHtml(gistId)}"></label>
        <label class="field" for="world-share-link"><span>${escapeHtml(translateInterfaceText("Reremi link"))}</span>
          <input class="text-input" id="world-share-link" type="url" readonly value="${escapeHtml(worldShareUrl(gistId))}"></label>
        <div class="world-share-copy-actions"><button type="button" class="button button-secondary" id="copy-world-share-code">Copy code</button>
          <a class="link-button" href="https://gist.github.com/${encodeURIComponent(gistId)}" target="_blank" rel="noopener noreferrer">GitHub Gist</a></div>`
        : `<p class="world-share-empty">${escapeHtml(translateInterfaceText("No public snapshot has been published for this world."))}</p>`;
      $("#copy-world-share-code")?.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(gistId);
          showToast("Copied.");
        } catch {
          $("#world-share-code")?.select();
          showToast("Select and copy the code from the field.", true);
        }
      });
    };
    select.addEventListener("change", renderDetails);
    renderDetails();
    publish.addEventListener("click", async () => {
      publish.disabled = true;
      try {
        const result = await publishWorldShare(select.value);
        renderDetails();
        showToast(result.saveError
          ? `${translateInterfaceText("The public share exists, but its code could not be saved in this browser.")} ${result.saveError.message}`
          : translateInterfaceText(result.updated ? "The public world snapshot was updated." : "The public world snapshot was published."), Boolean(result.saveError));
      } catch (error) {
        showToast(error.message, true);
      } finally {
        publish.disabled = false;
      }
    });
    revoke.addEventListener("click", async () => {
      revoke.disabled = true;
      try {
        const result = await revokeWorldShare(select.value);
        if (result) {
          renderDetails();
          showToast(result.saveError
            ? `${translateInterfaceText("The share was revoked, but its removal could not be saved in this browser.")} ${result.saveError.message}`
            : translateInterfaceText("The public world share was revoked."), Boolean(result.saveError));
        }
      } catch (error) {
        showToast(error.message, true);
      } finally {
        revoke.disabled = false;
      }
    });
  }

  function showSettings() {
    if (readOnlyShareMode) return;
    showModal(`
      <button type="button" class="icon-button settings-keyboard" id="show-keyboard-shortcuts" aria-label="Show keyboard shortcuts" title="Show keyboard shortcuts"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2.5" y="5" width="19" height="14" rx="2"></rect><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M8 16h8"></path></svg></button>
      <a class="icon-button lore-help settings-help" href="https://github.com/ab-hy/reremi/wiki" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(translateInterfaceText("Open documentation"))}" title="${escapeHtml(translateInterfaceText("Open documentation"))}">?</a>
      <h2>Settings</h2>
      <section class="settings-section" aria-label="Language settings">
        <h3>Language</h3>
        <div class="field">
          <label for="language-setting">Language</label>
          <select class="select-input" id="language-setting">
            <option value="en"${state.language === "en" ? " selected" : ""}>English</option>
            <option value="pl"${state.language === "pl" ? " selected" : ""}>Polish</option>
          </select>
        </div>
      </section>
      <section class="settings-section" aria-label="Appearance settings">
        <h3>Appearance</h3>
        <div class="field">
          <label for="theme-setting">Theme</label>
          <select class="select-input" id="theme-setting">
            <option value="light"${state.theme === "light" ? " selected" : ""}>Light</option>
            <option value="dark"${state.theme === "dark" ? " selected" : ""}>Dark</option>
            <option value="black"${state.theme === "black" ? " selected" : ""}>Black</option>
          </select>
        </div>
        <div class="field accent-setting">
          <label for="accent-color-setting">Accent color</label>
          <div class="accent-color-control">
            <input id="accent-color-setting" type="color" value="${escapeHtml(state.accentColor)}" aria-label="Choose accent color">
            <output id="accent-color-value" for="accent-color-setting">${escapeHtml(state.accentColor.toUpperCase())}</output>
          </div>
        </div>
      </section>
      <section class="settings-section import-export-section" aria-label="Import and export">
        <h3>Import and export</h3>
        <div class="gist-sync-settings">
          <h4>GitHub Gist sync (beta)</h4>
          <p><a href="https://github.com/settings/tokens/new" target="_blank" rel="noopener noreferrer">Create a classic token with the gist scope in GitHub settings.</a></p>
          <p>The token is saved in this browser and persists after reload. It is not encrypted; anyone who can run code on this site may be able to access it. Clear the field to remove it.</p>
          <p>GitHub secret Gists are unlisted, not private; anyone with the link can view them.</p>
          <p class="gist-sync-warning">Warning! Github Gist sync is in beta. Remember to make a local copy before syncing in case of data loss.</p>
          <div class="field">
            <label for="gist-token">GitHub Gist token</label>
            <input id="gist-token" class="text-input" type="password" autocomplete="new-password" placeholder="ghp_…">
          </div>
          <div class="gist-token-actions">
            <button type="button" class="button button-secondary" id="validate-gist-token">Validate token</button>
            <p class="gist-token-status" id="gist-token-status" role="status">${state.gistToken ? translateInterfaceText("Token validated and saved in this browser.") : ""}</p>
          </div>
        </div>
        <h4>File-based import and export</h4>
        <div class="settings-actions">
          <button type="button" class="button button-secondary" id="export-rwd">Export database (.rwd)</button>
          <button type="button" class="button button-primary" id="import-rwd">Import database (.rwd)</button>
        </div>
      </section>
      <section class="settings-section world-transfer-settings" aria-label="World transfer">
        <h3>World transfer</h3>
        <button type="button" class="button button-secondary" id="open-world-transfer"${state.worlds.length < 2 ? " disabled" : ""}>Move data between worlds</button>
      </section>
      <section class="settings-section" aria-label="Fun zone">
        <h3>Fun zone</h3>
        <label class="settings-switch" for="compatibility-tester-setting">
          <span>Compatibility tester</span>
          <input id="compatibility-tester-setting" type="checkbox" role="switch"${state.compatibilityTester ? " checked" : ""}>
          <span class="settings-switch-control" aria-hidden="true"></span>
        </label>
        <label class="settings-switch" for="rainbow-hover-setting">
          <span>Fag mode</span>
          <input id="rainbow-hover-setting" type="checkbox" role="switch"${state.rainbowHover ? " checked" : ""}>
          <span class="settings-switch-control" aria-hidden="true"></span>
        </label>
      </section>
      <section class="settings-section debug-section" aria-label="Debug">
        <h3>Debug</h3>
        <p class="debug-text">Download RWDexplorer to view data inside of .rwd files.</p>
        <div class="debug-downloads">
          <div class="debug-download"><button type="button" class="button button-secondary coming-soon" id="download-explorer-windows" aria-disabled="true" title="Coming soon!">Windows</button><span>Windows 10 64-bit .exe</span></div>
          <div class="debug-download"><button type="button" class="button button-secondary coming-soon" id="download-explorer-mac" aria-disabled="true" title="Coming soon!">MacOS</button><span>Apple Silicon .app</span></div>
        </div>
      </section>
      <section class="reset-section" aria-label="Reset options">
        <h3>Reset options</h3>
        <button type="button" class="button button-secondary reset-preferences" id="reset-preferences">Reset preferences</button>
        <button type="button" class="button-danger settings-reset settings-remove-world" id="remove-world"${worldById(state.selectedWorldId) ? "" : " disabled"}>Remove currently selected world</button>
        <button type="button" class="button-danger settings-reset" id="reset-database">Reset database</button>
      </section>
      <p class="settings-footer"><span>Created by abhy.</span><br><span>Reremi World Designer v2026.2</span></p>`);
    $("#language-setting").focus();
    $("#show-keyboard-shortcuts").addEventListener("click", showKeyboardShortcuts);
    $("#gist-token").value = state.gistToken;
    $("#theme-setting").addEventListener("change", event => {
      state.theme = event.target.value;
      applyAppearance();
      schedulePersist({ syncWorkspace: false });
    });
    $("#language-setting").addEventListener("change", event => {
      state.language = event.target.value === "pl" ? "pl" : "en";
      applyLanguage();
      renderWorldFilter();
      renderWorldLore();
      const helpLabel = translateInterfaceText("Open documentation");
      $(".settings-help").setAttribute("aria-label", helpLabel);
      $(".settings-help").setAttribute("title", helpLabel);
      schedulePersist({ syncWorkspace: false });
    });
    $("#compatibility-tester-setting").addEventListener("change", event => {
      state.compatibilityTester = event.target.checked;
      schedulePersist({ syncWorkspace: false });
      renderRelationships();
    });
    $("#rainbow-hover-setting").addEventListener("change", event => {
      state.rainbowHover = event.target.checked;
      applyAppearance();
      schedulePersist({ syncWorkspace: false });
    });
    $("#reset-preferences").addEventListener("click", resetPreferences);
    $("#open-world-transfer").addEventListener("click", showWorldTransferDialog);
    $("#remove-world").addEventListener("click", showRemoveWorld);
    $("#accent-color-setting").addEventListener("input", event => {
      state.accentColor = event.target.value.toLowerCase();
      $("#accent-color-value").textContent = state.accentColor.toUpperCase();
      applyAppearance();
      schedulePersist({ syncWorkspace: false });
    });
    $("#export-rwd").addEventListener("click", showRwdExportDialog);
    $("#import-rwd").addEventListener("click", () => $("#import-rwd-file").click());
    $("#gist-token").addEventListener("input", event => {
      if (event.target.value.trim() === state.gistToken) return;
      if (state.gistToken) {
        state.gistToken = "";
        gistSyncedRevision = -1;
        persistState().catch(showError);
      }
      renderGistSyncButton();
      $("#gist-token-status").textContent = "";
    });
    $("#validate-gist-token").addEventListener("click", async event => {
      const token = $("#gist-token").value.trim();
      if (!token) {
        showToast("Enter a GitHub token with the gist scope.", true);
        return;
      }
      const button = event.currentTarget;
      button.disabled = true;
      button.textContent = translateInterfaceText("Validating…");
      renderGistSyncButton();
      try {
        await gistRequest("/gists?per_page=1", token);
        state.gistToken = token;
        await persistState();
        $("#gist-token-status").classList.remove("error");
        $("#gist-token-status").textContent = translateInterfaceText("Token validated and saved in this browser.");
        renderGistSyncButton();
      } catch (error) {
        if (error.status === 401 && state.gistToken === token) {
          state.gistToken = "";
          await persistState().catch(() => {});
          renderGistSyncButton();
        }
        $("#gist-token-status").classList.add("error");
        $("#gist-token-status").textContent = error.message;
        renderGistSyncButton();
        showError(error);
      } finally {
        button.disabled = false;
        button.textContent = translateInterfaceText("Validate token");
      }
    });
    $("#reset-database").addEventListener("click", async () => {
      try {
        await resetBrowserDatabase();
      } catch (error) {
        showError(error);
      }
    });
  }

  function resetPreferences() {
    state.theme = DEFAULT_THEME;
    state.accentColor = DEFAULT_ACCENT_COLOR;
    state.language = DEFAULT_LANGUAGE;
    resetReleaseNotesPreference();
    state.compatibilityTester = false;
    state.rainbowHover = false;
    state.gistToken = "";
    gistSyncedRevision = -1;
    applyAppearance();
    applyLanguage();
    renderGistSyncButton();
    renderRelationships();
    schedulePersist({ syncWorkspace: false });
    showSettings();
    showToast("Preferences reset to defaults.");
  }

  function showRemoveWorld() {
    const world = worldById(state.selectedWorldId);
    if (!world) {
      showToast("Select a world before removing it.", true);
      return;
    }
    showModal(`
      <h2>Remove world</h2>
      <p data-user-content>${escapeHtml(world.name)}</p>
      <p>Choose what to do with this world and its contents.</p>
      <p>Removing contents also deletes shared Worldbase files and connections to characters in other worlds. Other trees and maps lose references to deleted characters.</p>
      <p>Unlinking keeps contents and their other world assignments. Files saved outside the browser are not changed.</p>
      <div class="world-removal-actions">
        <button type="button" class="button-danger" id="remove-world-contents">Remove current world and all of its connected contents</button>
        <button type="button" class="button button-secondary" id="unlink-world-contents">Unlink contents from world</button>
        <button type="button" class="button button-secondary" data-dismiss>Cancel</button>
      </div>`);
    const choose = async removeContents => {
      const confirmed = await confirmDestructiveAction(
        removeContents ? "Remove world and contents?" : "Unlink and remove world?",
        removeContents
          ? "This deletes the world and its connected contents, including shared files and connections. This cannot be undone. Files saved outside the browser are not changed."
          : "This removes the world but keeps its contents and their other world assignments. Files saved outside the browser are not changed.",
        removeContents ? "Remove world and contents" : "Unlink and remove world"
      );
      if (!confirmed) return;
      try {
        await removeWorld(world.id, removeContents);
      } catch (error) {
        showError(error);
      }
    };
    $("#remove-world-contents").addEventListener("click", () => void choose(true));
    $("#unlink-world-contents").addEventListener("click", () => void choose(false));
  }

  async function removeWorld(worldId, removeContents) {
    if (!worldById(worldId) || state.selectedWorldId !== worldId) {
      throw new Error(translateInterfaceText("Select a world before removing it."));
    }
    clearTimeout(persistTimer);
    persistTimer = null;
    const previousState = structuredClone(state);
    const previousDrafts = structuredClone(familyTreeDrafts);
    try {
      recordGistDeletions("worlds", [worldId]);
      if (removeContents) {
        const characterIds = new Set(state.characters.filter(character => character.worldId === worldId).map(character => character.id));
        recordGistDeletions("characters", [...characterIds]);
        recordGistDeletions("relationships", state.relationships.filter(relationship =>
          relationship.worldId === worldId || characterIds.has(relationship.characterAId) || characterIds.has(relationship.characterBId)
        ));
        recordGistDeletions("familyTrees", state.familyTrees.filter(tree => tree.worldId === worldId));
        recordGistDeletions("maps", state.maps.filter(map => map.worldId === worldId));
        recordGistDeletions("loreFiles", state.loreFiles.filter(file => loreWorldIds(file).includes(worldId)));
        state.characters = state.characters.filter(character => !characterIds.has(character.id));
        state.relationships = state.relationships.filter(relationship => relationship.worldId !== worldId);
        const removedTreeIds = new Set(state.familyTrees.filter(tree => tree.worldId === worldId).map(tree => tree.id));
        state.familyTrees = state.familyTrees.filter(tree => !removedTreeIds.has(tree.id));
        removedTreeIds.forEach(id => familyTreeDrafts.delete(id));
        state.maps = state.maps.filter(map => map.worldId !== worldId);
        state.loreFiles = state.loreFiles.filter(file => !loreWorldIds(file).includes(worldId));
        for (const file of state.loreFiles) {
          if (file.worldId === worldId) file.worldId = loreWorldIds(file)[0] || null;
        }
        removeCharacterReferences(characterIds);
        if (characterIds.has(state.editingCharacterId)) {
          state.editingCharacterId = null;
          state.editSnapshot = null;
        }
        if (characterIds.has(state.relationshipFilterId)) state.relationshipFilterId = null;
      } else {
        for (const character of state.characters) {
          if (character.worldId === worldId) {
            character.worldId = null;
            if ("worldName" in character) character.worldName = "";
          }
        }
        for (const item of [...state.relationships, ...state.familyTrees, ...state.maps, ...familyTreeDrafts.values()]) {
          if (item.worldId === worldId) item.worldId = null;
        }
        for (const file of state.loreFiles) {
          const ids = loreWorldIds(file).filter(id => id !== worldId);
          if (file.worldId === worldId || ids.length !== loreWorldIds(file).length) {
            file.worldIds = ids;
            if (!ids.includes(file.worldId)) file.worldId = ids[0] || null;
          }
        }
      }
      for (const file of state.loreFiles) {
        if (file.folderIds) delete file.folderIds[worldId];
      }
      if (state.editSnapshot?.data?.worldId === worldId) {
        state.editSnapshot.data.worldId = null;
        if ("worldName" in state.editSnapshot.data) state.editSnapshot.data.worldName = "";
      }
      state.worlds = state.worlds.filter(world => world.id !== worldId);
      state.selectedWorldId = "all";
      if (!characterById(state.selectedCharacterId)) state.selectedCharacterId = state.characters[0]?.id || null;
      if (!state.familyTrees.some(tree => tree.id === state.selectedFamilyTreeId)) state.selectedFamilyTreeId = state.familyTrees[0]?.id || null;
      if (!state.maps.some(map => map.id === state.selectedMapId)) state.selectedMapId = state.maps[0]?.id || null;
      if (!state.loreFiles.some(file => file.id === state.selectedLoreFileId)) state.selectedLoreFileId = state.loreFiles[0]?.id || null;
      await persistState();
      markGistDirty();
    } catch (error) {
      Object.assign(state, previousState);
      familyTreeDrafts.clear();
      previousDrafts.forEach((draft, id) => familyTreeDrafts.set(id, draft));
      schedulePersist();
      render();
      throw error;
    }
    render();
    showToast(removeContents ? "World and connected contents removed." : "World removed; contents kept.");
  }

  function showRwdExportDialog() {
    showModal(`
      <h2>Export database</h2>
      <div class="field">
        <label>Worlds</label>
        ${state.worlds.length ? `
          <div class="export-world-list" id="export-world-list">
            ${state.worlds.map(world => `
              <label class="export-world-option">
                <input type="checkbox" data-export-world="${escapeHtml(world.id)}" checked>
                <span data-user-content>${escapeHtml(world.name)}</span>
              </label>`).join("")}
          </div>` : `<p class="export-no-worlds">No worlds available. The complete database will be exported.</p>`}
      </div>
      <div class="modal-actions">
        <button type="button" class="button button-secondary" data-dismiss>Cancel</button>
        <button type="button" class="button button-primary" id="confirm-export-rwd">Export .rwd</button>
      </div>`);
    $("#export-select-all-worlds")?.addEventListener("change", event => {
      $$("[data-export-world]").forEach(input => { input.checked = event.target.checked; });
    });
    $$("[data-export-world]").forEach(input => {
      input.addEventListener("change", () => {
        const checkboxes = $$("[data-export-world]");
        const selectAll = $("#export-select-all-worlds");
        if (selectAll) {
          selectAll.checked = checkboxes.every(checkbox => checkbox.checked);
          selectAll.indeterminate = checkboxes.some(checkbox => checkbox.checked) && !selectAll.checked;
        }
      });
    });
    $("#confirm-export-rwd").addEventListener("click", async () => {
      const selectedWorldIds = $$("[data-export-world]:checked").map(input => input.dataset.exportWorld);
      if (state.worlds.length && selectedWorldIds.length === 0) {
        showToast("Select at least one world to export.", true);
        return;
      }
      clearTimeout(persistTimer);
      persistTimer = null;
      try {
        const filename = downloadRwd(selectedWorldIds);
        closeModal();
        await persistState();
        showToast(`Exported ${filename}.`);
      } catch (error) {
        showError(error);
      }
    });
  }

  function confirmDatabaseReset() {
    return new Promise(resolve => {
      showModal(`
        <h2>Reset database?</h2>
        <p>This clears all materials stored in this browser. Download a backup first if you want to keep them.</p>
        ${dataDirectoryHandle ? "<p>A previously connected data folder will be disconnected. Files in that folder will not be deleted.</p>" : ""}
        <div class="modal-actions">
          <button type="button" class="button button-secondary" id="cancel-database-reset">Cancel</button>
          <button type="button" class="button-danger" id="confirm-database-reset">Continue</button>
        </div>`);
      let answered = false;
      const finish = approved => {
        if (answered) return;
        answered = true;
        $("#modal").removeEventListener("close", onClose);
        if (!approved) closeModal();
        resolve(approved);
      };
      const onClose = () => finish(false);
      $("#modal").addEventListener("close", onClose);
      $("#cancel-database-reset").addEventListener("click", () => finish(false));
      $("#confirm-database-reset").addEventListener("click", () => finish(true));
    });
  }

  function chooseResetBackup() {
    return new Promise(resolve => {
      showModal(`
        <h2>Back up before reset?</h2>
        <p>Would you like to download the current database as a .rwd file before resetting?</p>
        <div class="modal-actions import-actions">
          <button type="button" class="button button-secondary" id="cancel-reset">Cancel reset</button>
          <button type="button" class="button button-secondary" id="reset-without-backup">Reset without backup</button>
          <button type="button" class="button-primary button" id="backup-and-reset">Download backup &amp; reset</button>
        </div>`);
      let answered = false;
      const finish = choice => {
        if (answered) return;
        answered = true;
        $("#modal").removeEventListener("close", onClose);
        closeModal();
        resolve(choice);
      };
      const onClose = () => finish(null);
      $("#modal").addEventListener("close", onClose);
      $("#cancel-reset").addEventListener("click", () => finish(null));
      $("#reset-without-backup").addEventListener("click", () => finish(false));
      $("#backup-and-reset").addEventListener("click", () => {
        try {
          downloadRwd();
          finish(true);
        } catch (error) {
          showError(error);
        }
      });
    });
  }

  async function resetBrowserDatabase() {
    if (!await confirmDatabaseReset()) return;
    if (await chooseResetBackup() === null) return;

    clearTimeout(persistTimer);
    persistTimer = null;
    const previousState = {
      characters: state.characters,
      maps: state.maps,
      relationships: state.relationships,
      familyTrees: state.familyTrees,
      loreFiles: state.loreFiles,
      worlds: state.worlds,
      selectedCharacterId: state.selectedCharacterId,
      selectedMapId: state.selectedMapId,
      selectedFamilyTreeId: state.selectedFamilyTreeId,
      selectedLoreFileId: state.selectedLoreFileId,
      selectedWorldId: state.selectedWorldId,
      view: state.view,
      githubOwner: state.githubOwner,
      githubRepo: state.githubRepo,
      gistId: state.gistId,
      gistToken: state.gistToken,
      gistDeletions: state.gistDeletions,
      connectMode: state.connectMode,
      connectFrom: state.connectFrom,
      savePending: state.savePending
    };
    const previousDirectoryHandle = dataDirectoryHandle;
    for (const type of GIST_DELETION_TYPES) recordGistDeletions(type, state[type]);
    state.characters = [];
    state.maps = [];
    state.relationships = [];
    state.familyTrees = [];
    state.loreFiles = [];
    state.worlds = [];
    state.selectedCharacterId = null;
    state.selectedMapId = null;
    state.selectedFamilyTreeId = null;
    state.selectedLoreFileId = null;
    state.selectedWorldId = "all";
    state.view = "characters";
    state.connectMode = false;
    state.connectFrom = null;
    state.githubOwner = DEFAULT_GITHUB_OWNER;
    state.githubRepo = DEFAULT_GITHUB_REPO;
    state.gistId = "";
    state.gistToken = "";
    gistSyncedRevision = -1;
    dataDirectoryHandle = null;

    try {
      await persistState({ clear: true });
    } catch (error) {
      Object.assign(state, previousState);
      dataDirectoryHandle = previousDirectoryHandle;
      render();
      throw error;
    }
    markGistDirty();
    familyTreeDrafts.clear();
    folderStatus("Choose a data folder");
    render();
    showToast("Browser database reset. Files in the selected folder were left untouched.");
  }

  async function handleRwdFile(file) {
    let imported;
    try {
      imported = validateRwdArchive(JSON.parse(await file.text()));
    } catch (error) {
      if (error instanceof SyntaxError) throw new Error("The selected file is not valid .rwd data.");
      throw error;
    }
    const mode = await chooseRwdImportMode(imported);
    if (!mode) return;
    if (mode === "merge") {
      await applyRwdImport(imported, "merge");
      return;
    }
    const backup = await chooseRwdBackup();
    if (backup === null) return;
    if (backup) await persistState();
    await applyRwdImport(imported, "replace");
  }

  function chooseRwdImportMode(imported) {
    return new Promise(resolve => {
      showModal(`
        <h2>Import database</h2>
        <p>${imported.characters.length} characters, ${imported.worlds.length} worlds, ${imported.relationships.length} relationships, ${imported.familyTrees.length} family trees, and ${imported.loreFiles.length} lore files were found in this .rwd file.</p>
        <p><strong>Replace everything</strong> replaces all browser materials. <strong>Add and merge</strong> adds new items and updates matching worlds, characters, connections, trees, and lore files.</p>
        <div class="modal-actions import-actions">
          <button type="button" class="button button-secondary" id="cancel-rwd-import">Cancel</button>
          <button type="button" class="button button-secondary" id="merge-rwd-import">Add / merge</button>
          <button type="button" class="button button-primary" id="replace-rwd-import">Replace everything</button>
        </div>`);
      let answered = false;
      const finish = choice => {
        if (answered) return;
        answered = true;
        $("#modal").removeEventListener("close", onClose);
        if (choice !== "replace") closeModal();
        resolve(choice);
      };
      const onClose = () => finish(null);
      $("#modal").addEventListener("close", onClose);
      $("#cancel-rwd-import").addEventListener("click", () => finish(null));
      $("#merge-rwd-import").addEventListener("click", () => finish("merge"));
      $("#replace-rwd-import").addEventListener("click", () => finish("replace"));
    });
  }

  function chooseRwdBackup() {
    return new Promise(resolve => {
      showModal(`
        <h2>Back up current data?</h2>
        <p>Would you like to download a copy of the current browser database before replacing it?</p>
        <div class="modal-actions import-actions">
          <button type="button" class="button button-secondary" id="cancel-rwd-replace">Cancel import</button>
          <button type="button" class="button button-secondary" id="replace-without-backup">Replace without backup</button>
          <button type="button" class="button button-primary" id="backup-and-replace">Download backup &amp; replace</button>
        </div>`);
      let answered = false;
      const finish = choice => {
        if (answered) return;
        answered = true;
        $("#modal").removeEventListener("close", onClose);
        closeModal();
        resolve(choice);
      };
      const onClose = () => finish(null);
      $("#modal").addEventListener("close", onClose);
      $("#cancel-rwd-replace").addEventListener("click", () => finish(null));
      $("#replace-without-backup").addEventListener("click", () => finish(false));
      $("#backup-and-replace").addEventListener("click", () => {
        try {
          downloadRwd();
          finish(true);
        } catch (error) {
          showError(error);
        }
      });
    });
  }

  async function applyRwdImport(imported, mode, options = {}) {
    clearTimeout(persistTimer);
    persistTimer = null;
    await persistState();
    if (!options.preserveGistDeletions) {
      clearGistDeletionsForArchive(imported);
      if (mode === "replace") {
        for (const type of GIST_DELETION_TYPES) {
          const importedIds = new Set((imported[type] || []).map(item => item.id));
          recordGistDeletions(type, state[type].filter(item => !importedIds.has(item.id)));
        }
      }
    }
    if (mode === "replace") {
      state.characters = imported.characters;
      state.worlds = imported.worlds;
      state.relationships = imported.relationships;
      state.familyTrees = imported.familyTrees;
      inferTreeWorlds();
      state.loreFiles = imported.loreFiles;
      state.maps = imported.maps;
      state.selectedCharacterId = imported.selectedCharacterId || imported.characters[0]?.id || null;
      state.selectedMapId = imported.selectedMapId || imported.maps[0]?.id || null;
      state.selectedFamilyTreeId = imported.selectedFamilyTreeId || imported.familyTrees[0]?.id || null;
      state.selectedLoreFileId = imported.selectedLoreFileId || imported.loreFiles[0]?.id || null;
      state.selectedWorldId = imported.selectedWorldId || "all";
      state.view = ["maps", "familyTrees", "worldLore"].includes(imported.view) ? imported.view : "characters";
      state.githubOwner = imported.githubOwner || DEFAULT_GITHUB_OWNER;
      state.githubRepo = imported.githubRepo || DEFAULT_GITHUB_REPO;
    } else {
      mergeRwdArchive(imported, {
        preserveExisting: options.preserveExisting,
        replaceWorldFolders: options.replaceWorldFolders
      });
      state.selectedWorldId = "all";
    }
    applyLanguage();
    applyAppearance();
    for (const character of state.characters) {
      if (character.worldId && !worldById(character.worldId)) {
        state.worlds.push({ id: character.worldId, name: character.worldName || "Untitled world" });
      }
    }
    if (state.selectedWorldId !== "all" && !worldById(state.selectedWorldId)) state.selectedWorldId = "all";
    if (!state.familyTrees.some(tree => tree.id === state.selectedFamilyTreeId)) {
      state.selectedFamilyTreeId = state.familyTrees[0]?.id || null;
    }
    if (!visibleLoreFiles().some(file => file.id === state.selectedLoreFileId)) {
      state.selectedLoreFileId = visibleLoreFiles()[0]?.id || null;
    }
    if (!visibleCharacters().some(character => character.id === state.selectedCharacterId)) {
      state.selectedCharacterId = visibleCharacters()[0]?.id || null;
    }
    markGistDirty(options.updatedAt || new Date().toISOString());
    await persistState();
    familyTreeDrafts.clear();
    render();
    if (!options.silent) {
      showToast(mode === "replace" ? "Replaced browser data from the .rwd file." : "Merged .rwd data into this browser.");
    }
  }

  function mergeRwdArchive(imported, { preserveExisting = false, replaceWorldFolders = false } = {}) {
    const worldIdMap = new Map();
    const nameKey = value => String(value || "").normalize("NFKC").trim().replace(/\s+/g, " ").toLocaleLowerCase();
    for (const world of imported.worlds) {
      const existing = state.worlds.find(item => item.id === world.id) ||
        state.worlds.find(item => nameKey(item.name) === nameKey(world.name));
      if (existing) {
        if (!preserveExisting) {
          const existingFolders = existing.loreFolders || [];
          Object.assign(existing, world, { id: existing.id });
          if (world.loreFolders) {
            const folders = replaceWorldFolders
              ? world.loreFolders.map(folder => ({ ...folder }))
              : existingFolders.map(folder => ({ ...folder }));
            if (!replaceWorldFolders) {
              for (const folder of world.loreFolders) {
                const match = folders.find(item => item.id === folder.id);
                if (match) Object.assign(match, folder);
                else folders.push({ ...folder });
              }
            }
            existing.loreFolders = folders;
          }
        }
        worldIdMap.set(world.id, existing.id);
      } else {
        const added = { ...world };
        state.worlds.push(added);
        worldIdMap.set(world.id, added.id);
      }
    }

    const characterIdMap = new Map();
    for (const character of imported.characters) {
      const worldId = worldIdMap.get(character.worldId) || character.worldId || null;
      const existing = state.characters.find(item => item.id === character.id) ||
        state.characters.find(item =>
          nameKey(item.name) === nameKey(character.name) &&
          (item.worldId || null) === worldId
        );
      if (existing) {
        if (!preserveExisting) {
          Object.assign(existing, character, { id: existing.id, worldId });
          normalizeCharacterTextBoxes(existing);
        }
        characterIdMap.set(character.id, existing.id);
      } else {
        const added = { ...character, worldId };
        normalizeCharacterTextBoxes(added);
        state.characters.push(added);
        characterIdMap.set(character.id, added.id);
      }
    }

    for (const relationship of imported.relationships) {
      const incoming = {
        ...relationship,
        characterAId: characterIdMap.get(relationship.characterAId) || relationship.characterAId,
        characterBId: characterIdMap.get(relationship.characterBId) || relationship.characterBId,
        worldId: worldIdMap.get(relationship.worldId) || relationship.worldId || null
      };
      const endpoints = [incoming.characterAId, incoming.characterBId].sort().join(":");
      const existing = state.relationships.find(item => item.id === incoming.id) ||
        state.relationships.find(item =>
          [item.characterAId, item.characterBId].sort().join(":") === endpoints &&
          nameKey(item.name) === nameKey(incoming.name)
        );
      if (existing) {
        if (!preserveExisting) Object.assign(existing, incoming, { id: existing.id });
      } else {
        state.relationships.push(incoming);
      }
    }

    for (const map of imported.maps) {
      const incoming = {
        ...map,
        worldId: worldIdMap.get(map.worldId) || map.worldId || null,
        nodes: map.nodes.map(node => ({
          ...node,
          characterId: characterIdMap.get(node.characterId) || node.characterId
        }))
      };
      const existing = state.maps.find(item => item.id === incoming.id) ||
        state.maps.find(item =>
          nameKey(item.name) === nameKey(incoming.name) &&
          (item.worldId || null) === (incoming.worldId || null)
        );
      if (existing) {
        if (!preserveExisting) Object.assign(existing, incoming, { id: existing.id });
      } else {
        state.maps.push(incoming);
      }
    }

    for (const tree of imported.familyTrees) {
      const incoming = {
        ...tree,
        worldId: tree.worldId === undefined ? undefined : (worldIdMap.get(tree.worldId) || tree.worldId || null),
        nodes: tree.nodes.map(node => ({
          ...node,
          characterId: characterIdMap.get(node.characterId) || node.characterId
        }))
      };
      const existing = state.familyTrees.find(item => item.id === incoming.id) ||
        state.familyTrees.find(item => nameKey(item.name) === nameKey(incoming.name));
      if (existing) {
        if (!preserveExisting) Object.assign(existing, incoming, { id: existing.id });
      } else {
        state.familyTrees.push(incoming);
      }
    }
    inferTreeWorlds();
    const loreFileIdMap = new Map();
    for (const file of imported.loreFiles) {
      const incoming = {
        ...file,
        worldId: worldIdMap.get(file.worldId) || file.worldId || null,
        worldIds: loreWorldIds(file).map(id => worldIdMap.get(id) || id)
      };
      const existing = state.loreFiles.find(item => item.id === incoming.id) ||
        state.loreFiles.find(item =>
          nameKey(item.name) === nameKey(incoming.name) &&
          (item.worldId || null) === (incoming.worldId || null)
        );
      if (existing && preserveExisting) {
        loreFileIdMap.set(incoming.id, existing.id);
        continue;
      }
      const folderIds = { ...(existing?.folderIds || {}) };
      const importedWorldIds = incoming.worldIds;
      if (imported.partialWorldExport === true && existing) {
        incoming.worldIds = [...new Set([...loreWorldIds(existing), ...importedWorldIds])];
      }
      if (file.folderIds !== undefined) {
        for (const worldId of importedWorldIds) delete folderIds[worldId];
        for (const [worldId, folderId] of Object.entries(file.folderIds)) {
          Object.defineProperty(folderIds, worldIdMap.get(worldId) || worldId, {
            value: folderId, writable: true, enumerable: true, configurable: true
          });
        }
      }
      for (const worldId of Object.keys(folderIds)) {
        if (!incoming.worldIds.includes(worldId)) delete folderIds[worldId];
      }
      incoming.folderIds = folderIds;
      if (existing) {
        Object.assign(existing, incoming, { id: existing.id });
        loreFileIdMap.set(incoming.id, existing.id);
      } else {
        state.loreFiles.push(incoming);
        loreFileIdMap.set(incoming.id, incoming.id);
      }
    }
    if (!preserveExisting && imported.selectedFamilyTreeId) {
      const selected = imported.familyTrees.find(tree => tree.id === imported.selectedFamilyTreeId);
      const merged = selected && (state.familyTrees.find(tree => tree.id === selected.id) ||
        state.familyTrees.find(tree => nameKey(tree.name) === nameKey(selected.name)));
      if (merged) state.selectedFamilyTreeId = merged.id;
    }
    if (!preserveExisting && imported.selectedLoreFileId) {
      const selectedId = loreFileIdMap.get(imported.selectedLoreFileId) || imported.selectedLoreFileId;
      if (state.loreFiles.some(file => file.id === selectedId)) state.selectedLoreFileId = selectedId;
    }
  }

  function updateGitHubStatus() {
    const status = $("#github-status");
    status.classList.toggle("connected", Boolean(state.githubToken));
    status.lastChild.textContent = state.githubToken ? ` Connected to ${state.githubOwner}/${state.githubRepo}` : " GitHub not connected";
    $("#github-repo-link").href = `https://github.com/${encodeURIComponent(state.githubOwner)}/${encodeURIComponent(state.githubRepo)}`;
  }

  function encodedGitHubPath(path) {
    return path.split("/").map(encodeURIComponent).join("/");
  }

  function githubRepoSlug() {
    return `${state.githubOwner}/${state.githubRepo}`;
  }

  async function githubRequest(path, options = {}) {
    if (!state.githubToken) throw new Error("Connect to the private GitHub repository first.");
    const response = await fetch(`${GITHUB_API_ROOT}/repos/${encodeURIComponent(state.githubOwner)}/${encodeURIComponent(state.githubRepo)}${path}`, {
      ...options,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${state.githubToken}`,
        "X-GitHub-Api-Version": "2022-11-28",
        ...(options.headers || {})
      }
    });
    if (!response.ok) {
      const body = await response.text().catch(() => "");
      let detail = body;
      try { detail = JSON.parse(body).message || body; } catch {}
      const error = new Error(`GitHub request failed (${response.status}): ${detail || response.statusText}`);
      error.status = response.status;
      throw error;
    }
    return response;
  }

  async function githubJson(path, options) {
    const response = await githubRequest(path, options);
    if (response.status === 204) return null;
    return response.json();
  }

  async function gistRequest(path, token, options = {}) {
    if (!token) throw new Error(translateInterfaceText("GitHub Gist token is not connected."));
    const response = await fetch(`${GITHUB_API_ROOT}${path}`, {
      method: options.method || "GET",
      cache: "no-store",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        ...(options.body ? { "Content-Type": "application/json" } : {})
      },
      ...(options.body ? { body: JSON.stringify(options.body) } : {})
    });
    if (!response.ok) {
      const body = await response.text().catch(() => "");
      let detail = body;
      try { detail = JSON.parse(body).message || body; } catch {}
      const error = new Error(`GitHub Gist request failed (${response.status}): ${detail || response.statusText}`);
      error.status = response.status;
      throw error;
    }
    if (response.status === 204) return null;
    return response.json();
  }

  function isValidGistId(value) {
    return typeof value === "string" && /^[\da-f]{32}$/i.test(value);
  }

  function normalizeWorldShareCode(value) {
    const input = String(value || "").trim();
    if (isValidGistId(input)) return input.toLowerCase();
    try {
      const url = new URL(input);
      const id = url.pathname.split("/").filter(Boolean).pop();
      if (url.protocol === "https:" && url.hostname.toLowerCase() === "gist.github.com" && isValidGistId(id)) {
        return id.toLowerCase();
      }
    } catch {}
    throw new Error(translateInterfaceText("Enter a valid GitHub Gist code or URL."));
  }

  function worldShareUrl(gistId) {
    const url = new URL(window.location.href);
    url.searchParams.set("share", gistId);
    return url.href;
  }

  function sharedWorldPayload(worldId) {
    const world = state.worlds.find(item => item.id === worldId);
    if (!world) throw new Error(translateInterfaceText("Select a world to share"));
    const shareSafe = item => {
      const copy = { ...item };
      for (const key of ["githubRevision", "githubToken", "githubOwner", "githubRepo", "gistToken", "gistId", "worldShares"]) {
        delete copy[key];
      }
      if (copy.metadata && typeof copy.metadata === "object" && !Array.isArray(copy.metadata)) {
        copy.metadata = { ...copy.metadata };
        delete copy.metadata.versionHistory;
        if (!Object.keys(copy.metadata).length) delete copy.metadata;
      }
      if (Array.isArray(copy.resources)) copy.resources = copy.resources.map(shareSafe);
      return copy;
    };
    const characters = state.characters.filter(character => character.worldId === worldId).map(shareSafe);
    const characterIds = new Set(characters.map(character => character.id));
    const familyTrees = state.familyTrees.filter(tree => tree.worldId === worldId).map(tree => {
      const nodes = tree.nodes.filter(node => characterIds.has(node.characterId));
      const nodeIds = new Set(nodes.map(node => node.id));
      return {
        ...shareSafe(tree),
        nodes,
        links: tree.links.filter(link => nodeIds.has(link.ancestorId) && nodeIds.has(link.descendantId))
      };
    });
    const maps = state.maps.filter(map => map.worldId === worldId).map(map => {
      const originalNodeIds = new Set((map.nodes || []).map(node => node.id));
      const nodes = (map.nodes || []).filter(node => !node.characterId || characterIds.has(node.characterId));
      const nodeIds = new Set(nodes.map(node => node.id));
      const endpointKeys = ["from", "to", "source", "target", "fromId", "toId"];
      const links = (map.links || []).filter(link => endpointKeys
        .filter(key => typeof link[key] === "string" && originalNodeIds.has(link[key]))
        .every(key => nodeIds.has(link[key])));
      return { ...shareSafe(map), nodes, links };
    });
    const loreFiles = state.loreFiles
      .filter(file => loreWorldIds(file).includes(worldId))
      .map(file => ({
        ...shareSafe(file),
        worldId,
        worldIds: [worldId],
        folderIds: file.folderIds?.[worldId] ? { [worldId]: file.folderIds[worldId] } : {}
      }));
    const payload = {
      format: "reremi/rwd",
      version: 1,
      exportedAt: new Date().toISOString(),
      partialWorldExport: true,
      worldShare: { format: SHARED_WORLD_FORMAT, version: 1 },
      worlds: [shareSafe(world)],
      characters,
      relationships: state.relationships.filter(relationship =>
        characterIds.has(relationship.characterAId) && characterIds.has(relationship.characterBId)
      ).map(shareSafe),
      familyTrees,
      maps,
      loreFiles,
      selectedCharacterId: characters.some(character => character.id === state.selectedCharacterId)
        ? state.selectedCharacterId : characters[0]?.id || null,
      selectedMapId: maps.some(map => map.id === state.selectedMapId) ? state.selectedMapId : maps[0]?.id || null,
      selectedFamilyTreeId: familyTrees.some(tree => tree.id === state.selectedFamilyTreeId)
        ? state.selectedFamilyTreeId : familyTrees[0]?.id || null,
      selectedLoreFileId: loreFiles.some(file => file.id === state.selectedLoreFileId)
        ? state.selectedLoreFileId : loreFiles[0]?.id || null,
      selectedWorldId: worldId,
      view: "overview"
    };
    return payload;
  }

  async function readPublicWorldShare(gistId) {
    const response = await fetch(`${GITHUB_API_ROOT}/gists/${encodeURIComponent(gistId)}`, {
      credentials: "omit",
      cache: "no-store",
      headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }
    });
    if (!response.ok) {
      throw new Error(`${translateInterfaceText("Could not load the public world snapshot.")} (${response.status})`);
    }
    const gist = await response.json();
    if (gist.public !== true) throw new Error(translateInterfaceText("This code is not a public Reremi world share."));
    const file = gist.files?.[SHARED_WORLD_FILENAME];
    if (!file) throw new Error(translateInterfaceText("This code is not a public Reremi world share."));
    let content = file.content;
    if (file.truncated || typeof content !== "string") {
      let rawUrl;
      try { rawUrl = new URL(file.raw_url); } catch {}
      if (!rawUrl || rawUrl.protocol !== "https:" || rawUrl.hostname !== "gist.githubusercontent.com") {
        throw new Error(translateInterfaceText("Could not read the public world snapshot safely."));
      }
      const rawResponse = await fetch(rawUrl.href, { credentials: "omit", cache: "no-store" });
      if (!rawResponse.ok) {
        throw new Error(`${translateInterfaceText("Could not load the public world snapshot.")} (${rawResponse.status})`);
      }
      content = await rawResponse.text();
    }
    try {
      const value = JSON.parse(content);
      if (value.worldShare?.format !== SHARED_WORLD_FORMAT || value.worldShare.version !== 1) {
        throw new Error(translateInterfaceText("This code is not a public Reremi world share."));
      }
      const archive = validateRwdArchive(value);
      const worldId = archive.worlds[0]?.id;
      if (archive.worlds.length !== 1 || archive.characters.some(character => character.worldId !== worldId) ||
          archive.familyTrees.some(tree => tree.worldId !== worldId) || archive.maps.some(map => map.worldId !== worldId) ||
          archive.loreFiles.some(loreFile => loreWorldIds(loreFile).some(id => id !== worldId) ||
            !loreWorldIds(loreFile).includes(worldId))) {
        throw new Error(translateInterfaceText("This public share contains invalid world data."));
      }
      return archive;
    } catch (error) {
      if (error.message === translateInterfaceText("This code is not a public Reremi world share.") ||
          error.message === translateInterfaceText("This public share contains invalid world data.")) throw error;
      throw new Error(`${translateInterfaceText("This public share contains invalid world data.")} ${error.message}`);
    }
  }

  function gistWorkspaceFingerprint(payload) {
    const workspace = { ...payload };
    delete workspace.exportedAt;
    delete workspace.containsLegacyPreferences;
    const normalize = value => {
      if (Array.isArray(value)) return value.map(normalize);
      if (value && typeof value === "object") {
        return Object.keys(value).sort().reduce((result, key) => {
          result[key] = normalize(value[key]);
          return result;
        }, {});
      }
      return value;
    };
    return JSON.stringify(normalize(workspace));
  }

  async function readGistWorkspace(gist) {
    const file = gist?.files?.[GIST_BACKUP_FILENAME];
    if (!file) return null;
    let content = file.content;
    if (file.truncated || typeof content !== "string") {
      if (!file.raw_url) throw new Error(translateInterfaceText("The GitHub Gist backup is too large to read safely."));
      const response = await fetch(file.raw_url, { credentials: "omit" });
      if (!response.ok) {
        throw new Error(`${translateInterfaceText("The GitHub Gist backup could not be downloaded.")} (${response.status})`);
      }
      content = await response.text();
    }
    try {
      const value = JSON.parse(content);
      const archive = validateRwdArchive(value);
      if (Object.prototype.hasOwnProperty.call(value, "preferences")) {
        archive.containsLegacyPreferences = true;
      }
      return archive;
    } catch (error) {
      throw new Error(`${translateInterfaceText("The GitHub Gist does not contain valid RWD data.")} ${error.message}`);
    }
  }

  async function findWorkspaceGist(token) {
    let page = 1;
    let fallback = null;
    while (true) {
      const gists = await gistRequest(`/gists?per_page=100&page=${page}`, token);
      if (!Array.isArray(gists)) throw new Error("GitHub did not return a list of Gists.");
      const matching = gists.filter(gist => gist.files?.[GIST_BACKUP_FILENAME]);
      const workspaceGist = matching.find(gist => gist.description === GIST_BACKUP_DESCRIPTION);
      if (workspaceGist) return workspaceGist;
      if (!fallback) fallback = matching[0] || null;
      if (gists.length < 100) return fallback;
      page += 1;
    }
  }

  function workspaceHasContent(payload) {
    return ["worlds", "characters", "relationships", "maps", "familyTrees", "loreFiles"]
      .some(key => Array.isArray(payload[key]) && payload[key].length > 0);
  }

  function gistDeletionKey(type, id) {
    return JSON.stringify([type, id]);
  }

  function normalizeGistDeletions(value) {
    if (value === undefined) return [];
    if (!Array.isArray(value)) throw new Error("The GitHub Gist backup contains invalid deletion markers.");
    const deletions = new Map();
    for (const item of value) {
      if (!item || !GIST_DELETION_TYPES.has(item.type) || typeof item.id !== "string" || !item.id ||
          typeof item.deletedAt !== "string" || !Number.isFinite(Date.parse(item.deletedAt))) {
        throw new Error("The GitHub Gist backup contains an invalid deletion marker.");
      }
      const key = gistDeletionKey(item.type, item.id);
      const current = deletions.get(key);
      if (!current || Date.parse(item.deletedAt) > Date.parse(current.deletedAt)) {
        deletions.set(key, { type: item.type, id: item.id, deletedAt: new Date(item.deletedAt).toISOString() });
      }
    }
    return [...deletions.values()].sort((a, b) => a.type.localeCompare(b.type) || a.id.localeCompare(b.id));
  }

  function mergeGistDeletionLists(...lists) {
    return normalizeGistDeletions(lists.flatMap(list => Array.isArray(list) ? list : []));
  }

  function gistDeletionsNeedUpload(remoteDeletions) {
    const remoteByKey = new Map(normalizeGistDeletions(remoteDeletions)
      .map(item => [gistDeletionKey(item.type, item.id), item]));
    return state.gistDeletions.some(item => {
      const remote = remoteByKey.get(gistDeletionKey(item.type, item.id));
      return !remote || Date.parse(item.deletedAt) > Date.parse(remote.deletedAt);
    });
  }

  function gistPayload() {
    return { ...rwdPayload(), gistDeletions: normalizeGistDeletions(state.gistDeletions) };
  }

  function applyGistDeletionsToArchive(payload, deletions) {
    const deletionList = normalizeGistDeletions(deletions);
    const idsByType = new Map([...GIST_DELETION_TYPES].map(type => [
      type,
      new Set(deletionList.filter(item => item.type === type).map(item => item.id))
    ]));
    const deletedWorldIds = idsByType.get("worlds");
    const deletedCharacterIds = idsByType.get("characters");
    const result = {
      ...payload,
      gistDeletions: deletionList,
      worlds: (payload.worlds || []).filter(item => !deletedWorldIds.has(item.id)),
      characters: (payload.characters || []).filter(item => !deletedCharacterIds.has(item.id)),
      relationships: (payload.relationships || []).filter(item =>
        !idsByType.get("relationships").has(item.id) &&
        !deletedCharacterIds.has(item.characterAId) && !deletedCharacterIds.has(item.characterBId)
      ),
      familyTrees: (payload.familyTrees || []).filter(item => !idsByType.get("familyTrees").has(item.id)),
      loreFiles: (payload.loreFiles || []).filter(item => !idsByType.get("loreFiles").has(item.id)),
      maps: (payload.maps || []).filter(item => !idsByType.get("maps").has(item.id))
    };
    result.characters = result.characters.map(character => deletedWorldIds.has(character.worldId)
      ? { ...character, worldId: null, ...("worldName" in character ? { worldName: "" } : {}) }
      : character);
    result.familyTrees = result.familyTrees.map(tree => {
      const removedIds = new Set(tree.nodes.filter(node => deletedCharacterIds.has(node.characterId)).map(node => node.id));
      const links = tree.links.filter(link => !removedIds.has(link.ancestorId) && !removedIds.has(link.descendantId));
      return {
        ...tree,
        ...(deletedWorldIds.has(tree.worldId) ? { worldId: null } : {}),
        nodes: tree.nodes.filter(node => !removedIds.has(node.id)),
        links
      };
    });
    result.maps = result.maps.map(map => {
      const nodes = (map.nodes || []).filter(node => !deletedCharacterIds.has(node.characterId));
      const removedIds = new Set((map.nodes || []).filter(node => deletedCharacterIds.has(node.characterId)).map(node => node.id));
      const links = (map.links || []).filter(link =>
        ![link.from, link.to, link.source, link.target, link.fromId, link.toId]
          .some(endpoint => deletedCharacterIds.has(endpoint) || removedIds.has(endpoint))
      );
      return { ...map, ...(deletedWorldIds.has(map.worldId) ? { worldId: null } : {}), nodes, links };
    });
    result.relationships = result.relationships.map(item =>
      deletedWorldIds.has(item.worldId) ? { ...item, worldId: null } : item
    );
    result.loreFiles = result.loreFiles.map(file => {
      const worldIds = (Array.isArray(file.worldIds) ? file.worldIds : file.worldId ? [file.worldId] : [])
        .filter(id => !deletedWorldIds.has(id));
      if (worldIds.length === (file.worldIds || (file.worldId ? [file.worldId] : [])).length && !deletedWorldIds.has(file.worldId)) {
        return file;
      }
      const folderIds = Object.fromEntries(Object.entries(file.folderIds || {}).filter(([id]) => !deletedWorldIds.has(id)));
      return {
        ...file,
        worldIds,
        worldId: worldIds.includes(file.worldId) ? file.worldId : worldIds[0] || null,
        folderIds
      };
    });
    if (deletedWorldIds.has(result.selectedWorldId)) result.selectedWorldId = "all";
    if (deletedCharacterIds.has(result.selectedCharacterId)) result.selectedCharacterId = result.characters[0]?.id || null;
    if (idsByType.get("maps").has(result.selectedMapId)) result.selectedMapId = result.maps[0]?.id || null;
    if (idsByType.get("familyTrees").has(result.selectedFamilyTreeId)) result.selectedFamilyTreeId = result.familyTrees[0]?.id || null;
    if (idsByType.get("loreFiles").has(result.selectedLoreFileId)) result.selectedLoreFileId = result.loreFiles[0]?.id || null;
    return result;
  }

  function applyGistDeletionsToWorkspace(deletions) {
    const archive = applyGistDeletionsToArchive(rwdPayload(), deletions);
    for (const key of ["worlds", "characters", "relationships", "maps", "familyTrees", "loreFiles"]) {
      state[key] = archive[key];
    }
    state.selectedWorldId = archive.selectedWorldId;
    state.selectedCharacterId = archive.selectedCharacterId;
    state.selectedMapId = archive.selectedMapId;
    state.selectedFamilyTreeId = archive.selectedFamilyTreeId;
    state.selectedLoreFileId = archive.selectedLoreFileId;
  }

  function mergeGistDeletionHistory(remoteArchive) {
    const previousFingerprint = gistWorkspaceFingerprint(gistPayload());
    const previousWorkspaceFingerprint = gistWorkspaceFingerprint(rwdPayload());
    state.gistDeletions = mergeGistDeletionLists(state.gistDeletions, remoteArchive.gistDeletions);
    applyGistDeletionsToWorkspace(state.gistDeletions);
    const result = applyGistDeletionsToArchive(remoteArchive, state.gistDeletions);
    if (gistWorkspaceFingerprint(rwdPayload()) !== previousWorkspaceFingerprint) render();
    if (gistWorkspaceFingerprint(gistPayload()) !== previousFingerprint) {
      gistSyncRevision += 1;
      renderGistSyncButton();
    }
    return result;
  }

  async function downloadWorkspaceFromGist(token = state.gistToken) {
    if (!token || token !== state.gistToken || gistSyncPending) return false;
    if (gistDownloadPromise) return gistDownloadPromise;
    gistDownloadPending = true;
    renderGistSyncButton();
    gistDownloadPromise = (async () => {
      try {
        clearTimeout(persistTimer);
        persistTimer = null;
        await persistState();
        const initialLocalFingerprint = gistWorkspaceFingerprint(gistPayload());
        let gist = null;
        if (state.gistId) {
          try {
            gist = await gistRequest(`/gists/${encodeURIComponent(state.gistId)}`, token);
          } catch (error) {
            if (error.status !== 404) throw error;
            state.gistId = "";
          }
        }
        if (!gist) gist = await findWorkspaceGist(token);
        if (!gist || token !== state.gistToken) return false;
        if (gist.id && state.gistId !== gist.id) {
          state.gistId = gist.id;
          await persistState();
        }
        let remoteArchive = await readGistWorkspace(gist);
        if (!remoteArchive || token !== state.gistToken) return false;
        const localChangedDuringDownload = gistWorkspaceFingerprint(gistPayload()) !== initialLocalFingerprint;
        const remoteDeletions = remoteArchive.gistDeletions;
        remoteArchive = mergeGistDeletionHistory(remoteArchive);
        await persistState();
        const deletionsNeedUpload = gistDeletionsNeedUpload(remoteDeletions);

        const archiveTimestamp = Date.parse(remoteArchive.exportedAt || "");
        const remoteTimestamp = Number.isFinite(archiveTimestamp) ? archiveTimestamp : Date.parse(gist.updated_at || "");
        const localTimestamp = Date.parse(state.gistWorkspaceUpdatedAt || "");
        const currentPayload = gistPayload();
        const currentFingerprint = gistWorkspaceFingerprint(currentPayload);
        if (currentFingerprint === gistWorkspaceFingerprint(remoteArchive)) {
          if (remoteArchive.containsLegacyPreferences) gistSyncedRevision = -1;
          if (deletionsNeedUpload) {
            return true;
          }
          if (!Number.isFinite(localTimestamp) || (Number.isFinite(remoteTimestamp) && remoteTimestamp > localTimestamp)) {
            state.gistWorkspaceUpdatedAt = Number.isFinite(remoteTimestamp)
              ? new Date(remoteTimestamp).toISOString()
              : new Date().toISOString();
            await persistState();
          }
          if (!remoteArchive.containsLegacyPreferences) gistSyncedRevision = gistSyncRevision;
          showToast("GitHub Gist is up to date.");
          return true;
        }

        const localHasContent = workspaceHasContent(currentPayload);
        const effectiveLocalTimestamp = localChangedDuringDownload ? Date.now() : localTimestamp;
        const remoteIsNewer = Number.isFinite(remoteTimestamp) &&
          (!localHasContent || (Number.isFinite(effectiveLocalTimestamp) && remoteTimestamp > effectiveLocalTimestamp));
        const preserveExisting = !remoteIsNewer;
        const updatedAt = remoteIsNewer && Number.isFinite(remoteTimestamp)
          ? new Date(remoteTimestamp).toISOString()
          : new Date(Number.isFinite(effectiveLocalTimestamp) ? effectiveLocalTimestamp : Date.now()).toISOString();
        await applyRwdImport(remoteArchive, "merge", {
          preserveExisting,
          preservePreferences: preserveExisting,
          preserveGistDeletions: true,
          replaceWorldFolders: remoteIsNewer,
          updatedAt,
          silent: true
        });
        if (!remoteArchive.containsLegacyPreferences && !deletionsNeedUpload &&
            gistWorkspaceFingerprint(gistPayload()) === gistWorkspaceFingerprint(remoteArchive)) {
          gistSyncedRevision = gistSyncRevision;
        }
        if (remoteIsNewer) showToast("Downloaded and merged GitHub Gist data.");
        return true;
      } catch (error) {
        if (error.status === 401 && state.gistToken === token) {
          state.gistToken = "";
          gistSyncedRevision = -1;
          await persistState().catch(() => {});
          renderGistSyncButton();
        }
        showError(error);
        return false;
      } finally {
        gistDownloadPending = false;
        gistDownloadPromise = null;
        renderGistSyncButton();
      }
    })();
    return gistDownloadPromise;
  }

  function chooseGistSyncAction(hasRemoteArchive) {
    return new Promise(resolve => {
      const description = hasRemoteArchive
        ? "Choose whether to download the GitHub data or upload the browser workspace. Downloading merges GitHub data into this browser and does not change GitHub. Uploading updates the Gist with the browser workspace."
        : "No readable workspace backup was found in GitHub. You can upload the browser workspace to create or update its Gist, or cancel. GitHub will only be changed if you choose Upload browser data.";
      showModal(`
        <h2>Review GitHub Gist sync</h2>
        <p>${escapeHtml(translateInterfaceText(description))}</p>
        <div class="modal-actions import-actions">
          <button type="button" class="button button-secondary" id="cancel-gist-sync">Cancel</button>
          ${hasRemoteArchive ? `<button type="button" class="button button-secondary" id="download-github-gist">Download GitHub data</button>` : ""}
          <button type="button" class="button button-primary" id="keep-browser-gist">Upload browser data</button>
        </div>`);
      let answered = false;
      const finish = choice => {
        if (answered) return;
        answered = true;
        $("#modal").removeEventListener("close", onClose);
        closeModal();
        resolve(choice);
      };
      const onClose = () => {
        if (answered) return;
        answered = true;
        resolve(null);
      };
      $("#modal").addEventListener("close", onClose);
      $("#cancel-gist-sync").addEventListener("click", () => finish(null));
      $("#keep-browser-gist").addEventListener("click", () => finish("upload"));
      $("#download-github-gist")?.addEventListener("click", () => finish("download"));
    });
  }

  async function syncWorkspaceToGist() {
    if (readOnlyShareMode) return;
    if (!state.gistToken) {
      showToast("GitHub Gist token is not connected.", true);
      return;
    }
    if (gistSyncPending || gistDownloadPending) return;
    gistSyncPending = true;
    renderGistSyncButton();
    const token = state.gistToken;
    let uploadAuthorized = false;
    try {
      clearTimeout(persistTimer);
      persistTimer = null;
      await persistState();
      let existingGist = null;
      let remoteArchive = null;
      let remoteDeletions = null;
      let remoteDeletionUploadNeeded = false;
      if (!state.gistId) {
        existingGist = await findWorkspaceGist(token);
        if (existingGist?.id) {
          state.gistId = existingGist.id;
          await persistState();
        }
      }
      if (state.gistId) {
        try {
          existingGist = await gistRequest(`/gists/${encodeURIComponent(state.gistId)}`, token);
          remoteArchive = await readGistWorkspace(existingGist);
          remoteDeletions = remoteArchive?.gistDeletions || [];
          if (remoteArchive) {
            remoteArchive = mergeGistDeletionHistory(remoteArchive);
            remoteDeletionUploadNeeded = gistDeletionsNeedUpload(remoteDeletions);
            await persistState();
          }
        } catch (error) {
          if (error.status !== 404) throw error;
          state.gistId = "";
        }
      }
      let reviewAttempts = 0;
      while (true) {
        const remoteFingerprint = remoteArchive ? gistWorkspaceFingerprint(remoteArchive) : null;
        const uploadNeeded = !remoteArchive || remoteArchive.containsLegacyPreferences || remoteDeletionUploadNeeded ||
          gistWorkspaceFingerprint(gistPayload()) !== remoteFingerprint;
        if (uploadNeeded) {
          const choice = await chooseGistSyncAction(Boolean(remoteArchive));
          if (choice === "download") {
            await applyRwdImport(remoteArchive, "merge", {
              preserveGistDeletions: true,
              replaceWorldFolders: true,
              silent: true
            });
            showToast("Downloaded and merged GitHub Gist data.");
            return;
          }
          if (choice !== "upload") {
            showToast("Sync cancelled. No GitHub data was changed.");
            return;
          }
          uploadAuthorized = true;
        }
        const reviewedLocalFingerprint = gistWorkspaceFingerprint(gistPayload());
        const reviewedRemoteFingerprint = remoteArchive ? gistWorkspaceFingerprint(remoteArchive) : null;
        const reviewedRemoteDeletionsFingerprint = gistWorkspaceFingerprint({ gistDeletions: normalizeGistDeletions(remoteDeletions) });
        if (!state.gistId) break;
        try {
          existingGist = await gistRequest(`/gists/${encodeURIComponent(state.gistId)}`, token);
          remoteArchive = await readGistWorkspace(existingGist);
          remoteDeletions = remoteArchive?.gistDeletions || [];
          if (remoteArchive) {
            remoteArchive = mergeGistDeletionHistory(remoteArchive);
            remoteDeletionUploadNeeded = gistDeletionsNeedUpload(remoteDeletions);
            await persistState();
          }
        } catch (error) {
          if (error.status !== 404) throw error;
          state.gistId = "";
          existingGist = null;
          remoteArchive = null;
          break;
        }
        const latestRemoteFingerprint = remoteArchive ? gistWorkspaceFingerprint(remoteArchive) : null;
        const latestRemoteDeletionsFingerprint = gistWorkspaceFingerprint({ gistDeletions: normalizeGistDeletions(remoteDeletions) });
        if (latestRemoteFingerprint !== reviewedRemoteFingerprint ||
            latestRemoteDeletionsFingerprint !== reviewedRemoteDeletionsFingerprint ||
            gistWorkspaceFingerprint(gistPayload()) !== reviewedLocalFingerprint) {
          uploadAuthorized = false;
          reviewAttempts += 1;
          if (reviewAttempts >= 3) {
            throw new Error(translateInterfaceText("The GitHub Gist keeps changing. Sync again to review the latest backup."));
          }
          continue;
        }
        break;
      }
      const payload = gistPayload();
      const revision = gistSyncRevision;
      if (remoteArchive && !remoteArchive.containsLegacyPreferences && !remoteDeletionUploadNeeded &&
          gistWorkspaceFingerprint(payload) === gistWorkspaceFingerprint(remoteArchive)) {
        await persistState();
        const unchanged = state.gistToken === token && gistSyncRevision === revision;
        if (unchanged) gistSyncedRevision = revision;
        showToast(unchanged
          ? "Data synced to GitHub Gist."
          : "Sync finished, but changes were made while it was uploading. Sync again to include them.");
        return;
      }
      const content = JSON.stringify(payload, null, 2);
      const gistChanges = {
        description: GIST_BACKUP_DESCRIPTION,
        files: { [GIST_BACKUP_FILENAME]: { content } }
      };
      if (!uploadAuthorized) throw new Error(translateInterfaceText("Upload was not authorized; GitHub was not changed."));
      uploadAuthorized = false;
      let gist = null;
      if (state.gistId) {
        try {
          gist = await gistRequest(`/gists/${encodeURIComponent(state.gistId)}`, token, {
            method: "PATCH",
            body: gistChanges
          });
        } catch (error) {
          if (error.status !== 404) throw error;
          state.gistId = "";
        }
      }
      if (!gist) {
        gist = await gistRequest("/gists", token, {
          method: "POST",
          body: { ...gistChanges, public: false }
        });
      }
      if (!gist || typeof gist.id !== "string") throw new Error("GitHub did not return the Gist ID.");
      state.gistId = gist.id;
      await persistState();
      const unchanged = state.gistToken === token && gistSyncRevision === revision;
      if (unchanged) gistSyncedRevision = revision;
      showToast(unchanged
        ? "Data synced to GitHub Gist."
        : "Sync finished, but changes were made while it was uploading. Sync again to include them.");
    } catch (error) {
      if (error.status === 401) {
        state.gistToken = "";
        gistSyncedRevision = -1;
        await persistState().catch(() => {});
        renderGistSyncButton();
      }
      showError(error);
    } finally {
      gistSyncPending = false;
      renderGistSyncButton();
    }
  }

  async function getGitHubItem(path) {
    try {
      return await githubJson(`/contents/${encodedGitHubPath(path)}`);
    } catch (error) {
      if (error.status === 404) return null;
      throw error;
    }
  }

  async function listGitHubDirectories(path) {
    const contents = await getGitHubItem(path);
    if (!contents) return [];
    if (!Array.isArray(contents)) throw new Error(`Expected a directory at ${path} in the private repository.`);
    return contents.filter(item => item.type === "dir");
  }

  function base64ToBlob(content, mimeType = "application/octet-stream") {
    const binary = atob(content.replace(/\s/g, ""));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], { type: mimeType });
  }

  async function readGitHubFile(path, item, mimeType = "application/octet-stream") {
    if (!item || item.type !== "file") throw new Error(`Missing file in the private repository: ${path}`);
    if (item.encoding === "base64" && item.content) return base64ToBlob(item.content, mimeType);
    const response = await githubRequest(`/contents/${encodedGitHubPath(path)}`, {
      headers: { Accept: "application/vnd.github.raw+json" }
    });
    return new Blob([await response.arrayBuffer()], { type: mimeType });
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error || new Error("Could not read a file from GitHub."));
      reader.readAsDataURL(blob);
    });
  }

  async function blobToBase64(blob) {
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let binary = "";
    for (let offset = 0; offset < bytes.length; offset += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
    }
    return btoa(binary);
  }

  async function putGitHubFile(path, blob, existing) {
    if (blob.size > 100 * 1024 * 1024) throw new Error(`${path} is larger than GitHub’s 100 MB file limit.`);
    const payload = {
      message: `Update ${path} from Character Studio`,
      content: await blobToBase64(blob),
      ...(existing ? { sha: existing.sha } : {})
    };
    const result = await githubJson(`/contents/${encodedGitHubPath(path)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!result?.content?.sha) throw new Error(`GitHub did not return a version for ${path}.`);
    return result.content;
  }

  async function deleteGitHubFile(path, existing) {
    await githubJson(`/contents/${encodedGitHubPath(path)}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `Remove ${path} from Character Studio`,
        sha: existing.sha
      })
    });
  }

  async function inspectGitHubFiles(desiredFiles, baseline) {
    const desiredByPath = new Map(desiredFiles.map(file => [file.path, file]));
    const paths = new Set([...desiredByPath.keys(), ...Object.keys(baseline?.files || {})]);
    const currentFiles = new Map();
    const conflicts = [];
    for (const path of paths) {
      const current = await getGitHubItem(path);
      const saved = baseline?.files?.[path] || null;
      currentFiles.set(path, current);
      if (saved && !current) {
        conflicts.push(`${path} was deleted from GitHub since the last save.`);
      } else if (saved && (current.type !== "file" || current.sha !== saved.sha)) {
        conflicts.push(`${path} has changed in GitHub since the last load or save.`);
      } else if (!saved && current) {
        conflicts.push(`${path} already exists in GitHub, but this browser has no loaded version to compare.`);
      }
    }
    return { currentFiles, conflicts, desiredByPath };
  }

  function confirmGitHubOverride(conflicts) {
    return new Promise(resolve => {
      showModal(`
        <h2>GitHub version changed</h2>
        <p>These files differ from the versions loaded or last saved by this browser:</p>
        <ul class="setup-steps">${conflicts.map(conflict => `<li>${escapeHtml(conflict)}</li>`).join("")}</ul>
        <p>Overriding replaces the changed files in the private repository with this browser’s version. Cancel to leave GitHub unchanged.</p>
        <div class="modal-actions">
          <button type="button" class="button button-secondary" id="cancel-github-overwrite">Cancel</button>
          <button type="button" class="button button-primary" id="confirm-github-overwrite">Override &amp; save</button>
        </div>`);
      let answered = false;
      const finish = approved => {
        if (answered) return;
        answered = true;
        $("#modal").removeEventListener("close", onClose);
        closeModal();
        resolve(approved);
      };
      const onClose = () => finish(false);
      $("#modal").addEventListener("close", onClose);
      $("#cancel-github-overwrite").addEventListener("click", () => finish(false));
      $("#confirm-github-overwrite").addEventListener("click", () => finish(true));
    });
  }

  function confirmLoadFromGitHub() {
    return new Promise(resolve => {
      showModal(`
        <h2>Load private repository data?</h2>
        <p>This will replace the characters and maps currently stored in this browser with the versions in ${escapeHtml(githubRepoSlug())}.</p>
        <div class="modal-actions">
          <button type="button" class="button button-secondary" id="keep-local-data">Keep this browser’s data</button>
          <button type="button" class="button button-primary" id="replace-local-data">Load from GitHub</button>
        </div>`);
      let answered = false;
      const finish = approved => {
        if (answered) return;
        answered = true;
        $("#modal").removeEventListener("close", onClose);
        closeModal();
        resolve(approved);
      };
      const onClose = () => finish(false);
      $("#modal").addEventListener("close", onClose);
      $("#keep-local-data").addEventListener("click", () => finish(false));
      $("#replace-local-data").addEventListener("click", () => finish(true));
    });
  }

  async function loadGitHubWorkspace() {
    const characters = [];
    const maps = [];
    const worlds = [];
    const characterDirectories = await listGitHubDirectories(`${GITHUB_DATA_ROOT}/characters`);
    for (const directory of characterDirectories) {
      const manifestPath = `${directory.path}/character.json`;
      const manifestFile = await getGitHubItem(manifestPath);
      if (!manifestFile) continue;
      const manifestBlob = await readGitHubFile(manifestPath, manifestFile, "application/json");
      const manifest = JSON.parse(await manifestBlob.text());
      const revisions = { [manifestPath]: { sha: manifestFile.sha } };
      let photoDataUrl = "";
      let photoName = "";
      const resources = [];
      for (const asset of manifest.assets || []) {
        if (!asset.storedAs) continue;
        const assetPath = `${directory.path}/${asset.storedAs}`;
        const item = await getGitHubItem(assetPath);
        const blob = await readGitHubFile(assetPath, item, asset.mimeType);
        revisions[assetPath] = { sha: item.sha };
        if (asset.type === "portrait") {
          photoDataUrl = await blobToDataUrl(blob);
          photoName = asset.name || asset.storedAs;
        } else {
          const parsedId = asset.storedAs.match(/^resource-([0-9a-f-]{36})-/i)?.[1];
          resources.push({
            id: asset.id || parsedId || uid(),
            name: asset.name || asset.storedAs,
            description: asset.description || "",
            type: asset.mimeType || blob.type || "application/octet-stream",
            size: asset.size || blob.size,
            dataUrl: await blobToDataUrl(blob)
          });
        }
      }
      const worldName = typeof manifest.worldName === "string" ? manifest.worldName.trim() : "";
      const worldId = typeof manifest.worldId === "string" && manifest.worldId ? manifest.worldId : (worldName ? `legacy-${worldName.toLowerCase()}` : null);
      if (worldId && worldName && !worlds.some(world => world.id === worldId)) {
        worlds.push({ id: worldId, name: worldName });
      }
      const character = {
        id: manifest.id || uid(),
        name: manifest.name || directory.name.replace(/_/g, " "),
        worldId,
        text: manifest.text || "",
        textBoxes: manifest.textBoxes,
        info: manifest.info,
        photoDataUrl,
        photoName,
        resources,
        createdAt: manifest.createdAt || new Date().toISOString(),
        updatedAt: manifest.updatedAt || new Date().toISOString(),
        githubRevision: { repo: githubRepoSlug(), folderName: directory.name, files: revisions }
      };
      normalizeCharacterTextBoxes(character);
      characters.push(character);
    }

    const mapDirectories = await listGitHubDirectories(`${GITHUB_DATA_ROOT}/maps`);
    for (const directory of mapDirectories) {
      const mapPath = `${directory.path}/map.json`;
      const mapFile = await getGitHubItem(mapPath);
      if (!mapFile) continue;
      const mapBlob = await readGitHubFile(mapPath, mapFile, "application/json");
      const manifest = JSON.parse(await mapBlob.text());
      maps.push({
        id: manifest.id || uid(),
        name: manifest.name || directory.name.replace(/_/g, " "),
        nodes: Array.isArray(manifest.nodes) ? manifest.nodes : [],
        links: Array.isArray(manifest.links) ? manifest.links : [],
        createdAt: manifest.createdAt || new Date().toISOString(),
        updatedAt: manifest.updatedAt || new Date().toISOString(),
        githubRevision: { repo: githubRepoSlug(), folderName: directory.name, files: { [mapPath]: { sha: mapFile.sha } } }
      });
    }
    return { characters, maps, worlds };
  }

  function showGitHubSetup() {
    showModal(`
      <h2>Connect private GitHub repo</h2>
      <p>Character files and maps are stored under <code>data/</code> in your private repository. The GitHub token is used only to access that repository.</p>
      <ol class="setup-steps">
        <li>Create a fine-grained token in <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noreferrer">GitHub settings</a>, limited to this repository with <strong>Contents: read and write</strong>.</li>
        <li>Enter the repository owner, name, and token below. The token stays in memory in this tab and is never saved to the repo or browser storage.</li>
        <li>Connect to load the existing private data into this browser.</li>
      </ol>
      <div class="field"><label for="github-owner">Repository owner</label><input id="github-owner" class="text-input" autocomplete="off" value="${escapeHtml(state.githubOwner)}"></div>
      <div class="field"><label for="github-repo">Repository name</label><input id="github-repo" class="text-input" autocomplete="off" value="${escapeHtml(state.githubRepo)}"></div>
      <div class="field"><label for="github-token">Fine-grained personal access token</label><input id="github-token" class="text-input" type="password" autocomplete="new-password" placeholder="github_pat_…"></div>
      <p>For safety, reconnect and enter the token again after a page reload. Do not paste it into the repository or a public issue.</p>
      <div class="modal-actions">
        <button type="button" class="button button-secondary" data-dismiss>Cancel</button>
        <button type="button" class="button button-primary" id="connect-github">Connect &amp; load</button>
      </div>`);
    $("#connect-github").addEventListener("click", async event => {
      const owner = $("#github-owner").value.trim();
      const repo = $("#github-repo").value.trim();
      const token = $("#github-token").value.trim();
      if (!/^[A-Za-z0-9_.-]+$/.test(owner) || !/^[A-Za-z0-9_.-]+$/.test(repo)) {
        showToast("Enter a valid GitHub owner and repository name.", true);
        return;
      }
      if (!token) {
        showToast("Enter a fine-grained GitHub token with Contents read/write permission.", true);
        return;
      }
      state.githubOwner = owner;
      state.githubRepo = repo;
      state.githubToken = token;
      event.currentTarget.disabled = true;
      event.currentTarget.textContent = "Connecting…";
      try {
        await githubJson("");
        const remote = await loadGitHubWorkspace();
        const hasRemoteData = remote.characters.length > 0 || remote.maps.length > 0 || remote.worlds.length > 0;
        const hasLocalData = state.characters.length > 0 || state.maps.length > 0 || state.worlds.length > 0;
        const replaceLocal = hasRemoteData && (!hasLocalData || await confirmLoadFromGitHub());
        if (replaceLocal) {
          state.characters = remote.characters;
          state.maps = remote.maps;
          state.worlds = remote.worlds;
          state.selectedCharacterId = remote.characters[0]?.id || null;
          state.selectedMapId = remote.maps[0]?.id || null;
          state.selectedWorldId = "all";
        }
        await persistState();
        if (replaceLocal) markGistDirty();
        closeModal();
        updateGitHubStatus();
        render();
        showToast(replaceLocal ? "Connected and loaded private data from GitHub." : "Connected to the private repository.");
      } catch (error) {
        state.githubToken = "";
        updateGitHubStatus();
        showError(error);
      }
    });
  }

  function safeGitHubFolderName(value) {
    const result = value.trim().replace(/\s+/g, "_").replace(/[\\/]/g, "_");
    if (!result || result === "." || result === "..") throw new Error("Enter a name before saving to GitHub.");
    return result;
  }

  async function saveCharacterToGitHub(character) {
    if (state.savePending) return;
    normalizeCharacterTextBoxes(character);
    if (!validateCharacterDescription(character)) return;
    if (!state.githubToken) {
      showGitHubSetup();
      return;
    }
    state.savePending = true;
    const buttons = $$("#save-character, #save-character-bottom");
    buttons.forEach(button => { button.disabled = true; button.textContent = "Saving…"; });
    try {
      const folderName = safeGitHubFolderName(character.name || "");
      const repo = githubRepoSlug();
      const previousRevision = character.githubRevision?.repo === repo && character.githubRevision.folderName === folderName
        ? character.githubRevision : null;
      const assets = [];
      const files = [];
      if (character.photoDataUrl) {
        const extension = (character.photoName || "").split(".").pop().replace(/[^a-zA-Z0-9]/g, "").slice(0, 8);
        const fileName = `portrait-${character.id}${extension ? `.${extension}` : ""}`;
        const blob = dataUrlToBlob(character.photoDataUrl);
        const mimeType = blob.type || "image/jpeg";
        const path = `${GITHUB_DATA_ROOT}/characters/${folderName}/${fileName}`;
        files.push({ path, blob });
        assets.push({ type: "portrait", name: character.photoName || fileName, storedAs: fileName, mimeType });
      }
      for (const resource of character.resources) {
        const cleanName = resource.name.replace(/[\\/]/g, "_") || "resource";
        const fileName = `resource-${resource.id}-${cleanName.slice(0, 180)}`;
        const path = `${GITHUB_DATA_ROOT}/characters/${folderName}/${fileName}`;
        files.push({ path, blob: dataUrlToBlob(resource.dataUrl) });
        assets.push({
          id: resource.id,
          type: "resource",
          name: resource.name,
          description: resource.description || "",
          storedAs: fileName,
          mimeType: resource.type || "application/octet-stream",
          size: resource.size || 0
        });
      }
      const manifest = {
        format: "character-studio/v1",
        id: character.id,
        name: character.name,
        worldId: character.worldId || null,
        worldName: worldById(character.worldId)?.name || "",
        text: character.text,
        textBoxes: character.textBoxes,
        info: character.info,
        createdAt: character.createdAt,
        updatedAt: new Date().toISOString(),
        assets
      };
      const manifestPath = `${GITHUB_DATA_ROOT}/characters/${folderName}/character.json`;
      files.push({ path: manifestPath, blob: new Blob([JSON.stringify(manifest, null, 2)], { type: "application/json" }) });
      const inspection = await inspectGitHubFiles(files, previousRevision);
      if (inspection.conflicts.length && !await confirmGitHubOverride(inspection.conflicts)) {
        showToast("Save cancelled. No GitHub changes were made.");
        return;
      }

      const savedFiles = {};
      for (const file of files) {
        const result = await putGitHubFile(file.path, file.blob, inspection.currentFiles.get(file.path));
        savedFiles[file.path] = { sha: result.sha };
      }
      if (previousRevision) {
        for (const path of Object.keys(previousRevision.files || {})) {
          if (!inspection.desiredByPath.has(path)) {
            const existing = inspection.currentFiles.get(path);
            if (existing?.type === "file") await deleteGitHubFile(path, existing);
          }
        }
      }
      character.updatedAt = manifest.updatedAt;
      character.githubRevision = { repo, folderName, files: savedFiles };
      await persistState();
      showToast(`Saved ${character.name} to private GitHub repo ${repo}.`, false, 5000);
    } catch (error) {
      showError(error);
    } finally {
      state.savePending = false;
      renderCharacterDetail();
    }
  }

  async function saveMapToGitHub(map) {
    if (state.savePending) return;
    if (!state.githubToken) {
      showGitHubSetup();
      return;
    }
    state.savePending = true;
    const button = $("#save-map");
    if (button) { button.disabled = true; button.textContent = "Saving…"; }
    try {
      const folderName = safeGitHubFolderName(map.name || "");
      const repo = githubRepoSlug();
      const previousRevision = map.githubRevision?.repo === repo && map.githubRevision.folderName === folderName
        ? map.githubRevision : null;
      const manifest = {
        format: "character-studio/map-v1",
        id: map.id,
        name: map.name,
        worldId: map.worldId || null,
        viewport: normalizeMapViewport(map),
        createdAt: map.createdAt,
        updatedAt: new Date().toISOString(),
        nodes: map.nodes.map(node => ({
          id: node.id,
          characterId: node.characterId,
          characterName: characterById(node.characterId)?.name || "",
          x: node.x,
          y: node.y,
          note: node.note || ""
        })),
        links: map.links
      };
      const path = `${GITHUB_DATA_ROOT}/maps/${folderName}/map.json`;
      const files = [{ path, blob: new Blob([JSON.stringify(manifest, null, 2)], { type: "application/json" }) }];
      const inspection = await inspectGitHubFiles(files, previousRevision);
      if (inspection.conflicts.length && !await confirmGitHubOverride(inspection.conflicts)) {
        showToast("Save cancelled. No GitHub changes were made.");
        return;
      }
      const result = await putGitHubFile(path, files[0].blob, inspection.currentFiles.get(path));
      map.updatedAt = manifest.updatedAt;
      map.githubRevision = { repo, folderName, files: { [path]: { sha: result.sha } } };
      await persistState();
      showToast(`Saved map to private GitHub repo ${repo}/data/maps/${folderName}.`, false, 5000);
    } catch (error) {
      showError(error);
    } finally {
      state.savePending = false;
      renderRelationships();
    }
  }

  function showKeyboardShortcuts() {
    const shortcuts = [
      ["Ctrl/⌘ + K", "Search workspace"],
      ["N", "Create..."],
      ["C", "Create in the current view"],
      ["Shift + N", "Create a world"],
      ["H", "Go to Overview"],
      ["S", "Open Settings"],
      ["W", "Focus world selector"],
      ["I", "Open world information"],
      ["J / K", "Move through the current list"],
      ["F", "Open character filters"],
      ["Shift + F", "Clear character filters"],
      ["Delete / Backspace", "Delete the selected item"],
      ["Shift + X", "Export database"],
      ["Shift + Y", "Review GitHub sync choices"],
      ["Shift + S", "Open world sharing"],
      ["?", "Show keyboard shortcuts"],
      ["1", "Overview"],
      ["2", "Characters"],
      ["3", "Relationships"],
      ["4", "Family tree"],
      ["5", "Worldbase"]
    ];
    showModal(`
      <h2>Keyboard shortcuts</h2>
      <div class="keyboard-shortcut-list" role="list">
        ${shortcuts.map(([key, label]) => `<div class="keyboard-shortcut-row" role="listitem"><kbd>${escapeHtml(key)}</kbd><span>${escapeHtml(translateInterfaceText(label))}</span></div>`).join("")}
      </div>`);
  }

  function moveKeyboardSelection(direction) {
    let items;
    let selectedId;
    if (state.view === "characters") {
      items = filteredVisibleCharacters();
      selectedId = state.selectedCharacterId;
    } else if (state.view === "familyTrees") {
      items = visibleFamilyTrees();
      selectedId = state.selectedFamilyTreeId;
    } else if (state.view === "worldLore") {
      items = visibleLoreFiles();
      selectedId = state.selectedLoreFileId;
    } else {
      return false;
    }
    if (!items.length) return false;
    const currentIndex = items.findIndex(item => item.id === selectedId);
    const nextItem = items[currentIndex < 0 ? 0 : (currentIndex + direction + items.length) % items.length];
    if (state.view === "characters") state.selectedCharacterId = nextItem.id;
    else if (state.view === "familyTrees") state.selectedFamilyTreeId = nextItem.id;
    else state.selectedLoreFileId = nextItem.id;
    if (nextItem.id !== selectedId) {
      schedulePersist();
      render();
      const list = state.view === "characters" ? $("#character-list")
        : state.view === "familyTrees" ? $("#family-tree-list") : $("#lore-file-list");
      const attribute = state.view === "characters" ? "data-character-id"
        : state.view === "familyTrees" ? "data-family-tree" : "data-lore-file";
      $(`[${attribute}="${CSS.escape(nextItem.id)}"]`, list)?.scrollIntoView({ block: "nearest" });
    }
    return true;
  }

  function createInCurrentView() {
    if (readOnlyShareMode) return false;
    if (state.view === "characters") $("#add-character").click();
    else if (state.view === "maps") showAddRelationship();
    else if (state.view === "familyTrees") $("#add-family-tree").click();
    else if (state.view === "worldLore") $("#add-lore-file").click();
    else return false;
    return true;
  }

  function deleteKeyboardSelection() {
    if (readOnlyShareMode) return false;
    if (state.view === "characters" && characterById(state.selectedCharacterId)) {
      void deleteCharacter(state.selectedCharacterId);
    } else if (state.view === "familyTrees" && state.familyTrees.some(tree => tree.id === state.selectedFamilyTreeId)) {
      void deleteFamilyTree(state.selectedFamilyTreeId);
    } else if (state.view === "worldLore" && state.loreFiles.some(file => file.id === state.selectedLoreFileId)) {
      void deleteLoreFile(state.selectedLoreFileId);
    } else if (state.view === "overview" && worldById(state.selectedWorldId)) {
      showRemoveWorld();
    } else {
      return false;
    }
    return true;
  }

  function handleKeyboardShortcuts(event) {
    if (event.key === "Escape" && $("#modal").open) {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.defaultPrevented || event.altKey || $("#modal").open) return;
    const key = event.key.toLowerCase();
    if (event.ctrlKey || event.metaKey) {
      if (event.shiftKey || key !== "k") return;
      event.preventDefault();
      showGlobalSearch();
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    const listItem = target?.closest("[data-family-tree], [data-lore-file]");
    const listSelectionFocus = ["j", "k", "delete", "backspace"].includes(key) && listItem && (
      (state.view === "familyTrees" && listItem.matches("[data-family-tree]")) ||
      (state.view === "worldLore" && listItem.matches("[data-lore-file]"))
    );
    if (target?.closest("input, textarea, select, button, a, [contenteditable], [role='textbox'], [tabindex]") && !listSelectionFocus) return;
    if (event.shiftKey) {
      if (key === "?") {
        event.preventDefault();
        showKeyboardShortcuts();
      } else if (key === "f" && state.view === "characters" && !readOnlyShareMode) {
        event.preventDefault();
        state.characterTagFilters = [];
        renderCharacterCards();
      } else if (key === "n" && !readOnlyShareMode) {
        event.preventDefault();
        addWorld();
      } else if (key === "x" && !readOnlyShareMode) {
        event.preventDefault();
        showRwdExportDialog();
      } else if (key === "y" && !readOnlyShareMode) {
        event.preventDefault();
        if (state.gistToken) $("#gist-sync-button").click();
        else showToast("GitHub Gist token is not connected.", true);
      } else if (key === "s") {
        event.preventDefault();
        showWorldSharingDialog();
      }
      return;
    }
    if (key === "?") {
      event.preventDefault();
      showKeyboardShortcuts();
      return;
    }
    if (key === "/") {
      event.preventDefault();
      showGlobalSearch();
      return;
    }
    if (key === "n") {
      if (readOnlyShareMode) return;
      event.preventDefault();
      showOverviewCreateMenu();
      return;
    }
    if (key === "c") {
      if (!createInCurrentView()) return;
      event.preventDefault();
      return;
    }
    if (key === "i") {
      if (readOnlyShareMode) return;
      event.preventDefault();
      showWorldInfo();
      return;
    }
    if (key === "j" || key === "k") {
      if (moveKeyboardSelection(key === "j" ? 1 : -1)) event.preventDefault();
      return;
    }
    if (key === "f" && state.view === "characters" && !readOnlyShareMode) {
      event.preventDefault();
      showCharacterTagFilter();
      return;
    }
    if (key === "delete" || key === "backspace") {
      if (deleteKeyboardSelection()) event.preventDefault();
      return;
    }
    if (key === "s" && !readOnlyShareMode) {
      event.preventDefault();
      $("#open-settings").click();
      return;
    }
    if (key === "w" && !readOnlyShareMode) {
      event.preventDefault();
      $("#world-filter").focus();
      return;
    }
    const view = ({
      "1": "overview",
      "2": "characters",
      "3": "maps",
      "4": "familyTrees",
      "5": "worldLore",
      h: "overview"
    })[key];
    if (!view) return;
    event.preventDefault();
    state.view = view;
    render();
  }

  function attachEvents() {
    $("#open-overview").addEventListener("click", () => { state.view = "overview"; render(); });
    $("#overview-view").addEventListener("click", event => {
      const createButton = event.target.closest("[data-overview-create]");
      if (createButton) {
        showOverviewCreateMenu();
        return;
      }
      const worldLink = event.target.closest("[data-overview-world]");
      if (worldLink) {
        openOverviewWorldContent(worldLink.dataset.overviewWorld, worldLink.dataset.overviewView);
        return;
      }
      const incompleteProfile = event.target.closest("[data-overview-incomplete]");
      if (incompleteProfile) {
        openIncompleteCharacter(incompleteProfile.dataset.overviewIncomplete);
        return;
      }
      const recentItem = event.target.closest("[data-overview-recent]");
      if (recentItem) openOverviewRecentItem(recentItem.dataset.overviewRecent, recentItem.dataset.overviewId);
    });
    $("#open-global-search").addEventListener("click", showGlobalSearch);
    $("#characters-tab").addEventListener("click", () => { state.view = "characters"; render(); });
    $("#maps-tab").addEventListener("click", () => { state.view = "maps"; render(); });
    $("#family-trees-tab").addEventListener("click", () => { state.view = "familyTrees"; render(); });
    $("#world-lore-tab").addEventListener("click", () => { state.view = "worldLore"; render(); });
    $("#add-character").addEventListener("click", addCharacter);
    $("#filter-character-tags").addEventListener("click", showCharacterTagFilter);
    $("#add-family-tree").addEventListener("click", addFamilyTree);
    $("#add-lore-file").addEventListener("click", () => addLoreFile());
    $("#add-lore-folder").addEventListener("click", () => showLoreFolderDialog());
    $("#lore-markup-help").addEventListener("click", showLoreMarkupLegend);
    $("#open-settings").addEventListener("click", showSettings);
    $("#open-shared-world").addEventListener("click", showWorldSharingDialog);
    $("#exit-shared-world").addEventListener("click", exitSharedWorld);
    $("#open-world-info").addEventListener("click", showWorldInfo);
    $("#gist-sync-button").addEventListener("click", event => {
      event.preventDefault();
      void syncWorkspaceToGist();
    });
    $("#import-rwd-file").addEventListener("change", async event => {
      const file = event.target.files?.[0];
      event.target.value = "";
      if (!file) return;
      try {
        await handleRwdFile(file);
      } catch (error) {
        showError(error);
      }
    });
    $("#world-filter").addEventListener("change", event => {
      const value = event.target.value;
      if (value === "__add_new_world__") {
        event.target.value = state.selectedWorldId;
        addWorld();
        return;
      }
      state.selectedWorldId = value;
      if (!filteredVisibleCharacters().some(character => character.id === state.selectedCharacterId)) {
        state.selectedCharacterId = filteredVisibleCharacters()[0]?.id || null;
      }
      schedulePersist();
      render();
    });
    $("#modal").addEventListener("click", event => {
      if (event.target === $("#modal")) closeModal();
    });
    $("#modal").addEventListener("close", () => {
      if (!$("#modal").open) document.body.append($("#toast-region"));
    });
    window.addEventListener("keydown", handleKeyboardShortcuts);
    window.addEventListener("resize", fitRelationshipChart);
  }

  async function init() {
    attachEvents();
    observeLanguageChanges();
    applyAppearance();
    const sharedCode = new URLSearchParams(window.location.search).get("share");
    if (sharedCode !== null) {
      readOnlyShareMode = true;
      applyReadOnlyPresentation();
      $("#browser-save-status").hidden = true;
      try {
        const gistId = normalizeWorldShareCode(sharedCode);
        const archive = await readPublicWorldShare(gistId);
        applySharedWorldArchive(archive);
        render();
      } catch (error) {
        render();
        showToast(error.message, true);
      }
      showReleaseNotesIfNeeded();
      return;
    }
    try {
      db = await openDatabase();
      const stored = await readStoredState();
      setBrowserSaveStatus(stored ? "Saved in browser" : "Auto-save on", Boolean(stored));
      if (stored) {
        state.characters = Array.isArray(stored.characters) ? stored.characters : [];
        state.maps = Array.isArray(stored.maps) ? stored.maps : [];
        state.relationships = normalizeRelationships(
          Array.isArray(stored.relationships) ? stored.relationships : migrateLegacyRelationships(state.maps)
        );
        state.familyTrees = Array.isArray(stored.familyTrees) ? stored.familyTrees : [];
        state.loreFiles = Array.isArray(stored.loreFiles) ? stored.loreFiles : [];
        inferTreeWorlds();
        state.worlds = Array.isArray(stored.worlds)
          ? stored.worlds.filter(world => world && typeof world.id === "string" && typeof world.name === "string")
          : [];
        state.selectedCharacterId = stored.selectedCharacterId;
        state.selectedMapId = stored.selectedMapId;
        state.selectedFamilyTreeId = stored.selectedFamilyTreeId || state.familyTrees[0]?.id || null;
        state.selectedLoreFileId = stored.selectedLoreFileId || state.loreFiles[0]?.id || null;
        state.selectedWorldId = stored.selectedWorldId || "all";
        state.githubOwner = stored.githubOwner || DEFAULT_GITHUB_OWNER;
        state.githubRepo = stored.githubRepo || DEFAULT_GITHUB_REPO;
        state.gistId = typeof stored.gistId === "string" ? stored.gistId : "";
        state.gistToken = typeof stored.gistToken === "string" ? stored.gistToken : "";
        state.gistWorkspaceUpdatedAt = typeof stored.gistWorkspaceUpdatedAt === "string" ? stored.gistWorkspaceUpdatedAt : "";
        state.gistDeletions = normalizeGistDeletions(stored.gistDeletions);
        state.worldShares = stored.worldShares && typeof stored.worldShares === "object" && !Array.isArray(stored.worldShares)
          ? Object.fromEntries(Object.entries(stored.worldShares).filter(([, gistId]) => isValidGistId(gistId)))
          : {};
        state.theme = THEMES.includes(stored.preferences?.theme) ? stored.preferences.theme : DEFAULT_THEME;
        state.accentColor = validHexColor(stored.preferences?.accentColor)
          ? stored.preferences.accentColor.toLowerCase()
          : DEFAULT_ACCENT_COLOR;
        state.language = ["en", "pl"].includes(stored.preferences?.language)
          ? stored.preferences.language
          : DEFAULT_LANGUAGE;
        state.compatibilityTester = typeof stored.preferences?.compatibilityTester === "boolean"
          ? stored.preferences.compatibilityTester
          : false;
        state.rainbowHover = typeof stored.preferences?.rainbowHover === "boolean"
          ? stored.preferences.rainbowHover
          : false;
        applyAppearance();
        applyLanguage();
      }
      dataDirectoryHandle = await readStoredDataDirectory();
      if (dataDirectoryHandle) {
        try {
          const permission = await dataDirectoryHandle.queryPermission({ mode: "readwrite" });
          if (permission === "granted") {
            if (await loadWorkspaceFromFolder(dataDirectoryHandle)) {
              markGistDirty();
              await persistState();
            }
            folderStatus(`Folder: ${dataDirectoryHandle.name}`, true);
          } else {
            folderStatus("Reconnect data folder");
          }
        } catch (error) {
          folderStatus("Folder unavailable");
          showError(new Error(`Could not load the selected data folder: ${error.message}`));
        }
      } else {
        folderStatus("Choose a data folder");
      }
      for (const character of state.characters) {
        normalizeCharacterTextBoxes(character);
        if (typeof character.worldId !== "string" || !character.worldId || worldById(character.worldId)) continue;
        state.worlds.push({ id: character.worldId, name: character.worldName || "Untitled world" });
      }
      if (state.selectedWorldId !== "all" && !worldById(state.selectedWorldId)) state.selectedWorldId = "all";
      if (!characterById(state.selectedCharacterId)) state.selectedCharacterId = state.characters[0]?.id || null;
      if (!visibleCharacters().some(character => character.id === state.selectedCharacterId)) {
        state.selectedCharacterId = visibleCharacters()[0]?.id || null;
      }
      render();
      renderGistSyncButton();
      const releaseNotesShown = showReleaseNotesIfNeeded();
      if (state.gistToken) {
        if (releaseNotesShown) {
          $("#modal").addEventListener("close", () => void downloadWorkspaceFromGist(), { once: true });
        } else {
          void downloadWorkspaceFromGist();
        }
      }
    } catch (error) {
      showError(new Error(`Browser storage is unavailable, so the app cannot keep local changes: ${error.message}`));
      render();
    }
  }

  init();
})();

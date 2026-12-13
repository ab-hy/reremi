(() => {
  "use strict";

  const DEFAULT_GITHUB_OWNER = "ab-hy";
  const DEFAULT_GITHUB_REPO = "character-studio";
  const GITHUB_API_ROOT = "https://api.github.com";
  const GITHUB_DATA_ROOT = "data";
  const DB_NAME = "character-studio";
  const DB_VERSION = 1;
  const STORE_NAME = "workspace";
  const THEMES = ["dark", "light", "black"];
  const DEFAULT_THEME = "light";
  const DEFAULT_ACCENT_COLOR = "#2f633d";
  const DEFAULT_LANGUAGE = "en";
  const POLISH_TRANSLATIONS = {
    "Character Studio": "Studio Postaci",
    "World": "Świat",
    "Filter workspace by world": "Filtruj widok według świata",
    "Workspace": "Obszar roboczy",
    "Characters": "Postacie",
    "Relationships": "Relacje",
    "Family tree": "Drzewo rodzinne",
    "Family trees": "Drzewa rodzinne",
    "World lore": "Wiedza o świecie",
    "Auto-save on": "Automatyczny zapis włączony",
    "Saved in browser": "Zapisano w przeglądarce",
    "Saving in browser…": "Zapisywanie w przeglądarce…",
    "Browser save failed": "Nie udało się zapisać w przeglądarce",
    "Settings": "Ustawienia",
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
    "General": "Ogólne",
    "Debug": "Debugowanie",
    "Download RWDexplorer to view data inside of .rwd files.": "Pobierz RWDexplorer, aby przeglądać dane w plikach .rwd.",
    "Worldbase": "Baza świata",
    "Worldbase formatting": "Formatowanie bazy świata",
    "Character text formatting": "Formatowanie tekstu postaci",
    "Embedded file contents": "Zawartość osadzonego pliku",
    "Set an image's width in pixels or as a percentage of the available space. Replace ID with the image's ID.": "Ustaw szerokość obrazu w pikselach lub procentach dostępnego miejsca. Zastąp ID identyfikatorem obrazu.",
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
    "Create a world to group its characters in the library.": "Utwórz świat, aby grupować w nim postacie w bibliotece.",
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
    "Formatting appears when you leave the editor. Click the formatted text to edit the original symbols.": "Formatowanie pojawia się po opuszczeniu edytora. Kliknij sformatowany tekst, aby edytować oryginalne symbole.",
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
    "This clears all materials stored in this browser and disconnects the selected data folder. It will not delete files already in that folder.": "Spowoduje to usunięcie wszystkich materiałów zapisanych w tej przeglądarce i odłączenie wybranego folderu danych. Pliki już znajdujące się w tym folderze nie zostaną usunięte.",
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
    "Untitled lore file": "Plik z wiedzą bez nazwy",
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
    "Create a world to group its characters in the library.": "Utwórz świat, aby grupować w nim postacie w bibliotece.",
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
    selectedMapId: null,
    selectedFamilyTreeId: null,
    selectedLoreFileId: null,
    selectedWorldId: "all",
    view: "characters",
    connectMode: false,
    connectFrom: null,
    githubOwner: DEFAULT_GITHUB_OWNER,
    githubRepo: DEFAULT_GITHUB_REPO,
    githubToken: "",
    theme: DEFAULT_THEME,
    accentColor: DEFAULT_ACCENT_COLOR,
    language: DEFAULT_LANGUAGE,
    savePending: false
  };
  let db;
  let persistTimer;
  let dataDirectoryHandle = null;
  let localizationObserver;
  const familyTreeDrafts = new Map();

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
      if ((match = text.match(/^Zapisano relacje w (.+)\.$/))) return `Saved relationships to ${match[1]}.`;
      if ((match = text.match(/^Zapisano (.+) w folderze (.+)\/characters\.$/))) return `Saved ${match[1]} to ${match[2]}/characters.`;
      if ((match = text.match(/^Zapisano mapę w prywatnym repozytorium GitHub (.+)\/data\/maps\/(.+)\.$/))) return `Saved map to private GitHub repo ${match[1]}/data/maps/${match[2]}.`;
      if ((match = text.match(/^Połączono z (.+)$/))) return `Connected to ${match[1]}`;
      if ((match = text.match(/^Wczytano dane Studio Postaci z (.+)\.$/))) return `Loaded Character Studio data from ${match[1]}.`;
      if ((match = text.match(/^Folder (.+) jest gotowy\. Zapisz postać lub relację, aby zapisać pliki\.$/))) return `Folder ${match[1]} is ready. Save a character or connection to write files.`;
      if ((match = text.match(/^W pliku \.rwd znaleziono: (.+), (\d+) (.+), (.+), (\d+) (.+), (.+) z wiedzą\.$/))) {
        return `${match[1]}, ${match[2]} ${match[3]}, ${match[4]}, ${match[5]} ${match[6]}, ${match[7]} lore files were found in this .rwd file.`;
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

  function persistState({ clear = false } = {}) {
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
        preferences: { theme: state.theme, accentColor: state.accentColor, language: state.language }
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

  function schedulePersist() {
    clearTimeout(persistTimer);
    setBrowserSaveStatus("Saving in browser…");
    persistTimer = setTimeout(() => persistState().catch(showError), 180);
  }

  function validHexColor(value) {
    return typeof value === "string" && /^#[\da-f]{6}$/i.test(value);
  }

  function applyAppearance() {
    const root = document.documentElement;
    root.dataset.theme = THEMES.includes(state.theme) ? state.theme : DEFAULT_THEME;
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

  function bindImageInsertion(textarea, input, button, owner, activate = () => {}) {
    const insert = async files => {
      if (!files.length) return;
      if (files.some(file => !file.type.startsWith("image/"))) {
        showToast("Choose an image file.", true);
        return;
      }
      try {
        const dataUrls = await Promise.all(files.map(fileToDataUrl));
        if (!textarea.isConnected) {
          showToast("The editor was closed before the image could be inserted.", true);
          return;
        }
        activate();
        const tokens = dataUrls.map(dataUrl => {
          const id = uid();
          owner.images = { ...(owner.images || {}), [id]: dataUrl };
          return `[[image:${id}]]`;
        });
        textarea.setRangeText(tokens.join("\n"), textarea.selectionStart, textarea.selectionEnd, "end");
        textarea.dispatchEvent(new Event("input", { bubbles: true }));
        textarea.focus();
      } catch (error) {
        showError(error);
      }
    };
    button.addEventListener("click", () => input.click());
    input.addEventListener("change", () => {
      const files = [...input.files];
      input.value = "";
      void insert(files);
    });
    textarea.addEventListener("paste", event => {
      const images = [...(event.clipboardData?.files || [])].filter(file => file.type.startsWith("image/"));
      if (!images.length) return;
      event.preventDefault();
      void insert(images);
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
        updatedAt: manifest.updatedAt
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
          (entry.worldId != null && typeof entry.worldId !== "string")) {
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

    state.characters = characters;
    state.maps = maps;
    state.relationships = normalizeRelationships(
      Array.isArray(workspace.relationships) ? workspace.relationships : migrateLegacyRelationships(maps)
    );
    state.familyTrees = Array.isArray(workspace.familyTrees) ? workspace.familyTrees : [];
    familyTreeDrafts.clear();
    state.loreFiles = loreFiles;
    state.worlds = Array.isArray(workspace.worlds) ? workspace.worlds : [];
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
        images: file.images || {},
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
    if (loaded) await persistState();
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
      value: typeof item.value === "string" ? item.value : ""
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
            ? `<div class="textbox-fixed-title"><h3>Description</h3><span class="required-label">Required</span></div>`
            : `<input class="text-input text-box-title" data-text-box-title value="${escapeHtml(box.title)}" maxlength="80" aria-label="Text box title" placeholder="Text box title">`}
          <button type="button" class="button button-secondary insert-image" data-insert-image>Insert image</button>
          <input type="file" data-image-input accept="image/*" multiple hidden>
          <button type="button" class="remove-textbox" data-remove-text-box aria-label="Delete ${escapeHtml(box.title)} text box" title="${box.required ? "Required description cannot be deleted" : "Delete text box"}"${box.required ? " disabled" : ""}>Delete</button>
        </div>
        <textarea class="text-area" data-text-box-content aria-label="${escapeHtml(box.title)}" ${box.required ? "required" : ""} placeholder="${box.required ? "Write a description..." : "Add details..."}">${escapeHtml(box.content)}</textarea>
      </section>`).join("");
  }

  function infoRowsMarkup(character) {
    return (character.info || []).map(item => `
      <div class="info-row" data-info-id="${escapeHtml(item.id)}">
        <input class="text-input" data-info-title value="${escapeHtml(item.title)}" maxlength="80" placeholder="Title" aria-label="Information title">
        <input class="text-input" data-info-value value="${escapeHtml(item.value)}" maxlength="300" placeholder="Data" aria-label="Information data">
        <button type="button" class="remove-textbox" data-remove-info>Delete</button>
      </div>`).join("");
  }

  function worldById(id) {
    return state.worlds.find(world => world.id === id);
  }

  function visibleCharacters() {
    return state.selectedWorldId === "all"
      ? state.characters
      : state.characters.filter(character => character.worldId === state.selectedWorldId);
  }

  function loreWorldIds(file) {
    return Array.isArray(file.worldIds) ? file.worldIds : file.worldId ? [file.worldId] : [];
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

  function portraitMarkup(character, className = "portrait") {
    const photo = character?.photoDataUrl;
    return `<div class="${className}${photo ? "" : " placeholder"}">${photo
      ? `<img src="${escapeHtml(photo)}" alt="${escapeHtml(character.name || "Character portrait")}">`
      : "<span aria-hidden=\"true\">◯</span>"}</div>`;
  }

  function render() {
    $("#characters-view").classList.toggle("hidden", state.view !== "characters");
    $("#maps-view").classList.toggle("hidden", state.view !== "maps");
    $("#family-tree-view").classList.toggle("hidden", state.view !== "familyTrees");
    $("#world-lore-view").classList.toggle("hidden", state.view !== "worldLore");
    $("#characters-tab").classList.toggle("active", state.view === "characters");
    $("#maps-tab").classList.toggle("active", state.view === "maps");
    $("#family-trees-tab").classList.toggle("active", state.view === "familyTrees");
    $("#world-lore-tab").classList.toggle("active", state.view === "worldLore");
    $("#character-count").textContent = visibleCharacters().length;
    renderWorldFilter();
    renderCharacters();
    renderRelationships();
    renderFamilyTrees();
    renderWorldLore();
  }

  function renderCharacters() {
    const list = $("#character-list");
    const characters = visibleCharacters();
    list.innerHTML = characters.map(character => `
      <article class="character-card${character.id === state.selectedCharacterId ? " selected" : ""}" data-character-id="${escapeHtml(character.id)}">
        ${portraitMarkup(character)}
        <span class="character-card-name" data-user-content>${escapeHtml(character.name || "Untitled character")}</span>
        <button class="metadata-mini" data-character-info="${escapeHtml(character.id)}" aria-label="Character metadata" title="Character metadata">i</button>
      </article>
    `).join("");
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
    renderCharacterDetail();
  }

  function renderCharacterDetail() {
    const panel = $("#character-detail");
    const character = currentCharacter();
    if (character && !Array.isArray(character.info)) character.info = [];
    if (!character) {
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
      state.editSnapshot = null;
      character.info = character.info.filter(item => item.title.trim() || item.value.trim());
      character.textBoxes = character.textBoxes.filter(box => box.required || box.content.trim());
      markUpdated(character);
      state.editingCharacterId = null;
      renderCharacterDetail();
    });
    $("#character-name").addEventListener("input", event => {
      character.name = event.target.value;
      markUpdated(character);
      renderCharacterListOnly();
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
      $("[data-info-title]", element).addEventListener("input", event => { item.title = event.target.value; markUpdated(character); });
      $("[data-info-value]", element).addEventListener("input", event => { item.value = event.target.value; markUpdated(character); });
      $("[data-remove-info]", element).addEventListener("click", () => {
        character.info = character.info.filter(entry => entry.id !== item.id);
        markUpdated(character);
        renderCharacterDetail();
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
      const textarea = $("[data-text-box-content]", element);
      textarea.addEventListener("input", event => {
        box.content = event.target.value;
        event.target.setCustomValidity("");
        if (box.required) character.text = box.content;
        markUpdated(character);
      });
      bindImageInsertion(textarea, $("[data-image-input]", element), $("[data-insert-image]", element), box);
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
            ${info.map(item => `<p class="view-meta"><span data-user-content>${escapeHtml(item.title)}</span> <strong data-user-content>${escapeHtml(item.value)}</strong></p>`).join("")}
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

  function renderCharacterListOnly() {
    const list = $("#character-list");
    const card = list.querySelector(`[data-character-id="${CSS.escape(state.selectedCharacterId)}"] .character-card-name`);
    if (card) card.textContent = currentCharacter()?.name || "Untitled character";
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
      <h2>Add a world</h2><p>Create a world to group its characters in the library.</p>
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
    const textarea = description
      ? $(`[data-text-box-id="${CSS.escape(description.id)}"] [data-text-box-content]`)
      : null;
    if (!description?.content.trim()) {
      textarea?.setCustomValidity("Description is required.");
      textarea?.reportValidity();
      textarea?.focus();
      showToast("Add a description before saving this character.", true);
      return false;
    }
    textarea?.setCustomValidity("");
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
        <div class="relationship-stage" id="relationship-stage">
          <div class="relationship-chart" id="relationship-chart" style="width:${chartSize.width}px;height:${chartSize.height}px">
            <svg class="relationship-lines" viewBox="0 0 ${chartSize.width} ${chartSize.height}" preserveAspectRatio="none" role="img" aria-label="Character relationship connections">
              ${allRelationships.map(relationship => relationshipLineMarkup(relationship, characters, chartSize)).join("")}
            </svg>
            <div class="relationship-characters">
              ${characters.map((character, index) => relationshipCharacterMarkup(character, relationshipPoint(index, characters.length, chartSize), chartSize)).join("")}
            </div>
          </div>
        </div>
        <section class="relationship-list">
          <div class="section-heading"><h2>Connections</h2>${filterId ? `<button type="button" class="button button-secondary" id="show-all-connections">Show all connections</button>` : ""}</div>
          ${relationships.length ? `<div class="relationship-rows">${relationships.map(relationshipMarkup).join("")}</div>` : `<div class="relationship-empty-list"><p>${filterId ? "No connections for this character yet." : `No connections in ${escapeHtml(worldName)} yet.`}</p><p class="relationship-stage-hint">Add a connection to draw a tie between characters.</p></div>`}
        </section>` : `
        <div class="empty-state relationship-empty">
          <h2>${state.selectedWorldId === "all" ? "Add characters to begin" : `No characters in ${escapeHtml(worldName)}`}</h2>
          <p>${state.selectedWorldId === "all" ? "Create characters in the Characters tab, then connect them here." : "Characters assigned to this world will appear here."}</p>
        </div>`}`;

    requestAnimationFrame(fitRelationshipChart);
    $("#add-relationship")?.addEventListener("click", showAddRelationship);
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

  function renderLoreMarkup(text, images = {}) {
    const source = String(text || "");
    const pattern = /<@([^<>]+)>|<!([^<>]+)>|\*\*([\s\S]+?)\*\*|\/\/([\s\S]+?)\/\/|~~([\s\S]+?)~~|__([\s\S]+?)__|\^\^([\s\S]+?)\^\^|\)\)([\s\S]+?)\(\(|````([\s\S]+?)````|```([\s\S]+?)```|``([\s\S]+?)``|\[\[image:([\w-]+)(?:\|(\d+(?:\.\d+)?(?:px|%)))?\]\]/g;
    let markup = "";
    let lastIndex = 0;
    for (const match of source.matchAll(pattern)) {
      markup += escapeHtml(source.slice(lastIndex, match.index)).replace(/\n/g, "<br>");
      const content = escapeHtml(match[1] || match[2] || match[3] || match[4] || match[5] || match[6] || match[7] || match[8] || match[9] || match[10] || match[11] || match[12]);
      if (match[1] !== undefined) {
        markup += `<button type="button" class="lore-reference" data-lore-reference="character" data-lore-name="${escapeHtml(match[1].trim())}">${escapeHtml(match[1].trim())}</button>`;
      } else if (match[2] !== undefined) {
        markup += `<button type="button" class="lore-reference" data-lore-reference="familyTree" data-lore-name="${escapeHtml(match[2].trim())}">${escapeHtml(match[2].trim())}</button>`;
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
      else markup += `<h2 class="lore-heading">${content}</h2>`;
      lastIndex = match.index + match[0].length;
    }
    return markup + escapeHtml(source.slice(lastIndex)).replace(/\n/g, "<br>");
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
          ? `<div class="embedded-lore" data-lore-world="${escapeHtml(file.worldId || loreWorldIds(file)[0] || "")}">${renderLoreMarkup(file.content, file.images)}</div>`
          : `<span class="missing-reference">${escapeHtml(translateInterfaceText("Worldbase file not found or ambiguous"))}: ${escapeHtml(name)}</span>`;
      }
      lastIndex = match.index + match[0].length;
    }
    return markup + renderLoreMarkup(source.slice(lastIndex), box.images);
  }

  function renderWorldLore() {
    const list = $("#lore-file-list");
    const panel = $("#lore-panel");
    const infoEntries = state.worlds
      .filter(world => state.selectedWorldId === "all" || world.id === state.selectedWorldId)
      .map(world => ({ id: `info:${world.id}`, name: `${world.name} info`, world, virtual: true }));
    const loreFiles = visibleLoreFiles();
    const files = [...loreFiles, ...infoEntries];
    $("#lore-file-count").textContent = loreFiles.length;
    if (!files.some(file => file.id === state.selectedLoreFileId)) {
      state.selectedLoreFileId = files[0]?.id || null;
    }
    list.innerHTML = files.map(file => `
      <div class="lore-file-entry">
        <button type="button" class="lore-file-option${file.id === state.selectedLoreFileId ? " selected" : ""}" data-lore-file="${escapeHtml(file.id)}">
          <span aria-hidden="true"${file.virtual ? ' class="world-info-icon"' : ""}>▤</span><span data-user-content>${escapeHtml(file.name || "Untitled lore file")}</span>
        </button>
        ${file.virtual ? "" : `<button type="button" class="family-tree-info" data-lore-info="${escapeHtml(file.id)}" aria-label="Lore file metadata" title="Lore file metadata">i</button>`}
      </div>`).join("");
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

    const file = files.find(item => item.id === state.selectedLoreFileId);
    if (!file) {
      panel.innerHTML = `
        <div class="empty-state lore-empty">
          <div class="empty-icon" aria-hidden="true">▤</div>
          <h2>No file selected</h2>
        </div>`;
      return;
    }

    if (file.virtual) {
      panel.innerHTML = worldInfoMarkup(file.world);
      const linked = worldLinkedFiles(file.world);
      $$("[data-linked-file]", panel).forEach(button => button.addEventListener("click", () => {
        const resource = linked[Number(button.dataset.linkedFile)];
        if (resource) downloadDataUrl(resource.dataUrl, resource.name);
      }));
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
          <div class="lore-preview" id="lore-preview" tabindex="0" aria-label="Formatted lore content">${renderLoreMarkup(file.content, file.images)}</div>
          <textarea class="lore-textarea" id="lore-content" aria-label="Lore file content" placeholder="Type here..." hidden>${escapeHtml(file.content)}</textarea>
        </div>
      </div>`;

    $("#lore-file-name").addEventListener("input", event => {
      file.name = event.target.value;
      file.updatedAt = new Date().toISOString();
      const selectedLabel = $(`[data-lore-file="${CSS.escape(file.id)}"] span:last-child`, list);
      if (selectedLabel) selectedLabel.textContent = file.name || "Untitled lore file";
      schedulePersist();
    });
    const preview = $("#lore-preview");
    const textarea = $("#lore-content");
    const openEditor = (moveToEnd = true) => {
      preview.hidden = true;
      textarea.hidden = false;
      textarea.focus();
      if (moveToEnd) textarea.setSelectionRange(textarea.value.length, textarea.value.length);
    };
    preview.addEventListener("click", event => {
      const reference = event.target.closest("[data-lore-reference]");
      if (reference) {
        event.stopPropagation();
        navigateLoreReference(reference.dataset.loreReference, reference.dataset.loreName, file.worldId);
        return;
      }
      openEditor();
    });
    preview.addEventListener("keydown", event => {
      if (event.target.closest("[data-lore-reference]")) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openEditor();
      }
    });
    textarea.addEventListener("input", () => {
      file.content = textarea.value;
      file.updatedAt = new Date().toISOString();
      schedulePersist();
    });
    bindImageInsertion(textarea, $("#lore-image-input"), $("#lore-insert-image"), file, () => {
      if (textarea.hidden) openEditor(false);
    });
    textarea.addEventListener("blur", () => {
      preview.innerHTML = renderLoreMarkup(file.content, file.images);
      textarea.hidden = true;
      preview.hidden = false;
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
      <div class="lore-sheet">
        <h2 class="lore-name world-info-title" data-user-content>${escapeHtml(world.name)} info</h2>
        <div class="world-info">
          <div class="metadata-list">
            <div class="metadata-row"><span>Created</span><span>${world.createdAt ? escapeHtml(formatDate(world.createdAt)) : "—"}</span></div>
            <div class="metadata-row"><span>Last edited</span><span>${dates.length ? escapeHtml(formatDate(dates[dates.length - 1])) : "—"}</span></div>
          </div>
          <div class="section-heading"><h3>Characters</h3><span>${characters.length}</span></div>
          ${list(characters.map(item => item.name))}
          <div class="section-heading"><h3>Relationships</h3><span>${relationships.length}</span></div>
          <div class="section-heading"><h3>Family trees</h3><span>${trees.length}</span></div>
          ${list(trees.map(tree => tree.name))}
          <div class="section-heading"><h3>Worldbase files</h3><span>${lore.length}</span></div>
          ${lore.length ? `<ul class="world-info-list">${lore.map(file => { const counts = loreTextCounts(file); return `<li><span data-user-content>${escapeHtml(file.name || "Untitled lore file")}</span> <span class="world-info-owner">· ${counts.words} words · ${counts.characters} characters</span></li>`; }).join("")}</ul>` : "<p class=\"world-info-empty\">None</p>"}
          <div class="section-heading"><h3>Linked files</h3><span>${linked.length}</span></div>
          ${linked.length ? `<ul class="world-info-list">${linked.map((item, index) => `<li><button type="button" class="link-button" data-linked-file="${index}" data-user-content>${escapeHtml(item.name || "file")}</button> <span class="world-info-owner" data-user-content>· ${escapeHtml(item.owner || "Untitled")}</span></li>`).join("")}</ul>` : "<p class=\"world-info-empty\">None</p>"}
        </div>
      </div>`;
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
      ...(character ? [["<<Worldbase file name>>"], [">>Worldbase file name<<", "Embedded file contents"]] : []),
      ["[[image:ID|300px]] / [[image:ID|50%]]", "Set an image's width in pixels or as a percentage of the available space. Replace ID with the image's ID."],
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
    const file = { id: uid(), worldId, worldIds: [worldId], name: "", content: "", createdAt: now, updatedAt: now };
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
      `Delete ${file.name || "Untitled lore file"}? This cannot be undone.`,
      "Delete file"
    )) return;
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
    const scale = Math.min(stage.clientWidth / chart.offsetWidth, stage.clientHeight / chart.offsetHeight, 1);
    const x = (stage.clientWidth - chart.offsetWidth * scale) / 2;
    const y = (stage.clientHeight - chart.offsetHeight * scale) / 2;
    chart.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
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

  function relationshipLineMarkup(relationship, characters, chartSize) {
    const aIndex = characters.findIndex(character => character.id === relationship.characterAId);
    const bIndex = characters.findIndex(character => character.id === relationship.characterBId);
    if (aIndex < 0 || bIndex < 0) return "";
    const a = relationshipPoint(aIndex, characters.length, chartSize);
    const b = relationshipPoint(bIndex, characters.length, chartSize);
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

  function relationshipMarkup(relationship) {
    const a = characterById(relationship.characterAId);
    const b = characterById(relationship.characterBId);
    if (!a || !b) return "";
    return `<article class="relationship-row">
      <div class="relationship-pair"><span>${escapeHtml(a.name || "Untitled character")}</span><span class="relationship-pair-arrow">↔</span><span>${escapeHtml(b.name || "Untitled character")}</span></div>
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
      <div class="modal-actions"><button type="button" class="button-danger" id="meta-delete">Delete character</button></div>`);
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
        <div class="metadata-row"><span>Name</span><span data-user-content>${escapeHtml(file.name || "Untitled lore file")}</span></div>
        <div class="metadata-row"><span>Worlds</span><details class="world-select">
          <summary>${loreWorldIds(file).length} selected</summary>
          <div class="world-select-menu">${state.worlds.map(world => `<label><input type="checkbox" data-lore-world="${escapeHtml(world.id)}"${loreWorldIds(file).includes(world.id) ? " checked" : ""}><span data-user-content>${escapeHtml(world.name)}</span></label>`).join("") || "<span>No worlds</span>"}</div>
        </details></div>
        <div class="metadata-row"><span>Created</span><span>${escapeHtml(formatDate(file.createdAt))}</span></div>
        <div class="metadata-row"><span>Last edited</span><span>${escapeHtml(formatDate(file.updatedAt))}</span></div>
        <div class="metadata-row"><span>Characters</span><span>${(file.content || "").length}</span></div>
      </div>
      <div class="modal-actions"><button type="button" class="button-danger" id="meta-delete">Delete file</button></div>`);
    $$("[data-lore-world]").forEach(box => box.addEventListener("change", () => {
      const ids = $$("[data-lore-world]").filter(item => item.checked).map(item => item.dataset.loreWorld);
      file.worldIds = ids;
      file.worldId = ids.includes(file.worldId) ? file.worldId : ids[0] || null;
      $(".world-select summary").textContent = `${ids.length} selected`;
      markUpdated(file);
      renderWorldLore();
    }));
    $("#meta-delete").addEventListener("click", () => { deleteLoreFile(id); });
  }

  function showModal(content) {
    $("#modal-content").innerHTML = content;
    translateNode($("#modal-content"));
    const dialog = $("#modal");
    dialog.append($("#toast-region"));
    if (!dialog.open) dialog.showModal();
    $("[data-dismiss]", dialog)?.addEventListener("click", closeModal);
  }

  function closeModal() {
    const dialog = $("#modal");
    if (dialog.open) dialog.close();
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

  async function deleteCharacter(characterId) {
    const character = characterById(characterId);
    if (!character) return;
    if (!await confirmDestructiveAction(
      "Delete character?",
      `Delete ${character.name || "Untitled character"} from the library? It will also be removed from connections and family trees.`,
      "Delete character"
    )) return;

    state.characters = state.characters.filter(item => item.id !== characterId);
    state.relationships = state.relationships.filter(relationship =>
      relationship.characterAId !== characterId && relationship.characterBId !== characterId
    );
    for (const tree of state.familyTrees) {
      const removedNodeIds = new Set(tree.nodes.filter(node => node.characterId === characterId).map(node => node.id));
      tree.nodes = tree.nodes.filter(node => node.characterId !== characterId);
      tree.links = tree.links.filter(link =>
        !removedNodeIds.has(link.ancestorId) && !removedNodeIds.has(link.descendantId)
      );
    }
    for (const map of state.maps) {
      const removedNodeIds = new Set((map.nodes || [])
        .filter(node => node.characterId === characterId)
        .map(node => node.id));
      map.nodes = (map.nodes || []).filter(node => node.characterId !== characterId);
      map.links = (map.links || []).filter(link => {
        const endpoints = [link.from, link.to, link.source, link.target, link.fromId, link.toId];
        return !endpoints.some(endpoint => endpoint === characterId || removedNodeIds.has(endpoint));
      });
    }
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
      loreFiles: state.loreFiles,
      maps: state.maps,
      selectedCharacterId: state.selectedCharacterId,
      selectedMapId: state.selectedMapId,
      selectedFamilyTreeId: state.selectedFamilyTreeId,
      selectedLoreFileId: state.selectedLoreFileId,
      selectedWorldId: state.selectedWorldId,
      view: state.view,
      githubOwner: state.githubOwner,
      githubRepo: state.githubRepo,
      preferences: { theme: state.theme, accentColor: state.accentColor, language: state.language }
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
      worlds,
      characters,
      loreFiles: state.loreFiles.filter(file => loreWorldIds(file).some(id => selectedWorldIds.has(id))),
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

  function downloadRwd(filename = `character-studio_${new Date().toISOString().slice(0, 10)}.rwd`, worldIds = "all") {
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
          (file.worldId != null && typeof file.worldId !== "string")) {
        throw new Error("The .rwd file contains an invalid lore text file.");
      }
      const images = file.images && typeof file.images === "object" && !Array.isArray(file.images)
        ? Object.fromEntries(Object.entries(file.images).filter(([, value]) => typeof value === "string"))
        : {};
      const worldIds = Array.isArray(file.worldIds)
        ? file.worldIds.filter(id => typeof id === "string")
        : file.worldId ? [file.worldId] : [];
      return { ...file, worldId: file.worldId || worldIds[0] || null, worldIds, images };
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
    let preferences = null;
    if (value.preferences !== undefined) {
      if (!value.preferences || typeof value.preferences !== "object" ||
          !THEMES.includes(value.preferences.theme) || !validHexColor(value.preferences.accentColor) ||
          (value.preferences.language !== undefined && !["en", "pl"].includes(value.preferences.language))) {
        throw new Error("The .rwd file contains invalid appearance settings.");
      }
      preferences = {
        theme: value.preferences.theme,
        accentColor: value.preferences.accentColor.toLowerCase(),
        language: value.preferences.language || DEFAULT_LANGUAGE
      };
    }
    return { ...value, worlds, characters, maps, relationships, familyTrees, loreFiles, preferences };
  }

  function showSettings() {
    showModal(`
      <h2>Settings</h2>
      <section class="settings-section" aria-label="Appearance settings">
        <h3>Appearance</h3>
        <div class="field">
          <label for="theme-setting">Theme</label>
          <select class="select-input" id="theme-setting">
            <option value="dark"${state.theme === "dark" ? " selected" : ""}>Dark</option>
            <option value="light"${state.theme === "light" ? " selected" : ""}>Light</option>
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
      <section class="settings-section import-export-section" aria-label="Import and export">
        <h3>Import and export</h3>
        <div class="settings-actions">
          <button type="button" class="button button-secondary" id="export-rwd">Export database (.rwd)</button>
          <button type="button" class="button button-primary" id="import-rwd">Import database (.rwd)</button>
        </div>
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
        <button type="button" class="button-danger settings-reset" id="reset-database">Reset database</button>
      </section>
      <p class="settings-footer"><span>Created by abhy.</span><br><span>Reremi World Designer v2026.12.13.1</span></p>`);
    $("#theme-setting").addEventListener("change", event => {
      state.theme = event.target.value;
      applyAppearance();
      schedulePersist();
    });
    $("#language-setting").addEventListener("change", event => {
      state.language = event.target.value === "pl" ? "pl" : "en";
      applyLanguage();
      schedulePersist();
    });
    $("#reset-preferences").addEventListener("click", resetPreferences);
    $("#accent-color-setting").addEventListener("input", event => {
      state.accentColor = event.target.value.toLowerCase();
      $("#accent-color-value").textContent = state.accentColor.toUpperCase();
      applyAppearance();
      schedulePersist();
    });
    $("#export-rwd").addEventListener("click", showRwdExportDialog);
    $("#import-rwd").addEventListener("click", () => $("#import-rwd-file").click());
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
    applyAppearance();
    applyLanguage();
    schedulePersist();
    showSettings();
    showToast("Preferences reset to defaults.");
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
      const selectedWorlds = state.worlds.filter(world => selectedWorldIds.includes(world.id));
      const isAllWorlds = selectedWorlds.length === state.worlds.length;
      const worldSlug = isAllWorlds ? "" : `_${selectedWorlds.map(world =>
        world.name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
          .toLocaleLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "world"
      ).join("_").slice(0, 100)}`;
      const filename = `character-studio${worldSlug}_${new Date().toISOString().slice(0, 10)}.rwd`;
      clearTimeout(persistTimer);
      persistTimer = null;
      try {
        downloadRwd(filename, selectedWorldIds);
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
        <p>This clears all materials stored in this browser and disconnects the selected data folder. It will not delete files already in that folder.</p>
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
          downloadRwd(`character-studio_before_reset_${new Date().toISOString().slice(0, 10)}.rwd`);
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
      connectMode: state.connectMode,
      connectFrom: state.connectFrom,
      savePending: state.savePending
    };
    const previousDirectoryHandle = dataDirectoryHandle;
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
    dataDirectoryHandle = null;

    try {
      await persistState({ clear: true });
    } catch (error) {
      Object.assign(state, previousState);
      dataDirectoryHandle = previousDirectoryHandle;
      render();
      throw error;
    }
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
          downloadRwd(`character-studio_backup_${new Date().toISOString().slice(0, 10)}.rwd`);
          finish(true);
        } catch (error) {
          showError(error);
        }
      });
    });
  }

  async function applyRwdImport(imported, mode) {
    clearTimeout(persistTimer);
    persistTimer = null;
    await persistState();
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
      state.theme = imported.preferences?.theme || DEFAULT_THEME;
      state.accentColor = imported.preferences?.accentColor || DEFAULT_ACCENT_COLOR;
      state.language = imported.preferences?.language || DEFAULT_LANGUAGE;
    } else {
      mergeRwdArchive(imported);
      if (imported.preferences) {
        state.theme = imported.preferences.theme;
        state.accentColor = imported.preferences.accentColor;
        state.language = imported.preferences.language || DEFAULT_LANGUAGE;
      }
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
    await persistState();
    familyTreeDrafts.clear();
    render();
    showToast(mode === "replace" ? "Replaced browser data from the .rwd file." : "Merged .rwd data into this browser.");
  }

  function mergeRwdArchive(imported) {
    const worldIdMap = new Map();
    const nameKey = value => String(value || "").normalize("NFKC").trim().replace(/\s+/g, " ").toLocaleLowerCase();
    for (const world of imported.worlds) {
      const existing = state.worlds.find(item => item.id === world.id) ||
        state.worlds.find(item => nameKey(item.name) === nameKey(world.name));
      if (existing) {
        Object.assign(existing, world, { id: existing.id });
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
        Object.assign(existing, character, { id: existing.id, worldId });
        normalizeCharacterTextBoxes(existing);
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
      if (existing) Object.assign(existing, incoming, { id: existing.id });
      else state.relationships.push(incoming);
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
      if (existing) Object.assign(existing, incoming, { id: existing.id });
      else state.maps.push(incoming);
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
      if (existing) Object.assign(existing, incoming, { id: existing.id });
      else state.familyTrees.push(incoming);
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
      if (existing) {
        Object.assign(existing, incoming, { id: existing.id });
        loreFileIdMap.set(incoming.id, existing.id);
      } else {
        state.loreFiles.push(incoming);
        loreFileIdMap.set(incoming.id, incoming.id);
      }
    }
    if (imported.selectedFamilyTreeId) {
      const selected = imported.familyTrees.find(tree => tree.id === imported.selectedFamilyTreeId);
      const merged = selected && (state.familyTrees.find(tree => tree.id === selected.id) ||
        state.familyTrees.find(tree => nameKey(tree.name) === nameKey(selected.name)));
      if (merged) state.selectedFamilyTreeId = merged.id;
    }
    if (imported.selectedLoreFileId) {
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

  function attachEvents() {
    $("#characters-tab").addEventListener("click", () => { state.view = "characters"; render(); });
    $("#maps-tab").addEventListener("click", () => { state.view = "maps"; render(); });
    $("#family-trees-tab").addEventListener("click", () => { state.view = "familyTrees"; render(); });
    $("#world-lore-tab").addEventListener("click", () => { state.view = "worldLore"; render(); });
    $("#add-character").addEventListener("click", addCharacter);
    $("#add-family-tree").addEventListener("click", addFamilyTree);
    $("#add-lore-file").addEventListener("click", () => addLoreFile());
    $("#lore-markup-help").addEventListener("click", showLoreMarkupLegend);
    $("#open-settings").addEventListener("click", showSettings);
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
      if (!visibleCharacters().some(character => character.id === state.selectedCharacterId)) {
        state.selectedCharacterId = visibleCharacters()[0]?.id || null;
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
    window.addEventListener("resize", fitRelationshipChart);
  }

  async function init() {
    attachEvents();
    observeLanguageChanges();
    applyAppearance();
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
        state.theme = THEMES.includes(stored.preferences?.theme) ? stored.preferences.theme : DEFAULT_THEME;
        state.accentColor = validHexColor(stored.preferences?.accentColor)
          ? stored.preferences.accentColor.toLowerCase()
          : DEFAULT_ACCENT_COLOR;
        state.language = ["en", "pl"].includes(stored.preferences?.language)
          ? stored.preferences.language
          : DEFAULT_LANGUAGE;
        applyAppearance();
        applyLanguage();
      }
      dataDirectoryHandle = await readStoredDataDirectory();
      if (dataDirectoryHandle) {
        try {
          const permission = await dataDirectoryHandle.queryPermission({ mode: "readwrite" });
          if (permission === "granted") {
            if (await loadWorkspaceFromFolder(dataDirectoryHandle)) await persistState();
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
    } catch (error) {
      showError(new Error(`Browser storage is unavailable, so the app cannot keep local changes: ${error.message}`));
      render();
    }
  }

  init();
})();

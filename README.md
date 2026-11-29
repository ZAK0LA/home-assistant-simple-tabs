# integration-meta

Przepis na gałąź `integration` w forku ZAK0LA/home-assistant-simple-tabs (to ją instaluje HACS,
bo jest domyślną gałęzią forka) oraz skrypt, który ją według niego składa.

- `card.manifest`: lista kroków, czytana od góry do dołu.
- `patches/card/`: małe poprawki, które istnieją tylko w forku (łączą dwie funkcje ze sobą albo,
  jak `0001-version-banner.patch`, dodają `CARD_VERSION` i baner w konsoli przeglądarki).
- `rerere/card/`: wyeksportowane rozwiązania konfliktów z `.git/rr-cache`.
- `testha/`: skrypty testowego Home Assistant w codespace (bez tokenów i `.storage`).
- `VISION.md` + `vision/`: opis całości dla maintainera (po angielsku), zrzuty 480 × 480 z `testha/vision.py`
  i konfiguracja dashboardów. Link w zgłoszeniach i PR-ach: `.../blob/integration-meta/VISION.md`.
- `integration.sh`: skrypt. Nigdy nic nie wypycha.

## Układ katalogów

| Katalog | Gałąź |
|---|---|
| `/workspaces/home-assistant-simple-tabs` | `main` (kopia `upstream/main`, nic się w nim nie robi) |
| `/workspaces/home-assistant-simple-tabs-<numer>` | `feature/<numer>-…` / `fix/<numer>-…` |
| `/workspaces/home-assistant-simple-tabs-integration` | `integration` |
| `/workspaces/home-assistant-simple-tabs-integration-meta` | `integration-meta` (orphan) |

Worktree mają dowiązanie `node_modules` do głównego katalogu (`/node_modules` jest w `.git/info/exclude`).
Wszystkie są w `/workspaces/simple-tabs.code-workspace`.

## Nowy codespace

```sh
git -C /workspaces/home-assistant-simple-tabs config rerere.enabled true
git -C /workspaces/home-assistant-simple-tabs config gc.rerereResolved 365
./integration.sh card rerere-import      # rebuild robi to też sam
```

## Kiedy maintainer coś przyjmie albo odrzuci

```sh
./integration.sh card status       # co już jest w upstreamie, stan PR-ów, zapomniane gałęzie
# popraw card.manifest: przyjęte linie przenieś do "Accepted upstream"
./integration.sh card rebuild      # import rerere, kopia zapasowa jako tag, reset do upstream/main, wszystkie kroki
./integration.sh card compare      # różnica względem kopii zapasowej, bez dist/
./integration.sh card rerere-export  # jeśli rebuild zgłosił nowe rozwiązania; potem commit tutaj
# test w HA, potem ręcznie: git push --force-with-lease origin integration
```

Konflikt, którego rerere nie zna: skrypt się zatrzymuje. Rozwiąż go, zrób `git add` (bez commita) i uruchom
`./integration.sh card continue`. Albo `./integration.sh card abort` wraca do kopii zapasowej.
Rerere zapamiętuje rozwiązanie, więc następna przebudowa przejdzie ten krok sama, ale tylko w tym
codespace: dlatego `rerere-export` i commit w tej gałęzi.

## Wersja i build

- Upstream nie ma stałej z wersją, tylko `package.json`. Patch `0001-version-banner.patch` dodaje
  `CARD_VERSION` w `src/simple-tabs.ts`; krok `version` ustawia tam i w `package.json`
  `<wersja upstream>-zak.<N>`. N rośnie przy każdej przebudowie. W HA widać ją w konsoli przeglądarki
  (`SIMPLE-TABS 1.6.0-zak.N`).
- `dist/` jest w `.gitignore` upstreamu, a fork nie ma release'ów, więc HACS bierze
  `dist/simple-tabs.js` z gałęzi. Krok `build` dodaje go przez `git add -f`.

## Zasady

- Merge zawiera tylko rozwiązanie konfliktu. Zmiany, które dopasowują dwie funkcje do siebie, idą do `patches/`.
- Patche są eksportowane na nowo po każdym zastosowaniu, więc ich diff w tym repo pokazuje, co się zmieniło.
- Gałęzie funkcji opierają się na `upstream/main` (albo na gałęzi, od której zależą), nigdy na `integration`.
  `feature/47-align-active-tab` stoi na `feature/48-show-arrows`: po zmianie 48 przebuduj 47.
- Test bez ruszania `integration`: worktree z nową gałęzią od `upstream/main`, potem
  `rebuild --repo <worktree> --branch <gałąź> --version <N>` i `compare <ref>`.

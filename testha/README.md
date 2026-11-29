# Testowe Home Assistant

Lokalne HA w codespace do testów karty i do zrzutów przed/po w PR-ach. Wszystko, co zmienne
(venv, konfiguracja, `.storage`, tokeny, buildy, zrzuty), leży w `$HA_TEST_DIR`
(domyślnie `/workspaces/.simple-tabs-ha-test`), poza repozytorium. Tu są tylko skrypty.

| Plik | Co robi |
|---|---|
| `setup.sh [WERSJA]` | venv z HA (domyślnie 2026.11.2), wymagania integracji, które HA wczyta (żeby działało `--skip-pip`), Playwright, Chromium i jego biblioteki bez roota (`apt-get download` + `dpkg -x`) |
| `configuration.yaml` | minimalna konfiguracja + encje testowe; kopiowana przy pierwszym `setup.sh` |
| `start.sh` / `stop.sh` | `hass -c … --skip-pip` w tle na 8123; stop po PID z `ps -eo pid,comm,args` |
| `ha.py init` | onboarding (pierwszy raz) albo logowanie, dashboard `simple-tabs-test` z `cases.yaml`, zasób `/local/simple-tabs.js` |
| `ha.py token` | ważny token (odświeżany przez `refresh_token`, access token żyje 30 min) |
| `ha.py deploy PLIK` | wgrywa build do `config/www` i zmienia URL zasobu na `?v=<hash>` |
| `cases.yaml` | przypadki testowe: widok na przypadek, opcje karty, kliknięcie zakładki |
| `shot.py --card PLIK --label NAZWA` | deploy + zrzut każdego przypadku Playwrightem do `shots/NAZWA/` + linie konsoli |
| `compare.py A B` | zrzuty A i B obok siebie w `shots/compare/A__B/` |

Python: zawsze `$HA_TEST_DIR/venv/bin/python`.

## Typowy przebieg

```sh
cd testha
./setup.sh                 # raz na codespace
./start.sh
$HA_TEST_DIR/venv/bin/python ha.py init
# build upstream: plik z release'u (upstream sam się nie buduje, zob. patches/card/0002)
gh release download v1.6.0 -R agoberg85/home-assistant-simple-tabs -p simple-tabs.js -O $HA_TEST_DIR/builds/upstream-1.6.0.js
cp ../../home-assistant-simple-tabs-integration/dist/simple-tabs.js $HA_TEST_DIR/builds/integration-<wersja>.js
$HA_TEST_DIR/venv/bin/python shot.py --card $HA_TEST_DIR/builds/upstream-1.6.0.js --label upstream-1.6.0
$HA_TEST_DIR/venv/bin/python shot.py --card $HA_TEST_DIR/builds/integration-<wersja>.js --label integration-<wersja>
$HA_TEST_DIR/venv/bin/python compare.py upstream-1.6.0 integration-<wersja>
./stop.sh
```

Ręcznie w przeglądarce: port 8123 przekierowany przez VS Code, użytkownik `test`, hasło w `ha.py`
(tylko dla tej lokalnej instancji). Po `shot.py` wgrany zostaje ostatni zrzucany build.

## Pułapki

- Frontend HA nie wstaje bez `navigator.serviceWorker`, więc w Playwrighcie service workery muszą być włączone.
  Dlatego `shot.py` robi deploy zamiast przechwytywać żądanie pliku karty.
- Przekierowanie portu w Codespaces dochodzi do HA z localhost z `X-Forwarded-For`; bez zaufanego proxy
  HA odpowiada 400. Od 2026.11 ustawienia `http` siedzą w `.storage/http` (YAML jest migrowany tylko przy
  pierwszym starcie), więc `ha.py init` ustawia je przez `http/config/configure` + `http/config/promote`.
  HA uruchomione z venv przy restarcie kończy proces, dlatego `init` sam woła wtedy `start.sh`.
- HA zawsze ładuje `bootstrap.DEFAULT_INTEGRATIONS`; ich wymagania instaluje `setup.sh`. Błąd o braku
  programu `ffmpeg` w logu jest nieszkodliwy.
- `pageerror: Object` w konsoli pochodzi z frontendu HA (występuje też z buildem upstream).

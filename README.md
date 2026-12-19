# QZTLC-SaveEditor

Editor de partidas y guardados listos para **Quarantine Zone: The Last Check** (Steam, juego base de Chicago y Miami DLC).
Save editor and ready-made saves for **Quarantine Zone: The Last Check** (Steam, Chicago base game and Miami DLC).

[Español](#español) · [English](#english)

> **Nota:** este es un proyecto de fans **no oficial**, sin afiliación con Brigada Games ni con Devolver Digital. La licencia MIT cubre **únicamente el código fuente de este repositorio**; no cubre las marcas, los nombres ni los archivos del juego. **Respalda tu carpeta de partidas antes de editar cualquier guardado.** El editor, la guía y los guardados se hicieron con ayuda de Claude (Anthropic), usando el modelo Claude Opus 5.5.
>
> **Note:** this is an **unofficial** fan project, not affiliated with Brigada Games or Devolver Digital. The MIT license covers **only the source code in this repository**; it does not cover the game's trademarks, names or files. **Back up your saves folder before editing any save.** The editor, the guide and the saves were made with the help of Claude (Anthropic), using the Claude Opus 5.5 model.

---

## Español

### Qué incluye

| Carpeta o archivo | Contenido |
| --- | --- |
| `index.html` | El editor completo en un solo archivo. Se abre con doble clic. |
| `saves/chicago/` | Guardados de Chicago a un paso del final bueno y del final malo (SNAFU). |
| `saves/miami/` | Guardados de Miami en el día 15 para el final verdadero y para Is It Over?. |
| `guia/` | Guía de logros al 100% en español e inglés (Markdown y BBCode para Steam). Publicada en Steam: [guía en español](https://steamcommunity.com/sharedfiles/filedetails/?id=3858617583). |
| `src/` | Código fuente del editor por partes. |
| `tools/gvas.js` | El mismo lector de guardados para usar desde Node.js. |

### Requisitos

- **Para usar el editor:** solo un navegador moderno (Chrome, Edge, Firefox o Safari actualizados). No se instala nada y no necesita internet: todo se procesa en tu computadora y el archivo nunca se sube a ningún lado.
- **Para los guardados:** el juego en Steam. Los de Miami requieren el **DLC Miami Zero**.
- **Para descomprimir:** el editor entrega un `.zip`; Windows lo abre sin programas extra.
- **Opcional, solo para desarrollo:** Python 3 para `tools/build.py` y Node.js 18 o más nuevo para `tools/gvas.js`.

### Cómo usar el editor

1. Cierra el juego y respalda tus guardados (ver abajo).
2. Abre `index.html` en el navegador, o la versión en línea: https://soyemiso.github.io/QZTLC-SaveEditor/
3. Arrastra o elige un archivo de partida (`Save0`, `Save1`, ...).
4. Cambia los valores con los deslizadores o escribiendo el número. Puedes cambiar el idioma con el selector ES / EN.
5. Escribe el número de partida con el que se guardará (desde 0). El editor recomienda el siguiente al de tu archivo, para conservar el original, o el mismo, para reemplazarlo. Descarga, descomprime el `.zip` y pega el archivo `SaveN` (sin extensión) en tu carpeta de guardados.
6. Para editar otra partida, usa el botón para quitar la actual y carga otra.

### Dónde están los guardados

| Sistema | Ruta |
| --- | --- |
| Windows | `%LOCALAPPDATA%\QZSim\Saved\SaveGames\<tu SteamID>\` |
| Linux (Proton) | `~/.local/share/Steam/steamapps/compatdata/3419520/pfx/drive_c/users/steamuser/AppData/Local/QZSim/Saved/SaveGames/<SteamID>/` |
| Steam Deck | `/home/deck/.local/share/Steam/steamapps/compatdata/3419520/pfx/drive_c/users/steamuser/AppData/Local/QZSim/Saved/SaveGames/<SteamID>/` |

Las partidas se llaman `Save0`, `Save1`, `Save2`... `Save0` es la que aparece hasta arriba en el menú del juego. Para respaldar o agregar una partida, copia el archivo en la misma carpeta y renómbralo con el siguiente número libre.

### Guardados incluidos

| Archivo | Campaña | Para qué sirve |
| --- | --- | --- |
| `chicago_final_bueno_dia28` | Chicago | Día 28 con las 5 cuotas de evacuación cumplidas: termina la campaña para **Good Work, Son**. |
| `chicago_final_malo_snafu_dia27` | Chicago | Día 27 con 3 evacuaciones fallidas: termina la campaña para **SNAFU**. |
| `miami_final_verdadero_dia15` | Miami DLC | Inicio del día 15 con la investigación completa y el yate reparado: final verdadero, **Secrets Revealed**. |
| `miami_is_it_over_dia15` | Miami DLC | Día 15 con el puente del yate sin terminar: final normal, **Is It Over?**. |

**Cómo instalarlos:** copia el archivo a tu carpeta de guardados y renómbralo con el siguiente número libre (por ejemplo `Save3`), sin extensión. Abre el juego y carga esa partida. Los guardados no tienen datos de ninguna cuenta: el juego los acepta en la tuya.

### Advertencias

- Respalda siempre antes de editar o reemplazar guardados.
- Si usas Steam Cloud, el juego puede sobrescribir tus cambios: desactívalo mientras pruebas.
- Los guardados hechos con mods quedan marcados (`bMadeWithMods` y la lista `RequiredMods`) y el juego pide esos mods al cargarlos. El editor muestra esa lista en Valores avanzados y puede quitarla al descargar. Los guardados de este repositorio no la tienen.
- Proyecto de fans no oficial, sin afiliación con Brigada Games ni con Devolver Digital.

### Código abierto

El editor es código abierto con licencia MIT: puedes leerlo, copiarlo, modificarlo y redistribuirlo. Todo el código está sin minificar.

- `src/head.html`: estructura y estilos de la página.
- `src/gvas.part.js`: lector y escritor del formato de guardado de Unreal Engine (GVAS) que usa el juego.
- `src/app.js`: la interfaz y los textos en español e inglés.
- `tools/build.py`: vuelve a armar `index.html` a partir de `src/` (`python tools/build.py`, requiere Python 3).
- `tools/gvas.js`: el mismo lector como módulo de Node.js, para scripts.

Si cambias algo en `src/`, ejecuta `tools/build.py` antes de subir los cambios. Los reportes de errores y las mejoras son bienvenidos en Issues y Pull requests.

### Licencia

MIT, solo para el código fuente de este repositorio (ver `LICENSE`). Quarantine Zone: The Last Check, Miami Zero y sus nombres, marcas y archivos pertenecen a sus dueños.

---

## English

### What's included

| Folder or file | Contents |
| --- | --- |
| `index.html` | The whole editor in a single file. Double-click to open it. |
| `saves/chicago/` | Chicago saves one step away from the good ending and the bad ending (SNAFU). |
| `saves/miami/` | Miami saves on day 15 for the true ending and for Is It Over?. |
| `guia/` | 100% achievement guide in Spanish and English (Markdown and Steam BBCode). Published on Steam: [Spanish guide](https://steamcommunity.com/sharedfiles/filedetails/?id=3858617583); English version coming soon. |
| `src/` | The editor's source code, split into parts. |
| `tools/gvas.js` | The same save reader, for use from Node.js. |

### Requirements

- **To use the editor:** just a modern browser (up-to-date Chrome, Edge, Firefox or Safari). Nothing to install and no internet needed: everything runs on your computer and the file is never uploaded anywhere.
- **For the saves:** the game on Steam. The Miami saves need the **Miami Zero DLC**.
- **To unzip:** the editor gives you a `.zip`; Windows opens it without extra software.
- **Optional, development only:** Python 3 for `tools/build.py` and Node.js 18 or newer for `tools/gvas.js`.

### How to use the editor

1. Close the game and back up your saves (see below).
2. Open `index.html` in your browser, or the online version: https://soyemiso.github.io/QZTLC-SaveEditor/
3. Drag in or pick a save file (`Save0`, `Save1`, ...).
4. Change values with the sliders or by typing the number. Switch language with the ES / EN selector.
5. Type the save number it will be saved as (from 0). The editor recommends the next number after your file's, to keep the original, or the same one, to replace it. Download, unzip the `.zip` and paste the `SaveN` file (no extension) into your saves folder.
6. To edit another save, use the button that removes the current one and load another.

### Where the saves are

| System | Path |
| --- | --- |
| Windows | `%LOCALAPPDATA%\QZSim\Saved\SaveGames\<your SteamID>\` |
| Linux (Proton) | `~/.local/share/Steam/steamapps/compatdata/3419520/pfx/drive_c/users/steamuser/AppData/Local/QZSim/Saved/SaveGames/<SteamID>/` |
| Steam Deck | `/home/deck/.local/share/Steam/steamapps/compatdata/3419520/pfx/drive_c/users/steamuser/AppData/Local/QZSim/Saved/SaveGames/<SteamID>/` |

Saves are named `Save0`, `Save1`, `Save2`... `Save0` is the one at the top of the game's menu. To back up or add a save, copy the file into the same folder and rename it to the next free number.

### Included saves

| File | Campaign | What it is for |
| --- | --- | --- |
| `chicago_final_bueno_dia28` | Chicago | Day 28 with all 5 evacuation quotas met: finish the campaign for **Good Work, Son**. |
| `chicago_final_malo_snafu_dia27` | Chicago | Day 27 with 3 failed evacuations: finish the campaign for **SNAFU**. |
| `miami_final_verdadero_dia15` | Miami DLC | Start of day 15 with full research and the yacht repaired: true ending, **Secrets Revealed**. |
| `miami_is_it_over_dia15` | Miami DLC | Day 15 with the yacht's bridge unfinished: regular ending, **Is It Over?**. |

**How to install them:** copy the file into your saves folder and rename it to the next free number (for example `Save3`), with no extension. Start the game and load that save. The saves hold no account data: the game accepts them on yours.

### Warnings

- Always back up before editing or replacing saves.
- If you use Steam Cloud, the game may overwrite your changes: turn it off while testing.
- Saves made with mods are flagged (`bMadeWithMods` and the `RequiredMods` list) and the game asks for those mods when loading them. The editor shows that list under Advanced values and can remove it when downloading. The saves in this repository do not carry it.
- Unofficial fan project, not affiliated with Brigada Games or Devolver Digital.

### Open source

The editor is open source under the MIT license: you can read, copy, modify and redistribute it. All code is unminified.

- `src/head.html`: page structure and styles.
- `src/gvas.part.js`: reader and writer for the Unreal Engine save format (GVAS) the game uses.
- `src/app.js`: the interface and the Spanish and English texts.
- `tools/build.py`: rebuilds `index.html` from `src/` (`python tools/build.py`, needs Python 3).
- `tools/gvas.js`: the same reader as a Node.js module, for scripts.

If you change anything in `src/`, run `tools/build.py` before committing. Bug reports and improvements are welcome through Issues and Pull requests.

### License

MIT, for the source code in this repository only (see `LICENSE`). Quarantine Zone: The Last Check, Miami Zero and their names, trademarks and files belong to their owners.

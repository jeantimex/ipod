# iPod 3D

Explore the **iPod JS** simulator in your browser. Try the [original 2001 iPod](https://jeantimex.github.io/ipod/original/), [iPod Video](https://jeantimex.github.io/ipod/), or [iPod classic with Cover Flow](https://jeantimex.github.io/ipod/classic/). The project recreates iPod OS menus and controls in JavaScript using Three.js.

## Original iPod (2001)

[![Original 2001 iPod simulator showing the monochrome Playlists menu, mechanical scroll wheel and four outer buttons](public/ipod-original.jpg)](https://jeantimex.github.io/ipod/original/)

[Open the 2001 iPod](https://jeantimex.github.io/ipod/original/) for a 3D take on [Apple Music’s 404 player](https://music.apple.com/gb/album/abcdefg-single/1853397700). Drag the inner wheel to browse, press the center to select, and press Menu to go back. During playback, turn the wheel for volume or press the center, turn to seek, then press again to confirm.

All three models share the 2001 player’s 15 playlists and UK song previews without a MusicKit token. The fifth-generation iPod and Classic load album artwork on demand from Apple. Run `node scripts/preview-artwork.mjs` to refresh the artwork index when the catalog changes. Vite fetches the public catalog in development and at build time. If the catalog is unavailable, the player uses bundled music. The monochrome display uses [ChicagoKare by Duane King](https://github.com/KingDuane/Chicago-Kare) under the [MIT license](public/ChicagoKare-LICENSE.txt).

## iPod Video (2005)

The fifth-generation iPod is built with Three.js, TypeScript, and Vite. Rotate it to catch the light on the polished steel back, inspect the 30-pin dock connector, or switch among the classic white, classic black, and U2 Special Edition finishes. The model is built in code, from the click wheel to the engraved rear markings.

We’re recreating the whole iPod OS experience in the browser. The click wheel drives a custom interface with music and video playback, live EQ, a photo library, contacts, world clocks, a calendar, a stopwatch, screen lock, and five bundled games. The recreation is ongoing.

![White fifth-generation iPod viewed from the front, with the Music menu highlighted and two colorful particle waves behind it](docs/ipod-viewer.png)

<p align="center">
  <img src="docs/u2-angle.jpg" width="49%" alt="U2 Special Edition at a three-quarter angle showing the red click wheel and glossy black face">
  <img src="docs/u2-back.jpg" width="49%" alt="Rear of the U2 Special Edition with black chrome and engraved signatures">
</p>

## Inside the iPod

Try these six features in the [live demo](https://jeantimex.github.io/ipod/) without signing in. The white iPod below uses the default music and video library.

| Music                                                                                                                                  | Video                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![White iPod playing Vibe Yes by jeantimex at 1:31 with the Human.exe cover](docs/feature-music.jpg)                                   | ![White iPod playing the iPod + iTunes Rock commercial at 0:24, with two dancing silhouettes on pink](docs/feature-video.jpg)                            |
| Open **Music → Albums → Human.exe** and play _Vibe Yes_. Turn the wheel to change the volume, or press Center and turn to seek.        | Open **Videos → Movies** and play _iPod + iTunes: Rock_. Press Center to reveal the timeline and turn the wheel to scrub through the clip.               |
| **Photos**                                                                                                                             | **Games**                                                                                                                                                |
| ![Photo Library grid with 30 colorful dance and portrait thumbnails](docs/feature-photos.jpg)                                          | ![Solitaire in progress with seven columns of cards on green felt](docs/feature-games.jpg)                                                               |
| Browse **Photos → Photo Library** with the wheel. Press Center to open a photo or Play to start a slideshow with a playlist.           | Open **Extras → Games** for Brick, Music Quiz, Parachute, Solitaire and 1A2B. In Solitaire, turn the wheel to select a card and press Center to move it. |
| **Audiobooks**                                                                                                                         | **Settings**                                                                                                                                             |
| ![Down the Rabbit-Hole playing in chapter one of Alice’s Adventures in Wonderland](docs/feature-audiobooks.jpg)                        | ![Settings menu with Shuffle highlighted above Repeat, Volume Limit and Backlight Timer](docs/feature-settings.jpg)                                      |
| Open **Music → Audiobooks** to listen to _Alice’s Adventures in Wonderland_. Jump between chapters or resume from your saved position. | Use **Settings** to customize the main menu, change shuffle and repeat modes, set a volume limit or adjust the backlight.                                |

## Explore the viewer

| To                              | Action                                                                                                                                                                                   |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rotate and zoom                 | Drag outside the click wheel to rotate. Scroll or pinch to zoom.                                                                                                                         |
| Restore the front view          | Select the circular arrow in the lower-left corner.                                                                                                                                      |
| Change the finish               | Select a color swatch beneath “5th generation.”                                                                                                                                          |
| Move the menu highlight         | Slide clockwise or counterclockwise around the wheel, or tap its right or left side. Press the center to open the highlighted item and MENU to return. The Hold switch locks navigation. |
| Send a ripple through the waves | Click or tap the particle backdrop to create a ripple and shift its colors.                                                                                                              |
| Switch the lighting theme       | Use the sun and moon control in the upper-right corner.                                                                                                                                  |

With the viewer focused, use the Up and Down arrow keys to browse, Enter to select, and Escape to go back.

While browsing, press **Play/Pause** or **Space** to pause or resume the current queue. Moving the highlight to another album keeps your place in the current song. To change tracks, open the album and press Center on a song.

## Pick up where you left off

The viewer follows your system light or dark appearance by default. The sun and moon control can switch between those two themes manually; click it again to resume following the system. The iPod remembers that choice, its finish, and system settings in this browser’s `localStorage`. Your EQ preset, shuffle and repeat modes, volume limit, brightness, language, and Main Menu shortcuts carry over between visits. Music and videos share the same saved playback volume. The Calendar also remembers its alarm mode.

Refresh during a song and open **Now Playing** to find the same track, queue, and playback position. Playback starts paused. Press the bottom of the click wheel to continue. Clearing this site’s browser data removes the saved preferences and playback position.

The iPod OS interface is available in English, Simplified Chinese, Traditional Chinese, Japanese, French, German, Spanish, and Korean. Change it under **Settings → Language**. Song, artist, album, and photo names stay in the language supplied by the library.

## Apple Music on GitHub Pages

Open **Settings → Apple Music → Sign In** and authorize the app in Apple's popup. Full playback requires an Apple Music subscription and browser support for protected media. On the **2001 iPod**, Playlists, Artists, Albums and Songs appear directly on the main menu. This model plays audio only. On **iPod Video and Classic**, **Music** shows your library playlists, artists, albums and songs. **Videos → Music Videos** plays library videos on the iPod screen. Press Play/Pause to pause or resume, turn the wheel to adjust volume, or press Center to toggle seeking. MENU pauses the video and returns to the list. Use **Refresh Library** to pick up changes, or **Sign Out** to restore the default menus and paused preview queue. MusicKit playback bypasses the built-in player’s spectrum, EQ, lyrics and bookmarks.

<details>
<summary>Screenshot guide · Sign in, browse, refresh and sign out</summary>

1. Open **Settings**, select **Apple Music**, then press Center on **Sign In**. Complete authorization in Apple's popup. If it doesn't appear, allow popups for the viewer and try again.

   <img src="docs/guide-settings.png" width="45%" alt="Settings with Apple Music highlighted">
   <img src="docs/guide-sign-in.png" width="45%" alt="Apple Music with Sign In highlighted">

2. Press **MENU** twice to return home. Open **Music** for playlists, artists, albums and songs, or **Videos → Music Videos** to watch on the iPod screen.

   <img src="docs/guide-library.png" width="45%" alt="Music menu after authorization">

3. Return to **Settings → Apple Music**. Choose **Refresh Library** after editing your library elsewhere. Choose **Sign Out** to stop streaming and restore the default library. The menu will show **Sign In** again.

   <img src="docs/guide-refresh.png" width="45%" alt="Refresh Library selected">
   <img src="docs/guide-sign-out.png" width="45%" alt="Sign Out selected">

These screenshots use a test session to keep personal library data out of the guide.

</details>

### Set up MusicKit for a new deployment

If you're using the live demo, follow the sign-in steps above. Only the site operator needs a developer key. A fresh checkout works with local media and contains no signing credentials.

1. As an Apple Developer Program Account Holder or Admin, [register a Media ID and create a Media Services key](https://developer.apple.com/help/account/configure-app-capabilities/create-a-media-identifier-and-private-key/). Use a description such as `iPod Studio`, enable MusicKit and associate the key with the Media ID.
2. Download the private key outside this repository. Keep the Key ID and the Team ID from your [membership information](https://developer.apple.com/account/). Never place the private key in a Vite variable or in `public/`.
3. From the repository root, replace the example IDs and key path below. The script signs a [developer token](https://developer.apple.com/documentation/applemusicapi/generating-developer-tokens) locally and sets `VITE_APPLE_MUSIC_TOKEN` in the ignored file `.env.production.local`.

```powershell
npm run musickit:token -- TEAMID1234 KEYID12345 "$HOME\Keys\AuthKey_KEYID12345.p8"
```

4. Review the public media folders before running `npm run deploy`. The build includes the signed token, which is visible to visitors. Repeat the signing and deployment steps before the 90-day expiry printed by the script.

The production token's only allowed origin is `https://jeantimex.github.io`. All paths on that host share an origin. The production app additionally checks for the `/ipod/` path before loading MusicKit. An isolated domain is required for a separate origin.

### Key renewal, handoff and forks

- **Renew a token.** Use the same Team ID, Key ID and private key to rerun `npm run musickit:token` with the arguments above. Rebuild and redeploy before expiry. Changing the local environment file alone leaves the existing site unchanged.
- **Take over an existing site.** Ask the Apple Developer team administrator to issue a new Media Services key associated with the existing Media ID. Sign and deploy with the new key, verify sign-in and playback, then retire the old key once other deployments have migrated. Keep the private key outside the checkout. Never put it in a client-side environment variable, commit, issue or screenshot.
- **Deploy a fork.** Register your own Media ID and key. Replace the production origin in [the signing script](scripts/musickit-token.mjs) and the origin and path check in [the player](src/device/apple-music.ts). Match the project path in the `deploy` script in [package.json](package.json). For example, a site at `https://example.github.io/player/` uses the origin `https://example.github.io` and the path `/player/`. Generate a new token after changing the origin.

### Test MusicKit locally

Regular `npm run dev` uses the shared preview library. To test with Apple Music, substitute your own IDs and private key path in this PowerShell command.

```powershell
npm run dev:musickit -- TEAMID1234 KEYID12345 "$HOME\Keys\AuthKey_KEYID12345.p8"
```

Open [localhost on port 5258](http://localhost:5258/) and select **Settings → Apple Music → Sign In**. Allow Apple's popup. The command starts Vite on localhost with a separate one-hour developer token restricted to that exact origin. Restart the command to renew it. It leaves the production token file unchanged. Keep both the key and any local configuration outside Git.

## How it works

### Building the iPod in code

The iPod model is pure TypeScript and Three.js. Every piece of its geometry is generated at runtime, without Blender, Sketch, or imported 3D models. The case starts with a rounded outline measured in centimetres. The geometry builder joins rings of vertices around that outline to form the curved edges, then cuts openings for the screen, headphone jack, hold switch, and dock connector. The dock has its own recessed housing, tongue, and individual contacts, so looking into the port from an angle reveals its depth. [Case geometry](src/device/case-geometry.ts) · [Dock connector](src/device/dock.ts)

Separate materials give the polished steel back, glossy polycarbonate faceplate, and matte click wheel their different reflections. The wheel and center button are thin discs. Narrow shaded rings around them suggest contact shadows, and a canvas-drawn mask supplies the white MENU lettering and playback symbols. [Model assembly](src/device/ipod.ts) · [Rear shell](src/device/rear-shell.ts)

### Rendering the iPod OS with HTML-in-canvas

1. **Turn the wheel.** A ray from the camera locates the pointer on the wheel, even when the iPod is tilted. The change in angle moves the menu highlight. Pressing Center opens a submenu, and MENU returns to the previous screen with its selection and scroll position. [Click-wheel input](src/studio/click-wheel.ts) · [Menu navigation](src/device/display.ts)
2. **Paint the interface.** TypeScript updates HTML elements for the title bar, battery, menu rows, and app panels. CSS gives them the iPod layout. The LCD renderer checks for `requestPaint()` and `drawElementImage()` and uses them to paint that HTML into a 640 × 480 canvas. When the native path is unavailable, it loads `html2canvas` to capture the same DOM. [LCD renderer](src/device/lcd-surface.ts) · [LCD styles](src/device/lcd.css)
3. **Put the pixels on the device.** Three.js uses the finished frame as a `CanvasTexture` on the screen material’s `emissiveMap`. That makes the menu luminous and keeps it in perspective as the iPod rotates. Submenu transitions slide the outgoing and incoming frames beneath the stationary header. Video playback and the arcade games supply their own canvas frames to the same screen. [Display material](src/device/display.ts) · [Video player](src/device/video-player.ts)

## Developer quick start

Use Node.js 20.19+ on the 20.x line, or 22.12 and later, and a browser with WebGL 2 support.

```sh
git clone https://github.com/jeantimex/ipod.git
cd ipod
npm ci
npm run dev
```

Open the local URL printed by Vite. To type-check the project, build it into `dist/`, and preview the production build, run

```sh
npm run build
npm run preview
```

## Add a fallback album

A fresh checkout includes an empty `public/music/` directory with a tracked `.gitkeep`. You can run the viewer immediately. To supply fallback music when the preview catalog is unavailable, create `public/music/my-album/` and copy your MP3 and cover image into it. This example uses the following filenames.

```text
public/music/
  .gitkeep
  library.json
  my-album/
    01-opening.mp3
    cover.jpg
```

Create `public/music/library.json` with the following contents, substituting your own metadata and filenames.

```json
[
  {
    "title": "Opening",
    "artist": "Your Artist",
    "album": "My Album",
    "track": 1,
    "file": "music/my-album/01-opening.mp3",
    "cover": "music/my-album/cover.jpg"
  }
]
```

Save the file, reload the viewer, and open **Music → Artists → Your Artist → My Album → Opening**. Press the center button to play. On **Now Playing**, turn the wheel to change volume and press the bottom button to pause or resume.

To expand the library, append one JSON object per track. All six fields are required. Use nonempty strings for the text fields and a positive integer for `track`. Write `file` and `cover` relative to `public/`, starting with `music/`. Tracks on the same album can share a cover.

**Songs** follows the JSON array order. **Artists** groups by artist name. **Albums** follows each album’s first appearance in the array and sorts its songs by track number. The viewer reads the catalog on page load, so refreshing picks up edits during development.

Add optional `genre` and `composer` strings to enable browsing by those credits. Untagged tracks appear under **Unknown Genre** or **Unknown Composer**. In **Now Playing**, hold Next or Previous to scan through the current song. From the progress bar, press Center to scrub, again to view the full album cover, and again to rate the song. Tracks without available artwork skip the cover view. Turn the wheel to set zero to five stars, then press Center to advance to the next view. Ratings are saved in this browser by track file path. **Music → Playlists → Top Rated** automatically includes four- and five-star tracks, highest rated first. Playlist membership and order are stored locally. The language playlists follow the current catalog, and Top Rated updates as you turn the wheel.

For synced lyrics, place a UTF-8 SRT file beside the MP3 and add an optional `"lyrics": "music/my-album/01-opening.srt"` field. Press Center once from the rating screen to open lyrics. The current line follows playback. Use the wheel to read ahead or back; after three seconds it follows the song again. Press Center to return to progress.


If **Songs** stays empty, open `music/library.json` relative to the viewer URL and check the browser console for a catalog warning. If a song appears but fails to play, open its `file` path relative to the same URL and check that the filename and capitalization match.

Hold Center on a song to add it to **Music → Playlists → On-The-Go**. Hold Center on a song inside On-The-Go to remove it. Below the tracks, **Save Playlist** stores the mix as **New Playlist 1**, then **New Playlist 2**, and so on. **Clear Playlist** empties only the current draft. Both commands ask for confirmation. Drafts and saved mixes persist in this browser.

## Audiobooks

Open **Music → Audiobooks → Alice's Adventures in Wonderland** for the complete 12-chapter recording read by Kara Shallenberg. Turn the Click Wheel to a chapter and press Center to play it, or choose **Resume** to continue from your bookmark. Next jumps to the next chapter. Previous restarts the current chapter, or goes back one chapter if pressed in its first three seconds. Each book remembers your place in this browser, including after playing music or refreshing. The bundled audio and cover come from the [LibriVox edition](https://librivox.org/alices-adventures-in-wonderland-by-lewis-carroll-4/).

To add your own book, add a record to the music catalog with the usual track fields and `"kind": "audiobook"`. For chapter navigation, include a `chapters` array with a `title` and a `start` time in seconds for each chapter, starting at zero in ascending order.

## Add a video

Copy an MP4 into `public/videos/` and create `public/videos/library.json`. The demo uses H.264 video and AAC audio at 640×360. Under **Videos → Video Settings → Widescreen**, **On** shows the whole frame with letterboxing for wide movies. **Off** crops wide movies to fill the 4:3 LCD. The setting defaults to On and is saved in this browser.

```json
[
  {
    "title": "My Music Video",
    "file": "videos/my-music-video.mp4",
    "categories": ["Movies", "Music Videos"]
  }
]
```

On [iPod classic](https://jeantimex.github.io/ipod/classic/), **Videos → Settings → Fullscreen** defaults to Off for letterboxed playback. Turn it on to crop to the LCD. Captions require a readable subtitle track. TV Out and TV Signal only save simulated preferences. To add a clip to named Classic video playlists, include a field like `"playlists": ["Favorites"]` in its catalog entry.

Use a `file` path relative to `public/`. Choose one or more categories from `Movies`, `Music Videos`, `TV Shows`, and `Video Podcasts`. A video can appear in multiple menus using one MP4.

Reload the viewer and open **Videos → Music Videos → My Music Video**. Press Center to show the scrubber, then turn the wheel to seek forward or backward. On the fifth generation press Center again to return to volume control. On Classic the next press opens brightness and the following press returns to volume control. Play/Pause works in either mode. Tap Previous or Next to jump ten seconds, or press MENU to return to the list.

## Add contacts

Open **Extras → Contacts**, highlight a name, and press Center to read the contact card. The wheel scrolls longer cards. Under **Settings → Contacts**, you can choose the name display order and sort order independently.

Create `public/contacts/library.json` with one entry per person. Fields appear in the order listed.

```json
[
  {
    "firstName": "Alex",
    "lastName": "Rivera",
    "fields": [
      { "label": "Email", "value": "alex@example.com" },
      { "label": "Website", "value": "https://example.com" }
    ]
  }
]
```

Git tracks only `public/contacts/.gitkeep` on the source branch. Deploying publishes the local contact list to the public site and its `gh-pages` history, so include only details intended for publication.

## Project layout

- `src/device/` builds the case, ports, front controls, display, and engraved back in centimetres.
- `src/studio/` sets up the lighting, camera gestures, floor reflection, and render loop.
- `src/waves/` contains the particle and note geometry, the Material color cycle, and their shared GLSL shaders.
- `src/main.ts` connects the viewer to the startup screen and theme switch.

Run `npm run format` to format the project or `npm run format:check` to check it without editing files.

## Deploy to GitHub Pages

From the checkout containing the library you want to publish, run `npm run deploy` with push access to its GitHub remote. The script builds for the `/ipod/` project path and publishes `dist/` to the `gh-pages` branch. For a fork with a different repository name, update the deploy script’s `--base=/ipod/` to match its Pages path. In the repository’s Pages settings, select the root of `gh-pages` as the publishing source.

On source branches, Git tracks only the `.gitkeep` file in each of `public/music/` and `public/videos/`. The catalogs and media stay local. Vite copies both directories into the build, so deploying from a populated checkout publishes their contents to the public site **and to the history of the `gh-pages` branch**. A fresh checkout deploys empty libraries until you add your media and catalogs.

## License

The code is licensed under [MIT](LICENSE).

The shuffle and repeat icons are by [Adrien Coquet](https://thenounproject.com/creator/coquet_adrien/) and [Proicon](https://thenounproject.com/creator/boypurwa78/) from the [Noun Project](https://thenounproject.com/), used under Creative Commons licenses. [Shuffle icon](https://thenounproject.com/icon/shuffle-1766485/) · [Repeat icon](https://thenounproject.com/icon/repeat-8462984/)

## Apple campaign media

Photos includes four individually cropped dancers from a [Pinterest collage](https://www.pinterest.com/pin/52213676902437925/). Another 20 images come from Apple's iPod campaigns. Four are print ads, including the two 2003 _Wired_ spreads, and sixteen are frames from the Rock, Hip-Hop, Breakdance, Saturday Hip-Hop, and Stereo Rock commercials linked below. [Silhouette print collection](https://archive.org/details/i-pod-wildpostings) Six portraits from a [Pinterest silhouette collage](https://i.pinimg.com/originals/d5/59/09/d55909b1f9ad8ceac35838c810d2800a.jpg) are mixed throughout the grid.

The local Movies catalog features eight Apple silhouette commercials. Their MP4s follow the same ignored-media setup as the other movies. [Rock](https://archive.org/details/i-pod-ad-rock-itunes-4-480) · [Hip-Hop](https://archive.org/details/ipod_hiphop_45) · [Breakdance](https://archive.org/details/ipod-breakdance-30_480) · [U2 – Vertigo](https://archive.org/details/ipod-vertigo_m480) · [Saturday Hip-Hop](https://archive.org/details/apple-saturday-hip-hop-m-480) · [Island](https://archive.org/details/island_20220427) · [Stereo Rock](https://archive.org/details/streo-taking-ipod-8-31) · [Party](https://archive.org/details/apple_ipoditunes-party-animated_848x496)

## Calendar events

Open **Extras → Calendar → All**. A dot marks dates with events. Turn the wheel to a date, press Center for its agenda, then select an event for the time, location, and notes.

The bundled calendar includes U.S. federal holidays observed in 2026 and 2027. For example, July 3, 2026 shows Independence Day (observed). [U.S. Office of Personnel Management holiday schedules](https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/)

To replace the sample, place an iCalendar file at `public/calendars/library.ics`. Use one `VEVENT` per occurrence, with `DTSTART`, an optional exclusive `DTEND`, `SUMMARY`, `LOCATION`, and `DESCRIPTION`. Use UTC or include a `VTIMEZONE` for zoned times. Export recurring events as individual occurrences. Git ignores the override, but deploying publishes it with the site.

**Extras ? Calendar ? To Do** reads tasks from the same file. Add a `VTODO` with a `SUMMARY`, optional `DUE` and `DESCRIPTION`, and `STATUS:COMPLETED` for a finished task. The wheel browses tasks and Center opens their details. The bundled calendar includes two sample tasks.

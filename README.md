# iPod 3D

[**Live demo**](https://jeantimex.github.io/ipod/)

An interactive 3D recreation of the 2005 fifth-generation iPod, built with Three.js, TypeScript, and Vite. Rotate the iPod to catch the light on its polished steel back, inspect the 30-pin dock connector, or switch between the white and black finishes. The model is built in code, from the click wheel to the engraved rear markings.

![White fifth-generation iPod viewed from the front, with the Music menu highlighted and two colorful particle waves behind it](docs/ipod-viewer.png)

## Explore the viewer

| To                              | Action                                                                                                                                                                                   |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rotate and zoom                 | Drag outside the click wheel to rotate. Scroll or pinch to zoom.                                                                                                                         |
| Restore the front view          | Select the circular arrow in the lower-left corner.                                                                                                                                      |
| Change the finish               | Select a color swatch beneath “5th generation.”                                                                                                                                          |
| Move the menu highlight         | Slide clockwise or counterclockwise around the wheel, or tap its right or left side. Press the center to open the highlighted item and MENU to return. The Hold switch locks navigation. |
| Send a ripple through the waves | Click or tap the particle backdrop to create a ripple and shift its colors.                                                                                                              |
| Switch the lighting theme       | Use the sun and moon control in the upper-right corner.                                                                                                                                  |

With the viewer focused, use the Up and Down arrow keys to browse, Enter to select, and Escape to go back. The menu uses HTML rendered onto the LCD texture, with a DOM snapshot fallback for browsers without native HTML-in-canvas support.

## Run locally

Use Node.js 20.19+ on the 20.x line, or 22.12 and later, and a browser with WebGL 2 support. From the repository root, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To type-check the project, build it into `dist/`, and preview the production build, run

```sh
npm run build
npm run preview
```

## Project layout

- `src/device/` builds the case, ports, front controls, display, and engraved back in centimetres.
- `src/studio/` sets up the lighting, camera gestures, floor reflection, and render loop.
- `src/waves/` contains the particle and note geometry, the Material color cycle, and their shared GLSL shaders.
- `src/main.ts` connects the viewer to the startup screen and theme switch.

Run `npm run format` to format the project or `npm run format:check` to check it without editing files.

## Deploy to GitHub Pages

Run `npm run deploy` from a checkout with push access to this repository. It builds the viewer for the `/ipod/` project path and publishes the contents of `dist/` to the `gh-pages` branch. GitHub Pages serves the root of that branch.

## License

The code is licensed under [MIT](LICENSE). The menu tick is a 28 ms excerpt at 0:06.26 from Auditory Coder's recording of an 80 GB iPod classic. A redistribution license for the recording has not been verified. [Original recording](https://www.youtube.com/watch?v=N6ZftQwlDFU&t=6s)

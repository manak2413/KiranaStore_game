MANAK KIRANA STORE - FACE REFINEMENT BUILD

Folder structure:
- index.html: game page and interface
- css/style.css: page styling
- js/game.js: bundled Three.js r180 and game logic
- assets/avatar.jpg: HUD avatar asset
- RUN_GAME.bat: starts a local Python web server and opens the game

RUN (recommended on Windows):
1. Extract the ZIP completely.
2. Open the Manak_Kirana_Game folder.
3. Double-click RUN_GAME.bat.
4. Keep the black server window open while playing.
5. The game opens at http://localhost:8000

Alternative:
- If Python is installed, run: python -m http.server 8000
- Then visit http://localhost:8000
- You may also try opening index.html directly in Chrome/Edge.

FACE UPDATE:
- Only the modeled face section in js/game.js was adjusted.
- The two protruding cheek spheres were removed completely.
- The face silhouette, eye placement, brows, nose, moustache, mouth and swept hairstyle were refined toward the supplied cartoon reference.
- The face is built from Three.js geometry; no face photograph/image plane is applied to the character.
- Body, hands, arms, clothes, product pickup/drop animation and movement logic were not intentionally changed.

TECHNOLOGY:
- HTML, CSS and JavaScript.
- Three.js r180 is bundled inside js/game.js; no npm install is required.
- The Google Font is optional; a system-font fallback is provided.

TESTING:
- JavaScript syntax check passed with Node.js.
- The project should be tested in Chrome/Edge on the target computer with WebGL enabled.

NEW 3D HEAD UPDATE:
- js/face_model.js contains the new head mesh: Skin (head, ears, nose, neck), Eyes, Eyelashes, Eyebrows, Mustache, Lips, Hair.
- index.html loads face_model.js before game.js.
- In js/game.js only the player head section, the manakHead() helper and the player skin colour were changed.
- To hide a part: head.add(manakHead(["Mustache"])). Head size: MANAK_SIZE.

LOADING + HOME SCREEN UPDATE:
- js/intro.js + css/intro.css: scooter loading screen, home screen, Play Game button.
- Loading ka time: LOAD_SECONDS (js/intro.js).
- Player ke kapde: PLAYER_LOOK (js/game.js).

V3 UPDATE: Wardrobe (js/shop.js), Levels, VIP customer (Level 3+), Auto Helper (50,000 coins, gulabi gola),
phone par joystick neeche beech me, naya phone HUD.

V4: 100 levels (tick/taala), purana level alert, VIP aur shuru ka text hataya, gole door kono me, phone HUD chhota, speed behtar.

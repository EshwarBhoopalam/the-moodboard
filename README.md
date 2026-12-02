# THE MOODBOARD
A Drive-backed creative workspace by Muse Hues Design Studio.

## Open the studio
[Launch THE MOODBOARD](https://script.google.com/macros/s/AKfycbyw4dxiOXjxF8w_FAtnU8gVpOVRP70v_uN3ieCCjr1KKfwFd0omT-sPWCMyBS1SPvL9/exec). Sign in with the same Google account on every device. Each account owns its own workspace. Wait for **Saved to your Drive** before switching devices. Reopening or returning to the app loads newer saved changes. Simultaneous edits on different devices are protected by a revision check; they are not merged.

## Board tools
Click a tool or drag it onto the canvas. Edit titles and note text directly. Drag a card by its top edge, or focus its handle and use the arrow keys. Use its options menu to edit, move to Unsorted or move to Trash. The Home menu opens workspace boards.

| Tool | What it does |
| --- | --- |
| Note, Link, To-do | Write and edit notes, open web references and tick individual tasks. |
| Line | Click two cards or two canvas positions to draw a connector. Click a line to change its colour or move it to Trash. |
| Board | Create a child board and open it from its parent card. |
| Column | Group cards by dragging their top edges onto a column. Drag the column to move the group. |
| Comment | Add a comment card and replies within your workspace. |
| Table | Edit cells directly and add rows and columns. |
| More | Sketch, Color, Document, Audio, Map, Video and Heading. Maps open their supplied URL. Audio and video uploads open their original files. |
| Add image, Upload | Add an image with a caption or attach a file. In the cloud version, originals are separate Drive files; boards keep a small image preview. |
| Draw | Sketch with a mouse, touch or pen and place the drawing on the board. |
| Trash, Unsorted | Restore removed cards or hold cards outside the canvas. |
| View, Find, Undo and Redo | Adjust zoom, locate a card by its title or notes, and step through your current editing session. |

Export opens the production brief. Copy or download it, or use **Update Drive brief** to create or refresh a private text file. Share that file using Drive or select it in ChatGPT. Attach original images when asking for a visual review.

## Windows and Android
The EXE opens the live studio in a dedicated Edge or Chrome window with a separate browser profile. Android uses an installable APK that opens the studio in a browser-powered app tab. Both require internet access and Google sign-in. On Android, download the APK and open it to install. When an Android device or a managed Windows PC prohibits sideloading, use the web link. These packages are distributed directly by the studio.

## Storage and scope
There is no studio-imposed board count or storage subscription. Google Drive capacity, Apps Script request and runtime quotas, browser memory, and workspace size still limit usage. Use a Drive link for very large media. Text briefs are snapshots. Collaboration through shared live canvases, rich-text formatting, live collaborative comments, and complete Milanote feature parity are not implemented.

## Run your own copy
Create a standalone Apps Script project. Copy Code.gs and create an HTML file named Index containing Index.html. Enable the manifest in Project Settings and replace appsscript.json. If using a standard Google Cloud project, enable its Drive API. Deploy as a web app executing as **User accessing the web app**, with access for **Anyone with a Google account**. Open Index.html directly in a browser for a local-only workspace.

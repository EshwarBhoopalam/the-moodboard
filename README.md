# THE MOODBOARD
A visual workspace by Muse Hues Design Studio for collecting references and preparing production briefs.

## Try it locally
Download Index.html and open it in a modern browser. Create a board and arrange notes, images, links, checklists and colour swatches. Local changes are saved in the current browser.

## Use Google Drive across devices
Create a standalone project in Google Apps Script. Copy Code.gs into the script editor and add an HTML file named Index with the contents of Index.html. In Project Settings, enable the manifest in the editor and replace appsscript.json with the supplied manifest. The manifest enables the advanced Google Drive service. If using a standard Google Cloud project, also enable the Drive API for that project.

Deploy as a web app. Choose **User accessing the web app** for execution and **Anyone with a Google account** for access. Open the deployment URL and authorize Drive access. Use the same deployment URL and Google account on each device. Reload to fetch changes from another device. Each visitor has a separate workspace.

## Use a board for production
Open Production brief to copy or download the board text. In the Google-hosted version, Update Drive brief writes a text file in your own Drive. Select that file from a connected Drive in ChatGPT or attach the download. Refresh the brief after editing a board. Attach original images separately when asking for a visual review.

## Prototype limits
Storage depends on the browser or Google account and Apps Script quotas. The prototype embeds resized images in one workspace file. Very large collections, real-time collaboration, nested boards and direct ChatGPT editing are outside this version.

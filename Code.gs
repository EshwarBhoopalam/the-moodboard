function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('THE MOODBOARD')
    .addMetaTag('viewport','width=device-width, initial-scale=1');
}
function locked_(operation) {
  const lock = LockService.getUserLock();
  lock.waitLock(20000);
  try { return operation(); } finally { lock.releaseLock(); }
}
function loadWorkspace_(id) {
  const media = Drive.Files.get(id, {alt:'media'});
  const data = typeof media === 'string' ? JSON.parse(media) :
    typeof media.getDataAsString === 'function' ? JSON.parse(media.getDataAsString()) :
    typeof media.getContentText === 'function' ? JSON.parse(media.getContentText()) : media;
  if (!data || !Array.isArray(data.boards) || !Number.isInteger(data.version)) {
    throw Error('Could not read the saved workspace.');
  }
  return data;
}
function readWorkspace() {
  return locked_(() => {
    const id = PropertiesService.getUserProperties().getProperty('workspace');
    return id ? loadWorkspace_(id) : null;
  });
}
function saveWorkspace(state, expected) {
  return locked_(() => {
    const props = PropertiesService.getUserProperties();
    const id = props.getProperty('workspace');
    const prior = id ? loadWorkspace_(id) : null;
    if ((prior ? prior.version : 0) !== expected) throw Error('Another device saved changes. Export your brief before reloading.');
    if (!Array.isArray(state.boards) || !state.boards.length) throw Error('Missing boards');
    state.version = expected + 1;
    const blob = Utilities.newBlob(JSON.stringify(state),'application/json','THE MOODBOARD workspace.json');
    if (id) Drive.Files.update({},id,blob);
    else props.setProperty('workspace', Drive.Files.create({name:blob.getName()},blob,{fields:'id'}).id);
    return state.version;
  });
}
function publishBrief(boardId, title, content) {
  if (!/^[a-zA-Z0-9-]{1,64}$/.test(boardId)) throw Error('Invalid board');
  return locked_(() => {
    const props = PropertiesService.getUserProperties();
    const key = 'brief.' + boardId;
    const id = props.getProperty(key);
    const blob = Utilities.newBlob(content,'text/plain',title + ' - production brief.txt');
    const meta = {name:blob.getName()};
    const opts = {fields:'id,webViewLink'};
    const file = id ? Drive.Files.update(meta,id,blob,opts) : Drive.Files.create(meta,blob,opts);
    props.setProperty(key,file.id);
    return file.webViewLink || 'https://drive.google.com/open?id=' + file.id;
  });
}
function saveAsset(name, mime, encoded) {
  const blob = Utilities.newBlob(Utilities.base64Decode(encoded), mime, name);
  const file = Drive.Files.create({name:name}, blob, {fields:'id,webViewLink'});
  return {url:file.webViewLink || 'https://drive.google.com/open?id=' + file.id};
}

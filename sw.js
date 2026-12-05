// Keep index.html's data-release in sync with CACHE on every release.
const CACHE='itlab-public-20261205-transition';
const FILES=['./assets/parkride-film-cover.svg','./assets/flashcard-photos.css?v=20261203-realistic-learning','./assets/parkride-scene-photos.css?v=20261203-realistic-learning','./assets/learning-photo-1.css','./assets/learning-photo-2.css','./assets/learning-photo-3.css','./assets/learning-photo-4.css','./assets/learning-photo-5.css','./assets/learning-photo-6.css','./assets/learning-photo-7.css','./assets/method-example-art.css?v=scope-20261203','./assets/parkride-evidence/authority.mp3','./assets/parkride-evidence/authority.webp','./assets/parkride-evidence/exception.mp3','./assets/parkride-evidence/exception.webp','./assets/parkride-evidence/tailoring.mp3','./assets/parkride-evidence/tailoring.webp','./IT-Lab-1-QR.png','./it-lab-qr.html','./assets/header/student-study-motion.webp','./home-banner.js?v=3','./responsive.css?v=20261202-panel','./responsive.css?v=20261202-portrait','./helper-avatar.js?v=20261202-robot','./assets/helper/green-helper.json?v=2','./assets/helper/CREDITS.md','./vendor/lottie/lottie-svg-5.13.0.min.js','./vendor/lottie/LICENSE.md','./help-bot.js?v=20261203-modules-assignments','./help-bot.css?v=20261202-compact','./search.js?v=20261203-scope-management','./reviewer.js?v=20261130-34','./ai-pilot.js?v=20261130-34','./reviewer.css?v=20261130-34','./review-logic.js?v=20261130-33','./reviewer.js?v=20261130-33','./reviewer.css?v=20261130-33','./review-policy.json','./app.js?v=20261204-update-ack','./document-import.js?v=20261130-33','./document-import.js?v=20261130-32','./vendor/jszip/jszip-3.10.1.min.js','./vendor/jszip/LICENSE.markdown','./app.js?v=20261130-32','./search.js?v=20261130-32','./search.css?v=20261130-30','./app.js?v=20261130-30','./layout.css?v=20261130-29','./app.js?v=20261130-29','./install.js?v=20261130-28','./brand.css?v=20261204-update-and-map','./icons/itlab-logo-192.png','./icons/itlab-logo-512.png','./icons/itlab-apple-180.png','./icons/itlab-favicon-64.png','./manifest.webmanifest?v=20261130-26','./glass.css?v=20261130-25','./downloads.js?v=20261202-topbar','./downloads.js?v=20261130-33','./downloads.css?v=20261202-status','./pdf-viewer.js?v=20261130-23','./people.html','./people.js?v=20261203-realistic-learning','./people.css','./style.css?v=20261130-22','./parkride.css?v=20261130-22',"./film.html", "./film-entry.js", "./ParkRide_Captions.vtt", "./ParkRide_Question_Companion.pdf", "./Lesson_Transcript.txt", "./Film_Chapters.txt", "./Question_Explanations.json", "./ParkRide_Four_Voice_Sample.mp3", "./Conversation_Transcript.txt", "./film-scene-01.jpg", "./film-scene-02.jpg", "./film-scene-03.jpg", "./film-scene-04.jpg", "./film-scene-05.jpg", "./film-scene-06.jpg", "./film-scene-07.jpg", "./film-scene-08.jpg", "./film-scene-09.jpg", "./film-scene-10.jpg", "./film-scene-11.jpg", "./film-scene-12.jpg", "./film-scene-13.jpg", "./film-scene-14.jpg", "./film-scene-15.jpg", "./film-scene-16.jpg", "./film-scene-17.jpg", "./film-scene-18.jpg", "./film-scene-19.jpg", "./film-scene-20.jpg", "./film-scene-21.jpg", "./film-scene-22.jpg", "./film-scene-23.jpg", "./film-scene-24.jpg", "./film-scene-25.jpg", "./film-scene-26.jpg", "./film-scene-27.jpg", "./film-scene-28.jpg", "./film-scene-29.jpg", "./film-scene-30.jpg", "./film-scene-31.jpg", "./film-scene-32.jpg",'./story.html','./story.js?v=20261203-realistic-learning','./story.css','./parkride-scenarios.json','./ParkRide_Plain_Text_Lesson.txt','./ParkRide_A3_Posters.pdf?v=story4','./ParkRide_A3_Posters.pdf','./parkride-story/scene-01.jpg','./parkride-story/scene-02.jpg','./parkride-story/scene-03.jpg','./parkride-story/scene-04.jpg','./parkride-story/scene-05.jpg','./parkride-story/scene-06.jpg','./parkride-story/scene-07.jpg','./parkride-story/scene-08.jpg','./parkride-story/scene-09.jpg','./parkride-story/scene-10.jpg','./parkride-story/scene-11.jpg','./parkride-story/scene-12.jpg','./parkride-story/scene-13.jpg','./parkride-story/scene-14.jpg','./parkride-story/scene-15.jpg','./parkride-story/scene-16.jpg','./parkride-story/scene-17.jpg','./parkride-story/scene-18.jpg','./PRINCE2_ParkRide_Visual_Lesson.pdf?v=story4','./PRINCE2_ParkRide_Visual_Lesson.pptx?v=story4','./parkride.js','./parkride.css?v=story4','./PRINCE2_ParkRide_Visual_Lesson.pdf','./PRINCE2_ParkRide_Visual_Lesson.pptx','./','./index.html','./style.css','./app.js','./pdf-viewer.js?v=story4','./pdf-viewer.css','./vendor/pdfjs/pdf.min.mjs','./vendor/pdfjs/pdf.worker.min.mjs','./vendor/pdfjs/LICENSE','./install.js','./config.js','./bm522.js','./bm522.json','./long100.js','./long100.json','./BM522_12_Questions_With_Clues.pdf','./BM522_100_Practice_Questions.pdf','./BM522_Mock_Exam.pdf','./BM522_Mock_Answers.pdf','./questions.json','./flashcards.json','./assignments.json','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./IT_lab_1_QR.png?v=2'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('itlab-public-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Audio players may request byte ranges even when the whole clip is cached.
self.addEventListener('fetch', event => {
 const {request} = event;
 const url = new URL(request.url);
 const range = request.headers.get('range');
 if (!range || request.method !== 'GET' || url.origin !== self.location.origin ||
     !/\/assets\/parkride-evidence\/[^/]+\.mp3$/.test(url.pathname)) return;
 event.respondWith((async () => {
  const cached = await (await caches.open(CACHE)).match(request);
  const match = /^bytes=(\d+)-(\d*)$/.exec(range);
  if (!cached || !match) return fetch(request);
  const bytes = await cached.arrayBuffer();
  const start = Number(match[1]);
  const end = match[2] ? Math.min(Number(match[2]), bytes.byteLength - 1) : bytes.byteLength - 1;
  if (start > end) return new Response(null, {
   status: 416, headers: {'Content-Range': 'bytes */' + bytes.byteLength}
  });
  return new Response(bytes.slice(start, end + 1), {
   status: 206, headers: {
    'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes',
    'Content-Length': String(end - start + 1),
    'Content-Range': 'bytes ' + start + '-' + end + '/' + bytes.byteLength
   }
  });
 })());
});
self.addEventListener('fetch',event=>{if(new URL(event.request.url).pathname.startsWith(new URL('./current/', self.location.href).pathname)||new URL(event.request.url).searchParams.has('check-update'))return;if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin||event.request.headers.has('range')||/\.(mp4|zip)$/.test(new URL(event.request.url).pathname))return;event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put(event.request,copy)));}return response;}).catch(()=>caches.match(event.request).then(r=>r||(event.request.mode==='navigate'?caches.match('./index.html'):Response.error()))));});





self.addEventListener('message', event => {
 if (event.data === 'itlab-release') {
  event.source?.postMessage({type:'itlab-release', release:CACHE});
 }
});

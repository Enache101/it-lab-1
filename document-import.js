'use strict';
// Read only selected local file bytes; do not upload the document to a server.
(() => {
 const MAX_FILE=10*1024*1024,MAX_TEXT=2000000,MAX_XML=12000000;
 let zipLibrary,pdfLibrary;
 function limit(text){if(text.length>MAX_TEXT)throw Error('The extracted text is too large. Import only the main assignment text, or paste a shorter section.');return text.replace(/\u0000/g,'').replace(/\u00a0/g,' ').trim();}
 function jszip(){
  if(window.JSZip)return Promise.resolve(window.JSZip);
  return zipLibrary ||=new Promise((resolve,reject)=>{
   const script=document.createElement('script');script.src='./vendor/jszip/jszip-3.10.1.min.js';
   script.onload=()=>resolve(window.JSZip);script.onerror=()=>{zipLibrary=null;script.remove();reject(Error('The Word reader could not load. Connect once to finish the app download, then try again.'));};document.head.append(script);
  });
 }
 async function xmlText(entry){
  return new Promise((resolve,reject)=>{
   let text='',size=0;const stream=entry.internalStream('string');
   stream.on('data',part=>{size+=part.length;if(size>MAX_XML){stream.pause();reject(Error('This Word document is too complex. Save a simpler DOCX or paste its main text.'));return;}text+=part;});
   stream.on('error',()=>reject(Error('The Word document could not be unpacked. Try saving a fresh DOCX copy.')));
   stream.on('end',()=>resolve(text));stream.resume();
  });
 }
 async function word(file,report){
  report('Reading Word document…');const Zip=await jszip();let zip;
  try{zip=await Zip.loadAsync(await file.arrayBuffer());}catch{throw Error('This is not a readable DOCX file. Password-protected or damaged files need a new, unprotected DOCX copy.');}
  const entry=zip.file('word/document.xml');if(!entry)throw Error('The file does not contain a Word document. Choose a genuine .docx file.');
  const xml=await xmlText(entry);if(/<!DOCTYPE/i.test(xml))throw Error('This Word file has unsupported XML. Save a new DOCX copy from Word.');
  const doc=new DOMParser().parseFromString(xml,'application/xml');
  if(doc.getElementsByTagName('parsererror').length)throw Error('The Word document text could not be read. Save a new DOCX copy and try again.');
  const body=doc.getElementsByTagNameNS('*','body')[0];if(!body)throw Error('No main document text was found in this Word file.');
  const parts=[];let length=0;
  function add(text){length+=text.length;if(length>MAX_TEXT)throw Error('The extracted text is too large. Paste only the main assignment text.');parts.push(text);}
  function walk(node){
   if(node.nodeType!==1)return;
   if(node.localName==='del'||node.localName==='moveFrom')return;
   if(node.localName==='t'){add(node.textContent||'');return;}
   if(node.localName==='tab'){add('\t');return;}
   if(node.localName==='br'||node.localName==='cr'){add('\n');return;}
   for(const child of node.children)walk(child);
   if(node.localName==='p'||node.localName==='tr')add('\n');
   if(node.localName==='tc')add('\t');
  }
  walk(body);const text=limit(parts.join(''));
  if(!text)throw Error('This Word file has no readable main text. If it contains scanned pictures, use text recognition first.');
  const fieldCodes=tree=>Array.from(tree.getElementsByTagNameNS('*','instrText')).map(x=>x.textContent).join(' ')+ ' '+Array.from(tree.getElementsByTagNameNS('*','fldSimple')).map(x=>Array.from(x.attributes).find(a=>a.localName==='instr')?.value||'').join(' ');
  let fields=fieldCodes(doc);
  for(const footer of zip.file(/^word\/(?:footer|header)\d+\.xml$/)){
   const tree=new DOMParser().parseFromString(await xmlText(footer),'application/xml');fields+=' '+fieldCodes(tree);
  }
  const facts={format:'docx',tables:body.getElementsByTagNameNS('*','tbl').length,images:body.getElementsByTagNameNS('*','drawing').length+body.getElementsByTagNameNS('*','pict').length,pageNumberFields:/\b(?:PAGE|NUMPAGES)\b/i.test(fields),contentsFields:/\bTOC\b/i.test(fields)};
  return {text,facts,note:'Word main text and tables imported. Formatting, images, headers, footers and footnotes are not checked. Review the extracted text before checking.'};
 }
 async function pdf(file,report){
  report('Opening PDF…');
  try{pdfLibrary ||=await import('./vendor/pdfjs/pdf.min.mjs');}catch{throw Error('The PDF reader could not load. Connect once to finish the app download, then try again.');}
  pdfLibrary.GlobalWorkerOptions.workerSrc=new URL('./vendor/pdfjs/pdf.worker.min.mjs',location.href).href;
  const task=pdfLibrary.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,useSystemFonts:true});
  try{
   const doc=await task.promise;if(doc.numPages>200)throw Error('This PDF has more than 200 pages. Import just the main assignment pages.');
   const pages=[];let length=0,empty=0;
   for(let number=1;number<=doc.numPages;number++){
    report('Reading PDF page '+number+' of '+doc.numPages+'…');
    const page=await doc.getPage(number),content=await page.getTextContent();let text='',lastY=null;
    for(const item of content.items){
     if(typeof item.str!=='string')continue;
     const y=item.transform?.[5];if(lastY!==null&&y!==undefined&&Math.abs(y-lastY)>3&&!text.endsWith('\n'))text+='\n';
     text+=item.str+(item.hasEOL?'\n':' ');lastY=y;
    }
    if(!text.trim())empty++;length+=text.length;if(length>MAX_TEXT)throw Error('The extracted PDF text is too large. Import only the main assignment pages.');pages.push(text.trim());page.cleanup();
   }
   const text=limit(pages.join('\n\n'));if(!text)throw Error('This PDF has no selectable text. It may be a scan. Use OCR/text recognition first, or import the original Word document.');
   return {text,note:'PDF text imported. Check reading order, tables and page breaks. '+(empty?'Some pages have no selectable text and may be scanned. ':'')+'Images and document formatting are not checked.'};
  }catch(error){
   if(error?.name==='PasswordException')throw Error('This PDF is password-protected. Choose an unprotected copy.');
   if(error?.name==='InvalidPDFException')throw Error('The PDF could not be read. Try saving a fresh PDF or use its Word original.');
   throw error;
  }finally{await task.destroy().catch(()=>{});}
 }
 window.ITLabImport={async read(file,report=()=>{}){
  const extension=file.name.split('.').pop().toLowerCase();
  if(!['docx','pdf','txt','md'].includes(extension))throw Error('Choose .docx, .pdf, .txt or .md. Older .doc files must be saved as .docx in Word first.');
  if(file.size>MAX_FILE)throw Error('The file is larger than 10 MB. Save a smaller copy or paste the main text.');
  if(!file.size)throw Error('This file is empty. Choose a file containing your assignment.');
  if(extension==='docx')return word(file,report);
  if(extension==='pdf')return pdf(file,report);
  const text=limit(await file.text());if(!text)throw Error('This file contains no readable text.');
  return {text,note:'Text imported. Review it below before checking.'};
 }};
})();

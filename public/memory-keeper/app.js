const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const n=document.createElement(tag); if(text!==undefined)n.textContent=text; if(cls)n.className=cls; return n; };
const btn=(text,fn,cls)=>{const n=el('button',text,cls);n.type='button';n.onclick=fn;return n;};
const fmt = d => new Date(d+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});
const day = () => {const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].map((x,i)=>i?String(x).padStart(2,'0'):x).join('-');};
const prompts={
  memory:['What did someone at your table say that you can still hear in their voice?','Tell the story of a meal people still talk about. Who was there, and what made it memorable?','When did a family plan go sideways and turn into a better story?','What family tradition do you want someone to carry forward?','Tell the story of a decision that changed your family. How does someone else remember it?','What did a parent or grandparent teach you without realizing it?','Write about an ordinary day you wish you could live again.','Tell the story behind a family photograph. What happened just before and afterward?','What little thing did a child do that made you laugh?','What would you want the next generation to know about growing up in your family?'],
  prayer:['What prayer was answered? What are you still waiting on?','What are you trying to control today that you can bring to God instead?','Who showed up for you this week? Thank God for one specific thing they did.','What small gift did you almost overlook today?','Where do you need wisdom, patience or courage?','Who is going through a difficult time? Name one way to pray for them.','What mercy did you receive today, and how might you extend it to someone else?']
};
const prayerFields={thanks:'Thank You, Lord, for…',fear:'Here’s what I’m afraid of…',prayer:'Lord, I’m giving You…',step:'One faithful step I can take today…'};
const types={photo:/^data:image\/(?:jpeg|png|webp|gif|avif|heic|heif);base64,[a-z\d+/=]+$/i,audio:/^data:audio\/(?:mpeg|mp3|wav|x-wav|wave|mp4|x-m4a|aac|ogg|webm|flac|amr|3gpp);base64,[a-z\d+/=]+$/i};
const mediaLimit=10*1024*1024, importLimit=120*1024*1024;
let tab='memory', promptIndex=0, entries=[], draft=null, busy=false, deletedArmed=false, toastTimer, storageReady=false, editorDirty=false;
let db;
const connect=()=>db ||= new Promise((ok,no)=>{const r=indexedDB.open('memory-keeper-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('entries',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});
const tx=async(mode,work)=>{const d=await connect();return new Promise((ok,no)=>{const t=d.transaction('entries',mode);let r;try{r=work(t.objectStore('entries'));}catch(e){t.abort();no(e);return;}t.oncomplete=()=>ok(r?.result);t.onabort=()=>no(t.error||Error('Storage transaction stopped.'));t.onerror=()=>no(t.error);});};
const load=async()=>{entries=await tx('readonly',s=>s.getAll());render();};
function status(msg){clearTimeout(toastTimer);$('toast').textContent=msg;toastTimer=setTimeout(()=>$('toast').textContent='',3800);}
function setTab(which){tab=which;promptIndex=0;for(const n of document.querySelectorAll('[data-tab]'))n.setAttribute('aria-pressed',n.dataset.tab===tab);
  const m=tab==='memory';document.body.classList.toggle('prayer-mode',!m);$('kicker').textContent=m?'Family memories':'Prayer journal';$('headline').textContent=m?'Tell the story before you forget.':'A quiet moment with God.';$('intro').textContent=m?'Write down a family memory you want to keep. Add a photograph or a voice if you like.':'Give thanks, bring your worries to God, and choose one faithful step. Philippians 4:6–7 (KJV).';$('prayer-filter-label').hidden=m;$('person-filter-label').hidden=!m;$('person-order').hidden=!m;if(!m&&$('sort').value==='person')$('sort').value='newest';$('person-filter').value='';$('prayer-filter').value='all';
  $('new').textContent=m?'Write a memory':'Write a prayer';$('list-title').textContent=m?'All memories':'All prayer entries';$('browse').textContent=m?'View all memories':'View all prayer entries';$('browse-help').textContent=m?'Open any memory below. Search is optional.':'Open any prayer entry below. Search is optional.';$('search').placeholder=m?'Search memories':'Search this journal';$('search').value='';$('example').hidden=!m;prompt();render();
}
function prompt(){$('prompt-label').textContent=tab==='memory'?'Need an idea?':'Need a moment to reflect?';$('prompt-text').textContent=prompts[tab][promptIndex];}
const searchable=value=>String(value??'').normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const namesFor=e=>[e.author,...(e.voices||[]).map(v=>v.name)].map(n=>String(n??'').trim()).filter(Boolean);
const newest=(a,b)=>b.date.localeCompare(a.date)||b.updated.localeCompare(a.updated);
function current(){const order=$('sort').value;return entries.filter(e=>e.kind===tab).sort((a,b)=>{if(order==='person'&&tab==='memory'){const x=namesFor(a)[0],y=namesFor(b)[0];if(x&&!y)return -1;if(!x&&y)return 1;return (x||'').localeCompare(y||'',undefined,{sensitivity:'base'})||newest(a,b);}return order==='oldest'?-newest(a,b):newest(a,b);});}
function refreshPeople(all){const select=$('person-filter'),selected=select.value,names=new Map();for(const entry of all)for(const name of namesFor(entry)){const key=searchable(name);if(!names.has(key))names.set(key,name);}const first=el('option','All people');first.value='';select.replaceChildren(first);for(const [key,name] of [...names].sort((a,b)=>a[1].localeCompare(b[1],undefined,{sensitivity:'base'}))){const opt=el('option',name);opt.value=key;select.append(opt);}select.value=names.has(selected)?selected:'';}
function clearFilters(){ $('search').value='';$('person-filter').value='';$('prayer-filter').value='all';render(); }
function browseAll(){clearFilters();const title=$('list-title');title.focus({preventScroll:true});title.scrollIntoView({block:'start'});}
const summary=e=>e.kind==='memory'?(e.story||e.voices.map(v=>v.story).join(' ')):[e.thanks,e.fear,e.prayer,e.step].filter(Boolean).join(' · ');
function render(){const all=current();if(tab==='memory')refreshPeople(all);const q=searchable($('search').value.trim()), person=tab==='memory'?$('person-filter').value:'',filter=tab==='prayer'?$('prayer-filter').value:'all',filtered=!!q||!!person||filter!=='all',list=all.filter(e=>(!person||namesFor(e).some(n=>searchable(n)===person))&&(filter==='all'||(filter==='answered'?!!e.answered:!e.answered))&&searchable([e.title,e.date,e.author,summary(e),e.voices?.map(v=>v.name+' '+v.story).join(' ')].join(' ')).includes(q));$('clear-browse').hidden=!filtered;
  $('count').textContent=(filtered?list.length+' of ':'')+all.length+(all.length===1?' entry':' entries');$('entries').replaceChildren();
  if(!list.length){const empty=el('div',undefined,'empty');empty.append(el('h3',filtered?'No matching entries':tab==='memory'?'Your first story goes here':'A quiet place to begin'),el('p',filtered?'Try a different word or clear the filters.':tab==='memory'?'Start with one ordinary moment you would hate to forget.':'One honest sentence is enough.'));if(filtered)empty.append(btn('Show all entries',clearFilters,'subtle'));else if(storageReady)empty.append(btn(tab==='memory'?'Write your first memory':'Write your first prayer',()=>openEditor(),'secondary'));$('entries').append(empty);return;}
  for(const e of list){const card=el('article',undefined,'card');const extras=e.kind==='memory'?[e.author,e.voices.length?e.voices.length+' additional '+(e.voices.length===1?'voice':'voices'):null].filter(Boolean).join(' · '):e.answered?'Answered prayer':'';
    if(e.kind==='memory'&&e.photo){const im=el('img');im.src=e.photo;im.alt='';im.loading='lazy';im.className='memory-thumb';card.append(im);}card.append(el('p',fmt(e.date)+(extras?' · '+extras:''),'meta'),el('h3',e.title),el('p',summary(e)||'Photo or audio memory'),btn(e.kind==='memory'?'Open memory':'Open entry',()=>view(e.id),'secondary'));$('entries').append(card);
  }
}
function field(p,label,k,value='',opts={}){const wrap=el('label',label,'field'), n=el(opts.long?'textarea':'input');n.name=k;n.value=value??'';if(!opts.long)n.type=opts.type||'text'; if(opts.type!=='date')n.maxLength=opts.long?40000:160; n.required=!!opts.required;wrap.append(n);p.append(wrap);return n;}
function mediaField(p,key,label,current){const l=el('label',label,'field'),n=el('input');n.type='file';n.accept=key==='photo'?'image/jpeg,image/png,image/webp,image/gif,image/avif,image/heic,image/heif':'audio/*';n.name=key;l.append(n,el('span',current?'A file is saved. Choose a replacement or remove it below.':'Optional. Up to 10 MB.', 'helper'));p.append(l);if(current){const b=el('label',' Remove saved '+key,'field'),c=el('input');c.type='checkbox';c.name='remove-'+key;b.prepend(c);p.append(b);}}
function addVoice(v={name:'',story:''}){const wrap=el('section',undefined,'voice');wrap.append(el('h3','Another voice'));const name=field(wrap,'Storyteller','voice-name',v.name);field(wrap,'Their version of this memory','voice-story',v.story,{long:true});wrap.append(btn('Remove voice',()=>{wrap.remove();editorDirty=true;},'subtle'));$('voices').append(wrap);return name;}
function openEditor(existing, cue){
  if(!storageReady){status('Local storage is not ready. Your entries have not changed.');return;} if($('viewer').open)$('viewer').close(); draft=existing||{kind:tab,date:day(),voices:[]};const m=draft.kind==='memory', p=$('edit-fields');p.replaceChildren();
  $('editor-title').textContent=(existing?'Edit ':'New ')+(m?'memory':'prayer entry');$('edit-error').textContent='';
  const title=field(p,'Give it a title','title',draft.title);if(m)title.placeholder='Optional. E.g. The night the lights went out.';field(p,'Date','date',draft.date,{type:'date',required:true});
  if(cue)p.append(el('p',cue,'prompt-cue'));if(m){field(p,'Storyteller','author',draft.author);field(p,'What happened?','story',draft.story,{long:true});mediaField(p,'photo','Add a photo',draft.photo);mediaField(p,'audio','Attach a voice memo',draft.audio);const voices=el('div');voices.id='voices';p.append(voices);draft.voices.forEach(addVoice);p.append(btn('Add another voice',()=>{if($('voices').childElementCount>=20){$('edit-error').textContent='A memory can have up to 20 additional voices.';return;}addVoice().focus();editorDirty=true;},'secondary'));
  }else{for(const k of Object.keys(prayerFields))field(p,prayerFields[k],k,draft[k],{long:true});const l=el('label',' Mark as answered','field'),c=el('input');c.type='checkbox';c.name='answered';c.checked=draft.answered??false;l.prepend(c);p.append(l);}
  editorDirty=false;$('editor').showModal();
}
function fileData(file,key){return new Promise((ok,no)=>{if(file.size>mediaLimit){no(Error('Choose a '+key+' file under 10 MB.'));return;}const r=new FileReader();r.onload=()=>types[key].test(r.result)?ok(r.result):no(Error('This '+key+' format is not supported. Try '+(key==='photo'?'JPEG or PNG.':'MP3, M4A or WAV.')));r.onerror=()=>no(Error('Could not read that file.'));r.readAsDataURL(file);});}
$('editform').onsubmit=async ev=>{ev.preventDefault();if(busy)return;const f=new FormData(ev.currentTarget);const val=k=>String(f.get(k)??'').trim();const e={id:draft.id||crypto.randomUUID(),kind:draft.kind,date:val('date'),title:val('title')||(draft.kind==='memory'?'Memory from '+fmt(val('date')):'Prayer journal'),updated:new Date().toISOString()};busy=true;$('save').disabled=true;$('editor-close').disabled=true;$('edit-error').textContent='';
  try{
    if(e.kind==='memory'){e.author=val('author');e.story=val('story');e.voices=[...$('voices').children].map(n=>({name:n.querySelector('[name=voice-name]').value.trim(),story:n.querySelector('[name=voice-story]').value.trim()})).filter(v=>v.story);
      for(const k of Object.keys(types)){const file=f.get(k);e[k]=file?.size?await fileData(file,k):f.has('remove-'+k)?'':draft[k]??'';}
      if(!e.story&&!e.voices.length&&!e.photo&&!e.audio)throw Error('Add a story, photo or voice memo before saving.');
    }else{for(const k of Object.keys(prayerFields))e[k]=val(k);e.answered=f.has('answered');if(!Object.keys(prayerFields).some(k=>e[k]))throw Error('Write at least one reflection before saving.');}
    await tx('readwrite',s=>s.put(e));await load();editorDirty=false;$('editor').close();view(e.id);status('Entry saved on this device.');
  }catch(err){$('edit-error').textContent=err.name==='QuotaExceededError'?'Browser storage is full. Your entry has not been saved.':err.message||'Unable to save. Your text is still here.';}
  finally{busy=false;$('save').disabled=false;$('editor-close').disabled=false;}
};
function view(id){const e=entries.find(x=>x.id===id);if(!e)return;const p=$('view-content');p.replaceChildren();deletedArmed=false;const heading=el('h2',e.title);heading.id='view-title';const head=el('div',undefined,'dialog-head');head.append(heading,btn('Close',()=>$('viewer').close(),'subtle no-print'));p.append(head,el('p',fmt(e.date)+(e.author?' · '+e.author:''),'meta'));
  if(e.kind==='memory'){
    if(e.photo){const im=el('img');im.src=e.photo;im.alt='Photo saved with this memory';p.append(im);}
    if(e.story)p.append(el('p',e.story,'prose'));
    if(e.audio){const a=el('audio');a.controls=true;a.preload='metadata';a.src=e.audio;p.append(a);}
    for(const v of e.voices){const section=el('section',undefined,'voice');section.append(el('h3',v.name||'Another storyteller'),el('p',v.story,'prose'));p.append(section);}
  }else{if(e.answered)p.append(el('p','Marked as answered','meta'));for(const [k,label] of Object.entries(prayerFields)){if(!e[k])continue;const s=el('section',undefined,'read-section');s.append(el('h3',label),el('p',e[k],'prose'));p.append(s);}}
  const b=el('div',undefined,'buttons no-print');b.append(btn('Edit entry',()=>openEditor(e)));
  if(e.kind==='memory'){
    b.append(btn('Ask for their version',()=>invite(e.id),'secondary'),btn('Add their reply',()=>openReply(e.id),'subtle'));
    b.append(btn('Print keepsake',()=>{document.body.classList.add('printing');window.print();},'secondary'));}else{b.append(btn('Print private entry',()=>{document.body.classList.add('printing');window.print();},'secondary'));}
  const warning=el('p',undefined,'warn no-print');warning.setAttribute('role','status');
  const remove=btn('Delete entry',async()=>{if(!deletedArmed){deletedArmed=true;warning.textContent='This removes the entry from this browser. Press Confirm delete to continue.';remove.textContent='Confirm delete';return;}remove.disabled=true;try{await tx('readwrite',s=>s.delete(e.id));await load();$('viewer').close();status('Entry deleted.');}catch{warning.textContent='Could not delete this entry.';remove.disabled=false;}},'subtle danger');b.append(remove);p.append(b,warning);if(!$('viewer').open)$('viewer').showModal();
}
function download(kind){const data={version:1,app:'Memory Keeper',kind,entries:entries.filter(e=>e.kind===kind)};const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));const a=el('a');a.href=url;a.download='memory-keeper-'+kind+'-'+day()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),20000);$('backup-result').textContent='Backup downloaded ('+data.entries.length+' entries).';}
function checked(raw){const short=(s,n)=>typeof s==='string'&&s.length<=n;const date=s=>short(s,10)&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s));
  if(!raw||raw.version!==1||raw.app!=='Memory Keeper'||!['memory','prayer'].includes(raw.kind)||!Array.isArray(raw.entries)||raw.entries.length>10000)throw Error('Choose a backup created by Memory Keeper.');
  return raw.entries.map(v=>{
    if(!v||v.kind!==raw.kind||!short(v.id,80)||!/^[a-f\d-]{36}$/i.test(v.id)||!date(v.date)||!short(v.title,160)||!short(v.updated,30)||!Number.isFinite(Date.parse(v.updated)))throw Error('A backup entry is invalid. Nothing was imported.');
    const e={id:v.id,kind:v.kind,date:v.date,title:v.title,updated:v.updated};
    if(e.kind==='memory'){if(!short(v.author,160)||!short(v.story,40000)||!Array.isArray(v.voices)||v.voices.length>20)throw Error('A story is invalid.');
      e.author=v.author;e.story=v.story;e.voices=v.voices.map(x=>{if(!x||!short(x.name,160)||!short(x.story,40000))throw Error('A recorded voice is invalid.');return {name:x.name,story:x.story};});
      for(const k of Object.keys(types)){if(v[k]!==''&&(!short(v[k],mediaLimit*1.4+200)||!types[k].test(v[k])))throw Error('A media file is invalid.');e[k]=v[k];}
    }else{for(const k of Object.keys(prayerFields)){if(!short(v[k],40000))throw Error('A prayer entry is invalid.');e[k]=v[k];}e.answered=v.answered===true;}return e;
  });
}
$('import-file').onchange=async ev=>{const f=ev.target.files[0];if(!f)return;ev.target.value='';$('restore').disabled=true;$('backup-result').textContent='Reading backup…';try{
  if(f.size>importLimit)throw Error('This backup exceeds the 120 MB import limit.');
  const incoming=checked(JSON.parse(await f.text()));const ids=new Set(entries.map(e=>e.id));const picked=incoming.filter(e=>{if(ids.has(e.id))return false;ids.add(e.id);return true;});
  await tx('readwrite',s=>{for(const e of picked)s.add(e);});await load();$('backup-result').textContent='Imported '+picked.length+' entries; skipped '+(incoming.length-picked.length)+' already saved. No originals replaced.';
}catch(e){$('backup-result').textContent=e instanceof SyntaxError?'This file is not a valid JSON backup.':e.message||'Restore failed.';}finally{$('restore').disabled=false;}};
for(const t of document.querySelectorAll('[data-tab]'))t.onclick=()=>setTab(t.dataset.tab);
$('new').onclick=()=>openEditor();
const canClose=()=>!busy&&(!editorDirty||window.confirm('Discard unsaved changes to this entry?'));
$('editform').addEventListener('input',()=>{editorDirty=true;});$('editform').addEventListener('change',()=>{editorDirty=true;});
$('editor-close').onclick=()=>{if(canClose())$('editor').close();};$('editor').addEventListener('cancel',e=>{if(!canClose())e.preventDefault();});
$('prompt-next').onclick=()=>{promptIndex=(promptIndex+1)%prompts[tab].length;prompt();};$('search').oninput=render;$('sort').onchange=render;$('prayer-filter').onchange=render;$('person-filter').onchange=render;$('browse').onclick=browseAll;$('clear-browse').onclick=clearFilters;
$('backup').onclick=()=>{if(!storageReady)return;$('backup-result').textContent='';$('backups').showModal();};$('privacy-backup').onclick=()=>$('backup').click();$('backup-close').onclick=()=>$('backups').close();$('export-memory').onclick=()=>download('memory');$('export-prayer').onclick=()=>download('prayer');$('restore').onclick=()=>$('import-file').click();
window.addEventListener('afterprint',()=>document.body.classList.remove('printing'));
$('viewer').addEventListener('close',()=>{$('view-content').querySelector('audio')?.pause();document.body.classList.remove('printing');});
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function invite(id){
  const u=new URL(location.pathname,location.origin);u.hash='reply='+id;
  $('invite-link').value=u.href;$('invite-status').textContent='';$('invite').showModal();
}
$('invite-close').onclick=()=>$('invite').close();
$('invite-copy').onclick=async()=>{const input=$('invite-link');try{await navigator.clipboard.writeText(input.value);$('invite-status').textContent='Link copied. Send it with a few words about the memory.';}catch{input.focus();input.select();$('invite-status').textContent='Select and copy the link above.';}};
$('sample-close').onclick=()=>$('sample').close();
$('example').onclick=()=>$('sample').showModal();
$('sample-start').onclick=()=>{$('sample').close();openEditor(null,prompts.memory[promptIndex]);};
$('use-prompt').onclick=()=>openEditor(null,prompts[tab][promptIndex]);
function replyData(memoryId,name,story){
  name=typeof name==='string'?name.trim():'';
  story=typeof story==='string'?story.trim():'';
  if(!uuid.test(memoryId)||!name||name.length>160||!story||story.length>40000)throw Error('A reply needs a name and a story.');
  return {app:'Memory Keeper Reply',version:1,memoryId,name,story};
}
const replySuffix='Memory Keeper story: ';
function replyMessage(r){
  return r.name.replace(/\s+/g,' ')+' wrote:\n\n'+r.story+'\n\n'+replySuffix+r.memoryId;
}
function parseReply(id,text){
  const clean=text.replace(/\r\n?/g,'\n').trim();
  const m=clean.match(/^([^\n]{1,160}) wrote:\n\n([\s\S]+)\n\nMemory Keeper story: ([a-f0-9-]{36})$/i);
  if(!m)throw Error('Paste the whole Memory Keeper message, including the name and the final story line.');
  if(m[3]!==id)throw Error('This reply belongs to a different story. Nothing was added.');
  return replyData(id,m[1],m[2]);
}
async function addReply(id,raw){
  if(raw?.app!=='Memory Keeper Reply'||raw.version!==1||raw.memoryId!==id)throw Error('This reply belongs to another story or is not a Memory Keeper reply.');
  const {name,story}=replyData(id,raw.name,raw.story);
  let added=false;
  await tx('readwrite',s=>{
    const r=s.get(id);
    r.onsuccess=()=>{const e=r.result;if(!e||e.kind!=='memory')return;
      if(e.voices.some(v=>v.name===name&&v.story===story))return;
      if(e.voices.length>=20)return;
      added=true;
      s.put({...e,voices:[...e.voices,{name,story}],updated:new Date().toISOString()});
    };
  });
  await load();
  if(!entries.find(e=>e.id===id)?.voices.some(v=>v.name===name&&v.story===story))throw Error('This story was removed, or already has 20 replies.');
  return added;
}
let replyTarget=null,adding=false;
function openReply(id){
  replyTarget=id;
  $('paste-text').value='';$('paste-status').textContent='';
  $('paste-reply').showModal();
}
$('paste-close').onclick=()=>{if(!adding)$('paste-reply').close();};
$('paste-reply').addEventListener('cancel',e=>{if(adding)e.preventDefault();});
async function saveIncoming(getData){
  if(adding||!replyTarget)return;
  const id=replyTarget;adding=true;$('paste-save').disabled=true;$('paste-file').disabled=true;$('paste-status').textContent='';
  try{
    const added=await addReply(id,await getData(id));
    $('paste-reply').close();view(id);status(added?'Their version is now part of this story.':'This reply was already saved.');
  }catch(err){$('paste-status').textContent=err instanceof SyntaxError?'That is not a valid Memory Keeper reply file.':err.message||'Could not add that reply.';}
  finally{adding=false;$('paste-save').disabled=false;$('paste-file').disabled=false;}
}
$('paste-form').onsubmit=e=>{e.preventDefault();saveIncoming(id=>parseReply(id,$('paste-text').value));};
$('paste-file').onclick=()=>$('reply-file').click();
$('reply-file').onchange=e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  saveIncoming(async()=>{if(f.size>350000)throw Error('This reply file is too large.');return JSON.parse(await f.text());});
};
const replyId=new URLSearchParams(location.hash.slice(1)).get('reply');
window.addEventListener('hashchange',()=>{if(new URLSearchParams(location.hash.slice(1)).get('reply')!==replyId)location.reload();});
if(replyId&&uuid.test(replyId)){
  document.body.classList.add('reply-mode');$('reply').hidden=false;
  const form=$('reply-form'), out=$('reply-status');
  const readReply=()=>{const f=new FormData(form);return replyData(replyId,f.get('name'),f.get('story'));};
  const manual=text=>{const label=$('reply-manual'),area=$('reply-manual-text');label.hidden=false;area.value=text;area.focus();area.select();};
  const share=typeof navigator.share==='function';
  $('reply-share').hidden=!share;
  if(share)$('reply-copy').classList.add('secondary');
  $('reply-share').onclick=async()=>{
    if(!form.reportValidity())return;
    try{await navigator.share({text:replyMessage(readReply())});out.textContent='You can use Copy my reply to send it another way.';}
    catch(e){if(e.name!=='AbortError')out.textContent='Sharing is unavailable here. Use Copy my reply.';}
  };
  form.onsubmit=async ev=>{
    ev.preventDefault();let message;
    try{message=replyMessage(readReply());}catch(e){out.textContent=e.message;return;}
    try{await navigator.clipboard.writeText(message);out.textContent='Reply copied. Paste it into a text or email to the person who asked.';}
    catch{manual(message);out.textContent='Copy the full message below, then paste it into a text or email.';}
  };
  $('reply-download').onclick=()=>{
    if(!form.reportValidity())return;
    try{
      const url=URL.createObjectURL(new Blob([JSON.stringify(readReply())],{type:'application/json'}));
      const a=el('a');a.href=url;a.download='memory-keeper-reply.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),20000);
      out.textContent='Reply file prepared. Send it to the person who asked.';
    }catch(e){out.textContent=e.message;}
  };
}
if(!replyId||!uuid.test(replyId)){setTab('memory');$('count').textContent='Opening local journal…';load().then(()=>{storageReady=true;render();}).catch(()=>{status('This browser could not open local storage.');$('count').textContent='Local storage unavailable';$('new').disabled=true;$('backup').disabled=true;$('privacy-backup').disabled=true;$('use-prompt').disabled=true;});}

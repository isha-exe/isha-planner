/* Cloud sync is optional. Local entries remain usable when the service is offline. */
(() => {
  const bridge=window.daybookBridge;
  const config=window.DAYBOOK_CLOUD;
  const META_KEY='isha-daybook-sync-v1';
  const client=config?.url&&config?.key&&window.supabase
    ?window.supabase.createClient(config.url,config.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})
    :null;
  let user=null, meta=null, remote=new Map(), migration=false, conflict=null;
  let busy=false, ready=false, message='', emailSent=false, syncTimer=null;

  function escape(value) {
    return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function meaningful(records) {
    return Object.keys(records).some(key=>key.startsWith('day:'))
      || JSON.stringify(records.settings)!==JSON.stringify(bridge.defaultSettings);
  }
  function loadMeta(id) {
    try {
      const saved=JSON.parse(localStorage.getItem(META_KEY));
      if(saved?.userId===id) return {userId:id,initialized:!!saved.initialized,
        revisions:saved.revisions||{},pending:saved.pending||{}};
    } catch (_) {}
    return {userId:id,initialized:false,revisions:{},pending:{}};
  }
  function persist() {
    if(meta) localStorage.setItem(META_KEY,JSON.stringify(meta));
  }
  function status(text) {message=text;renderPanel();}
  function label(key) {return key==='settings'?'your targets':key.slice(4);}
  function renderPanel() {
    const el=document.getElementById('sync-panel');
    if(!el)return;
    if(!client) {
      el.innerHTML='<p>Cloud sync is being set up. Your entries are still saved on this device.</p>';
      return;
    }
    if(!user) {
      el.innerHTML='<p>Sign in with your email to keep the same planner on your phone and computer. Your entries stay local until you choose to add them to your account.</p>'
        +'<form id="cloud-signin" class="sync-form"><label>Email address<input name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label><button class="button" type="submit">Email me a sign-in link</button></form>'
        +(emailSent?'<p class="soft-banner">Check your email on this device and open the sign-in link.</p>':'')
        +(message?'<p class="sync-message" role="status">'+escape(message)+'</p>':'');
      return;
    }
    const pending=Object.keys(meta?.pending||{}).length;
    let detail='';
    if(migration) {
      const overlap=Object.keys(bridge.records()).filter(key=>remote.has(key));
      detail='<div class="soft-banner"><strong>Bring this device into your account?</strong><p>Cloud sync stores your study, food, workout, time entries and notes in Supabase. Entries on dates that exist in only one place will be combined.'
        +(overlap.length?' For '+overlap.length+' overlapping record'+(overlap.length===1?'':'s')+', choose which copy to keep.':'')+'</p>'
        +'<div class="button-row"><button class="button" type="button" data-sync="use-device">Upload this device'+(overlap.length?' (including overlaps)':'')+'</button>'
        +(overlap.length?'<button class="outline-button" type="button" data-sync="use-cloud">Keep cloud on overlaps</button>':'')
        +'<button class="text-button" type="button" data-sync="stay-local">Stay local</button></div></div>';
    } else if(conflict) {
      detail='<div class="soft-banner"><strong>Two versions of '+escape(label(conflict.key))+'</strong><p>This device and the cloud both changed. Choose which version to keep; the other dates remain untouched.</p>'
        +'<div class="button-row"><button class="button" type="button" data-sync="conflict-device">Keep this device</button><button class="outline-button" type="button" data-sync="conflict-cloud">Keep cloud</button></div></div>';
    } else {
      detail='<p class="sync-message" role="status">'+escape(message||(pending?'Saved locally · syncing '+pending+' change'+(pending===1?'':'s'):'All changes synced'))+'</p>';
    }
    el.innerHTML='<p>Signed in as <strong>'+escape(user.email||'your account')+'</strong>. Changes sync when you are online.</p>'+detail
      +'<button class="text-button" type="button" data-sync="sign-out">Sign out</button>';
  }
  function mark(key) {
    if(!meta?.initialized||!user)return;
    meta.pending[key]=(meta.pending[key]||0)+1;
    persist();status('Saved locally · syncing…');
    clearTimeout(syncTimer);
    syncTimer=setTimeout(syncNow,700);
  }
  function changed(key) {
    if(key==='all'){
      for(const recordKey of new Set([...Object.keys(meta?.revisions||{}),...Object.keys(bridge.records())]))mark(recordKey);
    } else if(key==='settings'||key.startsWith('day:'))mark(key);
  }
  async function fetchRemote() {
    const {data,error}=await client.from('planner_records').select('record_key,data,revision').eq('user_id',user.id);
    if(error)throw error;
    return new Map((data||[]).map(row=>[row.record_key,row]));
  }
  function applyRemote(rows,skipPending=true) {
    const updates={};
    for(const [key,row] of rows) {
      if(skipPending&&meta.pending[key]!==undefined)continue;
      if(meta.revisions[key]!==row.revision)updates[key]=row.data;
      meta.revisions[key]=row.revision;
    }
    if(Object.keys(updates).length)bridge.apply(updates);
    persist();
  }
  async function enter(session) {
    if(!session?.user){user=null;ready=false;renderPanel();return;}
    if(user?.id===session.user.id&&ready)return;
    user=session.user;ready=false;message='Connecting…';renderPanel();
    meta=loadMeta(user.id);
    try {
      remote=await fetchRemote();
      if(!meta.initialized&&meaningful(bridge.records())){
        migration=true;message='';renderPanel();return;
      }
      if(!meta.initialized)meta.initialized=true;
      applyRemote(remote);
      ready=true;status(Object.keys(meta.pending).length?'Saved locally · syncing…':'All changes synced');
      await flush();
    } catch(error) {
      status('Cloud is unavailable. Your entries remain on this device; reconnect to sync.');
    }
  }
  async function migrate(choice) {
    const local=bridge.records(), updates={};
    for(const [key,row] of remote) {
      if(!(key in local)||choice==='cloud') {
        updates[key]=row.data;
        meta.revisions[key]=row.revision;
      } else {
        meta.revisions[key]=row.revision;
        meta.pending[key]=1;
      }
    }
    for(const key of Object.keys(local))if(!remote.has(key))meta.pending[key]=1;
    meta.initialized=true;migration=false;ready=true;
    persist();
    if(Object.keys(updates).length)bridge.apply(updates);
    status('Saved locally · syncing…');
    await flush();
  }
  async function flush() {
    if(!client||!user||!ready||busy||migration||conflict||!navigator.onLine)return;
    busy=true;
    try {
      for(const [key,generation] of Object.entries(meta.pending)) {
        const revision=meta.revisions[key];
        const row={user_id:user.id,record_key:key,data:bridge.read(key)};
        let result;
        if(revision) {
          result=await client.from('planner_records')
            .update({data:row.data,revision:revision+1})
            .eq('user_id',user.id).eq('record_key',key).eq('revision',revision)
            .select('revision').maybeSingle();
        } else {
          result=await client.from('planner_records').insert(row).select('revision').maybeSingle();
        }
        if(result.error&&result.error.code!=='23505')throw result.error;
        if(!result.data) {
          const current=await fetchRemote();
          const updated=current.get(key);
          if(updated){conflict={key,row:updated};remote=current;status('Choose which version to keep.');break;}
          throw Error('Could not save a record. Please retry.');
        }
        meta.revisions[key]=result.data.revision;
        if(meta.pending[key]===generation)delete meta.pending[key];
        persist();
      }
      if(!conflict)status(Object.keys(meta.pending).length?'Saved locally · syncing…':'All changes synced');
    } catch(_) {
      status('Saved on this device. Cloud sync will retry when connected.');
    } finally {
      busy=false;
    }
    if(!conflict&&Object.keys(meta.pending).length&&navigator.onLine){
      clearTimeout(syncTimer);syncTimer=setTimeout(syncNow,3000);
    }
  }
  async function syncNow() {
    if(!client||!user||busy||migration||conflict||!navigator.onLine)return;
    if(!ready){await enter({user});return;}
    try {
      remote=await fetchRemote();
      for(const [key,row] of remote) {
        if(meta.pending[key]!==undefined&&meta.revisions[key]!==undefined&&meta.revisions[key]!==row.revision) {
          conflict={key,row};status('Choose which version to keep.');return;
        }
      }
      applyRemote(remote);
      await flush();
    } catch(_) {status('Saved on this device. Cloud sync will retry when connected.');}
  }
  async function resolveConflict(choice) {
    if(!conflict)return;
    const {key,row}=conflict;
    meta.revisions[key]=row.revision;
    if(choice==='cloud'){delete meta.pending[key];bridge.apply({[key]:row.data});}
    else meta.pending[key]=(meta.pending[key]||0)+1;
    conflict=null;persist();await syncNow();
  }
  async function signOut() {
    if(Object.keys(meta?.pending||{}).length||conflict||migration){
      status('Sync or resolve local changes before signing out. Export a backup if you need to leave now.');return;
    }
    const {error}=await client.auth.signOut();
    if(error){status(error.message);return;}
    user=null;meta=null;ready=false;
    localStorage.removeItem(META_KEY);bridge.reset();
    message='Signed out. Cloud data remains in your account.';renderPanel();
  }
  document.addEventListener('submit',async event=>{
    if(event.target.id!=='cloud-signin')return;
    event.preventDefault();
    const email=String(new FormData(event.target).get('email')||'').trim();
    if(!email)return;
    const {error}=await client.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname}});
    if(error)status(error.message);
    else {emailSent=true;status('Sign-in link sent. Open it on this device.');}
  });
  document.addEventListener('click',async event=>{
    const action=event.target.closest('[data-sync]')?.dataset.sync;
    if(!action)return;
    if(action==='use-device')await migrate('device');
    if(action==='use-cloud')await migrate('cloud');
    if(action==='stay-local'){migration=false;await client.auth.signOut();user=null;meta=null;ready=false;renderPanel();}
    if(action==='conflict-device')await resolveConflict('device');
    if(action==='conflict-cloud')await resolveConflict('cloud');
    if(action==='sign-out')await signOut();
  });
  window.daybookSync={changed,renderPanel};
  renderPanel();
  if(client) {
    client.auth.onAuthStateChange((event,session)=>{
      if(event==='INITIAL_SESSION'||event==='SIGNED_IN')setTimeout(()=>enter(session),0);
      if(event==='SIGNED_OUT'){user=null;ready=false;renderPanel();}
    });
    window.addEventListener('online',syncNow);
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')syncNow();});
    setInterval(syncNow,20000);
  }
})();

function tryLogin(){
  const u = document.getElementById('u').value.trim().toLowerCase();
  const p = document.getElementById('p').value;
  if(u==='black' && p==='black'){
    document.getElementById('login').style.display='none';
    document.getElementById('app').style.display='flex';
    refresh();
    setInterval(refresh, 3000);
  } else {
    document.getElementById('loginErr').textContent='Usuário ou senha incorretos.';
  }
}
document.getElementById('doLogin').onclick = tryLogin;
document.getElementById('p').addEventListener('keydown', e=>{ if(e.key==='Enter') tryLogin(); });
document.getElementById('logout').onclick = ()=>{ location.reload(); };

document.getElementById('btnUpload').onclick = ()=>document.getElementById('fileInput').click();
document.getElementById('fileInput').onchange = async (e)=>{
  const file = e.target.files[0];
  if(!file) return;
  const status = document.getElementById('status');
  status.textContent = 'Enviando e injetando o código...';
  const fd = new FormData();
  fd.append('file', file);
  fd.append('name', document.getElementById('siteName').value);
  try{
    const r = await fetch('/api/upload', { method:'POST', body: fd });
    const j = await r.json();
    if(!r.ok){ status.textContent = 'Erro: ' + j.error; return; }
    status.textContent = 'Pronto! "' + j.name + '" adicionado.';
    document.getElementById('siteName').value = '';
    e.target.value = '';
    refresh();
  }catch(err){
    status.textContent = 'Erro de conexão: ' + err.message;
  }
};

async function refresh(){
  try{
    const r = await fetch('/api/folders');
    const folders = await r.json();
    renderList(folders);
  }catch(err){}
}

function fmtSize(b){
  if(b<1024) return b+' B';
  if(b<1024*1024) return (b/1024).toFixed(1)+' KB';
  return (b/(1024*1024)).toFixed(2)+' MB';
}
function esc(s){ return String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function renderList(folders){
  const list = document.getElementById('list');
  if(folders.length===0){ list.innerHTML = '<div style="color:var(--muted);font-size:.82rem;padding:10px 8px;">Nada adicionado ainda.</div>'; return; }
  list.innerHTML = folders.slice().reverse().map(f=>{
    const subs = f.submissions.slice().reverse().map(s=>{
      const parts = Object.entries(s.data||{}).map(([k,v])=>'<b>'+esc(k)+':</b> '+esc(v)).join(' · ');
      return '<div class="sub-entry">'+(parts||'<i>(vazio)</i>')+'</div>';
    }).join('') || '<div class="sub-empty">Nenhuma resposta recebida ainda.</div>';
    return `<div class="item">
      <div class="item-head">
        <span class="item-name">${esc(f.name)} <span style="color:var(--muted);font-weight:400;font-size:.78rem">(${fmtSize(f.size)})</span></span>
        <span style="display:flex;align-items:center;gap:8px;">
          <span class="badge">${f.submissions.length}</span>
          <a class="link" href="/api/download/${f.id}">baixar .zip</a>
          <button class="del" data-id="${f.id}">remover</button>
        </span>
      </div>
      <div class="sub">${subs}</div>
    </div>`;
  }).join('');
  list.querySelectorAll('.del').forEach(btn=>{
    btn.onclick = async ()=>{
      await fetch('/api/folders/'+btn.dataset.id, { method:'DELETE' });
      refresh();
    };
  });
}

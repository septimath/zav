(() => {
  const endpoint = 'https://fruit-ac91c-default-rtdb.europe-west1.firebasedatabase.app/fruit-demo/command.json';
  const fruits = Object.freeze({
    apple:'Яблоко', pear:'Груша', banana:'Банан', plum:'Слива',
    peach:'Персик', orange:'Апельсин', mandarin:'Мандарин', kiwi:'Киви',
    pineapple:'Ананас', mango:'Манго', watermelon:'Арбуз', grape:'Виноград',
    lemon:'Лимон', pomegranate:'Гранат', strawberry:'Клубника'
  });
  const local = new URLSearchParams(location.search).get('local') === '1';
  const channel = local && 'BroadcastChannel' in window ? new BroadcastChannel('zav-fruit-rehearsal') : null;
  const valid = msg => msg && typeof msg.id === 'string' &&
    ((msg.kind === 'pose' && Number.isInteger(msg.value) && msg.value >= 1 && msg.value <= 5) ||
      (msg.kind === 'fruit' && Object.prototype.hasOwnProperty.call(fruits,msg.value)) ||
      (msg.kind === 'reset' && msg.value === 0));
  async function send(kind,value) {
    const id=Date.now().toString(36)+'-'+Array.from(crypto.getRandomValues(new Uint32Array(2)),s=>s.toString(36)).join('');
    const msg={id,kind,value,at:{'.sv':'timestamp'}};
    if (!valid(msg)) throw new Error('Неизвестная команда');
    if (local) {
      if (!channel) throw new Error('Для репетиции нужен браузер с BroadcastChannel');
      channel.postMessage({...msg,at:Date.now()}); return;
    }
    const timeout=new AbortController();
    const timer=setTimeout(()=>timeout.abort(),4500);
    try {
      const response=await fetch(endpoint,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(msg),signal:timeout.signal});
      if (!response.ok) throw new Error(response.status===401||response.status===403 ? 'Firebase пока закрывает запись' : 'Firebase вернул '+response.status);
    } finally { clearTimeout(timer); }
  }
  function listen(callback) {
    if(local) { if(channel) channel.onmessage=event=>{if(valid(event.data))callback(event.data)}; return; }
    let seen;
    let cache=null;
    const stream=new EventSource(endpoint);
    const consume=event=>{
      let update;
      try { update=JSON.parse(event.data); } catch { return; }
      if(update.path==='/') cache=update.data;
      else if(update.path&&update.data&&update.path.startsWith('/')) {
        if(event.type==='patch') cache={...cache,...update.data};
        else return;
      }
      if(seen===undefined) { seen=valid(cache)?cache.id:null; return; }
      if(valid(cache)&&cache.id!==seen) { seen=cache.id; callback(cache); }
    };
    stream.addEventListener('put',consume);
    stream.addEventListener('patch',consume);
    stream.addEventListener('cancel',()=>stream.close());
    stream.addEventListener('auth_revoked',()=>stream.close());
  }
  window.FruitLink=Object.freeze({fruits,local,send,listen});
})();

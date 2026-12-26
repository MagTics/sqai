(() => {
  const root=document.querySelector('#lesson');
  if(!root)return;
  const data=window.lessonData;
  if(!data){root.textContent="Brak pliku z pytaniami.";return}
  const qs=data.questions, key='matdydlab:'+location.pathname+':'+data.id;
  const fresh=()=>({tries:0,total:0,early:false,status:''});
  let state={i:0,rows:qs.map(fresh)}, warning='';
  try{state=JSON.parse(localStorage.getItem(key))||state}catch{}
  const maxPoints=10, hintCost=2;
  const points=r=>maxPoints-(r.early?hintCost:0);
  const earned=r=>r.status==='ok'?points(r):0;
  const label={ok:'Rozwiązano',later:'Do powtórki',skip:'Rezygnacja',shown:'Wyświetlono rozwiązanie',miss:'Błąd w sprawdzianie'};
  function draw(){
    try{localStorage.setItem(key,JSON.stringify(state))}catch{warning='Zapis niedostępny. Postęp zniknie po zamknięciu strony.'}
    root.replaceChildren();
    document.body.classList.toggle('report',!qs[state.i]);
    function add(tag,txt,parent=root){
      const el=document.createElement(tag);el.textContent=txt;parent.append(el);return el;
    }
    function button(txt,action){
      const b=add('button',txt);b.type='button';b.onclick=()=>{action();draw();root.focus()};return b;
    }
    root.tabIndex=-1;
    root.classList.add('self-check');
    const {i,rows}=state, r=rows[i],q=qs[i], n=qs.length;
    const done=rows.filter(a=>a.status).length;
    if(warning)add('p',warning);
    add('small',data.title+'  /  Postęp '+Math.round(100*done/n)+'%');
    const bar=add('progress','');bar.max=n;bar.value=done;bar.ariaLabel='Postęp';
    const practice=rows.filter((a,j)=>qs[j].kind!=='check');
    const sum=practice.reduce((v,row)=>v+earned(row),0);
    const rules=add('details','');
    add('summary','Zasady punktacji',rules);
    add('p','Za rozwiązanie otrzymujesz 10 pkt. Błędne próby i wskazówki po błędzie nie obniżają wyniku. Jeśli poprosisz o podpowiedź przed pierwszą próbą, możesz zdobyć 8 pkt.',rules);
    add('p','Po trzech błędach możesz ponowić próby lub odłożyć zadanie bez utraty dostępnych punktów. Rezygnacja i odsłonięcie rozwiązania dają 0 pkt. Dwa końcowe pytania sprawdzają opanowanie materiału oddzielnie.',rules);
    add('a','Przykład i objaśnienie raportu',rules).href='index.html#punktacja';
    if(!q){
      add('h3','Raport z lekcji');
      add('strong','Ćwiczenia · '+sum+'/'+(maxPoints*practice.length)+' pkt');
      const checks=rows.filter((a,j)=>qs[j].kind==='check');
      if(checks.length)add('p','Opanowanie materiału · '+Math.round(100*checks.filter(a=>a.status==='ok').length/checks.length)+'% (nowe zadania, pierwsza próba)');
      rows.forEach((a,j)=>{
        add('p', (j+1)+'. '+label[a.status]+ ' · próby '+a.total+(qs[j].kind==='check'?'':a.status==='later'?' · do zdobycia '+points(a)+' pkt':' · '+earned(a)+'/'+maxPoints+' pkt'));
        if(a.status==='later')button('Wróć do zadania '+(j+1),()=>{state.i=j;a.tries=0;a.status=''});
        if(qs[j].kind==='check')add('p',qs[j].prompt+' '+qs[j].why);
      });
      add('h3','Spójrz wstecz');add('p',data.reflection);
      button('Drukuj / zapisz PDF',()=>window.print());
      button('Zacznij od początku',()=>{if(confirm('Usunąć zapis tej lekcji?'))state={i:0,rows:qs.map(fresh)}});
      return;
    }
    const test=q.kind==='check';
    add('h3',(test?'Sprawdzian końcowy':q.kind==='quick'?'Krótka samoocena':'Zadanie')+' · '+(i+1)+'/'+n);
    if(!test && !r.total && !r.early && !r.status)
      add('p','Za rozwiązanie otrzymasz 10 pkt. Błędy nie kosztują punktów. Podpowiedź przed pierwszą próbą obniża wynik do 8 pkt.').className='score-guide';
    add('p',q.prompt);
    if(r.status){
      add('p',(test?'Odpowiedź zapisana.':label[r.status])+(!test?(r.status==='later'?' · do zdobycia '+points(r)+' pkt':' · '+earned(r)+'/10 pkt'):''));
      if(!test&&['shown','ok'].includes(r.status))add('p',q.why);
      button('Dalej',()=>{const next=rows.findIndex(a=>!a.status);state.i=next<0?n:next});
      return;
    }
    if(!test&&r.tries<3&&(r.tries||r.early)){
      if(r.tries)add('strong','Odpowiedź nie jest poprawna. ');
      add('p',q.hints[Math.max(0,Math.min(1,r.tries+(+r.early)-1))]);
    }
    if(r.tries>=3){
      add('strong','Trzecia próba nie powiodła się.');
      add('p',data.review);
      button('Powtarzam materiał',()=>{r.tries=0;setTimeout(()=>document.getElementById('teoria')?.scrollIntoView(),50)});
      button('Wrócę później',()=>r.status='later');
      button('Odpuszczam',()=>r.status='skip');
      button('Pokaż rozwiązanie · 0 pkt',()=>r.status='shown');
      return;
    }
    add('small',test?'Jedna próba. To pytanie wpływa tylko na procent opanowania materiału.':'Próba '+(r.tries+1)+' z 3'+(r.total||r.early?' · do zdobycia '+points(r)+' pkt':''));
    const form=add('form','');
    if(q.choices)q.choices.forEach((v,j)=>{
      const l=add('label','',form),input=add('input','',l);
      Object.assign(input,{type:'radio',value:j,name:'a',required:true});l.append(' '+v);
    });
    else{
      const input=add('input','',form);
      Object.assign(input,{name:'a',required:true,placeholder:'Wpisz liczbę',ariaLabel:'Odpowiedź liczbowa'});
    }
    add('button','Sprawdź',form).type='submit';
    form.onsubmit=event=>{
      event.preventDefault();
      const raw=new FormData(form).get('a').trim().replace(',','.');
      if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(raw)){form.elements.a.value='';form.elements.a.reportValidity();return}
      r.tries++;r.total++;
      if(Math.abs(Number(raw)-q.answer)<1e-8)r.status='ok';
      else if(test)r.status='miss';
      draw();root.focus();
    };
    if(!test&&!r.total&&!r.early)button('Podpowiedź przed próbą (−2 pkt)',()=>r.early=true);
    button('Dalej',()=>{}).disabled=true;
  }
  draw();
})();

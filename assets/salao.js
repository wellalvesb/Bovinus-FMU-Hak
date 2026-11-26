const find=id=>document.getElementById(id);
const key='augusta-salao-v1';
const state=JSON.parse(localStorage.getItem(key)||'null')||{
  tables:[{id:'P02',cap:2,room:'Principal'},{id:'S04',cap:4,room:'Superior'}].map(t=>({...t,status:'Verificar'})),events:[]};
const next={Verificar:['Confirmar limpeza','Limpa'],Reservada:['Confirmar assento','Ocupada'],Ocupada:['Primeiro atendimento','Atendida'],Atendida:['Grupo saiu','Suja'],Suja:['Concluir limpeza','Limpa']};
function change(t,status){
  const now=Date.now();
  const seconds=(status==='Limpa'&&t.status==='Suja'||status==='Atendida')?Math.round((now-t.at)/1000):null;
  t.status=status;t.at=now;
  state.events.push({mesa:t.id,status,at:new Date(now).toISOString(),seconds});
  localStorage.setItem(key,JSON.stringify(state));render();
}
function button(text,action){const b=document.createElement('button');b.textContent=text;b.onclick=action;return b}
function render(){
  find('tables').textContent='';
  for(const t of state.tables){
    const a=document.createElement('article');a.innerHTML='<small>'+t.room+' · '+t.cap+' lugares</small><strong>'+t.id+' · '+t.status+'</strong>';
    if(next[t.status]){const [label,status]=next[t.status];a.appendChild(button(label,()=>change(t,status)))}
    if(t.status==='Ocupada')a.appendChild(button('Grupo saiu sem atendimento observado',()=>change(t,'Suja')));
    if(t.status==='Reservada')a.appendChild(button('Cancelar reserva',()=>change(t,'Limpa')));
    find('tables').appendChild(a);
  }
  find('history').textContent='';for(const e of state.events.slice(-12).reverse()){
    const li=document.createElement('li');li.textContent=new Date(e.at).toLocaleTimeString()+' · '+e.mesa+' · '+e.status+(e.seconds===null?'':' · '+e.seconds+' s');find('history').appendChild(li);
  }
}
find('reserve').onclick=()=>{
  const size=Number(find('group').value);
  if(!Number.isInteger(size)||size<1||size>20){find('result').textContent='Informe de 1 a 20 pessoas.';return}
  const t=state.tables.find(t=>t.cap>=size&&t.status==='Limpa');
  if(t)change(t,'Reservada');
  find('result').textContent=t?'Mesa '+t.id+' · salão '+t.room:'Aguardando mesa limpa compatível';
};
find('export').onclick=()=>{
  const rows=state.events.map(e=>[e.mesa,e.status,e.at,e.seconds].join(';'));
  const url=URL.createObjectURL(new Blob(['\ufeffmesa;estado;instante;intervalo_s\r\n'+rows.join('\r\n')],{type:'text/csv;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='salao.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
render();

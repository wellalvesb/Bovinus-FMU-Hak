// Formato de intercâmbio do piloto. Sem dados de clientes e sem consulta ao PDV.
let weights=JSON.parse(localStorage.getItem('augusta-pesagens-v1')||'[]');
function weightSummary(){return weights.length+' pesagens · '+weights.reduce((g,row)=>g+row.grams,0)+' g líquidos no dispositivo'}
find('weightResult').textContent=weightSummary();
find('weights').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try{
    const lines=(await file.text()).trim().replace(/^\uFEFF/,'').split(/\r?\n/);
    if(lines.shift()!=='id;instante;peso_liquido_g'||!lines.length)throw Error('Confira o cabeçalho e inclua ao menos uma pesagem.');
    const batch=new Map(weights.map(row=>[row.id,row]));
    for(const [index,line] of lines.entries()){
      const fields=line.trim().split(';'),[id,time,raw]=fields,grams=Number(raw);
      if(fields.length!==3||!id||!/(Z|[+-]\d\d:\d\d)$/.test(time)||!Number.isFinite(Date.parse(time))||!Number.isSafeInteger(grams)||grams<=0)throw Error('Linha inválida: '+(index+2));
      const row={id,time:new Date(time).toISOString(),grams},prior=batch.get(id);
      if(prior&&(prior.grams!==grams||prior.time!==row.time))throw Error('Pesagem divergente na linha '+(index+2));
      batch.set(id,row);
    }
    const merged=Array.from(batch.values());localStorage.setItem('augusta-pesagens-v1',JSON.stringify(merged));weights=merged;
    find('weightResult').textContent=weightSummary();
  }catch(error){find('weightResult').textContent='Importação cancelada. '+error.message}
  e.target.value='';
};
const waste=JSON.parse(localStorage.getItem('augusta-sobras-v1')||'[]');
function showWaste(){
  find('wasteList').textContent='';for(const item of waste.slice().reverse()){
    const li=document.createElement('li');li.textContent=item.period+' · '+(item.gross-item.tare)+' g líquidos / '+item.meals+' refeições = '+((item.gross-item.tare)/item.meals).toLocaleString('pt-BR',{maximumFractionDigits:1})+' g/refeição';find('wasteList').appendChild(li);
  }
}
find('wasteSave').onclick=()=>{
 const period=find('period').value.trim(),gross=find('gross').valueAsNumber,tare=find('tare').valueAsNumber,meals=find('meals').valueAsNumber;
 if(!period||![gross,tare,meals].every(Number.isFinite)||tare<0||gross<tare||!Number.isInteger(meals)||meals<1){find('wasteMsg').textContent='Confira período, pesos e quantidade de refeições.';return}
 if(waste.some(w=>w.period===period)){find('wasteMsg').textContent='Período já registrado.';return}
 waste.push({period,gross,tare,meals});localStorage.setItem('augusta-sobras-v1',JSON.stringify(waste));showWaste();find('wasteMsg').textContent='Período salvo.';
};
showWaste();

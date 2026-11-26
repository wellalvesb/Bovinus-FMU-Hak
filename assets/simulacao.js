// Um único estado alimenta a planta, as leituras das zonas e a jornada.
const byId=id=>document.getElementById(id);
let sim, timer=null;
function initial(){
  return {now:0,stage:'Entrada',since:0,q:4,scaleQ:1,high:0,alert:false,support:false,
    size:Number(byId('size').value),grill:byId('grill').checked,ready:false,table:null,
    ahead:0,seated:null,served:null,events:[]};
}
function record(message){sim.events.unshift(sim.now+' s · '+message)}
function enter(stage){
  sim.stage=stage;sim.since=sim.now;record(stage);
  if(stage==='Grill'){sim.ahead=sim.q;sim.q++}
  if(stage==='Balança'){sim.ahead=sim.scaleQ;sim.scaleQ++}
  if(stage==='Orientação')record('Pesagem de exemplo recebida · 482 g');
  if(stage==='Assento')sim.seated=sim.now;
  if(stage==='Atendimento')sim.served=sim.now;
}
function sample(){
  sim.high=sim.q>=6?sim.high+1:0;
  if(sim.high>=2&&!sim.alert&&!sim.support){sim.alert=true;record('Alerta · duas leituras ≥ 6 no grill')}
  if(sim.q<=3){sim.alert=false;sim.support=false}
}
function advance(){
  if(sim.stage==='Saída')return;
  sim.now+=10;sample();
  const elapsed=sim.now-sim.since;
  // A balança atende primeiro nesta janela. Quem sai do grill chega para a próxima.
  const atScale=Math.min(sim.scaleQ,1);
  sim.scaleQ-=atScale;
  const fromGrill=Math.min(sim.q,sim.support&&sim.scaleQ<5?3:1);
  sim.q-=fromGrill;sim.scaleQ+=fromGrill;
  switch(sim.stage){
    case 'Entrada':enter('Buffet');break;
    case 'Buffet':if(elapsed>=40)enter(sim.grill?'Grill':'Balança');break;
    case 'Grill':
      sim.ahead-=fromGrill;
      if(sim.ahead<0){
        // O grupo já foi contado na transferência do grill.
        const behind=-sim.ahead-1;
        sim.scaleQ--;enter('Balança');sim.ahead-=behind;
      }break;
    case 'Balança':sim.ahead-=atScale;if(sim.ahead<0)enter('Orientação');break;
    case 'Orientação':
      if(sim.ready&&!sim.table){sim.table=sim.size===2?'P02':'S04';sim.ready=false;record('Mesa reservada · '+sim.table)}
      else if(sim.table)enter('Assento');break;
    case 'Assento':if(elapsed>=20)enter('Atendimento');break;
    case 'Atendimento':if(elapsed>=20)enter('Caixa');break;
    case 'Caixa':enter('Saída');stop();break;
  }
  render();
}
function stop(){clearInterval(timer);timer=null;byId('pause').textContent='Iniciar relógio'}
function reset(){stop();sim=initial();record('Grupo chegou à unidade');render()}
function render(){
  byId('q').textContent=sim.q;byId('scaleQ').textContent=sim.scaleQ;
  byId('signal').textContent=sim.scaleQ>=5?'Balança congestionada':sim.support?'Apoio em andamento':sim.alert?'Fila persistente no grill':'Monitorando as filas';
  byId('decision').textContent=sim.scaleQ>=5?'Suspenda novo apoio ao grill até a pesagem absorver a fila.':sim.alert&&!sim.support?'Duas leituras altas. A liderança pode confirmar apoio.':'O sensor simulado faz uma leitura a cada 10 s.';
  byId('support').disabled=!sim.alert||sim.support||sim.scaleQ>=5||sim.stage==='Saída';
  byId('clean').disabled=sim.ready||Boolean(sim.table);
  byId('clean').textContent=sim.ready?'Mesa limpa confirmada':'Confirmar mesa limpa · '+(sim.size===2?'P02':'S04');
  byId('station').textContent=sim.stage;
  byId('wait').textContent=(sim.now-sim.since)+' s nesta etapa';
  byId('door').textContent=(sim.seated??sim.now)+' s';
  byId('target').textContent=sim.seated===null?'Meta experimental · 120 s':sim.seated<=120?'Assento dentro de 120 s':'Assento após 120 s';
  byId('table').textContent=sim.table||(sim.stage==='Orientação'?'Aguardando limpeza':'—');
  byId('service').textContent=sim.seated===null?'Aguardando primeiro assento':'Até o garçom · '+((sim.served??sim.now)-sim.seated)+' s';
  byId('log').textContent='';sim.events.slice(0,12).forEach(message=>{const li=document.createElement('li');li.textContent=message;byId('log').appendChild(li)});
  for(const id of ['advance','pause','arrivals','pressure'])byId(id).disabled=sim.stage==='Saída';
  draw();
}
byId('arrivals').onclick=()=>{sim.q+=4;record('Mais 4 pessoas no grill');render()};
byId('pressure').onclick=()=>{sim.scaleQ+=4;record('Mais 4 pessoas na balança');render()};
byId('support').onclick=()=>{sim.support=true;record('Liderança confirmou apoio');render()};
byId('clean').onclick=()=>{sim.ready=true;record('Equipe confirmou limpeza');render()};
byId('advance').onclick=advance;
byId('pause').onclick=()=>{if(timer)stop();else{timer=setInterval(advance,1000);byId('pause').textContent='Pausar relógio'}};
byId('reset').onclick=byId('size').onchange=byId('grill').onchange=reset;
sim=initial();record('Grupo chegou à unidade');

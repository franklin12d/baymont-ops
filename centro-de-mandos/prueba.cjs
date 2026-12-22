// node centro-de-mandos/prueba.cjs [carpeta para capturas]
const {chromium}=require('playwright'),assert=require('assert'),path=require('path');
const url='file://'+path.join(__dirname,'index.html'),out=process.argv[2];
const falsa=()=>{const S=window.S={agentes:{g:{nombre:'Guardián',mision:'Vigila errores y cargas de datos',proyecto:'FrankShift',frecuencia:'diaria',activo:true},p:{nombre:'Probador',mision:'Prueba cada versión nueva',proyecto:'FrankShift',frecuencia:'diaria',activo:true},e:{nombre:'Estratega',mision:'Propone mejoras con valor',proyecto:'FrankShift',frecuencia:'semanal',dia:1,activo:true},c:{nombre:'Constructor',mision:'Prepara lo aprobado',proyecto:'FrankShift',frecuencia:'tareas',activo:true}},
 tareas:{t1:{titulo:'Revisar Breakfast',agente:'p',estado:'en-curso',creada:'2026-12-22'}},propuestas:{x:{titulo:'<img src=x onerror=window.MAL=1>Aviso de carga',porque:'Nadie se entera si falla',agente:'g',valor:5,esfuerzo:1,estado:'nueva'},l:{titulo:'Prueba de arranque',porque:'Detecta roturas',agente:'p',valor:4,esfuerzo:2,estado:'lista',rama:'agentes/l'}},turnos:{}};
 const L={},snap=c=>({docs:Object.entries(S[c]).map(([id,d])=>({id,data:()=>Object.freeze({...d})}))}),em=c=>(L[c]||[]).forEach(f=>f(snap(c)));
 const w=f=>async o=>{if(window.FALLA)throw Error('no');f(o)};
 window.claude={use:async()=>({collection:c=>({onSnapshot:f=>{(L[c]=L[c]||[]).push(f);setTimeout(()=>f(snap(c)))}}),doc:p=>{const[c,i]=p.split('/');return{get:async()=>({exists:i in S[c],data:()=>S[c][i]}),set:w(o=>{S[c][i]=o;em(c)}),update:w(o=>{Object.assign(S[c][i],o);em(c)}),delete:w(()=>{delete S[c][i];em(c)})}}})}};
(async()=>{const b=await chromium.launch();
 const abrir=async(w,db=true,esquema='light')=>{const p=await b.newPage({viewport:{width:w,height:900},colorScheme:esquema});p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));if(db)await p.addInitScript(falsa);await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForTimeout(400);return p};
 let p=await abrir(1200);const S=()=>p.evaluate(()=>window.S);
 assert.match(await p.textContent('#estado'),/4 agentes activos\. 2 propuestas/);
 assert.equal(await p.evaluate(()=>window.MAL),undefined);
 if(out)await p.screenshot({path:out+'/ancha.png',fullPage:true});
 await p.click('[data-dec=aprobada]');assert.equal((await S()).propuestas.x.estado,'aprobada');
 await p.click('#aviso button');assert.equal((await S()).propuestas.x.estado,'nueva');
 await p.click('[data-prop=x]');await p.fill('#fc-texto','Me gusta');await p.click('#fc button');assert.equal((await S()).propuestas.x.comentarios[0].texto,'Me gusta');
 await p.click('[data-prop=l]');assert.match(await p.getAttribute('#ver a','href'),/compare\/main\.\.\.agentes\/l$/);await p.click('#ver-acc [data-cerrar]');
 await p.click('[data-agente=g]');await p.click('[data-v=pausa]');assert.equal((await S()).agentes.g.activo,false);assert.match(await p.textContent('[data-agente=g]'),/En pausa/);
 await p.click('#b-reclutar');await p.fill('#fa-nombre','Soporte');await p.fill('#fa-mision','Escucha al personal');await p.selectOption('#fa-frecuencia','semanal');assert(await p.isVisible('#fa-dia'));
 await p.evaluate(()=>window.FALLA=1);await p.click('#fa .main');assert.match(await p.textContent('#aviso'),/No se guardó/);assert.equal(await p.inputValue('#fa-nombre'),'Soporte');
 await p.evaluate(()=>window.FALLA=0);await p.click('#fa .main');await p.waitForTimeout(50);assert(Object.values((await S()).agentes).some(a=>a.nombre==='Soporte'&&a.activo&&a.dia===1));
 await p.click('#b-tarea');await p.selectOption('#ft-agente','p');await p.fill('#ft-titulo','Probar login');await p.click('#ft .main');await p.waitForTimeout(50);assert(Object.values((await S()).tareas).some(t=>t.titulo==='Probar login'&&t.agente==='p'&&t.estado==='pendiente'));
 assert.deepEqual(p.errs,[]);
 p=await abrir(360,true,'dark');assert(await p.evaluate(()=>document.documentElement.scrollWidth<=360));if(out)await p.screenshot({path:out+'/tel.png',fullPage:true});assert.deepEqual(p.errs,[]);
 p=await abrir(700,false);assert.match(await p.textContent('#estado'),/No se pudo abrir/);assert.deepEqual(p.errs,[]);
 await b.close();console.log('OK')})().catch(e=>{console.error(e);process.exit(1)});

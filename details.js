'use strict';
const modal=document.querySelector('dialog'),content=document.querySelector('#bodyContent');
const projectLink='<a class="button primary" href="https://github.com/ivanotero-rodriguez/ANALISIS-PEDRISMO-FC" target="_blank" rel="noopener">Ver análisis en GitHub</a>';
const entries={
  futbol:['Proyecto personal · Python y pandas','Pedrismo FC',`
    <p>En los cinco primeros partidos de nuestra liga de fútbol 7 marcamos dos goles más que el año anterior. Sin embargo, la diferencia de goles cayó de +9 a 0. ¿Qué había cambiado?</p>
    <figure>
    <div class="switch" role="group" aria-label="Indicador de goles">
      <button aria-pressed="true" data-goals="contra">En contra</button>
      <button aria-pressed="false" data-goals="favor">A favor</button>
    </div>
    <div aria-live="polite">
    <div class="barrow first"><span>2025/26</span><div><b style="width:30%"></b></div><strong>6</strong></div>
    <div class="barrow"><span>2026/27</span><div><b style="width:85%"></b></div><strong>17</strong></div>
    <figcaption>Goles recibidos en cinco partidos. Pasamos de 1,2 a 3,4 por partido.</figcaption>
    </div></figure>
    <h3>Cómo preparé la comparación</h3>
    <p>Leí los CSV del Ayuntamiento de Madrid con pandas. Separé los partidos disputados de los descansos y comparé los cinco primeros encuentros jugados en cada temporada. La misma jornada del calendario no siempre significa el mismo número de partidos.</p>
    <h3>Qué decidimos revisar</h3>
    <p>Los goles recibidos aumentaron en once. Con ayuda de un compañero, revisé vídeos y reuní 60 tiros rivales, 33 de ellos desde dentro del área. Mi siguiente pregunta es cómo llegaban a rematar desde ahí. Habría que ver la jugada anterior a cada tiro para distinguir una pérdida de balón de un ataque organizado.</p>
    <p>Las dos temporadas corresponden a grupos diferentes. Con cinco encuentros puedo señalar dónde mirar, pero aún no puedo atribuir el cambio a una causa concreta.</p>
    ${projectLink}`],
  nube:['Práctica en pareja · UPM','Web en Kubernetes',`
    <p>¿Cómo puede una web mantener la misma dirección de acceso aunque cambien los contenedores que la sirven? En Computación en la Nube lo probamos con un clúster local de Minikube.</p>
    <h3>Un punto de entrada para cuatro réplicas</h3>
    <p>Definimos en YAML un <b>Deployment</b> con cuatro réplicas de la web. Un <b>Service</b> identifica los pods por sus etiquetas y les dirige el tráfico. Así, quien abre la página no necesita saber qué pod atiende cada petición.</p>
    <div class="note"><b>Una prueba concreta</b><br>El puerto 30102 del nodo da acceso al servicio. La aplicación escucha dentro del contenedor en el puerto 8080.</div>
    <h3>El detalle que nos hizo revisar la configuración</h3>
    <p>Al repetir el despliegue en un espacio de nombres distinto pudimos reutilizar las etiquetas. Con los puertos ocurrió algo diferente. Los puertos 30100 y 30101 ya estaban asignados en el clúster, por lo que tuvimos que elegir otro.</p>
    <h3>Cómo lo comprobamos</h3>
    <p>Revisamos el estado de los pods con kubectl y probamos el acceso desde dentro y fuera del clúster. Separar ambas pruebas ayuda a localizar si un fallo está en la aplicación o en la forma de exponerla.</p>`],
  controlpack:['Desarrollo web · Proyecto académico','ControlPack',`
    <p>Creé una aplicación web para registrar envíos y consultar su estado. En ControlPack, un usuario puede iniciar sesión, crear un paquete y encontrarlo después en su listado de envíos.</p>
    <div class="demo">
      <div class="demo-heading"><strong><img src="media/controlpack.ico" width="16" height="16" alt="">Seguimiento de envíos</strong><span>Demo</span></div>
      <p>Elige una referencia para ver su recorrido. Los datos son ficticios y se muestran solo en esta página.</p>
      <div class="switch" role="group" aria-label="Referencia del envío">
        <button data-parcel="CP001" aria-pressed="true">CP001</button><button data-parcel="CP002" aria-pressed="false">CP002</button><button data-parcel="CP003" aria-pressed="false">CP003</button>
      </div>
      <div id="parcel" aria-live="polite" aria-atomic="true"></div>
    </div>
    <h3>Del formulario a la base de datos</h3>
    <p>Separé en Flask las rutas de envíos, usuarios y autenticación. Para guardar los registros utilicé MySQL con SQLAlchemy. Las migraciones me permitieron introducir cambios en la estructura de las tablas a medida que crecía la aplicación.</p>
    <h3>Una segunda forma de consultar los paquetes</h3>
    <p>Además de la interfaz web, trabajé con una API REST y un cliente independiente en Python. Al consultar <code>GET /api/v1/envios</code>, el cliente podía recuperar la lista de paquetes sin abrir el navegador.</p>
    <div class="cp-more"><a class="button black" href="https://github.com/ivanotero-rodriguez/ControlPack" target="_blank" rel="noopener">Ver código en GitHub<svg viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg></a>
    <button class="inline" data-related="api">Leer el artículo sobre la API<svg><use href="#plus"/></svg></button></div>`],
  trayectoria:['Currículum · Madrid','Mi trayectoria',`
    <dl class="timeline">
    <dt>2024 – Actualidad · ETSIT, UPM</dt><dd>Grado en Ingeniería y Sistemas de Datos. En tercero estoy trabajando con señales, redes y computación en la nube.</dd>
    <dt>2022 – 2024 · Gredos San Diego de Moratalaz</dt><dd>Bachillerato de Ciencias Tecnológicas.</dd>
    </dl>
    <h3>Experiencia y proyectos personales</h3>
    <p>He diseñado y desarrollado webs para gimnasios. También he dado clases de matemáticas, física e informática a estudiantes de ESO y Bachillerato.</p>
    <p>He trabajado en eventos y logística con Newline y Siglo 21, y en promoción de eventos con BNM. Allí aprendí a repartir tareas con mis compañeros, resolver peticiones del público y adaptarme a cambios de horario.</p>
    <h3>Herramientas que utilizo</h3>
    <dl class="timeline"><dt>Análisis y visualización</dt><dd>Python, pandas, NumPy, Matplotlib y Seaborn para preparar tablas y representar resultados.</dd>
    <dt>Bases de datos y aplicaciones</dt><dd>Flask, MySQL, SQLAlchemy y MongoDB para guardar y consultar datos. En ControlPack trabajé también con una API REST.</dd>
    <dt>Infraestructura</dt><dd>Docker, Kubernetes y Linux en prácticas de despliegue de servicios.</dd></dl>
    <a class="button primary" href="CV-Ivan-Otero.pdf" download>Descargar CV en PDF</a>`],
  video:['Presentación personal','Mi vídeo CV',`
    <iframe src="https://drive.google.com/file/d/1qrrKsKR1SrS6km04d1ErbBtIcjwAQ8Wk/preview" allow="fullscreen; autoplay" allowfullscreen title="Vídeo CV de Iván Otero Rodríguez"></iframe>
    <a class="button primary" target="_blank" rel="noopener" href="https://drive.google.com/file/d/1qrrKsKR1SrS6km04d1ErbBtIcjwAQ8Wk/view?usp=drivesdk">Abrir en Google Drive</a>`],
  csv:['Blog · Calidad de datos','¿Qué hago si el CSV dice que el partido sigue pendiente?',`
    <p>Habíamos ganado 4–2 a Yayo Vallekano y teníamos el partido grabado. Al descargar los resultados de la liga, ese encuentro seguía marcado como pendiente. Me encontré con dos balances para el mismo equipo.</p>
    <h3>Dos preguntas, dos respuestas</h3>
    <p>Si un compañero me preguntaba cuántos puntos llevábamos, la respuesta era diez. Si quería saber cuántos aparecían en la clasificación publicada, eran siete. Las dos respuestas se podían defender, siempre que explicara la fecha y la fuente de cada una.</p>
    <div class="note"><b>16 de diciembre de 2026</b><br>CSV municipal · 5 partidos, 7 puntos<br>Registro con vídeo · 6 partidos, 10 puntos</div>
    <h3>Por qué guardé el marcador aparte</h3>
    <p>Editar la fila del CSV a mano habría resuelto el gráfico de ese día. La siguiente descarga podía borrar el cambio o, si añadía el partido otra vez, acabar contando la victoria dos veces. Por eso mantuve la descarga original y dejé el resultado verificado por el equipo en un registro separado.</p>
    <p>Para repetir el proceso, identificaría cada encuentro por temporada, grupo, jornada y rivales. Al actualizar, comprobaría primero si ya existe un marcador oficial. Si coincide, puedo retirar la corrección del cálculo. Si difiere, toca revisar la discrepancia antes de sumar puntos.</p>
    <h3>La prueba que haría al actualizar</h3>
    <p>Cuando aparezca el 4–2 en el fichero municipal, procesaría de nuevo esas mismas jornadas. Si el total pasa de diez a trece, he contado dos veces el mismo partido. Es una comprobación sencilla que se puede automatizar en el propio cuaderno.</p>${projectLink}`],
  api:['Blog · Desarrollo web','Del formulario a la API de ControlPack',`
    <p>Cuando empecé ControlPack, mi primera preocupación era que se pudiera crear un paquete y verlo en una tabla. Después apareció una pregunta más interesante. ¿Cómo podría consultar esa misma lista desde un programa de Python sin abrir la web?</p>
    <h3>Un envío, dos formas de leerlo</h3>
    <p>En el navegador resulta natural buscar una referencia entre filas y leer el destino y el estado. Un programa que recibe la página entera tendría que localizar la tabla e interpretar sus columnas. Bastaría mover una columna para que confundiese la ciudad con el estado.</p>
    <p>Para el cliente de Python usé una petición <code>GET /api/v1/envios</code>. La API devuelve datos estructurados que el cliente puede consultar por nombre. Así, el orden de las columnas en la página deja de importar.</p>
    <div class="note"><b>Ejemplo simplificado de un registro</b><pre>{
  "referencia": "CP001",
  "destino": "Sevilla",
  "estado": "En tránsito"
}</pre></div>
    <h3>Leer y crear son dos pruebas distintas</h3>
    <p>Una de las primeras pruebas desde el cliente fue reveladora. Podía listar los envíos, pero al intentar crear uno recibí un error 500. Haber visto los paquetes en la pantalla solo confirmaba que la consulta funcionaba.</p>
    <p>Para investigar un fallo así, empiezo por comparar los campos enviados con los que espera la API. Luego reviso la validación y la escritura en la base de datos. Por último, vuelvo a pedir el listado y compruebo que la referencia nueva aparece una sola vez.</p>
    <p>De esa práctica me quedó una costumbre que puedo aplicar a otros proyectos. Para comprobar un cambio en los datos, intento leer el resultado desde un cliente diferente del que lo escribió.</p>
    <button class="inline" data-related="controlpack">Probar la demo de ControlPack<svg><use href="#plus"/></svg></button>`]
};
const shipments={
  CP001:['Madrid','Sevilla',1,'El paquete salió del centro de clasificación de Madrid.'],
  CP002:['Valencia','Madrid',2,'La agencia de destino ha asignado el paquete a una ruta de reparto.'],
  CP003:['Bilbao','Zaragoza',3,'La entrega se ha confirmado en el destino.']
};
const stages=['Registrado','En tránsito','En reparto','Entregado'];
function selectParcel(ref){
  const [from,to,stage,note]=shipments[ref];
  content.querySelectorAll('[data-parcel]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.parcel===ref)));
  const steps=stages.map((name,i)=>'<li class="'+(i<=stage?'done':'')+'"'+(i===stage?' aria-current="step"':'')+'>'+name+'</li>').join('');
  content.querySelector('#parcel').innerHTML='<div class="route">'+from+' – '+to+'</div><ol class="steps">'+steps+'</ol><div class="statusline">'+note+'</div>';
}
function showEntry(id) {
  const [category,title,body]=entries[id];
  content.innerHTML='<article class="reading"><div class="tag">'+category+'</div><h2 id="modalHeading">'+title+'</h2>'+body+'</article>';
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
  modal.querySelector('.close').focus({preventScroll:true});
  content.querySelectorAll('[data-related]').forEach(b=>b.onclick=()=>showEntry(b.dataset.related));
  if(id==='controlpack'){
    selectParcel('CP001');
    content.querySelectorAll('[data-parcel]').forEach(b=>b.onclick=()=>selectParcel(b.dataset.parcel));
  }
  if(id==='futbol'){
    const controls=Array.from(content.querySelectorAll('[data-goals]'));
    controls.forEach(btn=>btn.onclick=()=>{
      const forUs=btn.dataset.goals==='favor';
      controls.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      content.querySelector('.first b').style.width=forUs?'75%':'30%';
      content.querySelector('.first strong').textContent=forUs?'15':'6';
      content.querySelector('figcaption').textContent=forUs?'Goles marcados en cinco partidos. Pasamos de 3 a 3,4 por partido.':'Goles recibidos en cinco partidos. Pasamos de 1,2 a 3,4 por partido.';
    })
  }
}
document.querySelectorAll('[data-show]').forEach(button=>button.onclick=()=>showEntry(button.dataset.show));
modal.querySelector('.close').onclick=()=>modal.close();
modal.addEventListener('click',ev=>{if(ev.target===modal)modal.close()});
modal.addEventListener('close',()=>content.replaceChildren());

// Mapa de proyectos. Cada línea representa una herramienta utilizada.
(()=>{
 const chart=document.querySelector('.cvGraph');
 const result=document.querySelector('#cvResult');
 const overview=result.innerHTML;
 const cases=[
  ['controlpack','Probar ControlPack','Desarrollé la web con Flask y guardé los envíos en MySQL mediante SQLAlchemy. Con un cliente en Python consulté la API.'],
  ['futbol','Comparar temporadas','Con Python y pandas filtré los cinco primeros partidos de cada temporada. Con Matplotlib mostré cómo pasamos de recibir 6 goles a recibir 17.'],
  ['nube','Ver el despliegue','En pareja, usamos una imagen de Docker y desplegamos cuatro réplicas de la web con Kubernetes en un clúster local de Minikube.']
 ];
 const buttons=chart.querySelectorAll('[data-branch]');
 buttons.forEach(b=>b.addEventListener('click',()=>{
   const selected=b.getAttribute('aria-pressed')==='true'?null:b.dataset.branch;
   buttons.forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.branch===selected)));
   chart.querySelectorAll('[data-line],[data-members]').forEach(el=>{
     const dimmed=selected!==null&&!(el.dataset.members||el.dataset.line).split(' ').includes(selected);
     el.classList.toggle('muted',dimmed);
   });
   if(selected===null){result.innerHTML=overview;return}
   const [key,link,desc]=cases[+selected];
   result.innerHTML='<p>'+desc+'</p><button class="inline">'+link+'<svg aria-hidden="true"><use href="#plus"/></svg></button>';
   result.querySelector('button').onclick=()=>showEntry(key);
 }));
})();

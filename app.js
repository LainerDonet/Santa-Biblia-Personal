"use strict";
const CATALOG = [
["Génesis",50,"gen|gn|ge"],["Éxodo",40,"exo|ex"],["Levítico",27,"lev|lv"],["Números",36,"num|nm"],["Deuteronomio",34,"deut|dt"],["Josué",24,"jos|js"],["Jueces",21,"jue|juec"],["Rut",4,"rt"],["1 Samuel",31,"1 sam|1 sa|1s"],["2 Samuel",24,"2 sam|2 sa|2s"],["1 Reyes",22,"1 rey|1 re"],["2 Reyes",25,"2 rey|2 re"],["1 Crónicas",29,"1 cron|1 cr"],["2 Crónicas",36,"2 cron|2 cr"],["Esdras",10,"esd"],["Nehemías",13,"neh|ne"],["Ester",10,"est"],["Job",42,"jb"],["Salmos",150,"salmo|sal|sl|ps"],["Proverbios",31,"prov|pr"],["Eclesiastés",12,"ecl|ec"],["Cantares",8,"cant|cnt|cantar de los cantares"],["Isaías",66,"isa|is"],["Jeremías",52,"jer|jr"],["Lamentaciones",5,"lam"],["Ezequiel",48,"eze|ez"],["Daniel",12,"dan|dn"],["Oseas",14,"os|ose"],["Joel",3,"jl"],["Amós",9,"am"],["Abdías",1,"abd|ab"],["Jonás",4,"jon"],["Miqueas",7,"miq|mi"],["Nahúm",3,"nah|na"],["Habacuc",3,"hab"],["Sofonías",3,"sof"],["Hageo",2,"hag"],["Zacarías",14,"zac|za"],["Malaquías",4,"mal"],["Mateo",28,"mat|mt"],["Marcos",16,"mar|mc|mr"],["Lucas",24,"luc|lc"],["Juan",21,"jn|jua|joh"],["Hechos",28,"hch|hech|hechos de los apóstoles"],["Romanos",16,"rom|ro"],["1 Corintios",16,"1 cor|1 co"],["2 Corintios",13,"2 cor|2 co"],["Gálatas",6,"gal|ga"],["Efesios",6,"efe|ef"],["Filipenses",4,"fil|flp"],["Colosenses",4,"col"],["1 Tesalonicenses",5,"1 tes|1 ts"],["2 Tesalonicenses",3,"2 tes|2 ts"],["1 Timoteo",6,"1 tim|1 ti"],["2 Timoteo",4,"2 tim|2 ti"],["Tito",3,"tit"],["Filemón",1,"flm|file"],["Hebreos",13,"heb|he"],["Santiago",5,"sant|stg"],["1 Pedro",5,"1 ped|1 pe"],["2 Pedro",3,"2 ped|2 pe"],["1 Juan",5,"1 jn|1 jua"],["2 Juan",1,"2 jn|2 jua"],["3 Juan",1,"3 jn|3 jua"],["Judas",1,"jud"],["Apocalipsis",22,"apoc|ap|rev"]
].map(([name,chapters,aliases],i)=>({name,chapters,aliases:aliases.split("|"),testament:i<39?"old":"new"}));
// Alias de nombres ingleses y códigos bíblicos USFM/OSIS, conservando el índice español.
const IMPORT_ALIASES = [
"Genesis|Gen", "Exodus|Exod", "Leviticus|Lev", "Numbers|Num", "Deuteronomy|Deut", "Joshua|Josh|Jos", "Judges|Judg|Jdg", "Ruth|Rth|Rut",
"1 Samuel|1Sam|1Sa", "2 Samuel|2Sam|2Sa", "1 Kings|1Kgs|1Ki", "2 Kings|2Kgs|2Ki", "1 Chronicles|1Chr|1Ch", "2 Chronicles|2Chr|2Ch",
"Ezra|Ezr", "Nehemiah|Neh", "Esther|Est", "Job", "Psalms|Psalm|Ps|Psa", "Proverbs|Prov|Pro", "Ecclesiastes|Eccl|Ecc", "Song of Solomon|Song of Songs|Song|Sng|Canticles|SOS",
"Isaiah|Isa", "Jeremiah|Jer", "Lamentations|Lam", "Ezekiel|Ezek|Eze",
"Daniel|Dan", "Hosea|Hos", "Joel|Joe|Jol", "Amos|Amo", "Obadiah|Obad|Oba", "Jonah|Jon", "Micah|Mic", "Nahum|Nah", "Habakkuk|Hab", "Zephaniah|Zeph|Zep", "Haggai|Hag", "Zechariah|Zech|Zec", "Malachi|Mal",
"Matthew|Matt|Mat", "Mark|Mrk|Mar", "Luke|Luk", "John|Joh|Jhn", "Acts|Act|Acts of the Apostles", "Romans|Rom", "1 Corinthians|1Cor|1Co", "2 Corinthians|2Cor|2Co", "Galatians|Gal", "Ephesians|Eph", "Philippians|Phil|Php", "Colossians|Col",
"1 Thessalonians|1Thess|1Th", "2 Thessalonians|2Thess|2Th", "1 Timothy|1Tim|1Ti", "2 Timothy|2Tim|2Ti",
"Titus|Tit", "Philemon|Phlm|Phm", "Hebrews|Heb", "James|Jas|Jam", "1 Peter|1Pet|1Pe", "2 Peter|2Pet|2Pe",
"1 John|1Jn|1Joh", "2 John|2Jn|2Joh", "3 John|3Jn|3Joh", "Jude|Jud", "Revelation|Revelations|Revelation of John|The Revelation of John|Revelation to John|Rev|Apocalypse"
];
CATALOG.forEach((book,i)=>book.aliases.push(...IMPORT_ALIASES[i].split("|")));
const $=id=>document.getElementById(id);
const norm=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/[.]/g,"").replace(/\s+/g," ").replace(/^iii\s*/,"3 ").replace(/^ii\s*/,"2 ").replace(/^i\s+(?=[a-z])/,"1 ").replace(/^([123])\s*/,"$1 ");
const bookIndex=value=>{
  if(typeof value==="number")return Number.isInteger(value)&&value>=1&&value<=66?value-1:-1;
  const v=norm(value); if(/^\d+$/.test(v))return Number(v)>=1&&Number(v)<=66?Number(v)-1:-1;
  const compact=x=>norm(x).replace(/[\s_–—-]+/g,"");
  const canonical=CATALOG.findIndex(b=>compact(b.name)===compact(v));
  return canonical>=0?canonical:CATALOG.findIndex(b=>b.aliases.some(a=>compact(a)===compact(v)));
};
const key=(b,c)=>b+":"+c;
const demo=new Map();
function demoChapter(b,c,texts){demo.set(key(b,c),texts.map((text,i)=>({n:i+1,text})));}
demoChapter(18,23,[
"Salmo de David. JEHOVÁ es mi pastor; nada me faltará.",
"En lugares de delicados pastos me hará yacer: junto á aguas de reposo me pastoreará.",
"Confortará mi alma; guiaráme por sendas de justicia por amor de su nombre.",
"Aunque ande en valle de sombra de muerte, no temeré mal alguno; porque tú estarás conmigo: tu vara y tu cayado me infundirán aliento.",
"Aderezarás mesa delante de mí, en presencia de mis angustiadores: ungiste mi cabeza con aceite; mi copa está rebosando.",
"Ciertamente el bien y la misericordia me seguirán todos los días de mi vida: y en la casa de Jehová moraré por largos días."
]);
demoChapter(0,1,[
"EN el principio crió Dios los cielos y la tierra.",
"Y la tierra estaba desordenada y vacía, y las tinieblas estaban sobre la haz del abismo, y el Espíritu de Dios se movía sobre la haz de las aguas.",
"Y dijo Dios: Sea la luz: y fué la luz.",
"Y vió Dios que la luz era buena: y apartó Dios la luz de las tinieblas.",
"Y llamó Dios á la luz Día, y á las tinieblas llamó Noche: y fué la tarde y la mañana un día.",
"Y dijo Dios: Haya expansión en medio de las aguas, y separe las aguas de las aguas.",
"E hizo Dios la expansión, y apartó las aguas que estaban debajo de la expansión, de las aguas que estaban sobre la expansión: y fué así.",
"Y llamó Dios á la expansión Cielos: y fué la tarde y la mañana el día segundo.",
"Y dijo también Dios: Júntense las aguas que están debajo de los cielos en un lugar, y descúbrase la seca: y fué así.",
"Y llamó Dios á la seca Tierra, y á la reunión de las aguas llamó Mares: y vió Dios que era bueno."
]);
demoChapter(42,1,[
"EN el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.",
"Este era en el principio con Dios.",
"Todas las cosas por él fueron hechas; y sin él nada de lo que es hecho, fué hecho.",
"En él estaba la vida, y la vida era la luz de los hombres.",
"Y la luz en las tinieblas resplandece; mas las tinieblas no la comprendieron."
]);
const readLocal=(k,otherwise)=>{try{return JSON.parse(localStorage.getItem(k))??otherwise}catch{return otherwise}};
const saveLocal=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const STORED_EDITION_KEY="custom-v4";
let bundledEdition=null,activeSource="demo";
let data=demo,edition="Reina-Valera 1909",isDemo=true,importStats=null,editionCopyright="",state=readLocal("biblia-position-v1",{book:0,chapter:1,page:0});
if(!CATALOG[state.book]||state.chapter<1||state.chapter>CATALOG[state.book].chapters)state={book:0,chapter:1,page:0};
let font=Math.min(26,Math.max(15,Number(readLocal("biblia-font-v1",19))||19)),theme=readLocal("biblia-theme-v1","light"),saved=readLocal("biblia-bookmark-v1",null);
let filterTestament="all",expanded=state.book,pages=[],selectedVerse=null,pendingFile=null,resizeTimer,importSerial=0;
const single=()=>matchMedia("(max-width:730px)").matches;
const span=()=>single()?1:2;
function chapterButton(b,c,handle){
 const button=document.createElement("button");button.type="button";button.textContent=c;button.title=CATALOG[b].name+" "+c;
 button.className=(b===state.book&&c===state.chapter?"selected ":"")+(data.has(key(b,c))?"available":"");
 if(b===state.book&&c===state.chapter)button.setAttribute("aria-current","page");
 button.onclick=handle??(()=>navigate(b,c));return button;
}
function renderIndex(scroll=false){
 const list=$("books"),offset=list.scrollTop;list.replaceChildren();let group="";
 const f=norm($("bookFilter").value);
 CATALOG.forEach((b,i)=>{
   if(filterTestament!=="all"&&b.testament!==filterTestament)return;
   if(f&&![b.name,...b.aliases].some(a=>norm(a).includes(f)))return;
   if(b.testament!==group){group=b.testament;const h=document.createElement("div");h.className="testament-heading";h.textContent=group==="old"?"Antiguo Testamento":"Nuevo Testamento";list.append(h)}
   const row=document.createElement("button");row.className="book-row"+(i===state.book?" current":"");row.setAttribute("aria-expanded",String(i===expanded));row.setAttribute("data-index",i);
   const name=document.createElement("span");name.textContent=b.name;const count=document.createElement("small");count.textContent=b.chapters+(i===expanded?" −":" +");row.append(name,count);
   row.onclick=()=>{expanded=expanded===i?null:i;renderIndex();};list.append(row);
   if(i===expanded){const grid=document.createElement("div");grid.className="chapter-grid";for(let c=1;c<=b.chapters;c++)grid.append(chapterButton(i,c));list.append(grid)}
 });
 if(!list.children.length){const p=document.createElement("p");p.textContent="No se encontraron libros.";p.style.padding="10px";list.append(p)}
 list.scrollTop=offset;if(scroll)requestAnimationFrame(()=>list.querySelector(".book-row.current")?.scrollIntoView({block:"nearest"}));
}
function verseMatches(v,n){return n!==null&&n!==undefined&&(v.n===n||v.numbers?.includes(n));}
function createVerse(v){
 if(v.kind&&v.kind!=="verse"){
   const heading=document.createElement(v.kind==="heading1"?"h3":v.kind==="heading2"?"h4":"p");
   heading.className="bible-section "+v.kind;heading.textContent=v.text;return heading;
 }
 const p=document.createElement("p");p.className="verse"+(verseMatches(v,selectedVerse)?" highlight":"");p.dataset.verse=v.n;
 const num=document.createElement("sup");const numbers=v.numbers??[v.n];
 num.textContent=numbers.length>1?numbers.join("–"):v.n;
 p.append(num,document.createTextNode(v.text));return p;
}
function createHeading(){const h=document.createElement("h2");h.className="chapter-heading";h.textContent=state.chapter;return h;}
function paginate(){
 const verses=data.get(key(state.book,state.chapter))??[];pages=[];
 if(!verses.length){pages=[[]];return;}
 const target=$("pageLeft").querySelector(".page-content");
 // Medir las páginas con la misma tipografía y anchura de lectura.
 const measure=document.createElement("div");measure.className="page-content";measure.style.cssText="position:absolute;visibility:hidden;pointer-events:none;width:"+target.clientWidth+"px;left:0;top:0;height:auto;overflow:visible;";document.body.append(measure);
 const max=target.clientHeight||400;let current=[];measure.append(createHeading());
 for(const verse of verses){const node=createVerse(verse);measure.append(node);
   if(measure.scrollHeight>max&&current.length){node.remove();pages.push(current);measure.replaceChildren(node);current=[];}
   current.push(verse);
 }
 if(current.length)pages.push(current);measure.remove();
}
function emptyPage(missing){const box=document.createElement("div");box.className="empty-page";
 const emblem=document.createElement("span");emblem.className="blank-mark";emblem.textContent="✦";box.append(emblem);
 const title=document.createElement("h3");title.textContent=missing?"Texto no disponible":"Fin del capítulo";box.append(title);
 const p=document.createElement("p");p.textContent=missing?(isDemo?"Esta muestra no contiene el capítulo seleccionado. Carga una edición completa para leerlo.":"El archivo importado no contiene este capítulo."):"Continúa al siguiente capítulo cuando estés listo.";box.append(p);
 if(missing){const button=document.createElement("button");button.className="primary";button.textContent="Cargar Biblia";button.onclick=openImport;box.append(button)}
 return box;}
function drawPage(el,num){
 const content=el.querySelector(".page-content"),head=el.querySelector(".running-head"),folio=el.querySelector(".folio");content.replaceChildren();
 head.textContent=CATALOG[state.book].name+" · "+state.chapter;
 if(num>=pages.length){content.append(emptyPage(false));folio.textContent="";return}
 if(!pages[num].length){content.append(emptyPage(true));folio.textContent="";return}
 if(num===0)content.append(createHeading());
 for(const v of pages[num])content.append(createVerse(v));folio.textContent=String(num+1);
}
function statsFor(chapters,rejected=0){
 const books=new Set([...chapters.keys()].map(k=>Number(k.split(":")[0])));
 const count=[...chapters.values()].reduce((sum,verses)=>{
   const unique=new Set();for(const verse of verses){if(verse.kind&&verse.kind!=="verse")continue;for(const n of verse.numbers??[verse.n])if(Number.isInteger(n)&&n>0)unique.add(n)}return sum+unique.size;
 },0);
 return {books:books.size,chapters:chapters.size,count,rejected};
}
function statsLabel(stats){return stats.books+" de 66 libros · "+stats.chapters.toLocaleString("es-MX")+" capítulos · "+stats.count.toLocaleString("es-MX")+" versículos"+(stats.rejected?" · "+stats.rejected+" entradas omitidas":"");}
function renderReader({repage=true,animate=false}={}){
 document.documentElement.style.setProperty("--font-size",font+"px");document.documentElement.dataset.theme=theme;
 $("theme").textContent=theme==="dark"?"☀":"☾";$("theme").title=theme==="dark"?"Usar tema claro":"Usar tema oscuro";
 const b=CATALOG[state.book];$("testamentLabel").textContent=b.testament==="old"?"ANTIGUO TESTAMENTO":"NUEVO TESTAMENTO";
 $("chapterTitle").textContent=b.name+" "+state.chapter;$("editionLabel").textContent=isDemo?"Vista previa · Reina-Valera 1909 (dominio público)":edition;
 if(isDemo&&((state.book===0&&state.chapter===1)||(state.book===42&&state.chapter===1)))$("editionLabel").textContent+=" · fragmento";
 $("brandEdition").textContent=isDemo?"LECTOR BÍBLICO":edition;
 document.title="Santa Biblia | "+edition;
 $("importNotice").hidden=!isDemo;
 $("importStats").hidden=isDemo;
 $("editionCopyright").hidden=isDemo||!editionCopyright;$("editionCopyright").textContent=editionCopyright;
 if(!isDemo){importStats=importStats??statsFor(data);$("importStats").textContent=statsLabel(importStats)+(importStats.books<66||importStats.chapters<1189?" · Importación parcial. Comprueba el archivo o vuelve a cargarlo.":"");}
 if(repage){paginate();if(selectedVerse!==null){const idx=pages.findIndex(p=>p.some(v=>verseMatches(v,selectedVerse)));if(idx>=0)state.page=idx;}}
 state.page=Math.max(0,Math.min(Number(state.page)||0,pages.length-1));state.page=Math.floor(state.page/span())*span();
 drawPage($("pageLeft"),state.page);drawPage($("pageRight"),state.page+1);
 $("pagePosition").textContent=span()===2&&state.page+1<pages.length?"Páginas "+(state.page+1)+"–"+(state.page+2)+" de "+pages.length:"Página "+(state.page+1)+" de "+pages.length;
 $("chapterPosition").textContent=b.name+" "+state.chapter;
 const atStart=state.book===0&&state.chapter===1,atEnd=state.book===65&&state.chapter===22;
 $("prev").disabled=atStart&&state.page===0;$("next").disabled=atEnd&&state.page+span()>=pages.length;
 $("prevChapter").disabled=atStart;$("nextChapter").disabled=atEnd;
 $("fontDown").disabled=font<=15;$("fontUp").disabled=font>=26;
 $("bookmark").classList.toggle("saved",!!saved&&saved.book===state.book&&saved.chapter===state.chapter&&saved.page===state.page);
 $("resume").hidden=!saved;
 saveLocal("biblia-position-v1",state);
 if(animate){$("openBook").classList.remove("turning");void $("openBook").offsetWidth;$("openBook").classList.add("turning");}
}
function navigate(b,c,verse=null,fromEnd=false){
 if(!CATALOG[b]||!Number.isInteger(c)||c<1||c>CATALOG[b].chapters)return false;
 state={book:b,chapter:c,page:0};expanded=b;selectedVerse=verse;renderReader({animate:true});
 if(fromEnd){state.page=pages.length-1;renderReader({repage:false,animate:true})}
 const active=CATALOG[b].testament;if(filterTestament!=="all"&&filterTestament!==active){filterTestament="all";updateTabs()}
 $("bookFilter").value="";renderIndex(true);closeSidebar();
 $("status").textContent=verse&&!(data.get(key(b,c))??[]) .some(v=>verseMatches(v,verse))?"El versículo "+verse+" no está disponible.":"";return true;
}
function adjacentChapter(direction,fromEnd=false){
 let b=state.book,c=state.chapter+direction;
 if(c>CATALOG[b].chapters){b++;c=1}
 if(c<1){b--;if(b>=0)c=CATALOG[b].chapters}
 if(b>=0&&b<CATALOG.length)navigate(b,c,null,fromEnd)
}
function turn(direction){
 selectedVerse=null;
 if(direction>0&&state.page+span()<pages.length){state.page+=span();renderReader({repage:false,animate:true})}
 else if(direction<0&&state.page>0){state.page=Math.max(0,state.page-span());renderReader({repage:false,animate:true})}
 else adjacentChapter(direction,direction<0);
}
function parseReference(value){
 const text=value.trim();const m=text.match(/^(.+?)\s+(\d+)(?::(\d+))?$/);
 let b=bookIndex(m?m[1]:text);if(b<0&&!m){const query=norm(text);const found=CATALOG.map((x,i)=>({x,i})).filter(({x})=>norm(x.name).startsWith(query));if(found.length===1)b=found[0].i}
 if(b<0)return null;const c=m?Number(m[2]):1,v=m&&m[3]?Number(m[3]):null;
 return c>=1&&c<=CATALOG[b].chapters&&(v===null||v>0)?{b,c,v}:null;
}
function suggestions(){
 const query=$("reference").value.trim(),list=$("suggestions");list.replaceChildren();$("searchError").textContent="";
 if(!query){list.hidden=true;return}const r=parseReference(query);
 if(r){const b=document.createElement("button");b.type="button";b.textContent=CATALOG[r.b].name+" "+r.c+(r.v?":"+r.v:"");b.onclick=()=>{navigate(r.b,r.c,r.v);$("reference").value=b.textContent;list.hidden=true};list.append(b)}
 else CATALOG.forEach((b,i)=>{if([b.name,...b.aliases].some(a=>norm(a).startsWith(norm(query)))&&list.children.length<10){const btn=document.createElement("button");btn.type="button";btn.textContent=b.name;btn.onclick=()=>{$("reference").value=b.name+" ";list.hidden=true;$("reference").focus()};list.append(btn)}});
 list.hidden=!list.children.length;
}
function updateTabs(){document.querySelectorAll("#testaments button").forEach(b=>b.classList.toggle("active",b.dataset.testament===filterTestament))}
function closeSidebar(){$("sidebar").classList.remove("open");$("scrim").hidden=true}
function openImport(){
 $("clearData").hidden=activeSource!=="custom";
 $("clearData").textContent=bundledEdition?"Volver a RVA2015":"Eliminar copia local";
 $("importDialog").showModal();
}
function csvRows(text,delimiter){const rows=[];let row=[],field="",q=false;
 for(let i=0;i<text.length;i++){const ch=text[i];if(ch==='"'){if(q&&text[i+1]==='"'){field+='"';i++}else q=!q;}else if(!q&&ch===delimiter){row.push(field);field=""}else if(!q&&(ch==="\r"||ch==="\n")){if(ch==="\r"&&text[i+1]==="\n")i++;row.push(field);if(row.some(x=>x.trim()))rows.push(row);row=[];field=""}else field+=ch;}
 if(q)throw new Error("Hay comillas sin cerrar en el archivo.");row.push(field);if(row.some(x=>x.trim()))rows.push(row);return rows;
}
function parseBible(raw,filename){
 const text=raw.replace(/^\uFEFF/,"").trim();if(!text)throw new Error("El archivo está vacío.");
 const out=new Map(),ordered=new Map();let rejected=0,metadata={};
 function add(b,c,n,t){const idx=bookIndex(b),chapter=Number(c),verse=Number(n),value=typeof t==="string"?t.trim():"";
   if(idx<0||!Number.isInteger(chapter)||chapter<1||chapter>CATALOG[idx].chapters||!Number.isInteger(verse)||verse<1||!value){rejected++;return}
   const k=key(idx,chapter);if(!out.has(k))out.set(k,new Map());out.get(k).set(verse,value);
 }
 function field(o,...names){if(!o||typeof o!=="object")return undefined;for(const k of names){const match=Object.keys(o).find(x=>norm(x)===norm(k));if(match!==undefined)return o[match]}return undefined;}
 function bookFrom(row,nested=false){
   const fields=["human","name","nombre","book_name","bookName","book","libro","abbrev","abbreviation","osis","usfm","book_id","bookId"];
   if(nested)fields.push("id","number");
   for(const fieldName of fields){
     const candidate=field(row,fieldName),idx=bookIndex(candidate);
     if(idx>=0)return idx+1;
   }
   return null;
 }
 function parseChapters(book,chs){
   if(!chs||typeof chs!=="object"){rejected++;return;}
   const entries=Array.isArray(chs)?chs.map((v,i)=>[i+1,v]):Object.entries(chs);
   for(const [c,ch] of entries){
      const usfm=field(ch,"usfm"),code=typeof usfm==="string"?usfm.match(/\.(\d+)$/):null;
      const number=field(ch,"chapter","capitulo","chapter_number","chapterNumber","number")??(code?Number(code[1]):c);
      const items=field(ch,"items");
      // Formato RVA2015 / USFM: una secuencia que combina versículos y títulos.
      if(Array.isArray(items)){
        const idx=bookIndex(book),chapter=Number(number);
        if(idx<0||!Number.isInteger(chapter)||chapter<1||chapter>CATALOG[idx].chapters){rejected++;continue}
        const entries=[];
        for(const item of items){
          const kind=String(field(item,"type")??"").toLowerCase(),
            lines=field(item,"lines"),
            value=Array.isArray(lines)?lines.filter(line=>typeof line==="string").join("\n").trim():(typeof lines==="string"?lines.trim():"");
          if(kind==="verse"){
            const refs=field(item,"verse_numbers","verseNumbers");
            const numbers=Array.isArray(refs)?refs.map(Number).filter(n=>Number.isInteger(n)&&n>0):[];
            if(!numbers.length||!value){rejected++;continue}
            // No se sobrescriben los versículos divididos en varios bloques.
            entries.push({kind:"verse",n:numbers[0],numbers,text:value});
          }else if(["heading1","heading2","label"].includes(kind)){
            if(value)entries.push({kind,text:value});
          }
        }
        if(entries.some(v=>v.kind==="verse"))ordered.set(key(idx,chapter),entries);else rejected++;
        continue;
      }
      const vset=field(ch,"verses","versiculos","content","data")??ch;
      if(!vset||typeof vset!=="object"){rejected++;continue;}
      const verses=Array.isArray(vset)?vset.map((v,i)=>[i+1,v]):Object.entries(vset);
      for(const [n,v] of verses){if(typeof v==="string")add(book,number,n,v);else add(book,number,field(v,"verse","versiculo","verse_number","verseNumber","number","n")??n,field(v,"text","texto","content","text_plain"));}
   }
 }
 if(filename.toLowerCase().endsWith(".json")||text.startsWith("[")||text.startsWith("{")){
   const json=JSON.parse(text);
   const title=field(json,"local_title","localTitle","translation_name","translationName");
   const abbreviation=field(json,"local_abbreviation","localAbbreviation");
   const copyright=field(field(json,"copyright"),"text");
   metadata={title:typeof title==="string"?title.trim():"",abbreviation:typeof abbreviation==="string"?abbreviation.trim():"",copyright:typeof copyright==="string"?copyright.trim():""};
   // Aceptar tanto la estructura {books:[...]} como contenedores anidados.
   let root=json;
   for(let depth=0;depth<4&&!Array.isArray(root);depth++){
     const candidate=field(root,"books","libros","verses","versiculos","bible","biblia","data","testaments");
     if(!candidate||typeof candidate!=="object"||candidate===root)break;root=candidate;
   }
   function readBooks(collection){
     if(Array.isArray(collection)){
       collection.forEach((row,i)=>{
         const nested=field(row,"books","libros");
         if(nested){readBooks(nested);return}
         const chs=field(row,"chapters","capitulos"),b=bookFrom(row,!!chs);
         if(chs&&typeof chs==="object"){
           if(b!==null)parseChapters(b,chs);
           else if(collection.length===66&&!field(row,"human","name","nombre","book","libro","abbrev","abbreviation","osis","usfm"))parseChapters(i+1,chs);
           else rejected++;
         }else{
           add(b,field(row,"chapter","capitulo","chapter_number","chapterNumber"),field(row,"verse","versiculo","verse_number","verseNumber","number"),field(row,"text","texto","content","text_plain"));
         }
       });
     }else if(collection&&typeof collection==="object"){
       for(const [name,entry] of Object.entries(collection)){
         const nested=field(entry,"books","libros");
         if(nested){readBooks(nested);continue}
         const b=bookIndex(name)>=0?bookIndex(name)+1:bookFrom(entry,true);
         if(b!==null&&b>0)parseChapters(b,field(entry,"chapters","capitulos")??entry);
       }
     }
   }
   readBooks(root);
 }else if(/\.(csv|tsv)$/i.test(filename)){
   const delim=filename.toLowerCase().endsWith(".tsv")?"\t":(text.split(/\r?\n/,1)[0].includes(";")?";":",");
   const rows=csvRows(text,delim);const h=rows[0]?.map(norm)??[];const index=(...names)=>h.findIndex(v=>names.includes(v));
   const cols=[index("libro","book","book_id"),index("capitulo","chapter"),index("versiculo","verse"),index("texto","text")];
   const hasHeader=cols.every(x=>x>=0);for(const row of rows.slice(hasHeader?1:0)){const [b,c,n,t]=(hasHeader?cols:[0,1,2,3]).map(i=>row[i]);add(b,c,n,t)}
 }else for(const line of text.split(/\r?\n/)){if(!line.trim())continue;const m=line.match(/^(.+?)\s+(\d+):(\d+)\s+(.+)$/);if(m)add(m[1],m[2],m[3],m[4]);else rejected++}
 if(!out.size&&!ordered.size)throw new Error("No se reconocieron versículos. Consulta los formatos compatibles.");
 const result=new Map([...out].map(([k,v])=>[k,[...v].sort((a,b)=>a[0]-b[0]).map(([n,text])=>({n,text}))]));
 for(const [k,items] of ordered)result.set(k,items);
 const count=statsFor(result,rejected).count;return {result,count,rejected,metadata};
}
function dbAction(mode,operation){return new Promise((resolve,reject)=>{if(!globalThis.indexedDB){reject(new Error("Almacenamiento no disponible"));return}
 const request=indexedDB.open("santa-biblia-reader",1);request.onupgradeneeded=()=>{request.result.createObjectStore("editions")};request.onerror=()=>reject(request.error);
 request.onsuccess=()=>{const db=request.result;const tx=db.transaction("editions",mode);const req=operation(tx.objectStore("editions"));tx.oncomplete=()=>{db.close();resolve(req?.result)};tx.onerror=()=>{db.close();reject(tx.error)};tx.onabort=()=>{db.close();reject(tx.error??new Error("Operación cancelada"))}};
 })}
// La edición incluida se carga desde un script local (sin fetch, apto para file://).
function prepareBundledEdition(raw){
 if(typeof raw!=="string"||!raw.length)return null;
 const parsed=parseBible(raw,"RVA2015_vid_1782.json");
 const stats=statsFor(parsed.result,parsed.rejected);
 if(stats.books!==66||stats.chapters!==1189||stats.count!==31098||stats.rejected!==0)
   throw new Error("La edición incluida está incompleta o no coincide con RVA2015.");
 return {chapters:parsed.result,stats,edition:"Reina-Valera Actualizada 2015",copyright:parsed.metadata.copyright};
}
function activateDefaultEdition(){
 if(bundledEdition){
   data=bundledEdition.chapters;edition=bundledEdition.edition;editionCopyright=bundledEdition.copyright;
   importStats=bundledEdition.stats;isDemo=false;activeSource="bundled";
 }else{
   data=demo;edition="Reina-Valera 1909";editionCopyright="";importStats=null;isDemo=true;activeSource="demo";
 }
}
function activateCustomEdition(value){
 data=new Map(value.chapters);edition=value.edition;editionCopyright=value.copyright??"";
 importStats=value.stats??statsFor(data);isDemo=false;activeSource="custom";
}
$("quickSearch").onsubmit=e=>{e.preventDefault();const ref=parseReference($("reference").value);if(ref){navigate(ref.b,ref.c,ref.v);$("suggestions").hidden=true;$("searchError").textContent="";$("reference").blur()}else {$("searchError").textContent="Prueba con Juan 3:16 o Salmos 23."; $("suggestions").hidden=true}};
$("reference").oninput=suggestions;document.addEventListener("click",e=>{if(!$("quickSearch").contains(e.target))$("suggestions").hidden=true});
$("bookFilter").oninput=()=>renderIndex();$("testaments").onclick=e=>{const b=e.target.closest("button");if(b){filterTestament=b.dataset.testament;updateTabs();renderIndex()}};
$("prev").onclick=()=>turn(-1);$("next").onclick=()=>turn(1);$("prevChapter").onclick=()=>adjacentChapter(-1);$("nextChapter").onclick=()=>adjacentChapter(1);
$("fontDown").onclick=()=>{font=Math.max(15,font-1);saveLocal("biblia-font-v1",font);renderReader()};$("fontUp").onclick=()=>{font=Math.min(26,font+1);saveLocal("biblia-font-v1",font);renderReader()};
$("theme").onclick=()=>{theme=theme==="dark"?"light":"dark";saveLocal("biblia-theme-v1",theme);renderReader({repage:false})};
$("bookmark").onclick=()=>{saved={...state};saveLocal("biblia-bookmark-v1",saved);renderReader({repage:false});$("status").textContent="Marcador guardado."};
$("resume").onclick=()=>{if(saved){navigate(saved.book,saved.chapter);state.page=saved.page;renderReader({repage:false});$("status").textContent="Lectura retomada."}};
$("homeLink").onclick=e=>{e.preventDefault();navigate(0,1)};
$("mobileMenu").onclick=()=>{$("sidebar").classList.add("open");$("scrim").hidden=false};$("closeMenu").onclick=closeSidebar;$("scrim").onclick=closeSidebar;
$("importButton").onclick=openImport;$("noticeImport").onclick=openImport;
$("chapterPicker").onclick=()=>{const b=state.book;$("chapterDialogTitle").textContent=CATALOG[b].name+" · Capítulos";const g=$("dialogChapters");g.replaceChildren();for(let c=1;c<=CATALOG[b].chapters;c++)g.append(chapterButton(b,c,()=>{$("chapterDialog").close();navigate(b,c)}));$("chapterDialog").showModal()};
function editionFromFilename(name){
 const n=norm(name).replace(/[^a-z0-9]/g,"");
 if(n.includes("rva2015")||n.includes("reinavaleraactualizada2015"))return "Reina-Valera Actualizada 2015";
 if(n.includes("sparv1865")||n.includes("reinavalera1865")||n.includes("rv1865"))return "Reina-Valera 1865";
 if(n==="sparvjson"||n.includes("sparv1909")||n.includes("reinavalera1909")||n.includes("rv1909"))return "Reina-Valera 1909";
 if(n.includes("1995")||n.includes("rvr95"))return "Reina-Valera 1995";
 if(n.includes("1960")||n.includes("rvr60"))return "Reina-Valera 1960";
 return "";
}
$("bibleFile").onchange=()=>{pendingFile=$("bibleFile").files[0]??null;if(pendingFile)$("editionName").value=editionFromFilename(pendingFile.name)||"";$("fileStatus").textContent=pendingFile?pendingFile.name+" · "+(pendingFile.size/1024).toFixed(0)+" KB":"Ningún archivo seleccionado.";$("fileStatus").classList.remove("error");$("confirmImport").disabled=!pendingFile};
$("confirmImport").onclick=async()=>{if(!pendingFile)return;const serial=++importSerial;const btn=$("confirmImport");btn.disabled=true;btn.textContent="Importando…";$("fileStatus").textContent="Leyendo y validando el archivo…";
 try{const file=pendingFile;const {result,count,rejected,metadata}=parseBible(await file.text(),file.name);if(serial!==importSerial)return;
   const title=$("editionName").value.trim()||metadata.title||"Edición importada";const copyright=metadata.copyright||"";const stats=statsFor(result,rejected);let persisted=true;
   try{await dbAction("readwrite",store=>store.put({edition:title,copyright,chapters:[...result],stats},STORED_EDITION_KEY))}catch{persisted=false}
   data=result;edition=title;editionCopyright=copyright;importStats=stats;isDemo=false;activeSource="custom";pendingFile=null;$("bibleFile").value="";$("importDialog").close();const first=[...data.keys()].map(k=>k.split(":").map(Number)).sort((a,b)=>a[0]-b[0]||a[1]-b[1])[0];navigate(...first);
   $("status").textContent=count.toLocaleString("es-MX")+" versículos cargados"+(rejected?"; "+rejected+" entradas omitidas":"")+(persisted?".":"; disponibles solo en esta sesión.");
   $("fileStatus").textContent="Ningún archivo seleccionado.";
 }catch(error){$("fileStatus").textContent="No se pudo importar: "+error.message;$("fileStatus").classList.add("error")}
 finally{btn.textContent="Importar texto";btn.disabled=!pendingFile}
};
$("clearData").onclick=async()=>{
 if(!confirm(bundledEdition?"¿Volver a la edición incluida RVA2015 y retirar la edición importada de este lector?":"¿Eliminar la copia digital guardada en este navegador?"))return;
 ++importSerial;
 let cleared=true;try{await dbAction("readwrite",store=>store.delete(STORED_EDITION_KEY))}catch{cleared=false}
 activateDefaultEdition();$("importDialog").close();navigate(0,1);
 $("status").textContent=bundledEdition?"Edición RVA2015 restaurada.":"Copia local retirada del lector.";
 if(!cleared)$("status").textContent+=" No se pudo limpiar el almacenamiento del navegador.";
};
$("downloadTemplate").onclick=()=>{const content="libro,capitulo,versiculo,texto\nGénesis,1,1,\"[Inserta tu texto autorizado]\"\n";const url=URL.createObjectURL(new Blob(["\uFEFF",content],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="plantilla_biblia.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),500)};
window.addEventListener("keydown",e=>{if(e.key==="Escape"){$("suggestions").hidden=true;closeSidebar()}if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName)||document.querySelector("dialog[open]"))return;if(e.key==="ArrowRight"){e.preventDefault();turn(1)}if(e.key==="ArrowLeft"){e.preventDefault();turn(-1)}});
window.addEventListener("resize",()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>renderReader(),130)});
let touchStart=null;$("openBook").addEventListener("touchstart",e=>{touchStart=e.touches[0].clientX},{passive:true});$("openBook").addEventListener("touchend",e=>{if(touchStart===null)return;const dx=e.changedTouches[0].clientX-touchStart;touchStart=null;if(Math.abs(dx)>75)turn(dx<0?1:-1)},{passive:true});
try{
 bundledEdition=prepareBundledEdition(globalThis.SANTA_BIBLIA_DEFAULT_JSON);
 // El texto original sigue en data/RVA2015_vid_1782.json; liberar la cadena de arranque.
 delete globalThis.SANTA_BIBLIA_DEFAULT_JSON;
}catch(error){$("status").textContent="No se pudo iniciar la edición incluida: "+error.message;}
activateDefaultEdition();renderIndex(true);renderReader();
// Las preferencias de la versión 4 son independientes de las importaciones previas a ella.
dbAction("readonly",store=>store.get(STORED_EDITION_KEY)).then(value=>{
 if(value?.chapters?.length&&importSerial===0){activateCustomEdition(value);renderIndex();renderReader()}
}).catch(()=>{});

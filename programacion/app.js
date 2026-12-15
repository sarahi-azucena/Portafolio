"use strict";
const $=id=>document.getElementById(id);
const key="sari-inventario-v1";
const demo=[{sku:"TEN-01",name:"Tenis",qty:12,price:650},{sku:"SAN-02",name:"Sandalias",qty:4,price:320},{sku:"BOL-03",name:"Bolso",qty:0,price:430}];
let items=demo.map(x=>({...x})), editing=null;
try{const saved=localStorage.getItem(key);if(saved!==null){const parsed=JSON.parse(saved);if(Array.isArray(parsed)&&parsed.every(x=>typeof x.sku==="string"&&typeof x.name==="string"&&Number.isInteger(x.qty)&&x.qty>=0&&Number.isFinite(x.price)&&x.price>=0))items=parsed;}}catch(e){$("message").textContent="El almacenamiento no está disponible; los cambios pueden ser temporales."}
const money=n=>new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN"}).format(n);
function persist(msg){try{localStorage.setItem(key,JSON.stringify(items));$("message").textContent=msg;}catch(e){$("message").textContent=msg+" (sin almacenamiento persistente)";}}
function button(label,action){const b=document.createElement("button");b.type="button";b.className="secondary";b.textContent=label;b.addEventListener("click",action);return b;}
function cell(tr,value){const td=document.createElement("td");td.textContent=value;tr.append(td);return td}
function render(){
 $("count").textContent=items.length;$("units").textContent=items.reduce((n,x)=>n+x.qty,0);$("low").textContent=items.filter(x=>x.qty<=5).length;
 const query=$("search").value.trim().toLowerCase();$("list").replaceChildren();
 for(const item of items.filter(x=>(x.sku+" "+x.name).toLowerCase().includes(query))){
 const tr=document.createElement("tr");cell(tr,item.sku);cell(tr,item.name);cell(tr,item.qty);cell(tr,money(item.price));
 const state=cell(tr,item.qty===0?"Agotado":item.qty<=5?"Stock bajo":"Disponible");if(item.qty<=5)state.className="warning";
 const actions=cell(tr,"");actions.append(button("Editar",()=>edit(item)),document.createTextNode(" "),button("Eliminar",()=>{if(confirm("¿Eliminar "+item.name+"?")){items=items.filter(x=>x.sku!==item.sku);if(editing===item.sku)reset();persist("Producto eliminado.");render();}}));$("list").append(tr);
 }
 if(!$("list").children.length){const tr=document.createElement("tr");const td=cell(tr,"No hay productos que coincidan.");td.colSpan=6;$("list").append(tr);}
}
function edit(item){editing=item.sku;for(const k of ["name","sku","qty","price"])$(k).value=item[k];$("save").textContent="Guardar cambios";$("cancel").hidden=false;$("name").focus();}
function reset(){editing=null;$("form").reset();$("save").textContent="Agregar producto";$("cancel").hidden=true;}
$("form").addEventListener("submit",e=>{e.preventDefault();const item={sku:$("sku").value.trim().toUpperCase(),name:$("name").value.trim(),qty:Number($("qty").value),price:Number($("price").value)};
 if(!item.sku||!item.name||!Number.isInteger(item.qty)||item.qty<0||!Number.isFinite(item.price)||item.price<0){$("message").textContent="Revisa los campos.";return}
 if(items.some(x=>x.sku===item.sku&&x.sku!==editing)){$("message").textContent="El código ya existe.";return}
 const isEdit=editing!==null;if(isEdit)items=items.map(x=>x.sku===editing?item:x);else items.push(item);reset();persist(isEdit?"Producto actualizado.":"Producto registrado.");render();
});
$("cancel").addEventListener("click",reset);$("search").addEventListener("input",render);render();

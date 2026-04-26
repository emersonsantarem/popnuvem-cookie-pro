(function(){

const KEY = "pn_cookie";

function get() {
  return JSON.parse(localStorage.getItem(KEY));
}

function set(v) {
  localStorage.setItem(KEY, JSON.stringify(v));
}

function banner(){
  if(get()) return;

  const div = document.createElement("div");
  div.id = "pn-cookie-banner";

  div.innerHTML = `
    Este site usa cookies<br>
    <button class="pn-accept">Aceitar</button>
    <button class="pn-deny">Recusar</button>
    <button class="pn-config">Configurar</button>
  `;

  document.body.appendChild(div);

  document.querySelector(".pn-accept").onclick = ()=>{
    set({analytics:true});
    div.remove();
  };

  document.querySelector(".pn-deny").onclick = ()=>{
    set({analytics:false});
    div.remove();
  };

  document.querySelector(".pn-config").onclick = ()=>{
    document.getElementById("pn-cookie-modal").style.display="block";
  };
}

function modal(){
  const m = document.createElement("div");
  m.id = "pn-cookie-modal";

  m.innerHTML = `
    <div class="content">
      <h3>Configurar</h3>
      <label><input type="checkbox" id="ana"> Analytics</label><br>
      <button id="save">Salvar</button>
    </div>
  `;

  document.body.appendChild(m);

  document.getElementById("save").onclick = ()=>{
    set({analytics: document.getElementById("ana").checked});
    m.style.display="none";
    document.getElementById("pn-cookie-banner")?.remove();
  };
}

window.onload = ()=>{
  banner();
  modal();
};

})();

async function parse(res){
    if(!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    const txt = await res.text();
    return txt ? JSON.parse(txt) : null;
  }
  
  export async function apiGet(path){
    const res = await fetch(path);
    return parse(res);
  }
  
  export async function apiPost(path, body){
    const res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    return parse(res);
  }

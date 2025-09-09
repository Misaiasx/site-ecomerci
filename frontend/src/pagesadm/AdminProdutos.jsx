import React, { useEffect, useState } from 'react';

export default function AdminProdutos(){
  const [produtos, setProdutos] = useState([]);
  const [form, setForm] = useState({ name:'', slug:'', description:'', price:'0.00', stock:0, images:[] });

  async function load(){
    const r = await fetch('http://localhost:3000/api/products');
    setProdutos(await r.json());
  }

  useEffect(() => { load(); }, []);

  async function handleCreate(e){
    e.preventDefault();
    const body = {...form, images: form.images.length ? form.images : []};
    const r = await fetch('http://localhost:3000/api/products', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(body)
    });
    if (r.ok) {
      setForm({ name:'', slug:'', description:'', price:'0.00', stock:0, images:[] });
      load();
    } else {
      alert('Erro ao criar');
    }
  }

  async function handleDelete(id){
    if (!confirm('Remover produto?')) return;
    await fetch(`http://localhost:3000/api/products/${id}`, { method: 'DELETE' });
    load();
  }

  return (
    <div>
      <form onSubmit={handleCreate} style={{display:'grid', gap:8, marginBottom:20, maxWidth:800}}>
        <input placeholder="Nome" value={form.name} onChange={e => setForm({...form, name:e.target.value})} required/>
        <input placeholder="Slug (url-friendly)" value={form.slug} onChange={e => setForm({...form, slug:e.target.value})} required/>
        <textarea placeholder="Descrição" value={form.description} onChange={e => setForm({...form, description:e.target.value})} />
        <input placeholder="Preço" value={form.price} onChange={e => setForm({...form, price:e.target.value})} />
        <input placeholder="Estoque" value={form.stock} onChange={e => setForm({...form, stock: Number(e.target.value)})} />
        <input placeholder="URLs das imagens separadas por vírgula" value={form.images.join(',')} onChange={e => setForm({...form, images: e.target.value ? e.target.value.split(',').map(s=>s.trim()) : []})} />
        <button type="submit" style={{padding:8}}>Criar Produto</button>
      </form>

      <div style={{display:'grid', gap:10}}>
        {produtos.map(p => (
          <div key={p.id} style={{border:'1px solid #eee', padding:12, borderRadius:8, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <div>
              <strong>{p.name}</strong> <small style={{color:'#666'}}>({p.slug})</small>
              <div>R$ {Number(p.price).toFixed(2)} — estoque: {p.stock}</div>
            </div>
            <div>
              <button onClick={() => handleDelete(p.id)} style={{marginLeft:8}}>Remover</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

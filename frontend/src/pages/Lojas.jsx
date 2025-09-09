import React, { useEffect, useState } from 'react';

export default function Loja(){
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/products')
      .then(r => r.json())
      .then(setProdutos)
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px,1fr))', gap:20}}>
      {produtos.map(p => (
        <div key={p.id} style={{border:'1px solid #ddd', borderRadius:8, padding:16}}>
          <img src={p.images && p.images[0] || 'https://via.placeholder.com/300x200'} alt={p.name} style={{width:'100%', height:150, objectFit:'cover', borderRadius:6}} />
          <h3>{p.name}</h3>
          <p style={{minHeight:40}}>{p.description?.slice(0,100)}</p>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <strong>R$ {Number(p.price).toFixed(2)}</strong>
            <button style={{padding:'8px 12px', background:'#28a745', color:'#fff', border:0, borderRadius:6}}>Adicionar</button>
          </div>
        </div>
      ))}
    </div>
  );
}

import React from 'react';
import Loja from './pages/Loja';
import AdminProdutos from './pages/AdminProdutos';

export default function App(){
  return (
    <div>
      <header style={{padding:20, background:'#222', color:'#fff'}}>
        <h1>Meu CMS E-commerce (Dev)</h1>
      </header>
      <main style={{padding: 20}}>
        <h2>Loja</h2>
        <Loja />

        <hr style={{margin:'40px 0'}} />

        <h2>Painel Admin — Produtos</h2>
        <AdminProdutos />
      </main>
    </div>
  );
}

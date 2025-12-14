import React, { useEffect, useState } from 'react';
import './ProductList.css';
import { useNavigate } from 'react-router-dom';

export default function ProductList({ lojaSelecionada, products, onDeleteProduct }) {
  const navigate = useNavigate();

  const [produtos, setProdutos] = useState([]);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const getDaysRemaining = (expiry) => {
    if (!expiry) return Infinity;
    
    const hoje = new Date();
    const hojeLocal = new Date(
      hoje.getFullYear(),
      hoje.getMonth(),
      hoje.getDate()
    );
    
    const [year, month, day] = expiry.split('-').map(Number);
    const expiryLocal = new Date(year, month - 1, day);
    
    const diffMs = expiryLocal - hojeLocal;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    return diffDays;
  };

  const getStatusColor = (days) => {
    if (days > 21) return 'green';
    if (days >= 11) return 'yellow';
    return 'red';
  };

  useEffect(() => {
    setProdutos(products || []);
  }, [products]);

  const getVisibleProducts = () => {
    const q = query.toLowerCase().trim();

    let list = produtos.filter(p => {
      const match =
        p.name?.toLowerCase().includes(q) ||
        p.barcode?.toString().toLowerCase().includes(q);

      if (!match) return false;

      const days = getDaysRemaining(p.expiryDate);

      if (filter === 'NEXT7') return days <= 7 && days >= 0;
      if (filter === 'EXPIRED') return days < 0;

      return true;
    });

    list.sort((a, b) => {
      const da = new Date(a.expiryDate).getTime() || Infinity;
      const db = new Date(b.expiryDate).getTime() || Infinity;
      if (da !== db) return da - db;
      return (b.quantity || 0) - (a.quantity || 0);
    });

    return list;
  };

  const visible = getVisibleProducts();

  const handleAddProduct = () => {
    navigate('/add-product');
  };

  const openDetails = (id) => {
    navigate(`/product/${id}`);
  };

  const confirmDelete = (id) => {
    setConfirmDeleteId(id);
  };

  const doDelete = () => {
    const id = confirmDeleteId;
    if (!id) return;

    setConfirmDeleteId(null);
    
    if (onDeleteProduct && typeof onDeleteProduct === 'function') {
      onDeleteProduct(id);
    } else {
      setProdutos(prev => prev.filter(p => p.productId !== id));
    }
  };

  return (
    <div className="product-list-container">

      <header className="list-header">
        <h2>{lojaSelecionada?.nome || "Loja"}</h2>
        <p className="city">{lojaSelecionada?.cidade || ""}</p>

        <div className="search-area">
          <input
            type="search"
            placeholder="Buscar por nome ou código"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="ALL">Todos</option>
            <option value="NEXT7">Próximos a vencer (≤7 dias)</option>
            <option value="EXPIRED">Vencidos</option>
          </select>

          <button className="add-button" onClick={handleAddProduct}>
            + Adicionar produto
          </button>
        </div>
      </header>

      <main>
        {visible.length === 0 ? (
          <div className="empty-box">
            <p>Nenhum produto encontrado.</p>
            <button onClick={handleAddProduct} className="add-button">
              Adicionar primeiro produto
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {visible.map((p) => {
              const days = getDaysRemaining(p.expiryDate);
              const color = getStatusColor(days);
              const thumb =
                p.photo ||
                (p.photos?.[0]?.blobUrl) ||
                "/placeholder.png";

              return (
                <div key={p.productId} className="product-card">

                  <img
                    src={thumb}
                    alt={p.name}
                    className="product-thumb"
                    onClick={() => openDetails(p.productId)}
                  />

                  <div className="product-info">
                    <h3 className="p-name" onClick={() => openDetails(p.productId)}>
                      {p.name}
                    </h3>

                    <p className="p-expiry">
                      Validade: {p.expiryDate || "—"}{" "}
                      <span className={`exp-badge ${color}`}>
                        {Number.isFinite(days)
                          ? days > 0
                            ? `${days} dia${days !== 1 ? 's' : ''} restante${days !== 1 ? 's' : ''}`
                            : days === 0
                              ? `Vence hoje!`
                              : `Vencido há ${Math.abs(days)} dia${Math.abs(days) !== 1 ? 's' : ''}`
                          : "Sem data"}
                      </span>
                    </p>

                    <p className="p-qty">Quantidade: {p.quantity}</p>

                    <button
                      className="delete-btn"
                      onClick={() => confirmDelete(p.productId)}
                    >
                      Excluir
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </main>

      {confirmDeleteId && (
        <div className="confirm-overlay">
          <div className="confirm-box">
            <p>Deseja realmente excluir este produto?</p>
            <div className="confirm-actions">
              <button onClick={() => setConfirmDeleteId(null)}>Cancelar</button>
              <button className="danger" onClick={doDelete}>Excluir</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
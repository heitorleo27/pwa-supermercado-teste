import React, { useEffect, useState } from 'react';
import './StoreSelection.css';

const StoreSelection = ({ onSelectLoja }) => {
  
  const [lojas, setLojas] = useState(() => {
    // Carregar do localStorage
    try {
      const raw = localStorage.getItem('shelfscan_stores');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(false);

  const [nomeNovaLoja, setNomeNovaLoja] = useState('');
  const [cidadeNovaLoja, setCidadeNovaLoja] = useState('');

  // Carregar lojas do localStorage (já está no useState inicial)
  
  const criarLoja = async () => {
    const nome = nomeNovaLoja?.trim();
    if (!nome) {
      alert('Digite um nome para a loja');
      return;
    }

    const novaLoja = {
      id: `store_${Date.now()}`,
      nome,
      cidade: cidadeNovaLoja?.trim() || ''
    };

    try {
      setLoading(true);
      
      // Salvar no localStorage
      const novasLojas = [...lojas, novaLoja];
      localStorage.setItem('shelfscan_stores', JSON.stringify(novasLojas));
      setLojas(novasLojas);
      
      setNomeNovaLoja('');
      setCidadeNovaLoja('');
      
      // Feedback
      alert(`Loja "${nome}" criada com sucesso!`);
      
    } catch (err) {
      console.error('Erro ao criar loja:', err);
      alert('Erro ao criar loja. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const selecionarLoja = (loja) => {
    if (typeof onSelectLoja === 'function') {
      onSelectLoja(loja);
    }
  };

  return (
    <div className="store-selection-container">
      <h2>Selecione a loja</h2>

      {/* Lista de lojas */}
      <ul className="lojas-lista">
        {lojas.length === 0 ? (
          <p className="nenhuma-loja">Nenhuma loja cadastrada ainda.</p>
        ) : (
          lojas.map(loja => (
            <li 
              key={loja.id} 
              onClick={() => selecionarLoja(loja)} 
              className="loja-item"
            >
              <div className="loja-nome">{loja.nome}</div>
              {loja.cidade ? (
                <div className="loja-cidade">- {loja.cidade}</div>
              ) : null}
            </li>
          ))
        )}
      </ul>

      {/* Form criação de loja */}
      <div className="criar-loja-form">
        <h3>Criar nova loja</h3>
        
        <input
          type="text"
          placeholder="Nome da loja *"
          value={nomeNovaLoja}
          onChange={e => setNomeNovaLoja(e.target.value)}
          aria-label="Nome da loja"
          disabled={loading}
        />
        
        <input
          type="text"
          placeholder="Cidade/Bairro (opcional)"
          value={cidadeNovaLoja}
          onChange={e => setCidadeNovaLoja(e.target.value)}
          aria-label="Cidade/Bairro (opcional)"
          disabled={loading}
        />
        
        <button 
          onClick={criarLoja} 
          disabled={loading || !nomeNovaLoja.trim()}
        >
          {loading ? 'Criando...' : '+ Adicionar loja'}
        </button>
        
        <p className="form-help">
          * As lojas são salvas apenas neste dispositivo.
        </p>
      </div>
    </div>
  );
};

export default StoreSelection;
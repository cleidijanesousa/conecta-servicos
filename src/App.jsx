import { useState, useEffect } from 'react';
import api from './services/api';
import './App.css';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

function App() {
  // Estados de Categoria
  const [categorias, setCategorias] = useState([]);
  const [nomeCategoria, setNomeCategoria] = useState('');
  const [editandoCategoriaId, setEditandoCategoriaId] = useState(null);

  // Estados de Organização
  const [organizacoes, setOrganizacoes] = useState([]);
  const [nomeOrg, setNomeOrg] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [endereco, setEndereco] = useState('');
  const [editandoOrganizacaoId, setEditandoOrganizacaoId] = useState(null);

  // Estados de Serviço
  const [servicos, setServicos] = useState([]);
  const [tituloServico, setTituloServico] = useState('');
  const [descricaoServico, setDescricaoServico] = useState('');
  const [horarioAtendimento, setHorarioAtendimento] = useState('');
  const [requisitos, setRequisitos] = useState('');
  const [categoriaId, setCategoriaId] = useState('');
  const [organizacaoId, setOrganizacaoId] = useState('');
  const [editandoServicoId, setEditandoServicoId] = useState(null);

  const carregarCategorias = () => {
    api.get('/categorias')
      .then((response) => setCategorias(response.data))
      .catch((error) => console.error('Erro ao buscar categorias:', error));
  };

  const carregarOrganizacoes = () => {
    api.get('/organizacoes')
      .then((response) => setOrganizacoes(response.data))
      .catch((error) => console.error('Erro ao buscar organizações:', error));
  };

  const carregarServicos = () => {
    api.get('/servicos')
      .then((response) => setServicos(response.data))
      .catch((error) => console.error('Erro ao buscar serviços:', error));
  };

  useEffect(() => {
    carregarCategorias();
    carregarOrganizacoes();
    carregarServicos();
  }, []);

  // --- FUNÇÕES DE CATEGORIA ---
  const salvarCategoria = (e) => {
    e.preventDefault();
    if (!nomeCategoria.trim()) return;

    const requisicao = editandoCategoriaId
      ? api.put(`/categorias/${editandoCategoriaId}`, { nome: nomeCategoria })
      : api.post('/categorias', { nome: nomeCategoria });

    requisicao
      .then(() => {
        cancelarEdicaoCategoria();
        carregarCategorias();
        carregarServicos();
      })
      .catch((error) => {
        console.error('Erro ao salvar categoria:', error);
        alert('Não foi possível salvar a categoria.');
      });
  };

  const iniciarEdicaoCategoria = (cat) => {
    setEditandoCategoriaId(cat.id);
    setNomeCategoria(cat.nome || '');
  };

  const cancelarEdicaoCategoria = () => {
    setEditandoCategoriaId(null);
    setNomeCategoria('');
  };

  const excluirCategoria = (id) => {
    if (!window.confirm('Deseja excluir esta categoria?')) return;

    api.delete(`/categorias/${id}`)
      .then(() => {
        if (editandoCategoriaId === id) cancelarEdicaoCategoria();
        carregarCategorias();
      })
      .catch((error) => {
        console.error('Erro ao excluir categoria:', error);
        alert('Não foi possível excluir. Verifique se existe algum serviço usando esta categoria.');
      });
  };

  // --- FUNÇÕES DE ORGANIZAÇÃO ---
  const salvarOrganizacao = (e) => {
    e.preventDefault();
    if (!nomeOrg.trim()) return;

    const payload = {
      nome: nomeOrg,
      cnpj,
      telefone,
      email,
      endereco
    };

    const requisicao = editandoOrganizacaoId
      ? api.put(`/organizacoes/${editandoOrganizacaoId}`, payload)
      : api.post('/organizacoes', payload);

    requisicao
      .then(() => {
        cancelarEdicaoOrganizacao();
        carregarOrganizacoes();
        carregarServicos();
      })
      .catch((error) => {
        console.error('Erro ao salvar organização:', error);
        alert('Não foi possível salvar a organização.');
      });
  };

  const iniciarEdicaoOrganizacao = (org) => {
    setEditandoOrganizacaoId(org.id);
    setNomeOrg(org.nome || '');
    setCnpj(org.cnpj || '');
    setTelefone(org.telefone || '');
    setEmail(org.email || '');
    setEndereco(org.endereco || '');
  };

  const cancelarEdicaoOrganizacao = () => {
    setEditandoOrganizacaoId(null);
    setNomeOrg('');
    setCnpj('');
    setTelefone('');
    setEmail('');
    setEndereco('');
  };

  const excluirOrganizacao = (id) => {
    if (!window.confirm('Deseja excluir esta organização?')) return;

    api.delete(`/organizacoes/${id}`)
      .then(() => {
        if (editandoOrganizacaoId === id) cancelarEdicaoOrganizacao();
        carregarOrganizacoes();
      })
      .catch((error) => {
        console.error('Erro ao excluir organização:', error);
        alert('Não foi possível excluir. Verifique se existe algum serviço usando esta organização.');
      });
  };

  // --- FUNÇÕES DE SERVIÇO ---
  const salvarServico = (e) => {
    e.preventDefault();
    if (!tituloServico.trim() || !categoriaId || !organizacaoId) {
      alert('Preencha o título, a categoria e a organização.');
      return;
    }

    const payload = {
      titulo: tituloServico,
      descricao: descricaoServico,
      horarioAtendimento,
      requisitos,
      categoria: { id: Number(categoriaId) },
      organizacao: { id: Number(organizacaoId) }
    };

    const requisicao = editandoServicoId
      ? api.put(`/servicos/${editandoServicoId}`, payload)
      : api.post('/servicos', payload);

    requisicao
      .then(() => {
        cancelarEdicaoServico();
        carregarServicos();
      })
      .catch((error) => {
        console.error('Erro ao salvar serviço:', error);
        alert('Não foi possível salvar o serviço. Verifique o console (F12).');
      });
  };

  const iniciarEdicaoServico = (serv) => {
    setEditandoServicoId(serv.id);
    setTituloServico(serv.titulo || '');
    setDescricaoServico(serv.descricao || '');
    setHorarioAtendimento(serv.horarioAtendimento || '');
    setRequisitos(serv.requisitos || '');
    setCategoriaId(serv.categoria ? String(serv.categoria.id) : '');
    setOrganizacaoId(serv.organizacao ? String(serv.organizacao.id) : '');
  };

  const cancelarEdicaoServico = () => {
    setEditandoServicoId(null);
    setTituloServico('');
    setDescricaoServico('');
    setHorarioAtendimento('');
    setRequisitos('');
    setCategoriaId('');
    setOrganizacaoId('');
  };

  const excluirServico = (id) => {
    if (!window.confirm('Deseja excluir este serviço?')) return;

    api.delete(`/servicos/${id}`)
      .then(() => {
        if (editandoServicoId === id) cancelarEdicaoServico();
        carregarServicos();
      })
      .catch((error) => {
        console.error('Erro ao excluir serviço:', error);
        alert('Não foi possível excluir o serviço.');
      });
  };

  return (
    <div className="container">
      <Header />

      {/* SEÇÃO DE CATEGORIAS */}
      <section className="card">
        <h2>{editandoCategoriaId ? 'Editar Categoria' : 'Nova Categoria'}</h2>
        <form onSubmit={salvarCategoria} className="form-inline">
          <input
            type="text"
            placeholder="Nome da categoria *"
            value={nomeCategoria}
            onChange={(e) => setNomeCategoria(e.target.value)}
          />
          <button type="submit" className="btn-primary">
            {editandoCategoriaId ? 'Atualizar' : 'Salvar'}
          </button>
          {editandoCategoriaId && (
            <button
              type="button"
              onClick={cancelarEdicaoCategoria}
              className="btn-secondary"
            >
              Cancelar
            </button>
          )}
        </form>

        <h3>Categorias Cadastradas</h3>
        {categorias.length === 0 ? (
          <p className="empty-text">Nenhuma categoria encontrada.</p>
        ) : (
          <ul className="item-list">
            {categorias.map((cat) => (
              <li key={cat.id} className="item-row">
                <div className="item-info">
                  <strong>{cat.nome}</strong>
                </div>
                <div className="item-actions">
                  <button
                    type="button"
                    onClick={() => iniciarEdicaoCategoria(cat)}
                    className="btn-edit"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => excluirCategoria(cat.id)}
                    className="btn-delete"
                  >
                    Excluir
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* SEÇÃO DE ORGANIZAÇÕES */}
      <section className="card">
        <h2>{editandoOrganizacaoId ? 'Editar Organização' : 'Nova Organização'}</h2>
        <form onSubmit={salvarOrganizacao} className="form-grid">
          <input
            type="text"
            placeholder="Nome da organização *"
            value={nomeOrg}
            onChange={(e) => setNomeOrg(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="CNPJ"
            value={cnpj}
            onChange={(e) => setCnpj(e.target.value)}
          />
          <input
            type="text"
            placeholder="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
          />
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="text"
            placeholder="Endereço"
            value={endereco}
            onChange={(e) => setEndereco(e.target.value)}
          />
          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {editandoOrganizacaoId ? 'Atualizar Organização' : 'Salvar Organização'}
            </button>
            {editandoOrganizacaoId && (
              <button
                type="button"
                onClick={cancelarEdicaoOrganizacao}
                className="btn-secondary"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>

        <h3>Organizações Cadastradas</h3>
        {organizacoes.length === 0 ? (
          <p className="empty-text">Nenhuma organização encontrada.</p>
        ) : (
          <ul className="item-list">
            {organizacoes.map((org) => (
              <li key={org.id} className="item-row">
                <div className="item-info">
                  <div className="item-header-line">
                    <strong>{org.nome}</strong>
                  </div>

                  <div className="service-details-grid">
                    {org.cnpj && (
                      <div className="detail-box">
                        <span>CNPJ:</span> {org.cnpj}
                      </div>
                    )}
                    {org.telefone && (
                      <div className="detail-box">
                        <span>Telefone:</span> {org.telefone}
                      </div>
                    )}
                    {org.email && (
                      <div className="detail-box">
                        <span>E-mail:</span> {org.email}
                      </div>
                    )}
                    {org.endereco && (
                      <div className="detail-box">
                        <span>Endereço:</span> {org.endereco}
                      </div>
                    )}
                  </div>
                </div>

                <div className="item-actions">
                  <button
                    type="button"
                    onClick={() => iniciarEdicaoOrganizacao(org)}
                    className="btn-edit"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => excluirOrganizacao(org.id)}
                    className="btn-delete"
                  >
                    Excluir
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* SEÇÃO DE SERVIÇOS */}
      <section className="card">
        <h2>{editandoServicoId ? 'Editar Serviço' : 'Novo Serviço'}</h2>
        <form onSubmit={salvarServico} className="form-grid">
          <input
            type="text"
            placeholder="Título do serviço *"
            value={tituloServico}
            onChange={(e) => setTituloServico(e.target.value)}
            required
          />
          <textarea
            placeholder="Descrição do serviço"
            value={descricaoServico}
            onChange={(e) => setDescricaoServico(e.target.value)}
            rows="3"
          />
          <input
            type="text"
            placeholder="Horário de atendimento (ex: Seg a Sex, 08h às 18h)"
            value={horarioAtendimento}
            onChange={(e) => setHorarioAtendimento(e.target.value)}
          />
          <input
            type="text"
            placeholder="Requisitos (ex: Documento com foto)"
            value={requisitos}
            onChange={(e) => setRequisitos(e.target.value)}
          />
          <select
            value={categoriaId}
            onChange={(e) => setCategoriaId(e.target.value)}
            required
          >
            <option value="">Selecione uma categoria *</option>
            {categorias.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nome}
              </option>
            ))}
          </select>
          <select
            value={organizacaoId}
            onChange={(e) => setOrganizacaoId(e.target.value)}
            required
          >
            <option value="">Selecione uma organização *</option>
            {organizacoes.map((org) => (
              <option key={org.id} value={org.id}>
                {org.nome}
              </option>
            ))}
          </select>
          <div className="form-actions">
            <button type="submit" className="btn-primary">
              {editandoServicoId ? 'Atualizar Serviço' : 'Salvar Serviço'}
            </button>
            {editandoServicoId && (
              <button
                type="button"
                onClick={cancelarEdicaoServico}
                className="btn-secondary"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>

        <h3>Serviços Cadastrados</h3>
        {servicos.length === 0 ? (
          <p className="empty-text">Nenhum serviço encontrado.</p>
        ) : (
          <ul className="item-list">
            {servicos.map((serv) => (
              <li key={serv.id} className="item-row">
                <div className="item-info">
                  <div className="item-header-line">
                    <strong>{serv.titulo}</strong>
                    {serv.categoria && (
                      <span className="badge">{serv.categoria.nome}</span>
                    )}
                  </div>

                  {serv.descricao && (
                    <p className="service-description">{serv.descricao}</p>
                  )}

                  <div className="service-details-grid">
                    {serv.organizacao && (
                      <div className="detail-box">
                        <span>Organização:</span> {serv.organizacao.nome}
                      </div>
                    )}
                    {serv.horarioAtendimento && (
                      <div className="detail-box">
                        <span>Horário:</span> {serv.horarioAtendimento}
                      </div>
                    )}
                    {serv.requisitos && (
                      <div className="detail-box">
                        <span>Requisitos:</span> {serv.requisitos}
                      </div>
                    )}
                  </div>
                </div>

                <div className="item-actions">
                  <button
                    type="button"
                    onClick={() => iniciarEdicaoServico(serv)}
                    className="btn-edit"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => excluirServico(serv.id)}
                    className="btn-delete"
                  >
                    Excluir
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Footer />
    </div>
  );
}

export default App;
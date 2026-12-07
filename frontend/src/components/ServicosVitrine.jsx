export function ServicosVitrine({ servicos, carregando, aoEscolherServico, aoRecarregar }) {
    return (
      <>
        <section className="card">
          <div className="card-header">
            <div>
              <h2>Nossos Serviços em Destaque</h2>
              <p className="subtitulo-secao">
                Escolha o serviço ideal para o seu atendimento e agende em poucos cliques.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-secundario"
              onClick={aoRecarregar}
              disabled={carregando}
            >
              {carregando ? 'Atualizando...' : 'Recarregar serviços'}
            </button>
          </div>
  
          {carregando ? (
            <p className="estado-vazio">Carregando serviços da API...</p>
          ) : servicos.length === 0 ? (
            <p className="estado-vazio">Nenhum serviço disponível no momento.</p>
          ) : (
            <div className="vitrine-grid">
              {servicos.map((servico) => (
                <article key={servico.id} className="servico-card">
                  <div>
                    <h3>{servico.nome}</h3>
                    <p className="servico-descricao">{servico.descricao}</p>
                    <p className="servico-meta">
                      <strong>Duração:</strong> {servico.duracao_minutos} min |{' '}
                      <strong>Preço:</strong> R$ {Number(servico.preco).toFixed(2)}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primario btn-bloco"
                    onClick={() => aoEscolherServico(servico.id)}
                  >
                    Agendar este serviço
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
  
        <section className="card">
          <h2>Por que escolher o AgendeFácil?</h2>
          <ul className="beneficios-lista">
            <li>Agendamento online disponível 24 horas por dia.</li>
            <li>Confirmação rápida e acompanhamento de status em tempo real.</li>
            <li>Atendimento organizado e sem conflitos de horário.</li>
          </ul>
        </section>
      </>
    );
  }
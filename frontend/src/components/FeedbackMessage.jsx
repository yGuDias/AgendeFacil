export function FeedbackMessage({ tipo = 'info', mensagem, aoFechar }) {
    if (!mensagem) return null;
  
    return (
      <div className={`feedback feedback-${tipo}`} role={tipo === 'erro' ? 'alert' : 'status'}>
        <span>{mensagem}</span>
        {aoFechar && (
          <button type="button" className="btn-fechar-feedback" onClick={aoFechar} aria-label="Fechar mensagem">
            ×
          </button>
        )}
      </div>
    );
  }
const CLASSES_STATUS = {
    Pendente: 'badge badge-pendente',
    Confirmado: 'badge badge-confirmado',
    'Concluído': 'badge badge-concluido',
    Cancelado: 'badge badge-cancelado'
  };
  
  export function StatusBadge({ status }) {
    const classe = CLASSES_STATUS[status] || 'badge';
    return <span className={classe}>{status}</span>;
  }
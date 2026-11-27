import type { Despesa } from '../types/Despesa';
import { formatarMoeda } from '../utils/formatarMoeda';

type ListaDespesasProps = {
  listaDespesas: Despesa[];
  excluirDespesa: (id: number) => void;
};

function ListaDespesas({
  listaDespesas,
  excluirDespesa,
}: ListaDespesasProps) {
  return (
    <section className="lista-despesas">
      <h2>Minhas despesas</h2>
      {listaDespesas.length === 0 ? (
  <p>Nenhuma despesa cadastrada.</p>
) : (
  <ul>
    {listaDespesas.map((despesa) => (
      
<li key={despesa.id}>
  <div className="despesa-info">
    <strong>{despesa.descricao}</strong>
    <span>{despesa.categoria}</span>
  </div>

<span className="despesa-valor">
  {formatarMoeda(despesa.valor)}
</span>

  <button
    type="button"
    className="btn-excluir"
    onClick={() => excluirDespesa(despesa.id)}
  >
    Excluir
  </button>
</li>

    ))}
  </ul>
)}
    </section>
  );
}

export default ListaDespesas;
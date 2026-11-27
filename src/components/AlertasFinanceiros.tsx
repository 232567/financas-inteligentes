import { formatarPorcentagem } from '../utils/formatarPorcentagem';

type AlertasFinanceirosProps = {
  receitas: number;
  despesas: number;
};

function AlertasFinanceiros({
  receitas,
  despesas,
}: AlertasFinanceirosProps) {
  const percentualDespesas =
    receitas > 0 ? (despesas / receitas) * 100 : 0;

  return (
    <section className="alertas-financeiros">
      <h2>Alertas financeiros</h2>

      <p>
        Você utilizou {formatarPorcentagem(percentualDespesas)}{' '}
        da sua renda.
      </p>

      {percentualDespesas < 80 && (
        <div className="alerta-sucesso">
          Parabéns! Você está mantendo suas despesas sob controle.
        </div>
      )}

      {percentualDespesas >= 80 && percentualDespesas < 100 && (
        <div className="alerta-atencao">
          Atenção! Você está comprometendo grande parte da sua renda.
        </div>
      )}

      {percentualDespesas >= 100 && (
        <div className="alerta-perigo">
          Alerta! Suas despesas atingiram ou ultrapassaram sua renda.
        </div>
      )}
    </section>
  );
}

export default AlertasFinanceiros;
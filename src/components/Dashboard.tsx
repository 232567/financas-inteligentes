
import { formatarMoeda } from '../utils/formatarMoeda';

type DashboardProps = {
  receitas: number;
  despesas: number;
  saldo: number;
};

function Dashboard({ receitas, despesas, saldo }: DashboardProps) {
  return (
    <section className="dashboard">
      <div className="card">
        <h3>Receitas</h3>
        <p>{formatarMoeda(receitas)}</p>
      </div>

      <div className="card">
        <h3>Despesas</h3>
        <p>{formatarMoeda(despesas)}</p>
      </div>

      <div className="card">
        <h3>Saldo disponível</h3>
        <p className={saldo < 0 ? 'saldo-negativo' : 'saldo-positivo'}>
  {formatarMoeda(saldo)}
</p>
      </div>
    </section>
  );
}

export default Dashboard;

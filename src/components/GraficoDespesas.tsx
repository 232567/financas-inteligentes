
import type { Despesa } from '../types/Despesa';
import { formatarMoeda } from '../utils/formatarMoeda';

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

type GraficoDespesasProps = {
  listaDespesas: Despesa[];
};

const CORES = [
  '#22c55e',
  '#3b82f6',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#06b6d4',
];

function GraficoDespesas({
  listaDespesas,
}: GraficoDespesasProps) {
  const dados = listaDespesas.reduce<Record<string, number>>(
    (total, despesa) => {
      total[despesa.categoria] =
        (total[despesa.categoria] || 0) + despesa.valor;

      return total;
    },
    {}
  );

  const dadosGrafico = Object.entries(dados).map(
    ([categoria, valor]) => ({
      categoria,
      valor,
    })
  );

  const totalCategorias = dadosGrafico.reduce(
    (total, item) => total + item.valor,
    0
  );

  return (
    <section className="grafico-despesas">
      <h2>Despesas por categoria</h2>

      {dadosGrafico.length === 0 ? (
        <p>Nenhuma despesa cadastrada.</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={dadosGrafico}
              dataKey="valor"
              nameKey="categoria"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {dadosGrafico.map((item, index) => (
                <Cell
                  key={item.categoria}
                  fill={CORES[index % CORES.length]}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(valor) => formatarMoeda(Number(valor))}
            />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}

      <div className="resumo-categorias">
        {dadosGrafico.map((item, index) => (
          <div
            key={item.categoria}
            className="resumo-categoria"
          >
            <span
              className="cor-categoria"
              style={{
                backgroundColor: CORES[index % CORES.length],
              }}
            />

            <span>{item.categoria}</span>

            <strong>{formatarMoeda(item.valor)}</strong>
          </div>
        ))}
      </div>

      <div className="total-categorias">
        <span>Total das despesas cadastradas</span>

        <strong>{formatarMoeda(totalCategorias)}</strong>
      </div>
    </section>
  );
}

export default GraficoDespesas;

import { formatarMoeda } from '../utils/formatarMoeda';

type DicasFinanceirasProps = {
  receitas: number;
  despesas: number;
};

function DicasFinanceiras({
  receitas,
  despesas,
}: DicasFinanceirasProps) {
  const saldo = receitas - despesas;

  const reservaSugerida = receitas * 0.20;

  const percentualGastos =
  receitas > 0 ? (despesas / receitas) * 100 : 0;

let dica: string;

if (receitas <= 0) {
  dica = 'Cadastre sua renda para receber dicas financeiras.';
} else if (percentualGastos >= 100) {
  dica = 'Evite novas despesas e revise seu orçamento.';
} else if (percentualGastos >= 80) {
  dica = 'Reduza gastos não essenciais e priorize suas necessidades.';
} else if (percentualGastos >= 50) {
  dica = 'Planeje suas compras e procure aumentar suas economias.';
} else {
  dica = 'Continue controlando seus gastos e construindo sua reserva de emergência.';
}

  return (
    <section className="dicas-financeiras">
      <h2>Dicas de educação financeira</h2>

      <p>
        Procure economizar 20% da sua renda,
        se o seu orçamento permitir.
      </p>

      <p>Economia sugerida: {formatarMoeda(reservaSugerida)}</p>

      {saldo >= reservaSugerida && receitas > 0 ? (
        <p>Seu saldo permite alcançar essa meta de economia.</p>
      ) : (
        <p>Revise suas despesas e economize dentro das suas possibilidades.</p>
      )}

      <p>{dica}</p>
    </section>
  );
}   

export default DicasFinanceiras;
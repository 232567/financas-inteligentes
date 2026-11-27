type FormularioSalarioProps = {
  novoSalario: string;
  setNovoSalario: (valor: string) => void;
  salvarSalario: () => void;
};

function FormularioSalario({
  novoSalario,
  setNovoSalario,
  salvarSalario,
}: FormularioSalarioProps) {
  return (
    <section className="formulario">
      <h2>Cadastrar salário</h2>

      <label htmlFor="salario">
  Informe seu salário (R$):
</label>

<input
  id="salario"
  type="number"
  min="0"
  step="0.01"
  placeholder="Ex: 3000"
  value={novoSalario}
  onChange={(event) => setNovoSalario(event.target.value)}
/>
    <button type="button" onClick={salvarSalario}>
      Salvar salário
    </button>
   </section>
  );
}

export default FormularioSalario;
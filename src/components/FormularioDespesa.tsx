
type FormularioDespesaProps = {
  descricao: string;
  categoria: string;
  novaDespesa: string;
  setDescricao: (valor: string) => void;
  setCategoria: (valor: string) => void;
  setNovaDespesa: (valor: string) => void;
  adicionarDespesa: () => void;
};


function FormularioDespesa({
  descricao,
  categoria,
  novaDespesa,
  setDescricao,
  setCategoria,
  setNovaDespesa,
  adicionarDespesa,
}: FormularioDespesaProps) {
  return (
    <section className="formulario">
      <h2>Adicionar despesa</h2>
      <form>

    <label htmlFor="descricao">
  Descrição da despesa:
</label>

<input
  id="descricao"
  type="text"
  placeholder="Ex: Supermercado"
  value={descricao}
  onChange={(event) => setDescricao(event.target.value)}
/>

<label htmlFor="categoria">
  Categoria:
</label>

<select
  id="categoria"
  value={categoria}
  onChange={(event) => setCategoria(event.target.value)}
>
  <option value="Alimentação">Alimentação</option>
  <option value="Transporte">Transporte</option>
  <option value="Moradia">Moradia</option>
  <option value="Outros">Outros</option>
</select>
 

<label htmlFor="valor">
  Valor da despesa (R$):
</label>

<input
  id="valor"
  type="number"
  placeholder="Ex: 50"
  value={novaDespesa}
  onChange={(event) => setNovaDespesa(event.target.value)}
/>


<button type="button" onClick={adicionarDespesa}>
  Adicionar despesa
</button>

    </form>
   </section>
   
  );
}

export default FormularioDespesa;

type FormularioMetaProps = {
  nomeMeta: string;
  valorObjetivo: string;
  valorEconomizado: string;
  setNomeMeta: (valor: string) => void;
  setValorObjetivo: (valor: string) => void;
  setValorEconomizado: (valor: string) => void;
  adicionarMeta: () => void;
};

function FormularioMeta({
  nomeMeta,
  valorObjetivo,
  valorEconomizado,
  setNomeMeta,
  setValorObjetivo,
  setValorEconomizado,
  adicionarMeta,
}: FormularioMetaProps) {
  return (
    <section className="formulario">
      <h2>Cadastrar meta financeira</h2>
      <label htmlFor="nomeMeta">
  Nome da meta:
</label>

<input
  id="nomeMeta"
  type="text"
  placeholder="Ex: Comprar um notebook"
  value={nomeMeta}
  onChange={(event) => setNomeMeta(event.target.value)}
/>

<label htmlFor="valorObjetivo">
  Valor objetivo (R$):
</label>

<input
  id="valorObjetivo"
  type="number"
  min="0.01"
  step="0.01"
  placeholder="Ex: 4000"
  value={valorObjetivo}
  onChange={(event) => setValorObjetivo(event.target.value)}
/>

<label htmlFor="valorEconomizado">
  Valor economizado (R$):
</label>

<input
  id="valorEconomizado"
  type="number"
  min="0"
  step="0.01"
  placeholder="Ex: 1000"
  value={valorEconomizado}
  onChange={(event) => setValorEconomizado(event.target.value)}
/>

      <button type="button" onClick={adicionarMeta}>
        Adicionar meta
      </button>
    </section>
  );
}

export default FormularioMeta;
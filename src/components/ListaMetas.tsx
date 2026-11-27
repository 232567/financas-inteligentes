import { useState } from 'react';
import type { Meta } from '../types/Meta';
import { formatarMoeda } from '../utils/formatarMoeda';
import { formatarPorcentagem } from '../utils/formatarPorcentagem';

type ListaMetasProps = {
  listaMetas: Meta[];
  excluirMeta: (id: number) => void;
  adicionarEconomia: (id: number, valor: number) => void;
};

function ListaMetas({
  listaMetas,
  excluirMeta,
  adicionarEconomia,
}: ListaMetasProps) {
  const [valoresEconomia, setValoresEconomia] =
    useState<Record<number, string>>({});

  return (
    <section className="lista-metas">
      <h2>Minhas metas financeiras</h2>

      {listaMetas.length === 0 && (
        <p>Nenhuma meta financeira cadastrada.</p>
      )}

      {listaMetas.map((meta) => {
        const porcentagem =
          (meta.valorEconomizado / meta.valorObjetivo) * 100;

        return (
          <div key={meta.id} className="meta-card">
            <h3>{meta.nome}</h3>

           <p>Valor objetivo: {formatarMoeda(meta.valorObjetivo)}</p>

            <p>Valor economizado: {formatarMoeda(meta.valorEconomizado)}</p>

            <p>Progresso: {formatarPorcentagem(porcentagem)}</p>

            {porcentagem >= 100 && (
              <p className="meta-concluida">
                Parabéns! Você alcançou sua meta!
              </p>
            )}

            <div className="barra-progresso">
              <div
                className="barra-preenchimento"
                style={{
                  width: `${Math.min(porcentagem, 100)}%`,
                }}
              />
            </div>

            <div className="adicionar-economia">
              <label htmlFor={`economia-${meta.id}`}>
                Adicionar economia (R$)
              </label>

              <input
                id={`economia-${meta.id}`}
                type="number"
                min="0"
                step="0.01"
                placeholder="Informe o valor"
                value={valoresEconomia[meta.id] ?? ''}
                onChange={(event) =>
                  setValoresEconomia((valoresAtuais) => ({
                    ...valoresAtuais,
                    [meta.id]: event.target.value,
                  }))
                }
              />

              <button
                type="button"
                className="btn-adicionar-economia"
                onClick={() => {
                  const valor = Number(valoresEconomia[meta.id]);

                  if (!Number.isFinite(valor) || valor <= 0) {
                    alert('Informe um valor válido.');
                    return;
                  }

                  adicionarEconomia(meta.id, valor);

                  setValoresEconomia((valoresAtuais) => ({
                    ...valoresAtuais,
                    [meta.id]: '',
                  }));
                }}
              >
                Adicionar valor
              </button>
            </div>

            <button
              type="button"
              className="btn-excluir"
              onClick={() => excluirMeta(meta.id)}
            >
              Excluir meta
            </button>
          </div>
        );
      })}
    </section>
  );
}

export default ListaMetas;

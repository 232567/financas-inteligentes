import { useEffect, useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import FormularioSalario from './components/FormularioSalario';
import FormularioDespesa from './components/FormularioDespesa';
import ListaDespesas from './components/ListaDespesas';
import FormularioMeta from './components/FormularioMeta';
import ListaMetas from './components/ListaMetas';
import type { Despesa } from './types/Despesa';
import type { Meta } from './types/Meta';
import AlertasFinanceiros from './components/AlertasFinanceiros';
import GraficoDespesas from './components/GraficoDespesas';
import DicasFinanceiras from './components/DicasFinanceiras';
import './App.css';

function App() {
  const [receitas, setReceitas] = useState(() => {
    const salarioSalvo = localStorage.getItem('receitas');

    return salarioSalvo ? Number(salarioSalvo) : 2500;
  });

  const [novoSalario, setNovoSalario] = useState('');

  const [novaDespesa, setNovaDespesa] = useState('');
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState('Alimentação');

  const [listaMetas, setListaMetas] = useState<Meta[]>(() => {
  const metasSalvas = localStorage.getItem('listaMetas');

  return metasSalvas ? JSON.parse(metasSalvas) : [];
});

  const [nomeMeta, setNomeMeta] = useState('');
  const [valorObjetivo, setValorObjetivo] = useState('');
  const [valorEconomizado, setValorEconomizado] = useState('');

  const [listaDespesas, setListaDespesas] = useState<Despesa[]>(() => {
    const dadosSalvos = localStorage.getItem('listaDespesas');

    return dadosSalvos ? JSON.parse(dadosSalvos) : [];
  });

  const totalDespesasCadastradas = listaDespesas.reduce(
    (total, despesa) => total + despesa.valor,
    0
  );

  const saldo = receitas - totalDespesasCadastradas;

  useEffect(() => {
    localStorage.setItem(
      'listaDespesas',
      JSON.stringify(listaDespesas)
    );
  }, [listaDespesas]);

  useEffect(() => {
    localStorage.setItem('receitas', String(receitas));
  }, [receitas]);

  useEffect(() => {
  localStorage.setItem(
    'listaMetas',
    JSON.stringify(listaMetas)
  );
}, [listaMetas]);

  function salvarSalario() {
    const valor = Number(novoSalario);

    if (
      novoSalario.trim() === '' ||
      !Number.isFinite(valor) ||
      valor <= 0
    ) {
      alert('Informe um salário válido maior que zero.');
      return;
    }

    setReceitas(valor);
    setNovoSalario('');
  }

  function adicionarDespesa() {
    const valor = Number(novaDespesa);

    if (descricao.trim() === '') {
      alert('Por favor, informe a descrição da despesa.');
      return;
    }

    if (
      novaDespesa.trim() === '' ||
      !Number.isFinite(valor) ||
      valor <= 0
    ) {
      alert('Digite um valor válido maior que zero.');
      return;
    }

    const despesa: Despesa = {
      id: Date.now(),
      descricao: descricao,
      categoria: categoria,
      valor: valor,
    };

    setListaDespesas((listaAtual) => [
      ...listaAtual,
      despesa,
    ]);

    setNovaDespesa('');
    setDescricao('');
    setCategoria('Alimentação');
  }

  function excluirDespesa(id: number) {
    const despesaEncontrada = listaDespesas.find(
      (despesa) => despesa.id === id
    );

    if (!despesaEncontrada) {
      return;
    }

    setListaDespesas((listaAtual) =>
      listaAtual.filter((despesa) => despesa.id !== id)
    );
  }

  function adicionarMeta() {
    const objetivo = Number(valorObjetivo);
    const economizado = Number(valorEconomizado);

    if (nomeMeta.trim() === '') {
      alert('Informe o nome da meta.');
      return;
    }

    if (!Number.isFinite(objetivo) || objetivo <= 0) {
      alert('Informe um valor objetivo válido.');
      return;
    }

    if (!Number.isFinite(economizado) || economizado < 0) {
      alert('Informe um valor economizado válido.');
      return;
    }
    

    const novaMeta: Meta = {
      id: Date.now(),
      nome: nomeMeta,
      valorObjetivo: objetivo,
      valorEconomizado: economizado,
    };

    setListaMetas((listaAtual) => [
      ...listaAtual,
      novaMeta,
    ]);

    setNomeMeta('');
    setValorObjetivo('');
    setValorEconomizado('');
  }

  function excluirMeta(id: number) {
    setListaMetas((listaAtual) =>
      listaAtual.filter((meta) => meta.id !== id)
    );
  }

  function adicionarEconomia(id: number, valor: number) {
  if (!Number.isFinite(valor) || valor <= 0) {
    alert('Informe um valor válido maior que zero.');
    return;
  }

  setListaMetas((listaAtual) =>
    listaAtual.map((meta) =>
      meta.id === id
        ? {
            ...meta,
            valorEconomizado: meta.valorEconomizado + valor,
          }
        : meta
    )
  );
}

  return (
    <main>
      <Header />

      <Dashboard
        receitas={receitas}
        despesas={totalDespesasCadastradas}
        saldo={saldo}
      />

      <AlertasFinanceiros
        receitas={receitas}
        despesas={totalDespesasCadastradas}
      />

      <DicasFinanceiras
        receitas={receitas}
        despesas={totalDespesasCadastradas}
      />

      <FormularioSalario
        novoSalario={novoSalario}
        setNovoSalario={setNovoSalario}
        salvarSalario={salvarSalario}
      />

      <FormularioDespesa
        descricao={descricao}
        categoria={categoria}
        novaDespesa={novaDespesa}
        setDescricao={setDescricao}
        setCategoria={setCategoria}
        setNovaDespesa={setNovaDespesa}
        adicionarDespesa={adicionarDespesa}
      />

      <ListaDespesas
        listaDespesas={listaDespesas}
        excluirDespesa={excluirDespesa}
      />

      <GraficoDespesas
        listaDespesas={listaDespesas}
      />

      <FormularioMeta
        nomeMeta={nomeMeta}
        valorObjetivo={valorObjetivo}
        valorEconomizado={valorEconomizado}
        setNomeMeta={setNomeMeta}
        setValorObjetivo={setValorObjetivo}
        setValorEconomizado={setValorEconomizado}
        adicionarMeta={adicionarMeta}
      />

    <ListaMetas
      listaMetas={listaMetas}
      excluirMeta={excluirMeta}
      adicionarEconomia={adicionarEconomia}
    />
    </main>
  );
}

export default App;

# 💰 Finanças Inteligentes — Meu Primeiro Salário

## 📌 Sobre o projeto

O Finanças Inteligentes é uma aplicação web desenvolvida para auxiliar jovens e pessoas que desejam organizar suas finanças pessoais, controlar despesas e alcançar metas financeiras.

O projeto surgiu a partir de um desafio educacional da DIO e foi ampliado para uma aplicação funcional utilizando React e TypeScript.

## 🎯 Objetivos

- Promover a educação financeira.
- Facilitar o controle de receitas e despesas.
- Incentivar o planejamento financeiro.
- Acompanhar metas de economia.
- Aplicar conhecimentos de desenvolvimento Front-end.

## 🚀 Funcionalidades

- Cadastro e atualização de salário.
- Cadastro e exclusão de despesas.
- Organização de despesas por categoria.
- Cálculo automático do saldo disponível.
- Dashboard financeiro.
- Gráfico de despesas por categoria.
- Cadastro e exclusão de metas financeiras.
- Adição de valores às metas.
- Barra de progresso das metas.
- Alertas financeiros dinâmicos.
- Dicas personalizadas de educação financeira.
- Persistência de dados com LocalStorage.
- Formatação de valores monetários e porcentagens.
- Layout responsivo.
- Validação de formulários.

## 🛠️ Tecnologias utilizadas

- React
- TypeScript
- JavaScript
- HTML5
- CSS3
- Vite
- Recharts
- LocalStorage
- ESLint
- Git

## 📂 Estrutura do projeto

```text
financas-inteligentes/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Dashboard.tsx
│   │   ├── FormularioSalario.tsx
│   │   ├── FormularioDespesa.tsx
│   │   ├── ListaDespesas.tsx
│   │   ├── FormularioMeta.tsx
│   │   ├── ListaMetas.tsx
│   │   ├── AlertasFinanceiros.tsx
│   │   ├── GraficoDespesas.tsx
│   │   └── DicasFinanceiras.tsx
│   ├── types/
│   │   ├── Despesa.ts
│   │   └── Meta.ts
│   ├── utils/
│   │   ├── formatarMoeda.ts
│   │   └── formatarPorcentagem.ts
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── README.md
```

## ⚙️ Como executar o projeto

### Instalar as dependências

```bash
npm install
```

### Iniciar o ambiente de desenvolvimento

```bash
npm run dev
```

Abra o endereço apresentado no terminal.

### Verificar a qualidade do código

```bash
npm run lint
```

### Gerar a versão de produção

```bash
npm run build
```

### Visualizar a versão de produção

```bash
npm run preview
```

## 🧪 Testes de qualidade — QA Manual

Foram realizados 12 casos de teste funcionais.

| ID | Caso de teste | Resultado |
|---|---|---|
| CT01 | Cadastrar salário válido | Aprovado |
| CT02 | Validar salário inválido | Aprovado |
| CT03 | Cadastrar despesa | Aprovado |
| CT04 | Validar descrição vazia | Aprovado |
| CT05 | Calcular saldo disponível | Aprovado |
| CT06 | Excluir despesa | Aprovado |
| CT07 | Persistência de dados | Aprovado |
| CT08 | Cadastrar meta financeira | Aprovado |
| CT09 | Adicionar economia | Aprovado |
| CT10 | Excluir meta financeira | Aprovado |
| CT11 | Atualizar gráfico | Aprovado |
| CT12 | Alertas e dicas financeiras | Aprovado |

### Resultado dos testes

- Total de casos de teste: 12
- Aprovados: 12
- Reprovados: 0
- Aproveitamento: 100% dos casos planejados.

Também foram realizadas verificações de responsividade, ESLint e build de produção.

## 📚 Aprendizados adquiridos

Durante o desenvolvimento deste projeto, pratiquei:

- Criação e reutilização de componentes React.
- Comunicação entre componentes utilizando Props.
- Gerenciamento de estado com useState.
- Utilização do useEffect.
- Tipagem de dados com TypeScript.
- Manipulação de arrays com map, filter e reduce.
- Renderização condicional.
- Validação de formulários.
- Persistência de dados com LocalStorage.
- Criação de funções utilitárias.
- Estilização condicional.
- Integração de gráficos com Recharts.
- Desenvolvimento responsivo.
- Planejamento e execução de testes manuais.
- Identificação e correção de erros.

## 🔮 Melhorias futuras

- Histórico financeiro mensal.
- Edição de despesas cadastradas.
- Filtros por categoria e período.
- Exportação de relatórios financeiros.
- Autenticação de usuários.
- Integração com banco de dados.
- Testes automatizados.

## 👨‍💻 Autor

**Jeverson Borges**

Formado em Análise e Desenvolvimento de Sistemas.

Estudante de Desenvolvimento Full Stack e QA Manual.

- GitHub: https://github.com/232567
- LinkedIn: https://www.linkedin.com/in/jeverson-borges-208907239/

---

Projeto desenvolvido para fins educacionais, prática de programação e construção de portfólio profissional.

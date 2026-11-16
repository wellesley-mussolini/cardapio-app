# Cardápio App

App Expo (SDK 58) para planejar as refeições da semana e gerar a lista de compras automaticamente.

- **Cardápio**: Segunda a Domingo, com Almoço e Jantar. "Adicionar receita" abre o seletor de receitas.
- **Compras**: soma os ingredientes de todas as receitas planejadas, agrupa por corredor do mercado e permite marcar o que já foi comprado.

O estado fica só em memória: fechar o app apaga o cardápio e as marcações.

## Requisitos

- Node.js 24 (a versão usada no CI). O Expo SDK 58 aceita `^22.13.0 || ^24.3.0 || ^26.0.0 || >=27.0.0`
- npm (o repositório usa `package-lock.json`)

## Comandos

| Comando | O que faz |
|---|---|
| `npm ci` | Instala as dependências exatas do lockfile |
| `npx expo start` | Sobe o servidor de desenvolvimento (abre em development build, emulador, simulador ou web) |
| `npm test` | Roda os testes (Jest + React Native Testing Library) |
| `npm run lint` | Roda o ESLint com a flat config do Expo (`eslint.config.js`); qualquer warning reprova |
| `npm run typecheck` | Checa os tipos com `tsc --noEmit` |

Para adicionar uma dependência, use `npx expo install <pacote>`: ele escolhe a versão compatível com o SDK.

O CI (`.github/workflows/ci.yml`) roda typecheck, lint e testes em todo pull request e em todo push para `dev` e `prod`.

## Estrutura

```
src/
  app/          rotas do Expo Router (cada arquivo é uma tela; _layout.tsx define o navegador)
  components/   componentes de renderização, sem lógica
  hooks/        estado, regras de negócio e handlers (useMealPlanner, useShoppingList, ...)
  providers/    MealPlannerProvider, que compartilha o cardápio entre as abas
  types/        todos os tipos
  constants/    dias, horários e rótulos
  mock/         receitas de exemplo
  utils/        formatadores puros
  __tests__/    testes de tela e de rotas
```

As regras de código do projeto (sem comentários, `export default`, lógica em hooks, tipos fora dos componentes, código em inglês) estão no [`AGENTS.md`](AGENTS.md).

## Fluxo de branches

- `prod` é a branch principal: é o que o usuário final usa.
- `dev` recebe as features novas. Os pull requests de feature apontam para `dev`.
- Depois de validado em `dev`, o código segue para `prod`.

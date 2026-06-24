# 🧮 Arena Matemática

<div align="center">
  
**Quiz matemático competitivo em equipes com sistema de ranking em tempo real**

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)

</div>

## 🎯 Sobre o Projeto

A **Arena Matemática** é um jogo educativo que transforma a resolução de problemas matemáticos em uma experiência competitiva e divertida. Desenvolvido para estudantes, professores e entusiastas da matemática.

### ✨ Funcionalidades Principais

- 🏆 **Sistema de Ranking em Tempo Real** - Classificação automática com 🥇🥈🥉
- 🎮 **Batalha entre Equipes** - Suporte para 2 a 5 equipes simultâneas
- 🎚️ **Múltiplas Dificuldades** - Fácil, Médio e Difícil com cores visuais
- ⚡ **Interface Futurista** - Design moderno e responsivo
- 📊 **Sistema de Pontuação** - Pontos baseados em acertos e sequências
- 💯 **Feedback Instantâneo** - Respostas corretas/incorretas em tempo real

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou bun

### Instalação

```bash
# Clone o repositório
git clone https://github.com/SEU_USUARIO/arena-matematica.git

# Entre no diretório
cd arena-matematica

# Instale as dependências
npm install

# Execute o projeto
npm run dev
```

O projeto estará disponível em `http://localhost:8080`

## 🎮 Como Jogar

1. **Configure as Equipes**: Crie de 2 a 5 equipes com nomes e ícones personalizados
2. **Escolha a Dificuldade**: Selecione entre Fácil (🟢), Médio (🟠) ou Difícil (🔴)
3. **Defina as Rodadas**: Ajuste a duração da batalha (5-20 rodadas)
4. **Batalhe**: Resolva problemas matemáticos e veja o ranking em tempo real!

### 🏆 Sistema de Pontuação

- **Resposta Correta**: 10 pontos + bônus de sequência
- **Sequência (Streak)**: +2 pontos por resposta consecutiva
- **Ranking Automático**: Atualização instantânea baseada em pontos → vidas → streak

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 19 + TypeScript
- **Roteamento**: TanStack Router
- **Estilização**: Tailwind CSS + Radix UI
- **Build**: Vite
- **Hospedagem**: Pronto para Vercel/Netlify

## 📁 Estrutura do Projeto

```
arena-matematica/
├── src/
│   ├── components/         # Componentes reutilizáveis
│   │   ├── ui/            # Componentes de interface
│   │   └── ArenaShell.tsx # Layout principal
│   ├── routes/            # Páginas da aplicação
│   │   ├── index.tsx      # Tela inicial
│   │   ├── setup.tsx      # Configuração de equipes
│   │   ├── battle.tsx     # Arena de batalha
│   │   └── credits.tsx    # Página de créditos
│   ├── lib/               # Utilitários e stores
│   └── styles.css         # Estilos globais
├── public/                # Arquivos estáticos
└── package.json
```

## 👥 Equipe de Desenvolvimento

<table>
  <tr>
    <td align="center">
      <b>⭐ Everton</b><br>
      <sub>Desenvolvedor Principal</sub><br>
      <sub>Idealização, coordenação e desenvolvimento</sub>
    </td>
  </tr>
</table>

**Colaboradores:**
- **Yan** - Ideias e sugestões durante o desenvolvimento
- **Lucas** - Contribuições e apoio no projeto  
- **Arthur** - Auxílio em diferentes etapas
- **Eduardo** - Participação no desenvolvimento

## 📜 Licença

© 2026 — Todos os direitos reservados.

---

<div align="center">
  
**Desenvolvido com ❤️ pela equipe Arena Matemática**

*Transformando matemática em diversão!* 🧮✨

</div>
# 💗 Calendário Anticoncepcional - Bia

Um aplicativo delicado e feminino para acompanhamento de medicação anticoncepcional, desenvolvido em React.

## ✨ Funcionalidades

- 📅 Calendário interativo com todos os meses de 2024 até dezembro de 2027
- 💗 Interface visual delicada com tons de rosa e elementos fofos
- ✅ Marque datas de medicação tomada
- 🗑️ Edite ou delete marcações anteriores
- 📊 Visualize estatísticas de acompanhamento
- 💾 Persistência de dados usando localStorage
- 📱 Design **totalmente responsivo** para computadores, tablets e celulares (até 320px)
- ❤️ Personalização com mensagens carinhosas para Bia/Biazinha/Bibia
- 🎯 Otimizações de toque para dispositivos móveis
- ⌨️ Acessibilidade completa (teclado, dark mode, reduced motion)

## 🛠️ Como Usar

### Instalação

1. Clone ou baixe este repositório
2. Navegue para a pasta do projeto:
   ```bash
   cd Bibia
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```

### Executar em Ambiente de Desenvolvimento

```bash
npm run dev
```

O aplicativo abrirá em `http://localhost:3000`

### Build para Produção

```bash
npm run build
```

Os arquivos otimizados estarão em `dist/`

## 📁 Estrutura do Projeto

```
Bibia/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Calendar.jsx       # Componente principal do calendário
│   │   ├── MonthTab.jsx       # Componente de aba mensal
│   │   └── DayCell.jsx        # Célula individual do dia
│   ├── styles/
│   │   ├── App.css            # Estilos globais
│   │   ├── Calendar.css       # Estilos do calendário
│   │   ├── MonthTab.css       # Estilos da aba mensal
│   │   └── DayCell.css        # Estilos da célula do dia
│   ├── utils/
│   │   └── storage.js         # Funções de localStorage
│   ├── App.jsx                # Componente raiz
│   └── main.jsx               # Ponto de entrada
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Design

O aplicativo foi projetado com foco em:
- **Cores delicadas**: Gradientes de rosa (de rosa claro a rosa quente)
- **Elementos fofos**: Corações, emojis carinhosos
- **Personalização**: Mensagens com nomes da Bia (Biazinha, Bibia)
- **Usabilidade**: Interface intuitiva e amigável
- **Responsividade**: Funciona perfeitamente em todos os dispositivos (desktop, tablet, mobile)
- **Acessibilidade**: Suporte completo a teclado, touch otimizado, dark mode e reduced motion

## 💾 Armazenamento de Dados

Todos os dados são salvos automaticamente no **localStorage** do navegador:
- As marcações feitas permanecem salvas mesmo após fechar a aba
- Não há servidor, tudo é local e seguro
- Os dados persistem até que sejam excluídos manualmente

## 🔄 Interações

### Marcar Medicação
Clique em qualquer dia do calendário para marcar como "medicação tomada"

### Desmarcar Medicação
Clique no dia marcado ou use o botão com "✕" para deletar

### Navegar Meses
- Use os botões "Anterior" e "Próximo"
- Ou clique na aba do mês desejado

### Ver Estatísticas
Clique no botão "📈" no topo direito para ver o total de medicações

## 🌟 Personalização

Para alterar o nome da usuária ou as mensagens:
1. Abra `src/components/Calendar.jsx`
2. Procure por "Biazinha" ou "Bia"
3. Modifique conforme desejado

## 📦 Dependências

- React 18.2.0
- React DOM 18.2.0
- Vite 4.3.9 (para desenvolvimento)

## 🖥️ Requisitos

- Node.js 14+ (com npm ou yarn)
- Navegador moderno com suporte a ES6 e localStorage

## 📝 Notas

- O aplicativo mantém sincronização automática com localStorage
- Não há limite de datas que podem ser marcadas
- O design é totalmente responsivo

## 💌 Cuidar é Amar a Si Mesma!

Este aplicativo foi criado com ❤️ para ajudar no acompanhamento seguro e prático de medicação anticoncepcional.

**Bia, você é incrível!** 💕

---

**Desenvolvido com React e muito carinho!** 💗

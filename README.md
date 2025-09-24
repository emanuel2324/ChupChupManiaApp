# Chup Chup Mania - Aplicativo React Native

Um aplicativo móvel moderno e colorido para a empresa Chup Chup Mania, especializada em geladinhos (chup-chup/sacolé), com sistema de cadastro completo e design alegre remetendo ao verão.

## 🎨 Características do Design

- **Cores vibrantes**: Gradientes laranja, rosa, amarelo
- **Tipografia moderna**: Fontes legíveis e atrativas
- **Layout responsivo**: Adaptável a diferentes tamanhos de tela
- **Animações suaves**: Transições e efeitos visuais
- **Estilo alegre**: Visual que remete ao verão e diversão

## 📱 Funcionalidades Implementadas

### Splash Screen Personalizada
- Logo da empresa com animação de entrada
- Fundo gradiente laranja (#FF6B35)
- Transição suave para tela principal
- Duração de 3 segundos

### Sistema de Autenticação
- **Tela de Login**: Email e senha com validação
- **Tela de Cadastro**: Formulário completo com 5 campos
- **Validações**: Email, senha, confirmação de senha
- **Navegação fluida**: Entre login e cadastro

### Tela Principal (Home)
- **Pontos do usuário**: Exibição atual e meta
- **Sabores disponíveis**: Grid colorido com 4 sabores
- **Ações rápidas**: Fazer pedido, trocar pontos, doar pontos
- **Promoções**: Banner rotativo com ofertas especiais
- **Logout**: Botão para sair da conta

### Design Responsivo
- Adaptação automática para mobile e tablet
- Componentes otimizados para touch
- Gradientes e cores vibrantes
- Bordas arredondadas e sombras

## 🛠️ Tecnologias Utilizadas

- **React Native**: Framework principal para desenvolvimento mobile
- **Expo**: Plataforma de desenvolvimento e build
- **React Navigation**: Navegação entre telas
- **Expo Linear Gradient**: Gradientes visuais
- **React Native Web**: Suporte para execução web
- **JavaScript ES6+**: Linguagem de programação

## 📁 Estrutura do Projeto

```
ChupChupManiaApp/
├── components/
│   └── SplashScreen.js          # Tela de carregamento
├── screens/
│   ├── LoginScreen.js           # Tela de login
│   ├── RegisterScreen.js        # Tela de cadastro
│   └── HomeScreen.js            # Tela principal
├── assets/
│   ├── splash-logo.png          # Logo para splash screen
│   ├── icon.png                 # Ícone do app
│   └── favicon.png              # Favicon para web
├── App.js                       # Componente principal
├── app.json                     # Configurações do Expo
├── package.json                 # Dependências
└── README.md                    # Documentação
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn
- Expo CLI (instalado globalmente)

### Instalação
```bash
# Clone ou extraia o projeto
cd ChupChupManiaApp

# Instale as dependências
npm install

# Para desenvolvimento web
npm run web

# Para desenvolvimento mobile
npm start
```

### Execução Web
```bash
npm run web
```
Acesse: http://localhost:8081

### Execução Mobile
```bash
# Inicie o servidor de desenvolvimento
npm start

# Escaneie o QR code com:
# - Expo Go (Android/iOS)
# - Camera app (iOS)
```

### Build para Produção
```bash
# Build para web
npm run build

# Build para Android (requer configuração)
expo build:android

# Build para iOS (requer macOS e configuração)
expo build:ios
```

## 📱 Telas do Aplicativo

### 1. Splash Screen
- Logo animado da Chup Chup Mania
- Fundo gradiente laranja
- Transição automática após 3 segundos

### 2. Tela de Login
- Campos: Email e Senha
- Validação de email obrigatória
- Link para tela de cadastro
- Botão "Esqueceu sua senha?"
- Design com gradiente colorido

### 3. Tela de Cadastro
- Campos: Nome, Email, Telefone, Senha, Confirmar Senha
- Validações completas
- Feedback visual de erros
- Link para voltar ao login
- Botão "Criar Conta" destacado

### 4. Tela Principal (Home)
- Boas-vindas personalizadas
- Exibição de pontos do usuário
- Grid de sabores (Morango, Uva, Coco, Chocolate)
- Ações rápidas com ícones
- Banner promocional
- Botão de logout

## 🎯 Sabores Disponíveis

1. **Morango** 🍓 - Gradiente rosa/vermelho
2. **Uva** 🍇 - Gradiente roxo/azul
3. **Coco** 🥥 - Gradiente verde/teal
4. **Chocolate** 🍫 - Gradiente amarelo/laranja

## 🎨 Paleta de Cores

- **Gradiente Principal**: #FF6B35 → #F7931E → #FFD93D
- **Botões de Ação**: #E91E63 → #FF6B35
- **Sabor Morango**: #FF6B6B → #FF8E8E
- **Sabor Uva**: #9B59B6 → #BB6BD9
- **Sabor Coco**: #2ECC71 → #58D68D
- **Sabor Chocolate**: #D35400 → #E67E22

## 🔧 Configurações do Expo

### app.json
```json
{
  "expo": {
    "name": "ChupChupManiaApp",
    "slug": "ChupChupManiaApp",
    "version": "1.0.0",
    "orientation": "portrait",
    "splash": {
      "image": "./assets/splash-logo.png",
      "backgroundColor": "#FF6B35"
    }
  }
}
```

## 📋 Próximos Passos

### Funcionalidades Futuras
1. **Backend Integration**: API para autenticação real
2. **Persistência Local**: AsyncStorage para manter login
3. **Programa de Pontos**: Sistema completo de pontuação
4. **Geolocalização**: Encontrar pontos de venda
5. **Notificações Push**: Promoções e lembretes
6. **Pagamentos**: Gateway de pagamento integrado
7. **Histórico de Pedidos**: Acompanhar compras
8. **Avaliações**: Sistema de feedback

### Melhorias Técnicas
1. **Testes Automatizados**: Jest e Testing Library
2. **TypeScript**: Tipagem estática
3. **Estado Global**: Redux ou Context API
4. **Offline Support**: Funcionalidade sem internet
5. **Performance**: Otimizações de renderização
6. **Acessibilidade**: Melhor suporte a leitores de tela

## 🐛 Troubleshooting

### Problemas Comuns

**Erro de dependências:**
```bash
npm install
npx expo install --fix
```

**Erro no Metro Bundler:**
```bash
npx expo start --clear
```

**Problemas com gradientes:**
```bash
npx expo install expo-linear-gradient
```

## 📞 Suporte

Para dúvidas sobre o desenvolvimento ou implementação:
- Consulte a documentação do Expo: https://docs.expo.dev/
- React Navigation: https://reactnavigation.org/
- React Native: https://reactnative.dev/

## 🏆 Resultados Alcançados

✅ Aplicativo React Native funcional
✅ Sistema de cadastro e login completo
✅ Splash screen personalizada com logo
✅ Design moderno e colorido
✅ Navegação fluida entre telas
✅ Formulários com validação
✅ Layout responsivo para mobile
✅ Tema consistente com a marca
✅ Pronto para desenvolvimento adicional

O aplicativo está pronto para uso e pode ser facilmente expandido com novas funcionalidades conforme a necessidade do negócio!


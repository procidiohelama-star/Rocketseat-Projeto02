# 💱 Conversor de Moedas

## 🚀 Tecnologias Utilizadas
O projeto foi desenvolvido utilizando as tecnologias fundamentais do desenvolvimento web (**Vanilla Stack**):

- **HTML5**  
  Estruturação semântica do formulário e exibição de resultados.

- **CSS3**  
  Estilização personalizada, incluindo:
  - Variáveis CSS
  - Flexbox
  - Transições  
  Tudo pensado para melhorar a experiência do usuário.

- **JavaScript (ES6+)**  
  Responsável por:
  - Lógica de conversão
  - Manipulação do DOM
  - Validação de inputs via Regex
  - Formatação de moeda local

---

## 🛠️ Funcionalidades

- ✅ **Validação de Input**  
  O campo aceita apenas números, removendo automaticamente caracteres inválidos durante a digitação.

- 🔄 **Conversão Dinâmica**  
  Calcula o valor convertido com base na moeda selecionada.

- 🇧🇷 **Formatação BRL**  
  Resultado exibido no padrão monetário brasileiro (`pt-BR`).

- 📱 **Interface Responsiva**  
  O resultado aparece em um rodapé elegante somente após a conversão.

---

## 📖 Como Funciona

A aplicação utiliza taxas fixas para o cálculo:

- 💵 **USD (Dólar Americano):** 5.25  
- 💶 **EUR (Euro):** 6.02  
- 💷 **GBP (Libra Esterlina):** 6.95  

Ao clicar no botão **"Converter em reais"**:

1. O envio do formulário é interceptado

2. O cálculo é realizado:
    valor * taxa

3. O rodapé é atualizado com:
- Descrição da cotação
- Valor convertido formatado

---

## 💻 Como Rodar o Projeto

Siga os passos abaixo para executar localmente:

1. Certifique-se de que os arquivos estejam organizados assim:
- `index.html`
- `styles.css`
- `scripts.js`
- pasta `img/`

2. Abra o arquivo `index.html` em um navegador

3. Utilize a aplicação:
- Digite o valor no campo **"Valor"**
- Selecione a moeda de origem
- Clique em **"Converter em reais"**

---

## 📁 Estrutura do Projeto
    ├── index.html # Estrutura da página e formulário
    ├── styles.css # Estilização e layout
    ├── scripts.js # Lógica de programação e conversão
    └── img/ # Ativos visuais (logotipo e ícones)



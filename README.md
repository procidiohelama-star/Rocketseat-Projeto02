**🚀 Tecnologias Utilizadas**
O projeto foi desenvolvido utilizando as tecnologias fundamentais do desenvolvimento web (Vanilla Stack):

HTML5: Estruturação semântica do formulário e exibição de resultados.

CSS3: Estilização personalizada, incluindo o uso de variáveis, flexbox e transições para uma melhor experiência do usuário.

JavaScript (ES6+): Lógica de conversão, manipulação de DOM, validação de inputs via Regex e formatação de moeda local.

**🛠️ Funcionalidades**
Validação de Input: O campo de valor aceita apenas números, removendo automaticamente qualquer caractere não numérico enquanto o usuário digita.

Conversão Dinâmica: Calcula o valor convertido com base na moeda selecionada no menu suspenso.

Formatação BRL: Exibe o resultado formatado de acordo com os padrões monetários brasileiros (pt-BR).

Interface Responsiva: Exibição elegante do resultado através de um rodapé que aparece somente após a conversão.

**📖 Como Funciona**
A aplicação utiliza taxas fixas para o cálculo:

USD (Dólar Americano): 5.25

EUR (Euro): 6.02

GBP (Libra Esterlina): 6.95

Ao clicar no botão "Converter em reais", o formulário intercepta o envio, realiza o cálculo matemático (valor * taxa) e atualiza o conteúdo do rodapé com a descrição da cotação e o valor final.

**💻 Como Rodar o Projeto**
Para visualizar o projeto localmente, siga os passos abaixo:

Certifique-se de que todos os arquivos (index.html, styles.css, scripts.js) e a pasta de imagens (img/) estejam no mesmo diretório.

Abra o arquivo index.html em qualquer navegador web moderno.

Digite o valor desejado no campo "Valor".

Selecione a moeda de origem.

Clique em Converter em reais.



├── index.html    # Estrutura da página e formulário
├── styles.css     # Estilização e layout
├── scripts.js     # Lógica de programação e conversão
└── img/           # Ativos visuais (Logotipo e ícones)
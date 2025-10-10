Portfólio Pessoal - Pedro Rodrigues
Este é o repositório do meu portfólio pessoal, uma página única (single-page) desenvolvida para apresentar minhas habilidades, experiência profissional e projetos. O site foi criado com foco em um design limpo, responsivo e com funcionalidades interativas para proporcionar uma ótima experiência ao visitante.

🔗 Acesse a versão ao vivo:  https://pedrorzd.github.io/portifolioJS/

✨ Funcionalidades Principais
Alternador de Tema: O site possui um modo Claro e um modo Escuro, permitindo que o usuário escolha sua preferência visual. A escolha é salva no navegador (localStorage), então o tema selecionado persiste em visitas futuras.

Design Responsivo: A interface se adapta perfeitamente a diferentes tamanhos de tela, garantindo uma boa usabilidade em desktops, tablets e smartphones.

Formulário de Contato Funcional: Um formulário de contato integrado com a API do EmailJS, que envia as mensagens diretamente para o meu e-mail sem a necessidade de um backend próprio.

Interface Moderna: Utilização de efeitos visuais como backdrop-filter (efeito de vidro fosco) e sombras (box-shadow) para criar uma hierarquia visual e uma estética agradável.

Navegação Single-Page: Links de navegação que levam o usuário suavemente para as seções correspondentes na mesma página.

🛠️ Tecnologias Utilizadas
O projeto foi construído utilizando as seguintes tecnologias:

HTML5: Para a estruturação semântica do conteúdo.

CSS3: Para a estilização, utilizando recursos modernos como:

Flexbox para o layout.

Variáveis CSS (Custom Properties) para facilitar a troca de temas.

Media Queries para a responsividade.

JavaScript (ES6+): Para a interatividade da página, incluindo:

Manipulação do DOM para a troca de tema.

Uso do localStorage para persistência de dados.

Captura e envio de eventos do formulário.

EmailJS: Uma plataforma externa que permite o envio de e-mails do lado do cliente (client-side) de forma simples e segura.

📂 Estrutura do Projeto
⚙️ Configuração do Formulário (EmailJS)
Para que o formulário de contato funcione em sua própria versão deste projeto, é necessário configurar o EmailJS. O código já está pronto, mas você precisa criar sua conta e substituir as chaves.

Acesse o site do  e crie uma conta gratuita.

Adicione um novo serviço de e-mail (ex: Gmail).

Crie um novo template de e-mail.

No arquivo emailJs.js, substitua as seguintes informações pelas suas:

publicKey: Sua Public Key, encontrada nas configurações da sua conta.

service_pd26d5h: O ID do serviço de e-mail que você adicionou.

template_1rvdc3i: O ID do template de e-mail que você criou.

✒️ Autor
Pedro Rodrigues

GitHub: 

📄 Licença
Este projeto está sob a licença MIT.

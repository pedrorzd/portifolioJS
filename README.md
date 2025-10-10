# 💼 Portfólio Pessoal — Pedro Rodrigues

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7E01D?style=for-the-badge&logo=javascript&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

Bem-vindo(a) ao repositório do meu portfólio pessoal! Este é um projeto **single-page** criado para apresentar minhas habilidades, projetos e experiência profissional de uma forma moderna e interativa.

O site foi desenvolvido com foco em um design limpo, responsivo e em uma experiência de usuário agradável.

🔗 **Acesse a versão ao vivo:** [pedrorzd.github.io/portifolioJS/](https://pedrorzd.github.io/portifolioJS/)

---

## ✨ Funcionalidades Principais

-   🌗 **Alternador de Tema:** Permite ao usuário escolher entre o **modo claro** e o **modo escuro**. A preferência é salva no `localStorage` do navegador, mantendo a escolha em visitas futuras.
-   📱 **Design Totalmente Responsivo:** O layout se adapta perfeitamente a diferentes tamanhos de tela, como desktops, tablets e smartphones.
-   📬 **Formulário de Contato Funcional:** Integrado com o **EmailJS**, permite que os visitantes enviem mensagens diretamente para o seu e-mail, sem a necessidade de um backend.
-   🧭 **Navegação Suave:** Implementação de uma navegação single-page com rolagem animada, que guia o usuário pelas seções do site de forma fluida.
-   🎨 **Interface Moderna:** Utilização de efeitos visuais sutis como `box-shadow` e `backdrop-filter` para criar uma estética elegante e profissional.

---

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído utilizando tecnologias web fundamentais:

| Tecnologia        | Função                                                                                    |
| ----------------- | ----------------------------------------------------------------------------------------- |
| **HTML5** | Estruturação semântica do conteúdo.                                                       |
| **CSS3** | Estilização, layout com **Flexbox**, **variáveis CSS** e **media queries** para responsividade. |
| **JavaScript** | Interatividade, manipulação do DOM, e lógica do alternador de tema.                       |
| **EmailJS** | Serviço para envio de e-mails a partir do frontend, sem a necessidade de um servidor.     |

---

## 🚀 Como Executar o Projeto

Para visualizar o projeto localmente, siga estes passos simples:

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/pedrorzd/portifolioJS.git](https://github.com/pedrorzd/portifolioJS.git)
    ```

2.  **Navegue até o diretório do projeto:**
    ```bash
    cd portifolioJS
    ```

3.  **Abra o arquivo `index.html` no seu navegador de preferência.**

E pronto! O site estará funcionando na sua máquina.

---

### ⚙️ Configuração do Formulário de Contato

Para que o formulário de contato funcione na sua própria versão do projeto, você precisa configurar suas credenciais do EmailJS:

1.  Crie uma conta gratuita no site do [EmailJS](https://www.emailjs.com/).
2.  Adicione um serviço de e-mail (como o Gmail).
3.  Crie um novo template de e-mail.
4.  No arquivo `emailJs.js`, substitua as chaves de exemplo pelas suas credenciais encontradas no painel do EmailJS:

    ```javascript
    // Exemplo dentro de emailJs.js
    emailjs.init({
      publicKey: "SUA_PUBLIC_KEY_AQUI",
    });
    
    // ...
    
    emailjs.send("SEU_SERVICE_ID_AQUI", "SEU_TEMPLATE_ID_AQUI", templateParams)
    ```

---

## 👨‍💻 Autor

Desenvolvido por **Pedro Rodrigues**.

-   **GitHub:** [@pedrorzd](https://github.com/pedrorzd)
-   **LinkedIn:** https://www.linkedin.com/in/pedro-rodrigs)]

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](src/LICENSE) para mais detalhes.

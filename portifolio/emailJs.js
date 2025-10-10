const form = document.querySelector('#contact-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();

    emailjs.init({
        publicKey: "8Tf60MNyarHKlT_K6",
    })

    emailjs.sendForm("service_pd26d5h", "template_1rvdc3i", form)
        .then((response)=> alert("Mensagem enviada com sucesso!"))
        .catch((error) => {
            console.log(error);
            alert("Erro ao enviar a mensagem! Tente novamente em breve!")
        } )
})
console.log("Site carregado!");



function setActive(el) {
    document.querySelectorAll('.sidebar-item')
        .forEach(item => item.classList.remove('active'));

    el.classList.add('active');
}

document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.init({
        publicKey: "GwlZg3HgUl6NrIW7j",
    });

    emailjs.sendForm("service_52jfi6p", "template_r4ot36v", this)
        .then(() => alert("Mensagem enviada!"))
        .catch(() => alert("Erro ao enviar :("));
});



function confirmarPresenca() {
    const numero = "5538988593451"; // coloque o número com DDD (ex: 5599999999999)
    const mensagem = encodeURIComponent("Olá! Confirmo minha presença na festa !!!");
    const url = `https://wa.me/${numero}?text=${mensagem}`;

    window.open(url, '_blank');
  }

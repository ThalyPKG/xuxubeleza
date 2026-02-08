// DATA DE INÍCIO DO RELACIONAMENTO
// FORMATO: ano, mês-1, dia, hora, minuto, segundo
const inicio = new Date(2024, 7, 15, 20, 0, 0);

function atualizarTimer() {
    const agora = new Date();
    let diff = Math.floor((agora - inicio) / 1000);

    const dias = Math.floor(diff / 86400);
    diff %= 86400;
    const horas = Math.floor(diff / 3600);
    diff %= 3600;
    const minutos = Math.floor(diff / 60);
    const segundos = diff % 60;

    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;
    document.getElementById("segundos").textContent = segundos;
}

setInterval(atualizarTimer, 1000);
atualizarTimer();

const DURACAO_MAXIMA_HORAS = 3; 
const PERIODO_GRACA_MINUTOS = 30;

let database = {
    salas: [
        { id: 'SALA01', nome: 'Sala Zeus', capacidade: 10, temProjetor: true },
        { id: 'SALA02', nome: 'Sala Hera', capacidade: 4, temProjetor: false },
        { id: 'SALA03', nome: 'Sala Ares', capacidade: 20, temProjetor: true }
    ],
    reservas: [
        { 
            id: 'RES001', 
            idSala: 'SALA01', 
            horaInicio: new Date('2025-10-28T13:00:00Z'), 
            horaFim: new Date('2025-10-28T14:30:00Z'), 
            participantes: 5,
            usuario: 'alice@empresa.com'
        }
    ]
};

function obterSalaPorId(idSala) {
    return database.salas.find(s => s.id === idSala);
}

/**
 * Valida e agenda uma nova reserva.
 * @param {string} idSala - ID da Sala.
 * @param {string} inicioISO - Data/Hora de Início (formato ISO).
 * @param {string} fimISO - Data/Hora de Fim (formato ISO).
 * @param {number} participantes - Número de participantes.
 * @param {boolean} requerProjetor - Se o usuário precisa de projetor.
 * @returns {Object} { idReserva: string, erro: string }
 */
function criarReserva(idSala, inicioISO, fimISO, participantes, requerProjetor) {
    const sala = obterSalaPorId(idSala);
    const horaInicio = new Date(inicioISO);
    const horaFim = new Date(fimISO);
    
    if (!sala) {
        return { erro: 'Sala não encontrada.' };
    }
    if (horaInicio >= horaFim) {
        return { erro: 'A hora de início deve ser anterior à hora de fim.' };
    }

    if (participantes > sala.capacidade) {
        return { erro: `Capacidade excedida. Máximo: ${sala.capacidade} participantes.` };
    }
    if (sala.temProjetor === false && requerProjetor === true) { 
        return { erro: 'Sala selecionada não possui projetor. Tente outra.' };
    }

    const duracaoMs = horaFim.getTime() - horaInicio.getTime();
    const duracaoHoras = duracaoMs / (1000 * 60 * 60);

    if (duracaoHoras >= DURACAO_MAXIMA_HORAS) { 
        return { erro: `Duração máxima de ${DURACAO_MAXIMA_HORAS} horas excedida.` };
    }

    const conflitoEncontrado = database.reservas.some(reservaExistente => {
        const fimExistenteComGraca = reservaExistente.horaFim; 
        const mesmaSala = reservaExistente.idSala === idSala;
        const haConflito = horaInicio < fimExistenteComGraca && horaFim > reservaExistente.horaInicio;
        
        return mesmaSala && haConflito;
    });

    if (conflitoEncontrado) {
        return { erro: 'CONFLITO_HORARIO' };
    }

    const idReserva = `RES-${Date.now()}`;
    const novaReserva = { 
        id: idReserva, 
        idSala, 
        horaInicio, 
        horaFim, 
        participantes, 
        usuario: 'teste@empresa.com'
    };
    database.reservas.push(novaReserva);

    return { idReserva, erro: null };
}

module.exports = {
    criarReserva,
    obterSalaPorId,
    obterSalas: () => database.salas,
    obterReservas: () => database.reservas,
    obterEstadoInicial: () => JSON.parse(JSON.stringify(database)),
    resetarBancoDados: (estadoInicial) => { database = estadoInicial; }
};
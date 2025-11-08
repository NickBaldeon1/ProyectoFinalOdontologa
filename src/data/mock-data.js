// mock-data.js
export const patients = [
    {
        id: 1,
        name:"María Lopez",
        treatment: "Limpieza Dental",
        date: "2025-10-11",
        status: "Completado"
    },
    {
        id: 2,
        name:"Juan Huamán",
        treatment: "Ortodoncia",
        date: "2025-10-12",
        status: "Pendiente"
    }
];

export const appointments = [
    {
        id: 101,
        patienteId: 1,
        time: "09:00 am",
        date: "2025-10-11",
        type: "Revisión"
    },
    {
        id: 101,
        patienteId: 2,
        time: "11:00 am",
        date: "2025-10-12",
        type: "Ajuste de brackets"
    }
];
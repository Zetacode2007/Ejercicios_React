import { Perfil_Estudiante } from "./Perfil_Estudiante";

export const Datos_Estudiante = () => {
    const estudiante = {
        nombre: "Jose ",
        apellido: "Zeta",
        edad: 20,
        carrera: "Ingeniería en Sistemas",
        carnet: "123456"
    };

    return (
        <Perfil_Estudiante
            nombre={estudiante.nombre}
            apellido={estudiante.apellido}
            edad={estudiante.edad}
            carrera={estudiante.carrera}
            carnet={estudiante.carnet}
        />
    );
};
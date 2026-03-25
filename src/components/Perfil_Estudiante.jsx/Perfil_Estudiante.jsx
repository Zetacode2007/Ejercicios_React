

export const Perfil_Estudiante = (props) => {
   
    return (
        <>
        <table>
          <thead>
              <h2>Perfil del estudiente: </h2>
          </thead>
          <tbody>
              <tr>
                    <td headers="Nombre">Nombre: {props.nombre}</td>
              </tr>
              <tr>
                  <td headers="Apellido">Apellido: {props.apellido}</td>
              </tr>
              <tr>
                  <td headers="Edad">Edad: {props.edad}</td>
              </tr>
 
              <tr>
                  <td headers="Carrera">Carrera: {props.carrera}</td>
              </tr>
               
              <tr>
                  <td headers="Carnet">Carnet: {props.carnet}</td>
              </tr>
          </tbody>
        </table>
      </>
  )
}
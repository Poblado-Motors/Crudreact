import { useEffect, useState } from "react";

function Tabla() {

    const [usuarios, setUsuarios] = useState([]);
    const [id_vehiculo, setId_vehiculo] = useState("");
    const [vehiculo, setVehiculo] = useState("");
    const [modelo, setModelo] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [precio, setPrecio] = useState("");

    useEffect(() => {

        listarUsuarios();

    }, []);

    const listarUsuarios = async () => {

        const respuesta = await fetch("http://localhost/phpReact/listar.php");

        const datos = await respuesta.json();

        setUsuarios(datos);

    };

     const eliminar = async (id_vehiculo) => {

        const confirmar = window.confirm("¿Desea eliminar este usuario?");

        if (!confirmar) return;

        const respuesta = await fetch("http://localhost/phpReact/eliminar.php", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                id_vehiculo: id_vehiculo
            })

        });

        const datos = await respuesta.json();

            if (datos.mensaje === "ok") {

                alert("Usuario eliminado");

                listarUsuarios();

            } else {

                alert("Error al eliminar");

            }

        };

    
        const editar = (usuario) => {

            setId_vehiculo(usuario.id_vehiculo);
            setVehiculo(usuario.vehiculo);
            setModelo(usuario.modelo);
            setDescripcion(usuario.descripcion);
            setPrecio(usuario.precio);

        };

    const actualizar = async (e) => {

        e.preventDefault();

        const respuesta = await fetch("http://localhost/phpReact/editar.php", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                id_vehiculo,
                vehiculo,
                modelo,
                descripcion,
                precio
            })

        });

        const datos = await respuesta.json();

        if (datos.mensaje === "ok") {

            alert("Usuario actualizado");

            listarUsuarios();

            setId_vehiculo("");
            setVehiculo("");
            setModelo("");
            setDescripcion("");
            setPrecio("");

        }

    };


    return (

        <div className="container mt-5">

            <h2>Lista de vehículos</h2>

            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Vehiculo</th>
                        <th>Modelo</th>
                        <th>Descripción</th>
                        <th>precio</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        usuarios.map((usuario) => (
                            <tr key={usuario.id_vehiculo}>
                                <td>{usuario.id_vehiculo}</td>
                                <td>{usuario.vehiculo}</td>
                                <td>{usuario.modelo}</td>
                                <td>{usuario.descripcion}</td>
                                <td>{usuario.precio}</td>
                                <td>
                                    <a className="btn btn-warning" data-bs-toggle="modal" data-bs-target="#modalEditar" onClick={() => editar(usuario)}>Editar</a>
                                    <a className="btn btn-danger" onClick={() => eliminar(usuario.id_vehiculo)}>Eliminar</a>    
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
            
        <div
    className="modal fade"
    id="modalEditar"
    tabIndex="-1"
>

<div className="modal-dialog">

<div className="modal-content">

<div className="modal-header">

<h5>Editar Usuario</h5>

<button
type="button"
className="btn-close"
data-bs-dismiss="modal">
</button>

</div>

<div className="modal-body">

<div className="mb-3 text-start">

<label>Vehiculo</label>

<input

className="form-control"

value={vehiculo}

onChange={(e)=>setVehiculo(e.target.value)}

/>

</div>

<div className="mb-3 text-start">

<label>Modelo</label>

<input

className="form-control"

value={modelo}

onChange={(e)=>setModelo(e.target.value)}

/>

</div>

<div className="mb-3 text-start">

<label>Descripcion</label>

<input

className="form-control"

value={descripcion}

onChange={(e)=>setDescripcion(e.target.value)}

/>

</div>

<div className="mb-3 text-start">

<label>Precio</label>

<input

className="form-control"

value={precio}

onChange={(e)=>setPrecio(e.target.value)}

/>

</div>

</div>

<div className="modal-footer">

<button
className="btn btn-secondary"
data-bs-dismiss="modal">

Cerrar

</button>

<button
className="btn btn-primary"
onClick={actualizar}>

Actualizar

</button>

</div>

</div>

</div>

</div>



        </div>

    );

}

export default Tabla;
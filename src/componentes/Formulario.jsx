import { useState } from "react";

function Formulario() {

    const [vehiculo, setVehiculo] = useState("");
    const [modelo, setModelo] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [precio, setPrecio] = useState("");

    const guardar = async (e) => {

        e.preventDefault();

        const respuesta = await fetch("http://localhost/phpReact/guardar.php", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                vehiculo,
                modelo,
                descripcion,
                precio

            })

        });

        const datos = await respuesta.json();

        if(datos.mensaje==="ok"){

            alert("Registro guardado");

            setVehiculo("");
            setModelo("");
            setDescripcion("");
            setPrecio("");

        }else{

            alert(datos.mensaje);

        }

    };
    

    return (
        <div className="container mt-5 d-flex justify-content-center">
            <div className="col-md-5">
                <h2 className="text-dark">Registro de de vehiculo</h2>

                <p>Registra tu vehiculo con nosotros</p>
                <h1></h1>

                <form onSubmit={guardar}>

                    <div className="mb-3 text-start">
                        <label className="form-label">
                            Vehículo
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            value={vehiculo}
                            onChange={(e) => setVehiculo(e.target.value)}
                        />
                    </div>

                    <div className="mb-3 text-start">
                        <label className="form-label">
                            Modelo
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            value={modelo}
                            onChange={(e) => setModelo(e.target.value)}
                        />
                    </div>

                    <div className="mb-3 text-start">
                        <label className="form-label">
                            Descripción
                        </label>

                        <input
                            type="text"
                            className="form-control"
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                        />
                    </div>

                    <div className="mb-3 text-start">
                        <label className="form-label">
                            Precio
                        </label>

                        <input
                            type="number"
                            className="form-control"
                            value={precio}
                            onChange={(e) => setPrecio(e.target.value)}
                        />
                    </div>

                    <button className="btn btn-primary">
                        Guardar
                    </button>

                </form>
            </div>

        </div>
    );
}

export default Formulario;
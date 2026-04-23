import { useState } from "react";

export default function Formulario() {

    const [datos, setDatos] = useState({
        nombre: "",
        email: "",
        carrera: ""
    });

    const [enviado, setEnviado] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;

        setDatos({...datos,[name]: value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        setEnviado(true);
        setDatos({
            nombre: "",
            email: "",
            carrera: ""
        });
    }

    return (
        <div>
             <center><h2>Formulario de Registro</h2></center>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="nombre"
                    placeholder="Nombre"
                    value={datos.nombre}
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={datos.email}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="carrera"
                    placeholder="Carrera"
                    value={datos.carrera}
                    onChange={handleChange}
                />

                <button type="submit">Registrar</button>
            </form>
            <center><h3>Vista previa</h3></center>
            <div>
                <p>Nombre: {datos.nombre}</p>
                <p>Email: {datos.email}</p>
                <p>Carrera: {datos.carrera}</p>
            </div>

            {enviado && <p>✅ Registro exitoso</p>}
        </div>
    );
}
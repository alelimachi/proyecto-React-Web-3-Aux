import { useState } from "react";

export default function TodoList() {

    const [tarea, setTarea] = useState("");
    const [lista, setLista] = useState([]);

    function agregarTarea() {
        if (tarea === "") return;

        const nueva = {
            texto: tarea,
            completado: false
        };

        setLista([...lista, nueva]);
        setTarea("");
    }

    function eliminar(index) {
        const nuevaLista = lista.filter((item, i) => i !== index);
        setLista(nuevaLista);
    }

    function toggle(index) {
        const nuevaLista = lista.map((item, i) => {
            if (i === index) {
                return { ...item, completado: !item.completado };
            }
            return item;
        });

        setLista(nuevaLista);
    }

    const pendientes = lista.filter(t => !t.completado).length;

    return (
        <div>
            <center><h2>Lista de Tareas</h2></center>

            <input
                type="text"
                value={tarea}
                onChange={(e) => setTarea(e.target.value)}
                placeholder="Nueva tarea"
            />

            <button onClick={agregarTarea}>Agregar</button>

            <ul>
                {lista.map((item, index) => (
                    <li key={index}>
                        <span
                            onClick={() => toggle(index)}
                            style={{
                                textDecoration: item.completado ? "line-through" : "none",
                                cursor: "pointer"
                            }}
                        >
                            {item.texto}
                        </span>

                        <button onClick={() => eliminar(index)}>❌</button>
                    </li>
                ))}
            </ul>

            <p>Pendientes: {pendientes}</p>
        </div>
    );
}
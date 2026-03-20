let tareas =[
    {id:1, descripcion:"Ordenar la pieza", realizada:false},
    {id:2, descripcion:"Lavar la ropa", realizada:true},
    {id:3, descripcion:"Pasear al perro", realizada:false}
]

const listaTareas= document.getElementById("listaTareas")

const renderTareas =()=>{
    const cantidadTareas =document.getElementById("totalTareas")
    cantidadTareas.innerHTML=tareas.length;

    const cantidadTareasRealizadas =document.getElementById("totalRealizadas")
    cantidadTareasRealizadas.innerHTML= tareas.filter(tarea => tarea.realizada ).length;
    let template ="";
    for (let tarea of tareas){
        template += `
    <div style="display: flex; gap: 20px; align-items: center;">
        
        <span style="width: 20px;">${tarea.id}</span>

        <span style="width: 150px;">
            ${tarea.descripcion}
        </span>

        <span style="width: 80px;">
            ${tarea.realizada ? "Realizada" : "Pendiente"}
        </span>

        <div>
            <button onclick="cambiarEstadoTarea(${tarea.id})"> ${tarea.realizada ? "Realizada" : "Pendiente"}</button>
            <button onclick="eliminarTarea(${tarea.id})">❌</button>
        </div>

    </div>
`;
    }
    listaTareas.innerHTML =template;
}

const cambiarEstadoTarea = (id)=>{
    const tareaModificar = tareas.findIndex(tarea => tarea.id == id)
    tareas[tareaModificar].realizada =!tareas[tareaModificar].realizada
    renderTareas();
}

const eliminarTarea = (id)=>{
    const indicadorTarea = tareas.findIndex(tarea => tarea.id ==id)
    tareas.splice(indicadorTarea,1)
    renderTareas();
}

renderTareas()


const agregarTarea=document.getElementById("agregarTarea")
const nuevaTarea=document.getElementById("nuevaTarea")

agregarTarea.addEventListener("click",()=>{
    let newTarea={
        id:tareas.length+1,
        descripcion:nuevaTarea.value
    }

    tareas.push(newTarea);
    renderTareas()
    
    nuevaTarea.value=""
})



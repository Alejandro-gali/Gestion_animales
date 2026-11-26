class Animal {
    constructor(nombre, especie, agresividad, habitat, reg_alimenticio) {
        this.nombre = nombre;
        this.especie = especie;
        this.agresividad = agresividad;
        this.habitat = habitat;
        this.reg_alimenticio = reg_alimenticio;
    }

    toString() {
        return `Nombre: ${this.nombre}, 
                Especie: ${this.especie}, 
                Agresividad: ${this.agresividad}, 
                Hábitat: ${this.habitat} y 
                Régimen alimenticio: ${this.reg_alimenticio}`;
    }
}

const a1 = new Animal("León", "Panthera leo", 8, "Sabana", "Carnívoro");
const a2 = new Animal("Elefante africano", "Loxodonta africana", 6, "Sabana", "Herbívoro");
const a3 = new Animal("Tigre", "Panthera tigris", 9, "Selva", "Carnívoro");
const a4 = new Animal("Oso pardo", "Ursus arctos", 8, "Bosque", "Omnívoro");
const a5 = new Animal("Lobo gris", "Canis lupus", 7, "Bosque", "Carnívoro");
const a6 = new Animal("Jirafa", "Giraffa camelopardalis", 2, "Sabana", "Herbívoro");
const a7 = new Animal("Cocodrilo del Nilo", "Crocodylus niloticus", 10, "Río", "Carnívoro");
const a8 = new Animal("Hipopótamo", "Hippopotamus amphibius", 9, "Río", "Herbívoro");
const a9 = new Animal("Pingüino emperador", "Aptenodytes forsteri", 2, "Antártida", "Carnívoro");
const a10 = new Animal("Panda gigante", "Ailuropoda melanoleuca", 3, "Bosque de bambú", "Herbívoro");
const a11 = new Animal("Delfín mular", "Tursiops truncatus", 2, "Océano", "Carnívoro");
const a12 = new Animal("Gorila de montaña", "Gorilla beringei", 5, "Selva", "Herbívoro");
const a13 = new Animal("Águila real", "Aquila chrysaetos", 7, "Montaña", "Carnívoro");
const a14 = new Animal("Koala", "Phascolarctos cinereus", 1, "Eucaliptal", "Herbívoro");
const a15 = new Animal("Canguro rojo", "Osphranter rufus", 4, "Desierto", "Herbívoro");
const a16 = new Animal("Tiburón blanco", "Carcharodon carcharias", 9, "Océano", "Carnívoro");
const a17 = new Animal("Camello", "Camelus dromedarius", 3, "Desierto", "Herbívoro");
const a18 = new Animal("Lince ibérico", "Lynx pardinus", 5, "Monte mediterráneo", "Carnívoro");
const a19 = new Animal("Jabalí", "Sus scrofa", 6, "Bosque", "Omnívoro");
const a20 = new Animal("Rinoceronte blanco", "Ceratotherium simum", 7, "Sabana", "Herbívoro");

const animales = [a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15, a16, a17, a18, a19, a20];

const cuerpo = document.getElementById("cuerpo");

/* 
Función inicializar tabla para ir recorriendo uno a uno con un forEach
todos los objetos del array e ir introduciendolos en las tr y un 
segundo forEach para recorrer los datos de los objetos e ir introduciendolos 
en las td.
*/
function inicializar_tabla(arr_animales) {

    arr_animales.forEach(animal => {
        const tr = document.createElement("tr");
        cuerpo.appendChild(tr);

        Object.values(animal).forEach(dato => {
            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);
        });
    });

}
inicializar_tabla(animales);

/*
Función para vaciar la tabla
*/
function vaciar_tabla() {
    cuerpo.textContent = "";
}

/*
Filtrar por nombre: Al pulsar el botón filtrar nos solicitará por
prompt() un nombre y nos modificará la tabla mostrando los
resultados correctos.
*/
function filtrar_nombre() {
    const nombre = window.prompt("Introduzca el animal que busca: ");

    if (nombre) {
        vaciar_tabla();
        inicializar_tabla(animales.filter(animal => animal.nombre.toUpperCase().includes(nombre.trim().toUpperCase())));
    }
}

/*
Limpiar el filtro: Un botón para restablecer la tabla original.
*/
function limpiar_filtro() {
    vaciar_tabla();
    inicializar_tabla(animales);
}

/*
Mostrar el máximo y el mínimo ante un criterio específico del
listado de objetos que sea del tipo numérico (cantidad, precio,
año, o cualquiera que hayas elegido)
*/
function max_min() {
    const mas_agresivo = animales.reduce((max, animal) =>
        animal.agresividad > max.agresividad ? animal : max);

    const menos_agresivo = animales.reduce((min, animal) =>
        animal.agresividad < min.agresividad ? animal : min);

    const agresivos = [mas_agresivo, menos_agresivo];

    vaciar_tabla();
    inicializar_tabla(agresivos);
}

/*
Añadir un nuevo elemento. Nos solicitará todos y cada uno de
los campos necesarios y lo añadirá automáticamente a la tabla
*/
function anyadir_animal() {
    const nombre = window.prompt("Introduzca el nombre del animal: ");
    const especie = window.prompt("Introduzca su especie:");
    const agresividad = parseInt(window.prompt("Introduzca su índice de agresividad: "));
    const habitat = window.prompt("Introduzca su hábitat");
    const reg_alimenticio = window.prompt("Introduzca su régimen alimenticio: ");
    /*Ejemplo: Leopardo de las nieves, Panthera uncia, 6, Montaña, Carnívoro*/

    if(nombre && especie && agresividad && habitat && reg_alimenticio) {
        const animal = new Animal(nombre, especie, agresividad, habitat, reg_alimenticio);

        const nueva_lista = animales.push(animal);
        vaciar_tabla();
        inicializar_tabla(nueva_lista);
    }
}
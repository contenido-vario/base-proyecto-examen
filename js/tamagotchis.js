//Datos de los diferentes tamagotchis
const IMAGENES = './img/';

const tamagotchis = [
    new Tamagotchi(
        'Tayo tayo',
        'Un tamagotchi medio japonés',
        'tayotayo.jpg',
        Math.ceil(Math.random * 10), // revisar galletitas
        Math.ceil(Math.random * 10),
        Math.ceil(Math.random * 10),
        Math.ceil(Math.random * 10),
        [
            new Accion('duchar', 'tayoducha.jpg'),
            new Accion('jugar',  'tayojuega.jpg'),
        ]
    ),
    new Tamagotchi('Minomi',
        'Un leoncito coreano',
        'minomi.png',
        Math.ceil(Math.random * 10), // revisar galletitas
        Math.ceil(Math.random * 10),
        Math.ceil(Math.random * 10),
        Math.ceil(Math.random * 10),
        [
            new Accion('duchar', 'minomiducha.jpg'),
            new Accion('jugar',  'minomijuega.jpg'),
            new Accion('muere',  'minomimuere.jpg'),
        ]
    ),    

]

console.table(tamagotchis);
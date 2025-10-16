const contacts = [
    {
        id: 1,
        name: 'Messi',
        last_time_connected: 'En linea',
        is_connected: true,
        profile_img: '/messi.jpg',
        messages: [
            {
                id: 1,
                author: 'YO',
                content: 'Guau',
            },
            {
                id: 2,
                author: 'Messi',
                content: 'Que ladras bobo',
            }
        ]
    },

    {
        id: 2,
        name: 'Pepe',
        last_time_connected: 'Ultima vez ayer',
        is_connected: false,
        profile_img: '/pepe.jpg',
        messages: [
            {
                id: 1,
                author: 'Pepe',
                content: 'Hola Fatiga',
            },
            {
                id: 2,
                author: 'YO',
                content: '???',
            },
            {
                id: 3,
                author: 'Pepe',
                content: 'Soy pepe, pepe argento, no pipo, pepe',
            }
        ]
    }
];

export default contacts;
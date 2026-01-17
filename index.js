class User {
    constructor(user, password){
        this.user = user
        this.password = password 
    }
}

const userDatabase = [
    {
        username: 'Andres',
        password: '123'
    },
    {
        username: 'caro',
        password: '456'
    },
    {
        username: 'Mariana',
        password: '789'
    },
]

const usersTimeline = [
    {
        username: 'Estefany',
        timeline: 'Id like JS'
    },
    {
        username: 'caro',
        timeline: 'Bebebloper is the best'
    },
    {
        username: 'Mariana',
        timeline: 'I like more coffee than tea'
    },
    {
        username: 'Andres',
        timeline: 'I today dont work'
    },
]

let user = prompt('Ingresa tu useername')
let pass = prompt('Ingresa tu useername')

function userExists(user, pass) {
    for (let i = 0; i < userDatabase.length; i++) {
        if ( userDatabase[i].username === user &&  userDatabase[i].password === pass ) {
            return true
            
        } 
        
    }
    return false
}

function singIn(user, pass) {
    if (userExists(user, pass) ) {
        console.log('welcome');
        const indice = usersTimeline.findIndex((u) => u.username === user)
        console.log(usersTimeline[indice].timeline);
       
    } else {
        alert('Error')
    }
    
}


singIn(user,pass)

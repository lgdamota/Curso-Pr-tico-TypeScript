
interface Post  {
    id: string;
    name: string;
    
}
interface Author {
    authorId: string
    authorBookCount: number;
};

interface User extends Author {
     id: string;
    name: string;
    email: string
    password: number[];
    posts?: Post[]
    sayHello: () => string
}

const user: User = {
    id: "1",
    name: "Luan",
    email: "l@l.com",
    password: [1, 2, 3, 4, 5, 6],
    sayHello: function () {
        return "Hello!";
    },
    authorBookCount: 10,
    authorId: "1",

};

const sum = async (a: number, b: number): Promise<number> => {
    return a + b;
};

//Union Types 
type UserAuthor = User & Author;

//Intersection Types
type UserOrAuthor = User | Author;

 
  //  type UserAuthor = UserAuthor = {}

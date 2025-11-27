
type Post = {
    id: string;
    name: string;
    
}
type Author = {
    authorId: string
    authorBookCount: number;
};

type User = {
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

};

const sum = async (a: number, b: number): Promise<number> => {
    return a + b;
};

type UserAuthor = User & Author;
type UserOrAuthor = User | Author;

 
  //  type UserAuthor = UserAuthor = {}

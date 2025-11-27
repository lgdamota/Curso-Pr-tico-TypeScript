const returnFirstElementFromArray = <T>  (array: T[]): T => {
    return array[0];
};

const firstElement = returnFirstElementFromArray<number>([1, 2, 3]);
const firstElementString = returnFirstElementFromArray<string>(["1", "2", "3"]);
const firstElementBoolean = returnFirstElementFromArray<boolean>([true, false, true]);

interface HttpResponse<T,> {
    statusCode: 200|400|500;
    body: T;
    getBody?(): Promise<T>;
}

const returnHttpNumberResponse = (): HttpResponse<number> => {
    return {
      statusCode: 200,
        body: 1,
    };

};

const returnHttpStringResponse = (): HttpResponse<string> => {
  return {
    statusCode: 200,
    body: "Hello, world!",
  };
};

type User = {
    id: string;
    name: string;
    email: string;
    password: number[]
}

type Product = {
    id: string;
    name: string;
    price: number;
};

const returnHttpUserResponse = (): HttpResponse<User> => {
  return {
    statusCode: 200,
    body: {
      id: "1",
      name: "Luan",
      email: "l@l.com",
      password: [1, 2, 3, 4, 5, 6],
    },
  };
};

const returnProductHttpResponse = (): HttpResponse<Product> => {
  return {
    statusCode: 200,
    body: {
      id: "1",
      name: "Luan",
      price: 100,
    },
  };
};

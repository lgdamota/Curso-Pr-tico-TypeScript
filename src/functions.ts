type SumFunction = (a: number, b: number) => number;
type PrintFunction = (message: string) => void;
//const sum = async (a: number, b: number): Promise<number> => {
   // return a + b;
//};

const sum: SumFunction = (a, b) => {
    return a + b;
};

const print = (message: string): void => {
    console.log(message);
};



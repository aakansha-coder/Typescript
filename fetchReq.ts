interface Todo {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

export const fetchData = async () => {
    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1"
        );
        if(! response.ok){
            throw new Error(`HTTP error ${response.status}`);
        }
        const data: Todo = await response.json();
        return data;
       
    } catch (error: any){
      
    }
}
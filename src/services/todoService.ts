import { fetchData } from "./api";

export const getTodos = () => fetchData("todos");

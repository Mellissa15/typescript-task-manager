import type { Task } from "../models/Task";

export class StorageService {

    private static readonly STORAGE_KEY = "tasks";


    static save(tasks: Task[]): void {
        localStorage.setItem(
            this.STORAGE_KEY,
            JSON.stringify(tasks)
        );
    }


    static load(): Task[] {

        const storedTasks = localStorage.getItem(
            this.STORAGE_KEY
        );


        if (!storedTasks) {
            return [];
        }


        return JSON.parse(storedTasks) as Task[];
    }
}
import type { Task } from "../models/Task";
import { StorageService } from "../services/StorageService";

export class TaskManager {

    private tasks: Task[];

    constructor() {
        this.tasks = StorageService.load();
    }

    getTasks(): Task[] {
        return this.tasks;
    }

    addTask(task: Task): void {
        this.tasks.push(task);
        StorageService.save(this.tasks);
    }

    deleteTask(id: number): void {
        this.tasks = this.tasks.filter(task => task.id !== id);
        StorageService.save(this.tasks);
    }

    toggleComplete(id: number): void {
        const task = this.tasks.find(task => task.id === id);

        if (task) {
            task.completed = !task.completed;
            StorageService.save(this.tasks);
        }
    }

    updateTask(updatedTask: Task): void {

        const index = this.tasks.findIndex(
            task => task.id === updatedTask.id
        );

        if (index !== -1) {
            this.tasks[index] = updatedTask;
            StorageService.save(this.tasks);
        }
    }
}
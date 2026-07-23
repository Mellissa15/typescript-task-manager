import { TaskManager } from "../managers/TaskManager";
import type { Task, Priority } from "../models/Task";

export class UI {

    private manager: TaskManager;

    constructor(manager: TaskManager) {

        this.manager = manager;

    }
    render(): void {

        const app =
            document.querySelector<HTMLDivElement>("#app");


        if (!app) return;

        const tasks = this.manager.getTasks();


        app.innerHTML = `

        <h1>Task Manager</h1>


        <form id="taskForm">
            <input
                id="title"
                type="text"
                placeholder="Task title"
                required
            />

            <input
                id="description"
                type="text"
                placeholder="Description"
                required
            />


            <select id="priority">

                <option value="Low">
                    Low
                </option>

                <option value="Medium">
                    Medium
                </option>

                <option value="High">
                    High
                </option>

            </select>



            <input
                id="dueDate"
                type="date"
            />


            <button type="submit">
                Add Task
            </button>


        </form>



        <input
            id="search"
            type="text"
            placeholder="Search tasks..."
        />



        <h2>
            Tasks (${tasks.length})
        </h2>



        <div id="tasks">

        ${tasks.length === 0

                ?

                `<p>No tasks available.</p>`

                :

                tasks
                    .map(task => this.createTaskCard(task))
                    .join("")

            }

        </div>


        `;


        this.addFormListener();

        this.addDeleteListeners();

        this.addCompleteListeners();

        this.addSearchListener();

    }


    private createTaskCard(task: Task): string {


        return `


        <div class="task-card">


            <h3>
                ${task.title}
            </h3>


            <p>
                ${task.description}
            </p>


            <p>
                <strong>
                Priority:
                </strong>
                ${task.priority}
            </p>



            <p>
                <strong>
                Due:
                </strong>

                ${task.dueDate || "No date"}

            </p>



            <p>
                ${task.completed
                ? "✅ Completed"
                : "⏳ Pending"
            }
            </p>



            <button
                class="complete-btn"
                data-id="${task.id}"
            >

                ${task.completed
                ? "Undo"
                : "Complete"
            }

            </button>



            <button
                class="delete-btn"
                data-id="${task.id}"
            >

                Delete

            </button>


        </div>


        `;

    }

    private addFormListener(): void {


        const form =
            document.querySelector<HTMLFormElement>(
                "#taskForm"
            );
        if (!form) return;



        form.addEventListener(
            "submit",
            event => {


                event.preventDefault();



                const priority =
                    document.querySelector<HTMLSelectElement>(
                        "#priority"
                    )!.value as Priority;



                const task: Task = {


                    id: Date.now(),


                    title:
                        document.querySelector<HTMLInputElement>(
                            "#title"
                        )!.value,



                    description:
                        document.querySelector<HTMLInputElement>(
                            "#description"
                        )!.value,



                    priority,


                    dueDate:
                        document.querySelector<HTMLInputElement>(
                            "#dueDate"
                        )!.value,



                    completed: false

                };



                this.manager.addTask(task);



                this.render();


            }
        );

    }



    private addDeleteListeners(): void {


        const buttons =
            document.querySelectorAll<HTMLButtonElement>(
                ".delete-btn"
            );

        buttons.forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        Number(button.dataset.id);

                    this.manager.deleteTask(id);

                    this.render();
                }
            );
        });
    }






    private addCompleteListeners(): void {


        const buttons =
            document.querySelectorAll<HTMLButtonElement>(
                ".complete-btn"
            );



        buttons.forEach(button => {


            button.addEventListener(
                "click",
                () => {


                    const id =
                        Number(button.dataset.id);



                    this.manager.toggleComplete(id);



                    this.render();


                }
            );


        });


    }






    private addSearchListener(): void {


        const search =
            document.querySelector<HTMLInputElement>(
                "#search"
            );



        if (!search) return;



        search.addEventListener(
            "input",
            () => {


                const value =
                    search.value.toLowerCase();



                const cards =
                    document.querySelectorAll<HTMLDivElement>(
                        ".task-card"
                    );



                cards.forEach(card => {


                    const text =
                        card.innerText.toLowerCase();



                    card.style.display =
                        text.includes(value)
                            ? "block"
                            : "none";


                });


            }
        );


    }


}
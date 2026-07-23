import "./styles/style.css";

import { TaskManager } from "./managers/TaskManager";
import { UI } from "./ui/ui";


const manager = new TaskManager();


const ui = new UI(manager);


ui.render();
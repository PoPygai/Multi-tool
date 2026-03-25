import React from 'react';
import {Task} from "@/types/types";
import ItemTask from "@/components/tasks/ItemTask";

type Props = {
    tasks: Task[];
}

const ListTask:React.FC<Props> = ({tasks}) => {
    return (
        <ul className="tasks-list">
            {tasks.map((task: Task)  =>
                <ItemTask task={task} key={task.id}/>
            )
            }
        </ul>
    );
};

export default ListTask;

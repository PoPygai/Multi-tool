import React from 'react';
import {Task} from "@/types/types";
import ListTask from "@/components/tasks/ListTask";
import "./Tasks.css"

const Tasks = async () => {

    // const tasks = await getTasks();

    const tasks : Task[] = [
        {
            id:"q",
            title:"Test 1",
            description :"bla",
            date:"2020-06-01"
        },
        {
            id:"w",
            title:"Test 2",
            description :"",
            date:"2020-06-02"
        }
    ]

    return (
        <div className="tasks wrapper">
            <h2 className="tasks-title title-topic title-topic-center">Tasks</h2>
            <ListTask tasks={tasks} />

        </div>
    );
};

export default Tasks;

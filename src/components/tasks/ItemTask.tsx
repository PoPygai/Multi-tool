"use client"

import React from 'react';
import {Task} from "@/types/types";

type Props = {
    task: Task;
}

const ItemTask:React.FC<Props> = ({task}) => {

    const handleClick = ()=>  {
        //call window
    }

    return (
        <li className="tasks-item">
            <input className="tasks-item__inp" type="radio" name="isDone" />
            <div className="task-item-main" onClick={handleClick}>
                <h4 className="tasks-item__title">{task.title}</h4>
                <p className="tasks-item__description">{task.description}</p>
            </div>
            {/*<data className="tasks-item__data">*/}
            {/*    <p>{task.date}</p>*/}
            {/*</data>*/}
            {/*<Image />*/}
            <p>+++</p>

        </li>
    );
};

export default ItemTask;

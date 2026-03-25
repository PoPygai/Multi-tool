"use client"

import React, {useEffect, useRef} from 'react';
import "@/styles/ModelWindowTask.css"
import {MAX_TASK_TITLE_LENGTH, MAX_VALUE_TEXTAREA_LENGTH} from "@/lib/constans";

type Props = {
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}


const ModelWindowTask:React.FC<Props> = ({setIsOpen}) => {
    const refModelWindow = useRef<HTMLDivElement>(null);

    useEffect(() => {

        const handleClickOutside = (e: MouseEvent) => {
            if (refModelWindow.current && !refModelWindow.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("click", handleClickOutside);

        return () => document.removeEventListener("click", handleClickOutside);
    }, []);


    return (
        <div ref={refModelWindow}
             onClick={(e) => e.stopPropagation()}
             className="model-window">
            <form action="#" className="model-window-form">
               <div className="form-header">
                   <input className="model-window-form__inp inp" type="text" placeholder="Title Task" name="title" maxLength={MAX_TASK_TITLE_LENGTH} />
                   <textarea className="model-window-form__textarea inp"  placeholder="Description Task" name="description" maxLength={MAX_VALUE_TEXTAREA_LENGTH} />
               </div>

                <div className="form-footer">
                    <button className="form-footer__btn btn-date" type="button">date</button>
                    {/*  ul   */}
                    <button className="form-footer__btn btn-medium" type="submit">add</button>
                    <button className="form-footer__btn btn-medium" onClick={()=>setIsOpen(false)} type="button">cancel</button>
                </div>
            </form>
        </div>
    );
};

export default ModelWindowTask;

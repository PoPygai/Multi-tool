"use client";


import React, {useState} from 'react';
import Aside from "@/components/Aside";
import ModelWindowAddTask from "@/components/ModelWindowAddTask";

const AppShell = ({ children }: { children: React.ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="app">
            <Aside setIsOpen={setIsOpen} />
            {isOpen && <ModelWindowAddTask setIsOpen={setIsOpen} />}
            <main>{children}</main>
        </div>
    );
};

export default AppShell;

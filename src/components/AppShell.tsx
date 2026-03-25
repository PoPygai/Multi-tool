"use client";


import React, {useContext, useState} from 'react';
import Aside from "@/components/Aside";
import ModelWindowTask from "@/components/ModelWindowTask";
import {ContextIsOpen} from "@/lib/providers/ProviderContext";

const AppShell = ({ children }: { children: React.ReactNode }) => {
    const {isOpen, setIsOpen} = useContext(ContextIsOpen)

    return (
        <div className="app">
            <Aside />
            {isOpen && <ModelWindowTask setIsOpen={setIsOpen} />}
            <main>{children}</main>
        </div>
    );
};

export default AppShell;

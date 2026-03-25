"use client"

import React from 'react';
import {createContext} from "react";


interface IContext {
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const initialState: IContext = {
    isOpen: false,
    setIsOpen: () => {},
};

export const ContextIsOpen = createContext(initialState)

type ProviderProps = {
    children: React.ReactNode;
}


const ProviderContext = ({children}:ProviderProps) => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <ContextIsOpen.Provider value={{isOpen, setIsOpen}}>
            {children}
        </ContextIsOpen.Provider>
    );
};

export default ProviderContext;

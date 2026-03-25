'use client'

import React, {useEffect, useRef} from 'react';
import "./Creater.css"
import {MAX_VALUE_LENGTH, MAX_VALUE_SYMBOLS, MIN_VALUE_LENGTH, MIN_VALUE_SYMBOLS} from "@/lib/constans";
import {createPassword, getInfoFromFormPassword} from "@/lib/utils";
import PasswordChecked from "@/components/PasswordChecked";

//todo work with inputs (styles)






const Creator = () => {

    const [length, setLength] = React.useState<number>(() => {
        if (typeof window === "undefined") return 8;
        const storage = localStorage.getItem("password-settings");
        if (!storage) return 8;
        const data = JSON.parse(storage);
        return data.length ?? 8;
    });

    const [numbers, setNumbers] = React.useState<boolean>(() => {
        if (typeof window === "undefined") return false;
        const storage = localStorage.getItem("password-settings");
        if (!storage) return false;
        const data = JSON.parse(storage);
        return data.numbers ?? false;
    });

    const [uppercase, setUppercase] = React.useState<boolean>(() => {
        if (typeof window === "undefined") return false;
        const storage = localStorage.getItem("password-settings");
        if (!storage) return false;
        const data = JSON.parse(storage);
        return data.uppercase ?? false;
    });

    const [symbols, setSymbols] = React.useState<number>(() => {
        if (typeof window === "undefined") return 0;
        const storage = localStorage.getItem("password-settings");
        if (!storage) return 0;
        const data = JSON.parse(storage);
        return data.symbols ?? 0;
    });

    const [password, setPassword] = React.useState<string>(() => {
        if (typeof window === "undefined") return "";
        const storage = localStorage.getItem("password-settings");
        if (!storage) return "";
        const data = JSON.parse(storage);
        return data.newPassword ?? "";
    });

    const handleCreatePassword = () => {
        try {

            const results = getInfoFromFormPassword(length, numbers, uppercase, symbols);
            const newPassword = createPassword(results);

            setPassword(newPassword);
            localStorage.setItem("password-settings", JSON.stringify({length, numbers, uppercase, symbols ,newPassword}));

        }catch (error) {
            const err = error as Error;
            alert(err.message);
        }
    }


    const  handleCopy = ()=>  {
        navigator.clipboard.writeText(password)
            .catch(err => {
                console.error("Something is wrong : ", err);
            });
    }


    return (
        <div className="wrapper creator">

            <section className="creator-section creator-menu">
                <h3 className="title-topic title-topic-center">Password Information</h3>

                <form className="creator-info__form">

                    <label className="creator-info__label">
                        Length :
                        <input
                            className="creator-info__inp"
                            type="number"
                            value={length}
                            onChange={(e) => setLength(Number(e.target.value))}
                            max={MAX_VALUE_LENGTH}
                            min={MIN_VALUE_LENGTH}
                        />
                    </label>

                    <label className="creator-info__label">
                        Numbers :
                        <input
                            className="creator-info__checkbox"
                            type="checkbox"
                            checked={numbers}
                            onChange={(e) => setNumbers(e.target.checked)}
                        />
                    </label>

                    <label className="creator-info__label">
                        Symbols :
                        <input
                            className="creator-info__inp"
                            type="number"
                            value={symbols}
                            onChange={(e) => setSymbols(Number(e.target.value))}
                            max={MAX_VALUE_SYMBOLS}
                            min={MIN_VALUE_SYMBOLS}
                        />
                    </label>

                    <label className="creator-info__label">
                        UpperCase :
                        <input
                            className="creator-info__checkbox"
                            type="checkbox"
                            checked={uppercase}
                            onChange={(e) => setUppercase(e.target.checked)}
                        />
                    </label>

                </form>
            </section>

            <section className="creator-section creator-password">
                <h3 className="title-topic title-topic-center">Password Creator</h3>

                <div className="creator-password__main">
                    <h2 className="creator-password__title">
                        {password || "Your password"}
                    </h2>

                    <div className="creator-password-btns">
                        <button
                            className="creator-password__btn btn-medium"
                            onClick={handleCreatePassword}
                            type="button"
                        >
                            Create
                        </button>

                        {password && (
                            <button
                                className="creator-password__btn btn-medium"
                                onClick={handleCopy}
                                type="button"
                            >
                                Copy
                            </button>
                        )}
                    </div>
                </div>
            </section>

            <PasswordChecked password={password} />
        </div>
    );
};

export default Creator;

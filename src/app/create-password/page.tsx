'use client'

import React, {useRef} from 'react';
import "./Creater.css"
import {MAX_VALUE_LENGTH, MAX_VALUE_SYMBOLS, MIN_VALUE_LENGTH, MIN_VALUE_SYMBOLS} from "@/lib/constans";
import {createPassword, getInfoFromFormPassword} from "@/lib/utils";

//todo work with inputs (styles)
//todo save value inputs in storages

const Creator = () => {
    const [password, setPassword] = React.useState<string>("");
    const refForm = useRef<HTMLFormElement>(null);

    const handleCreatePassword = () => {
        if(!refForm.current) return;
        try {
            const {length, numbers, uppercase, symbols} = getInfoFromFormPassword(refForm.current);

            const newPassword = createPassword(length, numbers, uppercase, symbols);

            setPassword(newPassword);
        }catch (error) {
            const err = error as Error;
            alert(err.message);
        }
    }



    return (
        <div className="wrapper creator">
            <section className="creator-section creator-menu">
                <h3 className="title-topic">Password Information</h3>
                <form ref={refForm} action="#" className="creator-info__form">
                    <label className={"creator-info__label"}>
                        Length :
                        <input className="creator-info__inp" required type="number" name="length" step="1"   max={MAX_VALUE_LENGTH} min={MIN_VALUE_LENGTH}/>
                    </label>
                    <label className={"creator-info__label"}>
                        Numbers :
                        <input className="creator-info__checkbox" type="checkbox" name="numbers" />
                    </label>
                    <label className={"creator-info__label"}>
                        Symbols :
                        <input className="creator-info__inp" type="number" name="symbols"  step={1} max={MAX_VALUE_SYMBOLS} min={MIN_VALUE_SYMBOLS} />
                    </label>
                    <label className={"creator-info__label"}>
                        UpperCase :
                        <input  className="creator-info__checkbox" type="checkbox" name="uppercase" />
                    </label>

                </form>
            </section>
            <section className="creator-section creator-password">
                <h3 className="title-topic">Password Creator</h3>
                <div className="creator-password__main">
                    <h2 className="creator-password__title" >{ password.length > 0 ? password : "Your password" } </h2>
                    <div className="creator-password-btns">
                        <button className="creator-password__btn btn" onClick={handleCreatePassword}>Create</button>
                        {/* change to img */}
                        {password.length > 0 && (
                            <button className="creator-password__btn btn ">Copy</button>
                        )
                        }
                    </div>
                </div>
            </section>
            <section className="creator-section creator-cheked">
                <h3 className="title-topic">Password Checked</h3>

            </section>
        </div>
    );
};

export default Creator;

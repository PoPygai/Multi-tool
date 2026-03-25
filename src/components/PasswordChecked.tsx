'use client'


import React from 'react';
import {assessPassword} from "@/config/checkedPassword";
import {MAX_VALUE_LENGTH} from "@/lib/constans";

type Props = {
    password: string;
}

const PasswordChecked = React.memo(( { password }:Props) => {
    const [rating, setRating] = React.useState(0);

    const handleSubmit = (e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const passwordValue = formData.get("password") as string;

        if(passwordValue.length === 0 || passwordValue.length > MAX_VALUE_LENGTH) {
            alert("Password must be at least 8 characters long");
            return;
        }
        const newRating = assessPassword(passwordValue);
        setRating(newRating);

    }


    return (
        <section className="creator-section creator-checked">

            <h3 className="title-topic title-topic-center">Password Checked</h3>

            <form className="creator-checked__form" action="#" onSubmit={handleSubmit}>
                <input className="creator-checked__inp inp" type="text" name={"password"} defaultValue={password} placeholder={"Password"} />
                <button className="creator-checked__btn btn-medium " >Check</button>
            </form>

            {rating > 0  && (
                <div className="rating">
                    <ul className="rating-list">
                        {Array.from({ length: rating }, (_, i) => (
                            <li className={`rating-item`} style={{backgroundColor : rating > 6 ?"green" : rating > 3 ? "yellow" : "red"}}
                                key={i}></li>
                        ))}
                    </ul>
                    <h4 className="rating-title">{rating}/10</h4>
                </div>
            )}

        </section>
    )

});


PasswordChecked.displayName = "PasswordChecked";
export default PasswordChecked;

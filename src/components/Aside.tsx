import React, {useContext} from 'react';
import "@/styles/Aside.css"
import {toodListBtnsAside, toolsBtnsAside} from "@/lib/constans";
import Link from "next/link";
import Image from "next/image";
import IconAddBtn from "../../public/icons/add.png"
import {ContextIsOpen} from "@/lib/providers/ProviderContext";

type Props = {
    title?: string;
    description?: string;
}


const Aside:React.FC<Props> = ({title,description}) => {
    const {setIsOpen} = useContext(ContextIsOpen)

    // todo  make class for active btn
    // todo  when it call we need get where this task will (in today or tasks)
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        setIsOpen(true);
    }

    return (
        <aside className="aside">
            <nav className="aside-nav">
                <h4 className="aside-nav-todolist__title title-topic small-title">To-Do-List</h4>

                <button className="aside-nav-btn small-title"  onClick={(e)=>handleClick(e)} type="button">
                    <Image className="aside-nav-btn__img" src={IconAddBtn} alt="icon"/>
                    Add Task
                </button>

                <ul className="aside-nav-todolist list">
                    {
                        toodListBtnsAside.map((item) =>
                            <li className="aside-nav-todolist__item list-item" key={item.location}>
                                <Link
                                    className="aside-nav-todolist__link list-link"
                                    href={`/${item.location}`}
                                >
                                    <Image className="aside-nav-todolist__img list-img" width={16} height={16} src={item.img} alt="icon"/>
                                    {item.title}
                                    <p className="aside-nav-todolist__count list-count">0</p>
                                </Link>
                            </li>
                        )
                    }
                </ul>


                <section className="aside-nav-tools">
                    <h4 className="aside-nav-tools__title title-topic small-title">Tools</h4>


                    <ul className="aside-nav-tools__title list">
                        {
                            toolsBtnsAside.map((item) =>
                                <li className="aside-nav-tools__item list-item" key={item.location}>
                                    <Link
                                        className="aside-nav-tools__link list-link"
                                        href={`/${item.location}`}
                                    >
                                        <Image className="aside-nav-tools__img list-img" width={16} height={16} src={item.img} alt="icon" />
                                        {item.title}
                                        <p className="avoid"></p>
                                    </Link>
                                </li>
                            )
                        }
                    </ul>
                </section>

                <section className="aside-nav-weather">
                    <h4 className="aside-nav-weather__title title-topic small-title">Weather</h4>

                </section>

            </nav>

            <footer className="footer">
                <a className="footer-link" href="https://www.linkedin.com/in/david-rashkovskiy/" target="_blank" title="My LinkedList">
                    &copy; 2026 by David R
                </a>
            </footer>

        </aside>
    );
};

export default Aside;

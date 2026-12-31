import React, { useEffect, useMemo, useState } from 'react'
import WorkItems from './WorkItems'
import { useCvData } from '../../data/cvData'

const Works = () => {
    const { portfolio } = useCvData();
    const categories = portfolio.categories || ['all'];
    const allProjects = useMemo(() => portfolio.projects || [], [portfolio.projects]);

    const [item, setItem] = useState({ name: "all" });
    const [projects, setProjects] = useState(allProjects);
    const [active, setActive] = useState(0);

    useEffect(() => {
        if (item.name === "all") {
            setProjects(allProjects);
        } else {
            const newProjects = allProjects.filter((project) => {
                if (Array.isArray(project.category)) {
                    return project.category.some(
                        (kategori) => kategori.toLowerCase() === item.name.toLowerCase()
                    );
                } else if (typeof project.category === 'string') {
                    return project.category.toLowerCase().includes(item.name.toLowerCase());
                }
                return false;
            });
            setProjects(newProjects);
        }
    }, [item, allProjects]);

    const handleClick = (e, index) => {
        setItem({ name: e.target.textContent.toLowerCase() });
        setActive(index);
    }

    return (
        <div>
            <div className="work__filters">
                {categories.map((cat, index) => (
                    <span
                        onClick={(e) => handleClick(e, index)}
                        className={`${active === index ? "active-work" : ""} work__item`}
                        key={index}
                    >
                        {cat}
                    </span>
                ))}
            </div>

            <div className="work__container container grid">
                {projects.map((proj) => (
                    <WorkItems item={proj} key={proj.id} />
                ))}
            </div>
        </div>
    )
}

export default Works

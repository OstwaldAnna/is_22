import React from 'react'
import Logo from "./../assets/Logo.svg"

const HeaderComponent = () => {
    return (
        <div>
            <img src={Logo} alt="Logo" className="h-10" />
            <div>
                <a href="#">услуги</a>
                <a href="#">о нас</a>
                <a href="#">польза продукта</a>
                <a href="#">оборудование</a>
                <a href="#">этапы работы</a>
                <a href="#">отзывы</a>
            </div>
        </div>
    )
}

export default HeaderComponent

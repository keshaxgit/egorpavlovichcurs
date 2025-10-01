import React from 'react'
import s from '../header/header.module.scss'
const Header = () => {
  return (
    <div className={s.header}>
      <div className={s.header__box}>
        <div className={s.header__nav}>
            <div className={s.header__logo}>
                <img src="" alt="" />
                <h1 className={s.header__logoName}>Pablo</h1>
            </div>
            <div className={s.header__about}>
                <h1 className={s.header__aboutText}>Главная</h1>
                <h1 className={s.header__aboutText}>О нас</h1>
                <h1 className={s.header__aboutText}>Услуги</h1>
                <h1 className={s.header__aboutText}>Контакты</h1>
            </div>
            <div className={s.header__join}>
                <h1 className={s.header__joinText}>Войти</h1>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Header

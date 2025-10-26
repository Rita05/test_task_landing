import { useState } from 'react';
import s from './HeaderMobile.module.css';

import SearchIcon from '../../../assets/search.svg';
import CartIcon from '../../../assets/cart.svg';
import MobileLogo from '../../../assets/mobile-logo.svg';
import AuthIcon from '../../../assets/auth.svg';
import BurgerMenuIcon from '../../../assets/burger-menu.svg';
import clsx from 'clsx';

export const HeaderMobile = () => {

	const [isOpen, setOpen] = useState(false);

	return (
		<div className={s['header-mobile-content-wrapper']}>
			<div className={s['header-mobile-content']}>
				<img src={SearchIcon} alt="Search Icon" />
				<img src={CartIcon} alt="Cart Icon" />
				<img src={MobileLogo} alt="Mobile Logo" />
				<img src={AuthIcon} alt="Auth Icon" />
				<img src={BurgerMenuIcon} alt="BurgerMenu Icon" onClick={() => setOpen(!isOpen)} />
			</div>
			<nav className={clsx(
				s['header-mobile-nav'],
				isOpen && s['header-mobile-nav-open']
			)}>
				<ul className={s['header-mobile-nav-ul']}>
					<li>
						<a href="#career-guidance">Профориентация</a>
					</li>
					<li>
						<a href="#vacancy">Выбрать вакансию</a>
					</li>
					<li>
						<a href="#career">Карьера в ГЭНДАЛЬФ</a>
					</li>
					<li>
						<a href="#internship">Стажерство</a>
					</li>
					<li>
						<a href="#reviews">Отзывы</a>
					</li>
				</ul>
			</nav></div>

	)
}
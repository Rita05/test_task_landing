import s from './Header.module.css';
import headerLogo from '../../assets/Group 156.svg';
import { Button } from '../../shared/ui/Button/Button';
import { HeaderMobile } from './components/HeaderMobile';

export const Header = () => {
	return (
		<header className={s.headerContainer}>
			<div className={s.headerContent}>
				<img src={headerLogo} className={s.iconStyle} />
				<ul className={s.headerLinks}>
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
				<Button
					className={s.buttonStyle}
					onClick={() => { }}
				>
					{'Запись на собеседование'}
				</Button>
			</div>
			<HeaderMobile />
		</header>
	)
}


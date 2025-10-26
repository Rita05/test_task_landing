import s from './AboutSection.module.css';

import { Button } from '../../../shared/ui/Button/Button';
import AboutImage from '../../../assets/about.png';
import YellowPolygon from '../../../assets/Polygon-yellow.svg';
import BluePolygon from '../../../assets/Polygon-blue.svg';
import GreenPolygon from '../../../assets/Polygon-green.svg';

export const AboutSection = () => {
	return (
		<section className={s['about-section']}>
			<div className={s['about-container']}>
				<div className={s['about-content']}>
					<h2 className={s['about-title']}>О том, чем мы занимаемся</h2>
					<article className={s['about-description']}>
						<p>ГЭНДАЛЬФ – один из крупнейших игроков на рынке информационных технологий, занимающий 4 место среди 7000 партнеров фирмы «1С».
							У нас есть представительства в 15 городах России, а нашими услугами пользуются 23 000 организаций-клиентов, в числе которых «Базэл Аэро», «Ростсельмаш», UTG. Аэропорт Кольцово и многие другие.
						</p>
						<p> Мы тщательно подходим к выбору сотрудников, которые становятся частью команды профессионалов.</p>
						<p> У нас работают специалисты разных областей: программисты, маркетологи, менеджеры, копирайтеры, методисты и другие, чей карьерный рост не ограничен привычными рамками.</p>
					</article>
					<div className={s['buttons-group']}>
						<Button
							onClick={() => { }}>
							{'Узнать больше'}
						</Button>
						<Button
							onClick={() => { }}>
							{'Записаться на собеседование'}
						</Button>
					</div>
				</div>
				<div className={s['about-image-container']}>
					<div>
						<img
							src={AboutImage}
							alt={"About section Image"}
							className={s['about-image']}
						/>
					</div>
					<img
						src={YellowPolygon}
						alt={"yellow polygon"}
						className={s['yellow-polygon']}
					/>
					<img
						src={BluePolygon}
						alt={"blue polygon"}
						className={s['blue-polygon']}
					/>
					<img
						src={GreenPolygon}
						alt={"green polygon"}
						className={s['green-polygon']}
					/>
				</div>
			</div>
		</section >
	)
}


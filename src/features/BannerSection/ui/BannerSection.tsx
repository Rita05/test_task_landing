import { Button } from '../../../shared/ui/Button/Button';
import s from './BannerSection.module.css';

export const BannerSection = () => {
	return (
		<section className={s['banner-section']}>
			<div className={s['banner-сontent']}>
				<h1 className={s['banner-title']}>
					Добро пожаловать<br />в ГЭНДАЛЬФ!
				</h1>
				<p className={s['banner-description']}>
					Мы готовы поделиться секретом, почему любим компанию,<br />
					в которой работаем. Если тебе будут близки наши ценности и идеи,<br />
					то смело записывайся на собеседование!
				</p>
				<div className={s['buttons-group']}>
					<Button
						onClick={() => { }}>
						{'Почему мы'}
					</Button>
					<Button
						onClick={() => { }}>
						{'Записаться на собеседование'}
					</Button>
				</div>
			</div>
		</section >
	)
}
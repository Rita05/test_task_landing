import s from './ApplicationsSection.module.css';

import { Button } from '../../../shared/ui/Button/Button';

export const ApplicationsSection = () => {
	return (
		<section className={s['applictions-section']}>
			<div className={s['applications-container']}>
				<h2 className={s['applications-title']}>Ты студент и хочешь устроиться <br />на практику?</h2>
				<Button
					onClick={() => { }}
					className={s['applications-button']}
				>
					{'Оставить заявку'}
				</Button>
			</div>
		</section >
	)
}

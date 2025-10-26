import s from './LivePostsSection.module.css';

import EconomiseImage from '../../../assets/post-economise.png';
import ChangesImage from '../../../assets/post-changes.png';
import ProgrammerImage from '../../../assets/post-programmer.png';
import TaxImage from '../../../assets/post-tax.png';

import { LivePostsSwiper } from './components/LivePostsSwiper';

const data = [
	{
		id: 1,
		image: EconomiseImage,
		title: 'Экономим на бумаге и угадываем фильмы: дайджест видео марта 2022 года',
		alt: 'Economise Iamge'
	},
	{
		id: 2,
		image: ChangesImage,
		title: 'Изменения 2022 года',
		alt: 'Changes Iamge'
	},
	{
		id: 3,
		image: ProgrammerImage,
		title: 'Почему стоит работать программистом в 2022 году',
		alt: 'Programmer Image'
	},
	{
		id: 4,
		image: TaxImage,
		title: 'Автоматизированный УСН и путевые листы: дайджест новостей за март 2022. Автоматизированный УСН и путевые листы',
		alt: 'Tax Image'
	},
]
export const LivePostsSection = () => {
	return (
		<section className={s['liveposts-section']}>
			<div className={s['liveposts-container']}>
				<h2 className={s['liveposts-title']}>
					Живая лента
				</h2>
				<LivePostsSwiper
					posts={data}
				/>
			</div>
		</section>
	)
}
import s from './ValuesSection.module.css';

import CommandSlideImage from '../../../assets/slide-command.svg';
import FirstNumber from '../../../assets/first-number.svg';
import SecondNumber from '../../../assets/second-number.png';
import ThitdNumber from '../../../assets/third-number.png';
import FourthNumber from '../../../assets/fourth-number.png';
import FifthNumber from '../../../assets/fifth-number.png';
import PersistentSlideImage from '../../../assets/persistent-slide.svg';
import СustomerSlideImage from '../../../assets/customer-care-slide.svg';
import InterestedSlide from '../../../assets/interested-slide.svg';
import DevelopmentSlide from '../../../assets/development-slide.svg';
import { ValuesSwiper } from '../components/ValuesSwiper';

const data = [
	{
		id: 1,
		image: CommandSlideImage,
		image_number: FirstNumber,
		title: 'Быть командой',
		text: 'Готовность вносить вклад в общие цели команды и достигать их.',
		alt: 'Command slide',
	},
	{
		id: 2,
		image: PersistentSlideImage,
		image_number: SecondNumber,
		alt: 'Persistent slide',
		title: 'Побеждать и не сдаваться',
		text: 'Быть ориентированным на результат, настойчивым и не сдаваться перед трудностями.'
	},
	{
		id: 3,
		image: СustomerSlideImage,
		image_number: ThitdNumber,
		alt: 'Customers slide',
		title: 'Заботиться о клиентах',
		text: 'Выполнять обещания и интересоваться потребностями своих клиентов'
	},
	{
		id: 4,
		image: InterestedSlide,
		image_number: FourthNumber,
		alt: 'Slide how to be interested',
		title: 'Быть увлеченным и ответственным',
		text: 'Вкладывать душу в то, что делаешь и получать от работы удовольствие.'
	},
	{
		id: 5,
		image: DevelopmentSlide,
		image_number: FifthNumber,
		alt: 'Development slide',
		title: 'Развиваться',
		text: 'Постоянно расти личностно и профессионально для достижения поставленных целей.'
	}
]

export const ValuesSection = () => {
	return (
		<section className={s['values-section']}>
			<div className={s['values-container']}>
				<h2 className={s['values-title']}>Наши ценности скажут о нас больше:</h2>
				<ValuesSwiper
					values={data}
				/>
			</div>
		</section>
	)
}
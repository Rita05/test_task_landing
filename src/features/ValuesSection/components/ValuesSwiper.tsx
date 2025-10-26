
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';

import s from './ValuesSwiper.module.css';

type ValuesSlide = {
	id: number
	image: string
	image_number: string
	alt: string
	title: string
	text: string
}

type ValuesSwiperProps = {
	values: ValuesSlide[]
}

export const ValuesSwiper = (props: ValuesSwiperProps) => {
	const { values } = props;
	return (
		<Swiper
			breakpoints={{
				0: {
					slidesPerView: 1.5,
					spaceBetween: 10,
				},
				769: {
					slidesPerView: 3.5,
					spaceBetween: 37,
				},
			}}
			loop={true}
			className={s['values-swiper-container']}
		>
			{
				values.map((value) => {
					const { id, image, alt, image_number, title, text } = value;
					return (
						<SwiperSlide key={id}>
							<div className={s['values-swiper-item']}>
								<img
									src={image}
									alt={alt}
									className={s['values-swiper-image']}
								/>
								<img
									src={image_number}
									alt={alt}
									className={s['values-swiper-image-number']}
								/>
								<div className={s['values-swiper-item-text']}>
									<h3 className={s['values-swiper-item-title']}>{title}</h3>
									<p className={s['values-swiper-item-description']}>{text}</p>
								</div>
							</div>
						</SwiperSlide>
					)
				})
			}
		</Swiper>
	)
}

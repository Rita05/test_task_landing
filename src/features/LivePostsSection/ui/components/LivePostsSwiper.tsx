import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

import s from './LivePostsSwiper.module.css';

import { Button } from '../../../../shared/ui/Button/Button';

type PostsSlide = {
	id: number
	image: string
	title: string
	alt: string
}

type PostsSwiperProps = {
	posts: PostsSlide[]
}

export const LivePostsSwiper = (props: PostsSwiperProps) => {
	const { posts } = props;
	return (
		<Swiper
			modules={[Navigation]}
			navigation
			loop={true}
			className={s['livepost-slide-swiper']}
			breakpoints={{
				0: {
					slidesPerView: 1,
					spaceBetween: 27,
				},
				769: {
					slidesPerView: 4,
					spaceBetween: 28,
				},
			}}
		>
			{
				posts.map((post) => {
					const { id, image, alt, title } = post;
					return (
						<SwiperSlide key={id} className={s['livepost-swiper-slide']}>
							<div className={s['livepost-slide-card']}>
								<div className={s['livepost-slide-image-container']}>
									<img
										src={image}
										alt={alt}
										className={s['livepost-slide-image']}
									/>
								</div>
								<div className={s['livepost-slide-content']}>
									<span className={s['livepost-slide-title']}>{title}</span>
									<Button
										onClick={() => { }}
										className={s['livepost-slide-button']}>
										Перейти к статье
									</Button>
								</div>
							</div>
						</SwiperSlide>
					)
				})
			}
		</Swiper>
	)
}



import s from './InfrastructureSection.module.css';

export const InfrastructureSection = () => {
	return (
		<section className={s['infrastructure-section']}>
			<div className={s['infrastructure-container']}>
				<h2 className={s['infrastructure-title']}>
					Инфраструктура для твоего развития и роста
				</h2>
				<div className={s['infrastructure-content']}>
					<article className={s['infrastructure-description']}>
						<p>Мы создаем платформу для профессионального развития каждого сотрудника. Главная цель – дать возможность учиться, работать и получать удовольствие от каждой успешной задачи.</p>
						<p>О возможностях личностного роста в ГЭНДАЛЬФ расскажет руководитель Департамента персонала и карьеры Татьяна Арсенович.</p>
					</article>
					<div className={s['video-wrapper']}>
						<iframe
							src={'https://www.youtube.com/embed/CcnxcWB7QUE'}
							className={s['video']}
							title="YouTube video"
							frameBorder="0"
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
							allowFullScreen
						/>
					</div>
				</div>
			</div>
		</section>
	)
}



import s from './AnswersSection.module.css';

import AnswersImage from '../../../assets/answers.svg';
import ArrowIcon from '../../../assets/arrow.svg';

export const AnswersSection = () => {
	return (
		<section className={s['answers-section']}>
			<div className={s['answers-container']}>
				<div className={s['answers-content']}>
					<h2 className={s['answers-title']}>Ответы на вопросы</h2>
					<div className={s['answers-list']}>
						<details className={s['answers-list-item']} open>
							<summary className={s['answers-list-item-question']}>
								<img
									src={ArrowIcon}
									alt={'Arrow Image'}
									className={s['answers-list-item-image']}
								/>
								<span className={s['answers-list-item-question-text']}>{'На что нужно обратить внимание на собеседовании?'}</span>
							</summary>
							<article className={s['answers-list-item-description']}>
								<p>
									Кроме умения представлять себя, грамотно  разговаривать и опрятного внешнего вида, стоит обратить внимание еще на  пару моментов. Они не очевидны, но очень эффективны.
								</p>
								<ul>
									<li>
										<strong>Сохраняйте спокойствие.</strong> Конечно, собеседование – это стрессовая ситуация, которая мешает конструктивно мыслить. Если волнение берет верх – выпейте немного воды, прижмите стопы к полу, а главное, помните: ничего ужасного произойти не может.
									</li>
									<li>
										<strong>Внимание к самопрезентации.</strong> Если собеседование – пьеса, вы – ее главный герой. Подготовьте рассказ о себе заранее, опираясь на важные навыки, и опишите, почему это важно для данной работы. Все это придаст вам уверенности в себе.
									</li>
									<li>
										<strong>Каверзные вопросы – это норма.</strong> Если вам задали какой-либо вопрос, который кажется вам сложным или задевает личные качества, знайте – правильных ответов не существует. Каверзные вопросы призваны показать вашу стрессоустойчивость и умение ориентироваться в ситуации. Здесь поможет адекватная самокритика и знания в своей профессии.
									</li>
								</ul>
							</article>
						</details>
						<details className={s['answers-list-item']}>
							<summary className={s['answers-list-item-question']}>
								<img
									src={ArrowIcon}
									alt={'Arrow Image'}
									className={s['answers-list-item-image']}
								/>
								<span className={s['answers-list-item-question-text']}>{'Как правильно составить резюме?'}</span>
							</summary>
						</details>
						<details className={s['answers-list-item']}>
							<summary className={s['answers-list-item-question']}>
								<img
									src={ArrowIcon}
									alt={'Arrow Image'}
									className={s['answers-list-item-image']}
								/>
								<span className={s['answers-list-item-question-text']}>{'Возможно ли устроиться без опыта?'}</span>
							</summary>
						</details>
						<details className={s['answers-list-item']}>
							<summary className={s['answers-list-item-question']}>
								<img
									src={ArrowIcon}
									alt={'Arrow Image'}
									className={s['answers-list-item-image']}
								/>
								<span className={s['answers-list-item-question-text']}>{'Ошибки на собеседовании. Чего нужно избегать?'}</span>
							</summary>
						</details>
					</div>
				</div>
				<img src={AnswersImage} alt={'answers image'} className={s['answers-list-image']} />
			</div>
		</section>
	)
}


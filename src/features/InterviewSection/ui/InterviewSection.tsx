import s from './InterviewSection.module.css';
import { Controller, set, useForm } from "react-hook-form";
import { IMaskInput } from "react-imask";

import ErrorIcon from '../../../assets/error.svg';
import SuccessIcon from '../../../assets/success.svg';
import ClipImage from '../../../assets/clip.svg';
import CancelImage from '../../../assets/cancel.svg';
import { Button } from '../../../shared/ui/Button/Button';
import { useState } from 'react';

type FormValues = {
	name: string
	phone: string
	email: string
	position: string
	employment: 'office' | 'internship' | 'remote'
	question: string
	resume: File | null
}

export const InterviewSection = () => {

	const {
		control,
		register,
		handleSubmit,
		formState: { errors, touchedFields },
		watch,
		setValue,
	} = useForm<FormValues>({
		mode: 'all'
	});

	const [fileName, setFileName] = useState<string>("");

	const watchedFields = watch();

	const getValidationIcon = (fieldName: keyof FormValues) => {
		const hasError = errors[fieldName];
		const isTouched = touchedFields[fieldName];
		const hasValue = watchedFields[fieldName];

		if (!isTouched && !hasValue) return null;

		if (hasError) {
			return <img className={s['interview-section-form-input-icon']} src={ErrorIcon} alt='Error Icon' />
		}

		if (hasValue && !hasError) {
			return <img className={s['interview-section-form-input-icon']} src={SuccessIcon} alt='Success Icon' />
		}

		return null;
	};

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (file) {
			setFileName(file.name);
			setValue("resume", file);
		}
	};

	const handleFileRemove = (e: React.MouseEvent<HTMLImageElement, MouseEvent>) => {
		e.preventDefault();
		setValue('resume', null);
		setFileName('');
	};

	const onSubmit = (data: FormValues) => {
		console.log(data);
	};


	return (
		<section className={s['interview-section']}>
			<div className={s['interview-section-container']}>
				<h2 className={s['interview-section-title']}>{'Записаться на собеседование'}</h2>
				<form onSubmit={handleSubmit(onSubmit)} className={s['interview-section-form']}>
					<div className={s['interview-section-form-field-wrapper']}>
						<input
							type="text"
							placeholder="Как к вам обращаться?"
							className={`${s['interview-section-form-input']} ${errors.name ? s['interview-section-form-input-error'] : ''} ${!errors.name && watchedFields.name ? s['interview-section-form-input-success'] : ""}`}
							{...register("name", { required: true })}
						/>
						{getValidationIcon("name")}
					</div>
					<div className={s['interview-section-form-field-wrapper']}>
						<Controller
							name="phone"
							control={control}
							rules={{
								required: true,
								validate: (value) => {
									const digits = value.replace(/\D/g, "");
									if (digits.length < 11) return "Телефон должен быть минимум 11 цифр";
									if (digits.length > 11) return "Телефон не может быть длиннее 11 цифр";
									return true;
								}
							}}
							render={({ field }) => (
								<IMaskInput
									{...field}
									mask={"+{7} (000) 000-00-00"}
									placeholder="+7 (___) ___-__-__"
									onAccept={(value: string) => field.onChange(value)}
									onBlur={field.onBlur}
									className={`${s['interview-section-form-input']} ${errors.phone ? s['interview-section-form-input-error'] : ''} ${!errors.phone && watchedFields.phone ? s['interview-section-form-input-success'] : ""}`}
								/>
							)}
						/>
						{getValidationIcon('phone')}
					</div>
					<div className={s['interview-section-form-field-wrapper']}>
						<input
							type="email"
							placeholder="Email"
							className={`${s['interview-section-form-input']} ${errors.email ? s['interview-section-form-input-error'] : ''} ${!errors.email && watchedFields.email ? s['interview-section-form-input-success'] : ""}`}
							{...register("email", {
								required: true,
								pattern: {
									value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
									message: "Неверный формат email"
								}
							})}
						/>
						{getValidationIcon("email")}
					</div>
					<div className={s['interview-section-form-field-wrapper']}>
						<input
							type="text"
							placeholder="Желаемая должность"
							className={`${s['interview-section-form-input']} ${errors.position ? s['interview-section-form-input-error'] : ''} ${!errors.position && watchedFields.position ? s['interview-section-form-input-success'] : ""}`}
							{...register("position", { required: true })}
						/>
						{getValidationIcon("position")}
					</div>
					<div className={s['interview-section-form-field-group-employment-category']}>
						<p className={s['interview-section-form-field-group-employment-category-text']}>
							Выберите категорию занятости
						</p>
						{[
							{ label: 'Работа в офисе', value: 'office' },
							{ label: 'Стажировка', value: 'internship' },
							{ label: 'Удаленная работа', value: 'remote' },
						].map((item) => (
							<label key={item.value}>
								<input
									type="radio"
									value={item.value}
									{...register('employment')}
									className={s['interview-section-form-field-group-employment-category-input']}
								/>
								<span
									className={s['interview-section-form-field-group-employment-category-custom-input']}
								>
									{item.label}
								</span>
							</label>
						))}
					</div>
					<textarea
						className={s['interview-section-form-field-textarea']}
						placeholder='Ваши вопросы'
						rows={4}
						{...register("question")}
					/>
					<fieldset className={s['interview-section-form-button-group']}>
						{
							fileName && (
								<div className={s['interview-section-form-file-group']}>
									<span className={s['interview-section-form-file-block']}>{fileName}</span>
									<img src={CancelImage} alt={'cancel image'} onClick={(event) => handleFileRemove(event)} />
								</div>
							)
						}
						<div className={s['interview-section-form-uplod-group']}>
							<label className={s['interview-section-form-upload']}>
								<input
									type="file"
									accept=".pdf,.doc,.docx"
									{...register('resume')}
									className={s['visually-hidden']}
									onChange={handleFileChange}
								/>
								<span className={s['interview-section-form-upload-button']}>
									Прикрепить резюме
									<img className={s['interview-section-form-clip-image']} src={ClipImage} alt="Clip Image" />
								</span>
							</label>
							<Button
								type="submit"
								className={s['interview-section-form-submit-button']}
							>
								Записаться
							</Button>
						</div>
					</fieldset>
				</form>
			</div>
		</section>
	)
}
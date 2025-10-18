import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Text } from 'src/ui/text';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import styles from './ArticleParamsForm.module.scss';
import { Select } from 'src/ui/select';
import {
	ArticleStateType,
	backgroundColors,
	contentWidthArr,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
	formSpacingArr,
} from 'src/constants/articleProps';
import { OnClick } from 'src/ui/arrow-button/ArrowButton';
import { RadioGroup } from 'src/ui/radio-group';
import { Separator } from 'src/ui/separator';
import { Spacing } from 'src/ui/spacing';
import clsx from 'clsx';

type ArticleParamsFormProps = {
	defaultArticleState: ArticleStateType;
	articleState: ArticleStateType;
	setArticleState: React.Dispatch<ArticleStateType>;
};

export const ArticleParamsForm = ({
	defaultArticleState,
	articleState,
	setArticleState,
}: ArticleParamsFormProps) => {
	const [isFormOpen, setIsFormOpen] = useState(false);
	const [localArticleState, setLocalArticleState] = useState({
		...articleState,
	});
	const toggleOpen = () => {
		setIsFormOpen(!isFormOpen);
		setLocalArticleState({ ...articleState });
	};
	const containerElement = useRef<HTMLElement | null>(null);

	useLayoutEffect(() => {
		if (containerElement.current) {
			containerElement.current.className = clsx(styles.container, {
				[styles.container_open]: isFormOpen,
			});
		}
	}, [isFormOpen]);

	useEffect(() => {
		const handleClick = (e: MouseEvent) => {
			if (!e.composedPath().some((el) => el == containerElement.current)) {
				setIsFormOpen(false);
			}
		};

		if (isFormOpen) {
			document.addEventListener('click', handleClick);
		} else {
			document.removeEventListener('click', handleClick);
		}

		return () => document.removeEventListener('click', handleClick);
	}, [isFormOpen]);

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setArticleState({ ...localArticleState });
	};

	const handleReset = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setLocalArticleState({ ...defaultArticleState });
		setArticleState({ ...defaultArticleState });
	};

	const arrowClick = ((e: MouseEvent) => {
		e.stopPropagation();
		toggleOpen();
	}) as OnClick;

	const setArticleParam = (option: Partial<ArticleStateType>) => {
		setLocalArticleState({ ...localArticleState, ...option });
	};

	return (
		<>
			<ArrowButton isOpen={isFormOpen} onClick={arrowClick} />
			<aside ref={containerElement} className={styles.container}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}>
					<Text size={31} weight={800} uppercase={true}>
						Задайте параметры
					</Text>
					<Spacing height={formSpacingArr[2]}></Spacing>
					<Select
						options={fontFamilyOptions}
						selected={localArticleState.fontFamilyOption}
						onChange={(option) => {
							setArticleParam({ fontFamilyOption: option });
						}}
						title='Шрифт'></Select>
					<Spacing height={formSpacingArr[2]}></Spacing>
					<RadioGroup
						name='fontSize'
						options={fontSizeOptions}
						selected={localArticleState.fontSizeOption}
						onChange={(option) => {
							setArticleParam({ fontSizeOption: option });
						}}
						title='рАЗМЕР шрифта'></RadioGroup>
					<Spacing height={formSpacingArr[2]}></Spacing>
					<Select
						options={fontColors}
						selected={localArticleState.fontColor}
						onChange={(option) => {
							setArticleParam({ fontColor: option });
						}}
						title='Цвет шрифта'></Select>
					<Spacing height={formSpacingArr[2]}></Spacing>
					<Separator></Separator>
					<Spacing height={formSpacingArr[2]}></Spacing>
					<Select
						options={backgroundColors}
						selected={localArticleState.backgroundColor}
						onChange={(option) => {
							setArticleParam({ backgroundColor: option });
						}}
						title='Цвет фона'></Select>
					<Spacing height={formSpacingArr[2]}></Spacing>
					<Select
						options={contentWidthArr}
						selected={localArticleState.contentWidth}
						onChange={(option) => {
							setArticleParam({ contentWidth: option });
						}}
						title='Ширина контента'></Select>
					<Spacing height={formSpacingArr[4]}></Spacing>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};

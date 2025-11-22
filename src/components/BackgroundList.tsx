import { type ChangeEvent, useRef } from "react";

export interface BackgroundListProps {
	backgrounds: string[];
	selectedBackground: string | null;
	onSelect: (background: string | null) => void;
	onUpload: (file: File) => void;
}

function BackgroundList({
	backgrounds,
	selectedBackground,
	onSelect,
	onUpload,
}: BackgroundListProps) {
	const fileInputRef = useRef<HTMLInputElement | null>(null);

	const handleUploadClick = () => {
		fileInputRef.current?.click();
	};

	const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (file) {
			onUpload(file);
			event.target.value = "";
		}
	};

	return (
		<aside className="background-list">
			<header className="background-list__header">
				<h2>Backgrounds</h2>
				<button
					type="button"
					className="background-list__upload"
					onClick={handleUploadClick}
				>
					Upload BG
				</button>
				<input
					ref={fileInputRef}
					type="file"
					accept="image/*"
					className="background-list__input"
					onChange={handleFileChange}
				/>
			</header>

			<div className="background-list__grid">
				<button
					type="button"
					className={`background-card${selectedBackground === null ? " background-card--active" : ""}`}
					onClick={() => onSelect(null)}
				>
					<div className="background-card__placeholder">None</div>
				</button>

				{backgrounds.map((background) => (
					<button
						key={background}
						type="button"
						className={`background-card${selectedBackground === background ? " background-card--active" : ""}`}
						onClick={() => onSelect(background)}
					>
						<img src={background} alt="Background option" />
					</button>
				))}
			</div>
		</aside>
	);
}

export default BackgroundList;

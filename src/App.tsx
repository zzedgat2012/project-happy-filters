import { useEffect, useMemo, useState } from "react";
import BackgroundList from "./components/BackgroundList";
import CameraView from "./components/CameraView";
import "./App.css";

const STORAGE_KEY = "lux_aurea_backgrounds";
const DEFAULT_BACKGROUNDS = [
	"https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=1000&auto=format&fit=crop",
	"https://images.unsplash.com/photo-1477346611705-65d1883cee1e?q=80&w=1000&auto=format&fit=crop",
	"https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=1000&auto=format&fit=crop",
];

function readStoredBackgrounds(): string[] {
	if (typeof globalThis === "undefined" || !("localStorage" in globalThis)) {
		return DEFAULT_BACKGROUNDS;
	}

	try {
		const storage = (globalThis as Window & typeof globalThis).localStorage;
		const raw = storage.getItem(STORAGE_KEY);
		if (!raw) {
			return DEFAULT_BACKGROUNDS;
		}

		const parsed = JSON.parse(raw);
		if (Array.isArray(parsed)) {
			return parsed as string[];
		}
	} catch (error) {
		console.error("Unable to read stored backgrounds", error);
	}

	return DEFAULT_BACKGROUNDS;
}

function App() {
	const initialBackgrounds = useMemo(() => readStoredBackgrounds(), []);
	const [backgrounds, setBackgrounds] = useState<string[]>(initialBackgrounds);
	const [selectedBackground, setSelectedBackground] = useState<string | null>(
		null,
	);

	useEffect(() => {
		try {
			const storage = (globalThis as Window & typeof globalThis).localStorage;
			storage.setItem(STORAGE_KEY, JSON.stringify(backgrounds));
		} catch (error) {
			console.error("Unable to persist backgrounds", error);
		}
	}, [backgrounds]);

	const handleUpload = (file: File) => {
		const reader = new FileReader();
		reader.onload = () => {
			const result = reader.result;
			if (typeof result === "string") {
				setBackgrounds((prev) => [...prev, result]);
				setSelectedBackground(result);
			}
		};
		reader.readAsDataURL(file);
	};

	return (
		<main className="app-shell">
			<div className="app-shell__main">
				<CameraView backgroundUri={selectedBackground} />
			</div>
			<BackgroundList
				backgrounds={backgrounds}
				selectedBackground={selectedBackground}
				onSelect={setSelectedBackground}
				onUpload={handleUpload}
			/>
		</main>
	);
}

export default App;

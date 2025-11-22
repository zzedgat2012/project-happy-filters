import { useEffect, useRef, useState } from "react";

interface CameraViewProps {
	backgroundUri: string | null;
}

function CameraView({ backgroundUri }: CameraViewProps) {
	const videoRef = useRef<HTMLVideoElement | null>(null);
	const [isReady, setIsReady] = useState(false);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let active = true;
		let stream: MediaStream | null = null;

		const startCamera = async () => {
			if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
				setError("Camera access not supported by this browser.");
				return;
			}

			try {
				stream = await navigator.mediaDevices.getUserMedia({
					video: {
						width: { ideal: 1280 },
						height: { ideal: 720 },
						facingMode: "user",
					},
					audio: false,
				});

				if (!active) {
					for (const track of stream.getTracks()) {
						track.stop();
					}
					return;
				}

				if (videoRef.current) {
					videoRef.current.srcObject = stream;
					await videoRef.current.play();
					setIsReady(true);
				}
			} catch (err) {
				console.error(err);
				setError("Unable to access camera. Please check permissions.");
			}
		};

		startCamera();

		return () => {
			active = false;
			if (stream) {
				for (const track of stream.getTracks()) {
					track.stop();
				}
			}
		};
	}, []);

	return (
		<section className="camera-view">
			{backgroundUri ? (
				<img
					className="camera-view__background"
					src={backgroundUri}
					alt="Selected background"
				/>
			) : null}
			<video
				ref={videoRef}
				className={`camera-view__video${isReady ? "" : " camera-view__video--hidden"}`}
				playsInline
				muted
				autoPlay
			/>

			{!isReady && !error ? (
				<div className="camera-view__overlay">Initializing camera…</div>
			) : null}

			{error ? (
				<div className="camera-view__overlay camera-view__overlay--error">
					{error}
				</div>
			) : null}
		</section>
	);
}

export default CameraView;

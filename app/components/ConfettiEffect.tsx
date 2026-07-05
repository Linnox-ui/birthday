"use client";
import { useEffect, useState } from "react";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

export default function ConfettiEffect() {
  const { width, height } = useWindowSize();
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 8000); // Stops after 8 seconds
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;
  return (
    <Confetti
      width={width}
      height={height}
      numberOfPieces={300}
      recycle={false}
    />
  );
}

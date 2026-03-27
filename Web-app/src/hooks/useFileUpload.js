import { useEffect, useState } from "react";

const accepted = ["image/png", "image/jpeg", "image/jpg", "image/webp"];

export default function useFileUpload() {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);
  const [preview, setPreview] = useState("");

  const validate = (nextFile) => {
    if (!nextFile) return false;
    if (!accepted.includes(nextFile.type)) {
      setError("Please upload a PNG, JPG, or WEBP image.");
      return false;
    }
    if (nextFile.size > 7 * 1024 * 1024) {
      setError("File size must be under 7MB.");
      return false;
    }
    setError("");
    return true;
  };

  const simulateProgress = () => {
    setProgress(0);
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 10;
      });
    }, 80);
  };

  const onFile = (nextFile) => {
    if (!validate(nextFile)) return;
    setFile(nextFile);
    simulateProgress();
  };

  const reset = () => {
    setFile(null);
    setError("");
    setProgress(0);
  };

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  return {
    file,
    error,
    progress,
    preview,
    onFile,
    reset,
  };
}

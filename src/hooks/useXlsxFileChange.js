import { useState } from "react";

const useXlsxFileChange = () => {
    const [file, setFile] = useState("");
    const [error, setError] = useState("");

    const handleXlsxFileChange = (e) => {
        setFile("");
        setError("");

        if (e.target.files.length < 1) {
            return;
        }

        if (
            e.target.files[0] &&
            e.target.files[0]?.type ===
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        ) {
            setFile(e.target.files[0]);
        } else {
            setError("Please upload an XLSX file.");
            e.target.value = "";
        }
    };

    return { file, error, handleXlsxFileChange, setError, setFile };
};

export default useXlsxFileChange;

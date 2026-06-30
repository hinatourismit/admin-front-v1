import { useState } from "react";
import { FiX } from "react-icons/fi";
import { config } from "../../../constants";

const renameFile = (file, newBaseName) => {
    const ext = file.name.split(".").pop();
    const safeName = newBaseName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_") // replace spaces & symbols
        .replace(/^_+|_+$/g, ""); // trim underscores

    return new File([file], `${safeName}.${ext}`, { type: file.type });
};

const emptyRow = () => ({
    id: Date.now() + Math.random(),
    name: "",
    file: null,
    filePath: null, // existing file from backend
    error: "",
});

export default function AttachmentUploader({
    onChange,
    initialAttachments = [], // [{ name, filePath }]
}) {
    const [attachments, setAttachments] = useState(() => {
        if (!initialAttachments.length) return [emptyRow()];

        return initialAttachments.map((att) => ({
            id: Date.now() + Math.random(),
            name: att.name || "",
            file: null, // user may upload new file
            filePath: att.filePath || null, // existing file
            error: "",
        }));
    });

    const validateRow = (row) => {
        if (
            (row.name && !row.file && !row.filePath) ||
            (!row.name && (row.file || row.filePath))
        ) {
            return "Both attachment name and file are required together";
        }
        return "";
    };

    const formatForOutput = (rows) => {
        return rows
            .filter((r) => r.name && (r.file || r.filePath) && !r.error)
            .map((r) => ({
                name: r.name.trim(),
                ...(r.file ? { file: r.file } : { filePath: r.filePath }),
            }));
    };
    const updateRow = (id, field, value) => {
        const updated = attachments.map((row) => {
            if (row.id !== id) return row;

            let newRow = { ...row, [field]: value };

            // if (field === "file" && value && !row.name) {
            //     const baseName = value.name.replace(/\.[^/.]+$/, "");
            //     newRow.name = baseName;
            // }

            // if (field === "name" && row.file) {
            //     newRow.file = renameFile(row.file, value || "file");
            // }

            if (field === "file" && value) {
                newRow.filePath = null;
            }

            newRow.error = validateRow(newRow);
            return newRow;
        });

        setAttachments(updated);
        onChange?.(formatForOutput(updated));
    };

    const addRow = () => {
        const updated = [...attachments, emptyRow()];
        setAttachments(updated);
        onChange?.(formatForOutput(updated));
    };

    const removeRow = (id) => {
        const updated = attachments.filter((row) => row.id !== id);
        const finalRows = updated.length ? updated : [emptyRow()];
        setAttachments(finalRows);
        onChange?.(formatForOutput(finalRows));
    };

    return (
        <div>
            {/* Attachment Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {attachments.map((row) => (
                    <div
                        key={row.id}
                        className="relative p-4 border rounded-xl bg-gray-50 flex flex-col h-full"
                    >
                        {/* Remove Icon */}
                        {attachments.length > 1 && (
                            <button
                                type="button"
                                onClick={() => removeRow(row.id)}
                                className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition"
                                title="Remove attachment"
                            >
                                <FiX size={16} />
                            </button>
                        )}

                        <div className="flex flex-col gap-3 flex-1">
                            {/* Attachment Name */}
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Attachment Name
                                </label>
                                <input
                                    type="text"
                                    value={row.name}
                                    onChange={(e) =>
                                        updateRow(
                                            row.id,
                                            "name",
                                            e.target.value,
                                        )
                                    }
                                    className="w-full border px-3 py-2 rounded-md"
                                    placeholder="Eg: Trade License, VAT Certificate"
                                />
                            </div>

                            {/* File Input */}
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Select File
                                </label>
                                <input
                                    type="file"
                                    accept=".pdf,.csv,.xlsx,.xls"
                                    onChange={(e) =>
                                        updateRow(
                                            row.id,
                                            "file",
                                            e.target.files[0] || null,
                                        )
                                    }
                                    className="w-full border px-3 py-2 rounded-md bg-white file:mr-3 file:border-0 file:rounded-md file:bg-gray-50 file:text-gray-600 hover:file:bg-gray-100"
                                />

                                {/* Show file info */}
                                {row.file ? (
                                    <p className="text-xs text-gray-500 mt-1">
                                        {row.file.name}
                                    </p>
                                ) : row.filePath ? (
                                    <a
                                        href={`${config.SERVER_URL}/${row.filePath}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-xs text-blue-600 underline mt-1 inline-block"
                                    >
                                        View existing file
                                    </a>
                                ) : null}
                            </div>
                        </div>

                        {/* Error */}
                        {row.error && (
                            <p className="text-red-500 text-sm font-medium mt-2">
                                {row.error}
                            </p>
                        )}
                    </div>
                ))}
            </div>

            {/* Add Button */}
            <button
                type="button"
                onClick={addRow}
                className="mt-4 px-4 py-2 bg-[#002366] text-white rounded-lg text-sm font-medium"
            >
                + Add Another Attachment
            </button>
        </div>
    );
}

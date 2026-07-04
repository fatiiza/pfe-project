import { useState, useRef } from 'react';

export default function FileUpload({ accept, multiple, maxSize = 10, onUpload, existingFiles = [] }) {
    const [dragOver, setDragOver] = useState(false);
    const [files, setFiles] = useState([]);
    const inputRef = useRef(null);

    const handleFiles = (fileList) => {
        const valid = Array.from(fileList).filter((f) => f.size <= maxSize * 1024 * 1024);
        setFiles((prev) => [...prev, ...valid]);
        onUpload?.(valid);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        handleFiles(e.dataTransfer.files);
    };

    const removeFile = (index) => {
        setFiles((prev) => prev.filter((_, i) => i !== index));
    };

    return (
        <div>
            <div
                className={`file-upload-zone ${dragOver ? 'dragover' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
            >
                <i className="bi bi-cloud-arrow-up d-block" />
                <p className="mb-1 fw-medium">Drop files here or click to upload</p>
                <small className="text-muted">Max file size: {maxSize}MB</small>
                <input
                    ref={inputRef}
                    type="file"
                    className="d-none"
                    accept={accept}
                    multiple={multiple}
                    onChange={(e) => handleFiles(e.target.files)}
                />
            </div>
            {(files.length > 0 || existingFiles.length > 0) && (
                <ul className="list-group mt-3">
                    {existingFiles.map((file) => (
                        <li key={file.id || file.name} className="list-group-item d-flex align-items-center justify-content-between">
                            <span><i className="bi bi-file-earmark me-2" />{file.name || file.filename}</span>
                            {file.url && (
                                <a href={file.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-admin-outline">
                                    View
                                </a>
                            )}
                        </li>
                    ))}
                    {files.map((file, i) => (
                        <li key={`${file.name}-${i}`} className="list-group-item d-flex align-items-center justify-content-between">
                            <span><i className="bi bi-file-earmark me-2" />{file.name}</span>
                            <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeFile(i)}>
                                <i className="bi bi-x" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

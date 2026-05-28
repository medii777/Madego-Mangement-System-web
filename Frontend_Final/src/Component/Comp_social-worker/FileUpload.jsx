import React, { useState } from 'react';
import axios from 'axios';
import { useDropzone } from 'react-dropzone';
import './fileUpload.css'

const FileUpload = () => {
  const [file, setFile] = useState(null);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: (acceptedFiles) => {
      setFile(acceptedFiles[0]);
    },
  });

  const handleSubmit = async () => {
    const handleSubmit = async () => {
        const formData = new FormData();
        formData.append('file', file);
      
        try {
          const response = await fetch('/api/upload', {
            method: 'POST',
            body: formData
          });
      
          if (response.ok) {
            console.log("file have been successfully uploaded")
          } else {
            console.error('Error uploading file:', await response.text());
          }
        } catch (error) {
          console.error('Error uploading file:', error);
        }
      };
  };

  return (
    <div className="file-upload-container">
      <div className="dropzone" {...getRootProps()}>
        <input {...getInputProps()} />
        <p className="dropzone-text">Drag and drop a file here, or click to select a file</p>
      </div>
      {file && <p className="selected-file">Selected file: {file.name}</p>}
      <button className="submit-button" onClick={handleSubmit}>Save</button>
    </div>
  );
};

export default FileUpload;
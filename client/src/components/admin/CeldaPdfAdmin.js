import { useRef, useState } from 'react';
import ImgInventario from '../imgInventario.js';
import { buildFileUrl } from '../../utils/urlHelper.js';  // Importamos el helper

function CeldaPdfAdmin(props) {
  const [edited, setEdited] = useState(false);

  const fileInputRef = useRef(null); // Permite hacer trigger a un input type="file" oculto.

  const [fileSource, setFileSource] = useState(props.PDF);

  const handleItemClick = (filetype) => {
    console.log("Item click ", filetype);
    if (fileInputRef.current) {
      fileInputRef.current.click(); // Manda el evento de click al input para poder abrir un file browser.
      props.setRowIndex(props.rowIndex);
      props.setColName(filetype);
    }
  };

  const updateChangesForCell = async (row, col, value) => {
    try {
      const apiUrl = process.env.REACT_APP_API_URL || '';
      const response = await fetch(`${apiUrl}/updateChanges`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rowIndex: row, colName: col, newValue: value })
      });

      if (!response.ok) throw new Error('Failed to update cell');
      console.log(`Updated ${col} with value ${value}`);
    } catch (error) {
      console.error('Error updating cell:', error);
    }
  };

  const handlePdfChange = async (event) => {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;

    // Upload PDF
    const pdfFormData = new FormData();
    pdfFormData.append('pdf', file, file.name);

    try {
      const apiUrl = process.env.REACT_APP_API_URL || '';
      const pdfResponse = await fetch(`${apiUrl}/upload-pdf`, {
        method: 'POST',
        body: pdfFormData
      });

      if (!pdfResponse.ok) throw new Error("Error uploading PDF");

      const pdfData = await pdfResponse.json();
      const uploadedPath = pdfData.path;

      // Immediately update with uploaded PDF path
      await updateChangesForCell(props.rowIndex, props.colName, uploadedPath);
      setFileSource(uploadedPath);

      input.value = null;
    } catch (error) {
      console.error("Upload error:", error);
      alert("Error uploading PDF: " + error.message);
    }
  };

  function openFile(url) {
    const fullUrl = buildFileUrl(url); //  Asegura la URL completa
    window.open(fullUrl, '_blank');
  }

  if (props.isEditing) {
    return (
      <>
        <ImgInventario
          imgSource={props.imgSource}
          hoverText="Cambiar PDF"
          onClick={() => handleItemClick(props.db_pdf)}
        />
        <input
          type="file"
          accept="image/*, application/pdf"
          style={{ display: 'none' }}
          ref={fileInputRef}
          onChange={handlePdfChange}
        />
      </>
    );
  } else {
    return (
      <>
        <ImgInventario
          imgSource={props.imgSource}
          hoverText="Abrir PDF"
          onClick={() => openFile(fileSource)}
        />
      </>
    );
  }
}

export default CeldaPdfAdmin;

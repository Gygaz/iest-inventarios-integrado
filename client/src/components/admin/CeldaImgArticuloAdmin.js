import { useRef, useState, useEffect } from 'react';
import LogicTitleModal from '../LogicTitleBodyModal.js';
import ImgInventario from '../imgInventario.js';

const apiUrl = process.env.REACT_APP_API_URL || '';
function CeldaImgArticuloAdmin(props) {

  const [showModal, setShowModal] = useState(false);
  const [imagePreview, setImagePreview] = useState("");  // Aquí se define el estado de la vista previa

  const [localImage, setLocalImage] = useState(props.imgSource);

  const closeModal = () => setShowModal(false);
  const openModal = () => setShowModal(true);

  const fileInputRef = useRef(null); // Permite hacer trigger a un input type="file" oculto.

  const handleImageClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click(); // Manda el evento de click al input para poder abrir un file browser.
      props.setRowIndex(props.rowIndex);
      props.setColName(props.colName);
    }
  };

  useEffect(() => {
    console.log("image changed: ", props.imgSource);
  }, [props.imgSource]);

  const handleImgChange = async (event) => {
    const img = event.target.files[0];

    if (img) {

      const previewUrl = URL.createObjectURL(img);
      setLocalImage(previewUrl);

      const id_articulo = props.rowIndex;

      const imgData = new FormData();
      imgData.append('img', img);
      imgData.append('id_articulo', id_articulo);

      try {
        const response = await fetch(`${apiUrl}/updateImg`, {
          method: 'POST',
          body: imgData
        });
  
        if (!response.ok) {
          throw new Error('Error al cambiar la imagen');
        }
  
        const data = await response.json();

        const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:3001';
        setLocalImage(`${BACKEND_URL}/uploads/${data.filename || img.name}`);
  
      } catch (error) {
        console.error('Error al subir la imagen:', error);
      }
    }
  }

  if (props.isEditing) {
    return (
      <>
        <ImgInventario 
          imgSource={localImage}
          hoverText="Cambiar Imagen"
          onClick={handleImageClick}
        />
        <input
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          ref={fileInputRef}
          onChange={handleImgChange}
        />
      </>
    );
  } else {
    return (
      <>
        <ImgInventario
          imgSource={localImage}
          hoverText="Ampliar Imagen"
          onClick={openModal}
        />
        <LogicTitleModal 
          show={showModal}
          onClose={closeModal}
          modalSize="xl"
          modalTitle={props.nombreArticulo}
          modalBody={
            <div className="d-flex justify-content-center">
              <img 
                src={localImage} 
                style={{ maxWidth: "50vh" }} 
                alt="Imagen del artículo"  // Agregamos el alt aquí para accesibilidad
              />
            </div>
          }
        />
      </>
    );
  }
}

export default CeldaImgArticuloAdmin;

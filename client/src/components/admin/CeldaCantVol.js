import { useState, useEffect } from 'react'

function CeldaCantVol(props){

  const [localText, setLocalText] = useState(props.initialValue);

  return(
    <>
      <span onClick={handleCellClick}>
        {localText}
      </span>
    </>
  );
}

export default EditableTextCell;

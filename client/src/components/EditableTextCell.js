import { useRef, useState } from 'react'
import { OverlayTrigger, Tooltip } from 'react-bootstrap';

function EditableTextCell(props){

  const [inputToggle, setInputToggle] = useState(false);

  const [edited, setEdited] = useState(false);

  const [localText, setLocalText] = useState(props.spanText);

  async function subirCambios() {

  }

  const handleCellClick = () => {
    if (props.isEditing) {
      setInputToggle(true);
      props.setRowIndex(props.rowIndex);
      props.setColName(props.colName);
    }
  };

  const handleInputChange = (e) => {
    setLocalText(e.target.value);
    props.setValue(e.target.value);
  };

  const handleBlur = () => {
    setInputToggle(false);
    setLocalText(props.spanText);
    props.setValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setInputToggle(false);
      props.setNewText(e.target.value); //updates the db value
      setEdited(true);
      props.setValue("");
      props.setResults(prevResults => prevResults.map(
        row =>
          row.id === props.rowIndex
          ? {...row, [props.colName]: props.value}
          : row
      ));
    }
  };

  if(inputToggle){
    return(
      <>
          <input
            type="text"
            value={props.value}
            onChange={props.inputChange}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            autoFocus
          />
      </>
    );
  }

  else{
    if(!props.isEditing){
      return(
          <>
            <span onClick={handleCellClick}>
              {props.spanText}
            </span>
          </>
        );
      } else {
        return(
          <>
            <OverlayTrigger 
              placement="top"
              overlay={<Tooltip id="tooltip-top">{props.hoverText}</Tooltip>}
            >
              <span onClick={handleCellClick}>
                {props.spanText}
              </span>
            </OverlayTrigger>
          </>
        );
      }
  }
}

export default EditableTextCell;

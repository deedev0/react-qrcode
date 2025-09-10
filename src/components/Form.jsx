/* eslint-disable react/prop-types */
import { FaQrcode } from 'react-icons/fa';
import { useInput } from '../hooks/useInput'

export function Form({ generate }) {
  const [text, onTextChange] = useInput();

  const onSubmitHandler = (e) => {
    e.preventDefault();
    generate(text);
  }

  return (
    <form className='mt-3' onSubmit={onSubmitHandler}>
      <div className="form-floating mb-3">
        <textarea className="form-control" id="floatingTextarea2" style={{height: '100px'}} onChange={onTextChange} value={text}></textarea>
        <label htmlFor="floatingTextarea2">Input Text, Link and More</label>
      </div>
      <div className="d-grid col-12 text-center">
        <button className='btn btn-info text-light'><FaQrcode /> Generate</button>
      </div>
    </form>
  )
}
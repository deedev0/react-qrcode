/* eslint-disable react/prop-types */

import { saveAs } from 'file-saver';
import { FaDownload } from 'react-icons/fa';

export function QRImage({ text }) {

    text = text ? text : 'Welcom To My QR Code Generator';

  const handleDownload = () => {
    saveAs(`https://api.qrserver.com/v1/create-qr-code/?size=512x512&data=${text}`, `${text}.png`)
  }

  return (
    <>
      <img className='img-thumbnail mx-auto' src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${text}`} style={{height: '200px', width: '200px'}} alt="QR Code" />
      <div className="col-2 mx-auto text-center">
        <button onClick={handleDownload} className='btn btn-info text-white mt-3'><FaDownload /> Download</button>
      </div>
    </>
  )
}
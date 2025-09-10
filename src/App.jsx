import { FaReact } from 'react-icons/fa';
import { Form } from './components/Form'
import { QRImage } from './components/QRImage'
import { useInput } from './hooks/useInput';

function App() {
  const [text, , setText] = useInput();

  const onGenerate = (data) => {
    setText(data)
  }

  return (
    <>
        <div className="card shadow p-4" style={{width: '80%'}}>
          <h4 className="text-center mb-4 text-info"><FaReact /> React QR Code Generator</h4>
          
          <QRImage text={text} />
          <Form generate={onGenerate} />
        </div>
    </>
  )
}

export default App

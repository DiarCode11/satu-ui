import Input from './components/Input'
import Radio from './components/Radio'
import Textarea from './components/Textarea'
import { Button } from './components/Button'
import Checkbox from './components/Checkbox'
function App() {

  return (
    <div className="min-h-screen flex flex-col items-center justify-center dark:bg-gray-950">
        <Button onClick={() => {}}>
          Tesy
        </Button>

        <Textarea 
          autoresize={true}  
          label='Test Label'
          onChange={() => {}}
          resizeable={false}
        />     

        <Input id='tes' label='Test' onChange={() => {}} placeholder='tes' />

        <Radio cols='grid-cols' item={['item 1', 'item 2', 'item2']} name='Haloo' onChange={() => {}} />

        <Checkbox data={['item 1', 'item 2', 'item 3']} onChange={() => {}} title='title' />
    </div>
  )
}

export default App

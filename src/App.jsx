import vlogo from '/vite.svg'
import rlogo from './assets/react.svg'
import Child from './Child.jsx'
import StoringData,{SecondComponent} from './StoringData.jsx'
import List from './List.jsx'
import InputStoring from './InputStoring.jsx'
import Weather from './weather.jsx'
function App() {
  return (
    <div>
      <Weather/>
      {/*<InputStoring/>*/}
      {/*<List/>/*}
      {/*<StoringData/>
      <SecondComponent/>
      {/*<p>hello world</p>
      <h1>hi</h1>
      <img width="20%" src="https://www.pngmart.com/files/5/Doraemon-PNG-File.png" alt="" />
      <img src={vlogo} alt="" />
      <img src={rlogo} alt="" />
      <Child name="ramesh" age="23"/>
      <Child name="siva"  age="33" />
      <Child name="ram"  age="35" />
      <Child name="teja"  age="39" />*/}

    </div>
  )
}
export default App

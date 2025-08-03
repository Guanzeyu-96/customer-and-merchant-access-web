import ProjectInfo from './ProjectInfo'
import './App.css'

function App() {
  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      padding: '24px',
      boxSizing: 'border-box',
      overflow: 'auto'
    }}>
      <ProjectInfo />
    </div>
  )
}

export default App

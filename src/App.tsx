
import './App.css'
import { ScenarioFormProvider } from './forms/scenario-form-context'
import { ScenarioForm } from './components/form/scenario-form'
import { DemoForm } from './components/form/demo-form'
import { Routes, Route } from "react-router";


function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<ScenarioFormProvider><ScenarioForm /></ScenarioFormProvider>} />
        <Route path="/demo" element={<DemoForm />} />
      </Routes>

    </>
  )
}

export default App

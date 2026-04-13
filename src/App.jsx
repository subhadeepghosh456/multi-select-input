import './App.css'
import MultiSelectDropDown from './Components/MultiSelectDropDown';

function App() {

  const OPTIONS = [
  { id: 1, label: "JavaScript", value: "javascript" },
  { id: 2, label: "Python", value: "python" },
  { id: 3, label: "Java", value: "java" },
  { id: 4, label: "C++", value: "c++" },
  { id: 5, label: "Ruby", value: "ruby" },
  { id: 6, label: "Go", value: "go" },
  { id: 7, label: "Rust", value: "rust" },
  { id: 8, label: "TypeScript", value: "typescript" },
  { id: 9, label: "Swift", value: "swift" },
  { id: 10, label: "Kotlin", value: "kotlin" },
];
  
  return (
    <div>
      <MultiSelectDropDown options={OPTIONS}/>
    </div>
  )
}

export default App

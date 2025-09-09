// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import "./App.css";
// import Card from "./components/Card/Card";
// import { ThemeProvider } from "styled-components";
import Photos from "./components/Photos/Photos";

// const theme = {
//   colours: {
//     black: "#000",
//     orange: "#be731dff",
//   },
// };

function App() {
  return (
    <>
      {/* <ThemeProvider theme={theme}>
        <Card></Card>
      </ThemeProvider> */}
      <Photos></Photos>
    </>
  );
}

export default App;

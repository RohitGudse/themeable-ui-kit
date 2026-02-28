import ThemeProvider from "./theme/ThemeProvider";
import Button from "./components/Button";
import Card from "./components/Card";

export default function App(){
 return (
  <ThemeProvider>
    <Card>
      <h2>Themeable UI Kit</h2>
      <Button>Click Me</Button>
    </Card>
  </ThemeProvider>
 );
}
import { ContactProvider } from "./context/ContactContext";
import Contacts from "./components/Contacts";
import Header from "./components/Header";

function App() {
  return (
    <ContactProvider>
      <main className="page-enter">
        <div className="header-enter">
          <Header />
        </div>

        <div className="content-enter">
          <Contacts />
        </div>
      </main>
    </ContactProvider>
  );
}

export default App;

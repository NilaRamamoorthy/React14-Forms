import React from "react";
import LoginForm from "./LoginForm";
import ContactForm from "./ContactForm";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-300">
      <LoginForm />
      <ContactForm />
    </div>

    
  );
}

export default App;

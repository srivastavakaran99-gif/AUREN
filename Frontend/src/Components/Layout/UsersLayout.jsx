// import { Outlet } from "react-router-dom"
// import Footer from "../Common/Footer"
// import Header from "../Common/Header"


// const UsersLayout = () => {
//   return (
//     <>
//         {/* Header */ }
//         <Header/>
//         {/* Main Content */ }
//         <main>
//           <Outlet/>
//         </main>
//         {/* Footer */ }
//         <Footer/>
//     </>
//   )
// }

// export default UsersLayout

//===================== ALPHA 1

import { Outlet } from "react-router-dom";

import Footer from "../Common/Footer";
import Header from "../Common/Header";
import ChatbotWidget from "../Common/ChatbotWidget";

const UsersLayout = () => {
  return (
    <>
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />

      {/* AUREN AI Chatbot */}
      <ChatbotWidget />
    </>
  );
};

export default UsersLayout;
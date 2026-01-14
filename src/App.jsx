import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import Home from "./pages/home";

function App() {
  return (
    <>
      {/* 
    画面のページは現在こういう状態です🤗
    http://localhost:5173/
    
    リアクトにおいて
    /news
    /contact

    こういうページを作りたい、表示したい時は
    react-router-dom
    というnpmをインストールしてページ遷移を実装する方法以外存在しません🤗

    */}

      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;

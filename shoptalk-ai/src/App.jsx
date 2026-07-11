import Home from "./pages/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import AIDashboard from "./pages/AIDashboard/AIDashboard";
import AISearch from "./pages/AISearch/AISearch";
import ReviewAnalysis from "./pages/ReviewAnalysis/ReviewAnalysis";
import ShoppingMemory from "./pages/ShoppingMemory/ShoppingMemory";
import ChatMemory from "./pages/ChatMemory/ChatMemory";
import ImageRecognition from "./pages/ImageRecognition/ImageRecognition";
import VoiceRecognition from "./pages/VoiceRecognition/VoiceRecognition";
import AITools from "./pages/AITools/AITools";
import ProductRanking from "./pages/ProductRanking/ProductRanking";
import CheapestPrice from "./pages/CheapestPrice/CheapestPrice";
import SimilarProducts from "./pages/SimilarProducts/SimilarProducts";
import OpenAIChat from "./pages/OpenAIChat/OpenAIChat";
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import Checkout from "./pages/Checkout/Checkout";
import Wishlist from "./pages/Wishlist/Wishlist";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/login" element={<Login/>}/>

<Route path="/register" element={<Register/>}/>

<Route path="/ai-dashboard" element={<ProtectedRoute><AIDashboard/></ProtectedRoute>}/>

<Route path="/ai-search" element={<ProtectedRoute><AISearch/></ProtectedRoute>}/>

<Route path="/review-analysis" element={<ProtectedRoute><ReviewAnalysis/></ProtectedRoute>}/>

<Route path="/shopping-memory" element={<ProtectedRoute><ShoppingMemory/></ProtectedRoute>}/>

<Route path="/chat-memory" element={<ProtectedRoute><ChatMemory/></ProtectedRoute>}/>

<Route path="/image-recognition" element={<ProtectedRoute><ImageRecognition/></ProtectedRoute>}/>

<Route path="/voice-recognition" element={<ProtectedRoute><VoiceRecognition/></ProtectedRoute>}/>

<Route path="/ai-tools" element={<ProtectedRoute><AITools/></ProtectedRoute>}/>

<Route path="/product-ranking" element={<ProtectedRoute><ProductRanking/></ProtectedRoute>}/>

<Route path="/cheapest-price" element={<ProtectedRoute><CheapestPrice/></ProtectedRoute>}/>

<Route path="/similar-products" element={<ProtectedRoute><SimilarProducts/></ProtectedRoute>}/>

<Route path="/openai-chat" element={<ProtectedRoute><OpenAIChat/></ProtectedRoute>}/>

<Route path="/admin-dashboard" element={<ProtectedRoute><AdminDashboard/></ProtectedRoute>}/>

<Route path="/products/:productId" element={<ProtectedRoute><ProductDetails/></ProtectedRoute>}/>

<Route path="/checkout/:productId" element={<ProtectedRoute><Checkout/></ProtectedRoute>}/>

<Route path="/wishlist" element={<ProtectedRoute><Wishlist/></ProtectedRoute>}/>

</Routes>

</BrowserRouter>

);

}

export default App;

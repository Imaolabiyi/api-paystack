import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import StudentCard from "./StudentCard";
import CheckoutForm from "./components/CheckoutForm";
import PaymentCallback from "./pages/PaymentCallback";

function StudentsPage() {
  return (
    <div className="min-h-screen bg-green-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Student Profiles</h1>

      <div className="grid md:grid-cols-3 gap-4">
        <StudentCard name="John Doe" course="React" />
        <StudentCard name="Mary James" course="JavaScript" />
        <StudentCard name="David Smith" course="Tailwind CSS" />
      </div>

      <div className="mt-8">
        <Link
          to="/pay"
          className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
        >
          Go to payment demo →
        </Link>
      </div>
    </div>
  );
}

function PaymentPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full">
        <CheckoutForm />
        <div className="text-center mt-4">
          <Link to="/" className="text-sm text-slate-500 hover:text-emerald-700">
            ← Back to student profiles
          </Link>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentsPage />} />
        <Route path="/pay" element={<PaymentPage />} />
        <Route path="/payment/callback" element={<PaymentCallback />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

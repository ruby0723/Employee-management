import { useState } from "react";
import { generateOTP, validateOTP } from "../api";

function Login() {
  const [mobile, setMobile] = useState(""); // User mobile number
  const [otp, setOtp] = useState("");       // Entered OTP
  const [token, setToken] = useState(null); // Saved token
  const [step, setStep] = useState(1);      // Step 1: Generate OTP, Step 2: Enter OTP

  // Generate OTP
  const handleGenerateOTP = async () => {
    if (!mobile) return alert("Please enter your mobile number");

    try {
      const res = await generateOTP(mobile);
      console.log("Generate OTP Response:", res.data);
      alert(`OTP sent to ${mobile}`);
      setStep(2); // move to OTP entry
    } catch (err) {
      console.error("Generate OTP Error:", err.response || err);
      alert("Failed to generate OTP. Try again.");
    }
  };

  // Validate OTP
  const handleValidateOTP = async () => {
    if (!otp) return alert("Please enter OTP");

    try {
      const res = await validateOTP(mobile, otp);
      console.log("Validate OTP Response:", res.data);

      if (res.data && res.data.token) {
        setToken(res.data.token);
        localStorage.setItem("token", res.data.token);
        alert("Login successful!");
        setStep(1); // reset to step 1 after login
      } else {
        alert("Invalid OTP or expired. Please try again.");
      }
    } catch (err) {
      console.error("Validate OTP Error:", err.response || err);
      alert("OTP validation failed. Check your number and OTP.");
    }
  };

  return (
    <div className="card p-4 mx-auto" style={{ maxWidth: "400px" }}>
      <h3 className="mb-3 text-center">Login with OTP</h3>

      {step === 1 && (
        <>
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Enter Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
          <button className="btn btn-primary w-100" onClick={handleGenerateOTP}>
            Generate OTP
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <p>OTP sent to <strong>{mobile}</strong></p>
          <input
            type="text"
            className="form-control mb-2"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <button className="btn btn-success w-100" onClick={handleValidateOTP}>
            Validate OTP
          </button>
          <button className="btn btn-secondary w-100 mt-2" onClick={() => setStep(1)}>
            Back
          </button>
        </>
      )}

      {token && <p className="text-success mt-3 text-center">Token saved: {token}</p>}
    </div>
  );
}

export default Login;

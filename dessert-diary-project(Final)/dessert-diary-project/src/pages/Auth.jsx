import { useState } from "react";
import {
  Mail,
  Lock,
  UserPlus,
  User,
  LogIn,
  Eye,
  EyeOff,
} from "lucide-react";

// Password strength helper
const getPasswordStrength = (password) => {
  if (!password) return { score: 0, label: "" };
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  const labels = ["Weak", "Fair", "Good", "Strong"];
  return { score, label: labels[score - 1] || "" };
};

function Auth() {
  const [isRegister, setIsRegister] = useState(false);
  const [loginType, setLoginType] = useState("user");

  // Form states
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Show/hide passwords
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Validation errors
  const [errors, setErrors] = useState({});

  // Forgot password modal
  const [forgotModal, setForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotMessage, setForgotMessage] = useState("");

  // Password strength
  const passwordStrength = getPasswordStrength(registerData.password);

  const handleChange = (e, form) => {
    const { name, value } = e.target;
    if (form === "login") setLoginData({ ...loginData, [name]: value });
    else setRegisterData({ ...registerData, [name]: value });
  };

  const validateLogin = () => {
    const errs = {};
    if (!loginData.email) errs.email = "Email is required";
    if (!loginData.password) errs.password = "Password is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateRegister = () => {
    const errs = {};
    if (!registerData.name) errs.name = "Full name is required";
    if (!registerData.email) errs.email = "Email is required";
    if (!registerData.password) errs.password = "Password is required";
    if (registerData.password !== registerData.confirmPassword)
      errs.confirmPassword = "Passwords do not match";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleAuth = () => {
    if (isRegister) {
      if (!validateRegister()) return;
      alert("REGISTER clicked!");
      setRegisterData({ name: "", email: "", password: "", confirmPassword: "" });
      setErrors({});
    } else {
      if (!validateLogin()) return;
      alert(`${loginType.toUpperCase()} LOGIN clicked!`);
      setLoginData({ email: "", password: "" });
      setErrors({});
    }
  };

  const handleForgotPassword = () => {
    if (!forgotEmail) {
      setForgotMessage("Please enter your email");
      return;
    }
    setForgotMessage(`Reset link sent to ${forgotEmail}`);
    setForgotEmail("");
    setTimeout(() => setForgotModal(false), 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-50 px-4">
      <div className="relative w-full max-w-4xl h-[650px] rounded-3xl shadow-2xl overflow-hidden flex">

        {/* Forms Sliding Container */}
        <div
          className={`absolute top-0 left-0 w-full h-full flex transition-transform duration-700 ${
            isRegister ? "-translate-x-1/2" : "translate-x-0"
          }`}
        >

          {/* LOGIN FORM */}
          <div className="w-1/2 bg-white p-10 flex flex-col justify-center items-center">
            <h2 className="text-3xl font-bold text-rose-700 mb-6 flex items-center gap-2">
              <LogIn /> {loginType === "user" ? "User Login" : "Admin Login"}
            </h2>

            {/* User/Admin sliding toggle */}
            <div className="relative w-full h-10 mb-6 bg-gray-100 rounded-full flex overflow-hidden">
              <div
                className={`absolute top-0 h-full w-1/2 bg-rose-500 rounded-full transition-all duration-500`}
                style={{ left: loginType === "user" ? "0%" : "50%" }}
              />
              {["user", "admin"].map((type) => (
                <button
                  key={type}
                  className={`w-1/2 z-10 font-semibold ${
                    loginType === type ? "text-white" : "text-gray-700"
                  }`}
                  onClick={() => setLoginType(type)}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>

            <InputField
              icon={<Mail size={18} className="text-gray-400" />}
              type="email"
              name="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) => handleChange(e, "login")}
              error={errors.email}
            />

            <InputField
              icon={<Lock size={18} className="text-gray-400" />}
              type={showLoginPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) => handleChange(e, "login")}
              error={errors.password}
              togglePassword={() => setShowLoginPassword(!showLoginPassword)}
              showPassword={showLoginPassword}
            />

            <p
              className="text-sm text-rose-500 underline mb-4 cursor-pointer"
              onClick={() => setForgotModal(true)}
            >
              Forgot Password?
            </p>

            <button
              onClick={handleAuth}
              className="w-full py-3 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl shadow-lg transition"
            >
              LOGIN
            </button>
          </div>

          {/* REGISTER FORM */}
          <div className="w-1/2 bg-white p-10 flex flex-col justify-center items-center">
            <h2 className="text-3xl font-bold text-rose-700 mb-6 flex items-center gap-2">
              <UserPlus /> Register
            </h2>

            <InputField
              icon={<User size={18} className="text-gray-400" />}
              type="text"
              name="name"
              placeholder="Full Name"
              value={registerData.name}
              onChange={(e) => handleChange(e, "register")}
              error={errors.name}
            />

            <InputField
              icon={<Mail size={18} className="text-gray-400" />}
              type="email"
              name="email"
              placeholder="Email"
              value={registerData.email}
              onChange={(e) => handleChange(e, "register")}
              error={errors.email}
            />

            <InputField
              icon={<Lock size={18} className="text-gray-400" />}
              type={showRegisterPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={registerData.password}
              onChange={(e) => handleChange(e, "register")}
              error={errors.password}
              togglePassword={() => setShowRegisterPassword(!showRegisterPassword)}
              showPassword={showRegisterPassword}
            />

            <InputField
              icon={<Lock size={18} className="text-gray-400" />}
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={registerData.confirmPassword}
              onChange={(e) => handleChange(e, "register")}
              error={errors.confirmPassword}
              togglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
              showPassword={showConfirmPassword}
            />

            {registerData.password && (
              <div className="w-full mb-4">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-2 rounded-full ${
                      passwordStrength.score <= 1
                        ? "bg-red-500"
                        : passwordStrength.score === 2
                        ? "bg-yellow-400"
                        : passwordStrength.score === 3
                        ? "bg-green-400"
                        : "bg-green-600"
                    }`}
                    style={{ width: `${(passwordStrength.score / 4) * 100}%` }}
                  ></div>
                </div>
                <p className="text-sm mt-1 text-gray-500">{passwordStrength.label}</p>
              </div>
            )}

            <button
              onClick={handleAuth}
              className="w-full py-3 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl shadow-lg transition"
            >
              REGISTER
            </button>
          </div>
        </div>

        {/* SIDE PANEL */}
        <div className="absolute top-0 left-1/2 w-1/2 h-full bg-gradient-to-br from-pink-400 to-rose-500 flex flex-col justify-center items-center text-white px-8 transition-all duration-700">
          <h2 className="text-3xl font-bold mb-4 text-center">
            {isRegister
              ? "Welcome To Dessert-Diary!"
              : loginType === "user"
              ? "Welcome To Dessert-Diary!"
              : "Hey, Admin!"}
          </h2>
          <p className="text-center mb-6">
            {isRegister
              ? "To keep connected with us, please login with your personal info"
              : loginType === "user"
              ? "Login with your user account to continue"
              : "Login with your admin account to manage the site"}
          </p>
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="py-3 px-6 border border-white rounded-full font-semibold hover:bg-white hover:text-rose-500 transition"
          >
            {isRegister ? "Login" : "Register"}
          </button>
        </div>

        {/* FORGOT PASSWORD MODAL */}
        {forgotModal && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-8 w-96 flex flex-col items-center">
              <h3 className="text-xl font-bold mb-4">Forgot Password</h3>
              <InputField
                icon={<Mail size={18} className="text-gray-400" />}
                type="email"
                name="forgotEmail"
                placeholder="Enter your email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
              />
              {forgotMessage && <p className="text-sm text-green-500 mb-4">{forgotMessage}</p>}
              <div className="flex gap-4">
                <button
                  onClick={handleForgotPassword}
                  className="py-2 px-4 bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-semibold transition"
                >
                  Send Reset Link
                </button>
                <button
                  onClick={() => {
                    setForgotModal(false);
                    setForgotEmail("");
                    setForgotMessage("");
                  }}
                  className="py-2 px-4 border rounded-xl font-semibold hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Auth;

// ------------------ InputField Component ------------------

function InputField({
  icon,
  type,
  name,
  placeholder,
  value,
  onChange,
  error,
  togglePassword,
  showPassword,
}) {
  return (
    <div className="relative w-full mb-6">
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        autoComplete="on"
        placeholder=" "
        className="peer w-full border border-rose-200 rounded-xl px-12 py-4 pr-12 text-black focus:outline-none focus:ring-2 focus:ring-rose-400"
      />
      <label
        className={`absolute left-12 text-sm bg-white px-1 transition-all duration-200 
          ${
            value
              ? "-top-2 text-rose-500 text-xs"
              : "top-4 text-gray-400"
          }`}
      >
        {placeholder}
      </label>
      {togglePassword && (
        <button
          type="button"
          onClick={togglePassword}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      )}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
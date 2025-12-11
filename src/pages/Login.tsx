
import { LoginForm } from "../components/login-form"
import { motion } from "framer-motion";
const LoginPage = () => {
  return (
    <div className="w-full max-w-sm flex flex-col mx-auto justify-center h-screen">
       <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
      <LoginForm/>
      </motion.div>
    </div>
  )
}

export default LoginPage

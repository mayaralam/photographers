import { ErrorMessage, Field, Form, Formik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
export default function login() {
  const navigate = useNavigate();
  const validationSchema = yup.object({
    email: yup
      .string()
      .required("مطلوب")
      .test(
        "is-valid",
        "أدخل بريدًا إلكترونيًا أو رقم هاتف صالحًا",
        (value) => {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          const phoneRegex = /^[0-9]{10,15}$/;
          return emailRegex.test(value) || phoneRegex.test(value);
        }
      ),
    password: yup.string().required("مطلوب"),
  });

  const handleLogin = (values, { resetForm }) => {
    const { email, password } = values;
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (u) => (u.email === email || u.phone === email) && u.password === password
    );
    if (foundUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(foundUser));
      toast.success("!تم تسجيل الدخول بنجاح");
      resetForm();
      navigate("/");
    } else {
      toast.error("بريد إلكتروني أو كلمة مرور غير صحيحة");
    }
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 min-h-99 mt-18 container mx-auto shadow-lg rounded-lg overflow-hidden px-4 md:w-6xl w-lg">
      <div className="flex flex-col justify-center px-8 py-12 bg-white dark:bg-gray-800 text-right">
        <h2 className="text-3xl font-bold mb-2 text-gray-800 dark:text-gray-200">تسجيل الدخول</h2>
        <p className="text-gray-500 dark:text-gray-300 mb-6">مرحباً بك مرة أخرى</p>

        <Formik
          initialValues={{ email: "", password: "" }}
          onSubmit={handleLogin}
          validationSchema={validationSchema}
        >
          <Form className="space-y-6">
            <div>
              <label className="block mb-1 font-medium text-gray-700 dark:text-gray-200">
                البريد الإلكتروني
              </label>
              <Field
                type="email"
                name="email"
                placeholder="example@email.com"
                className="w-full px-4 py-3 border rounded-lg text-right"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-700 dark:text-gray-200">
                كلمة المرور
              </label>
              <Field
                type="password"
                name="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 border rounded-lg text-right"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>
            <div className="flex justify-between items-center text-sm text-gray-600 dark:text-gray-200">
              <label className="flex items-center gap-2">
                <Field type="checkbox" name="remember" />
                <span>تذكرني</span>
              </label>
              <a href="#" className="text-blue-600 hover:underline">
                نسيت كلمة المرور؟
              </a>
            </div>
            <button
              type="submit"
              className="w-full cursor-pointer bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              تسجيل الدخول
            </button>
            <p className="text-sm text-gray-600 dark:text-gray-200 text-center">
              ليس لديك حساب؟{" "}
              <a href="/register" className="text-blue-600 hover:underline">
                سجل الآن
              </a>
            </p>
            <div className="text-center text-gray-500 dark:text-gray-200">أو</div>
            <div className="flex justify-center gap-4">
              <button
                type="button"
                className="bg-blue-800 text-white px-4 py-2 rounded-lg"
              >
                Facebook
              </button>
              <button
                type="button"
                className="bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Google
              </button>
            </div>
          </Form>
        </Formik>
      </div>
      <div
        className="bg-cover bg-center bg-no-repeat hidden md:block"
        style={{ backgroundImage: "url('src/assets/log.png')" }}
      ></div>
    </div>
  );
}

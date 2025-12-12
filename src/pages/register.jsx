import { ErrorMessage, Field, Form, Formik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
export default function Register() {
  const navigate = useNavigate();
  const validationSchema = yup.object({
    email: yup.string().email("البريد غير صالح").required("مطلوب"),
    password: yup.string().min(6, "الحد الأدنى 6 أحرف").required("مطلوب"),
    name: yup.string().min(3, "الحد الأدنى 3 أحرف").required("مطلوب"),
    phone: yup
      .string()
      .matches(/^[0-9]{10,15}$/, "أدخل رقم هاتف صحيح")
      .required("مطلوب"),
  });
  const handleSubmit = (values, { resetForm }) => {
    const newUser = {
      username: values.username,
      email: values.email,
      password: values.password,
      phone: values.phone,
    };
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));
    toast.success("!التسجيل ناجح");
    resetForm();
    navigate("/login");
  };
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[83vh] mt-18 container mx-auto shadow-lg rounded-lg overflow-hidden px-4 md:w-6xl w-lg">
        <div className="flex flex-col justify-center px-8 py-12 bg-white dark:bg-gray-800 text-right">
          <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-200">
            أنشئ حسابك و احجز جلسة تصويرك الآن
          </h2>
          <p className="text-gray-500 dark:text-gray-300 mb-6">مرحباً بك</p>
          <Formik
            initialValues={{ email: "", password: "", name: "", phone: "" }}
            onSubmit={handleSubmit}
            validationSchema={validationSchema}
          >
            {() => (
              <Form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-200">
                    الاسم الكامل
                  </label>
                  <Field
                    name="name"
                    type="text"
                    placeholder="أدخل اسمك"
                    className="w-full p-3 border rounded mt-1 text-right"
                  />
                  <ErrorMessage
                    name="name"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-200">
                    البريد الإلكتروني
                  </label>
                  <Field
                    name="email"
                    type="email"
                    placeholder="أدخل بريدك"
                    className="w-full p-3 border rounded mt-1 text-right"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-200">
                    كلمة المرور
                  </label>
                  <Field
                    name="password"
                    type="password"
                    placeholder="اختر كلمة مرور"
                    className="w-full p-3 border rounded mt-1 text-right"
                  />
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-200">
                    رقم الهاتف
                  </label>
                  <Field
                    name="phone"
                    type="text"
                    placeholder="أدخل رقم هاتفك"
                    className="w-full p-3 border rounded mt-1 text-right"
                  />
                  <ErrorMessage
                    name="phone"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>
                <ErrorMessage
                  name="agree"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
                <div className="text-center text-sm text-gray-600 dark:text-gray-200 mt-6">
                  لديك حساب بالفعل؟{" "}
                  <a href="/login" className="text-blue-600 hover:underline">
                    تسجيل الدخول
                  </a>
                </div>
                <button
                  type="submit"
                  className="cursor-pointer w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"
                >
                  إنشاء حساب
                </button>
              </Form>
            )}
          </Formik>
        </div>
        <div
          className="bg-cover bg-center bg-no-repeat hidden md:block"
          style={{ backgroundImage: "url('src/assets/log.png')" }}
        ></div>
      </div>
    </div>
  );
}

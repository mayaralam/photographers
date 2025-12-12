import Nav from "../components/nav";
import { toast } from "react-hot-toast";
import Footer from "../components/footer";
export default function contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    toast.success(".تم ارسال طلبك بنجاح! سنعود إليك قريبًا");
  };
  return (
    <>
      <Nav />
      <section class="bg-gradient-to-r from-blue-600 to-purple-700 text-white mx-auto py-20 px-6 text-center rounded-lg">
        <h2 class="text-2xl font-bold mb-4">احجز موعدك معنا</h2>
        <p class="text-lg text-purple-100 max-w-2xl mx-auto">
          نحن متخصصون في التصوير الفوتوغرافي الاحترافي لجميع المناسبات. املأ
          النموذج أدناه وسنتواصل معك في أقرب وقت ممكن.
        </p>
      </section>
      <section class="bg-white container mx-auto dark:bg-gray-900 rounded-lg shadow-lg py-16 px-6 text-right border border-gray-300 dark:border-gray-700 mt-7">
        <div class="max-w-2xl mx-auto">
          <h2 class="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
            نموذج حجز الموعد
          </h2>
          <p class="text-lg text-gray-600 dark:text-gray-300 mb-8">
            املأ البيانات التالية وسنتواصل معك خلال 24 ساعة
          </p>
          <form onSubmit={handleSubmit} class="space-y-6">
            <div>
              <label class="block text-gray-700 dark:text-gray-200 font-medium mb-1">
                * الاسم الكامل
              </label>
              <input
                type="text"
                placeholder="أدخل اسمك الكامل"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
              />
            </div>
            <div>
              <label class="block text-gray-700 dark:text-gray-200 font-medium mb-1">
                * البريد الإلكتروني
              </label>
              <input
                type="email"
                placeholder="example@email.com"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
              />
            </div>
            <div>
              <label class="block text-gray-700 dark:text-gray-200 font-medium mb-1">
                * رقم الجوال
              </label>
              <input
                type="tel"
                placeholder="05xxxxxxxx"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
              />
            </div>
            <div>
              <label class="block text-gray-700 dark:text-gray-200 font-medium mb-1">
                * التاريخ المفضل للموعد
              </label>
              <input
                type="date"
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
              />
            </div>
            <div>
              <label class="block text-gray-700 dark:text-gray-200 font-medium mb-1">
                * نوع التصوير
              </label>
              <select
                required
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
              >
                <option value="">اختر نوع التصوير</option>
                <option>تصوير أفراح</option>
                <option>تصوير بورتريه</option>
                <option>تصوير تجاري</option>
                <option>تصوير منتجات</option>
                <option>تصوير أطفال</option>
              </select>
            </div>
            <div>
              <label class="block text-gray-700 dark:text-gray-200 font-medium mb-1">
                رسالتك
              </label>
              <textarea
                rows="4"
                placeholder="أخبرنا المزيد عن احتياجاتك..."
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
              ></textarea>
            </div>
            <div class="text-center">
              <button
                type="submit"
                class="bg-blue-600 cursor-pointer text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                إرسال الطلب
              </button>
              <p class="text-sm text-gray-500 dark:text-gray-200 mt-2">
                * جميع الحقول مطلوبة
              </p>
            </div>
          </form>
        </div>
      </section>
      <section class="bg-gray-100 dark:bg-base-100 py-16 px-6 text-right">
        <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div class="bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition">
            <div class="flex justify-center mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-10 w-10 text-blue-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
              ساعات العمل
            </h3>
            <p class="text-gray-600 dark:text-gray-300">
              السبت - الخميس: 9 صباحاً - 8 مساءً
            </p>
          </div>
          <div class="bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition">
            <div class="flex justify-center mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-10 w-10 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M16 12H8m0 0l-4 4m4-4l-4-4m12 4h-4m0 0l4 4m-4-4l4-4M3 8v8a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2z"
                />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
              البريد الإلكتروني
            </h3>
            <p class="text-gray-600 dark:text-gray-300">info@photostudio.sa</p>
          </div>
          <div class="bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition">
            <div class="flex justify-center mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-10 w-10 text-red-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 5a2 2 0 012-2h3.28a2 2 0 011.41.59l1.83 1.83a2 2 0 010 2.83l-1.06 1.06a16.001 16.001 0 006.59 6.59l1.06-1.06a2 2 0 012.83 0l1.83 1.83a2 2 0 01.59 1.41V19a2 2 0 01-2 2h-1C9.163 21 3 14.837 3 7V5z"
                />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
              اتصل بنا
            </h3>
            <p class="text-gray-600 dark:text-gray-300">+966 50 123 4567</p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

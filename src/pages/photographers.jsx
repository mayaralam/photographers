import Nav from "../components/nav";
import ph1 from "../assets/ph1.png";
import ph2 from "../assets/ph2.jpg";
import ph3 from "../assets/ph3.jpg";
import ph4 from "../assets/ph4.png";
import ph5 from "../assets/ph5.jpg";
import ph6 from "../assets/ph6.png";
import { toast } from "react-hot-toast";
import Footer from "../components/footer";
export default function photographers() {
  const handleBooking = () => {
    toast.success("تم الحجز");
  };
  return (
    <>
      <Nav />
      <section class="bg-gradient-to-b from-purple-700 to-purple-900 text-white py-20 px-6 text-center rounded-lg mb-10">
        <div class="flex justify-center mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-14 w-14 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 7h2l2-3h10l2 3h2a2 2 0 012 2v10a2 2 0 01-2 2H3a2 2 0 01-2-2V9a2 2 0 012-2z"
            />
            <circle
              cx="12"
              cy="13"
              r="4"
              stroke="currentColor"
              stroke-width="2"
              fill="none"
            />
          </svg>
        </div>
        <h2 class="text-2xl font-bold mb-4">اكتشف أفضل المصورين المحترفين</h2>
        <p class="text-lg text-purple-100 max-w-2xl mx-auto">
          احجز مع أفضل المصورين في منطقتك. مصورون محترفون لجميع المناسبات -
          حفلات الزفاف، المناسبات، البورتريه، والمزيد
        </p>
      </section>
      <div class="container mx-auto px-4 grid grid-cols-2 md:grid-cols-3 gap-8 bg-base-100 mb-7">
        <div class="border rounded-lg p-6 shadow hover:shadow-lg transition">
          <img
            src={ph1}
            alt="خالد الحربي"
            class="rounded-md mb-4 w-full h-48 object-cover transform transition duration-300 hover:scale-105"
          />
          <h3 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3 text-right">
            خالد الحربي
          </h3>
          <p class="text-gray-600 dark:text-gray-200 mb-2 text-right">
            التصوير التجاري والإعلاني
          </p>
          <p class="text-gray-500 dark:text-gray-300 mb-2 text-right">
            الرياض، السعودية
          </p>
          <p class="text-yellow-500 mb-2 text-right"> (150 تقييم ) ★★★★★ </p>
          <p class="text-gray-500 dark:text-gray-300 mb-2 text-right">
            10 سنوات خبرة
          </p>
          <p class="dark:text-blue-300 text-blue-500 font-semibold mb-4 text-right">
            السعر يبدأ من 2200 ريال
          </p>
          <button
            onClick={handleBooking}
            class="bg-blue-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            احجز الآن
          </button>
        </div>
        <div class="border rounded-lg p-6 shadow hover:shadow-lg transition">
          <img
            src={ph2}
            alt="سارة العتيبي"
            class="rounded-md mb-4 w-full h-48 object-cover transform transition duration-300 hover:scale-105 "
          />
          <h3 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3 text-right">
            سارة العتيبي
          </h3>
          <p class="text-gray-600 dark:text-gray-200 mb-2 text-right">
            التصوير العائلي والأفراد
          </p>
          <p class="text-gray-500 dark:text-gray-300 mb-2 text-right">
            جدة، السعودية
          </p>
          <p class="text-yellow-500 mb-2 text-right">(92 تقييم) ★★★★★ </p>
          <p class="text-gray-500 dark:text-gray-300 mb-2 text-right">
            {" "}
            سنوات خبرة 5
          </p>
          <p class="text-blue-500 dark:text-blue-300 font-semibold mb-4 text-right">
            السعر يبدأ من 1800 ريال
          </p>
          <button
            onClick={handleBooking}
            class="bg-blue-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            احجز الآن
          </button>
        </div>
        <div class="border rounded-lg p-6 shadow hover:shadow-lg transition">
          <img
            src={ph3}
            alt="أحمد الشريف"
            class="rounded-md mb-4 w-full h-48 object-cover transform transition duration-300 hover:scale-105 "
          />
          <h3 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3 text-right">
            أحمد الشريف
          </h3>
          <p class="text-gray-600 dark:text-gray-200 mb-2 text-right">
            تصوير الفعاليات والمناسبات
          </p>
          <p class="text-gray-500 dark:text-gray-300 mb-2 text-right">
            الاسكندرية، مصر
          </p>
          <p class="text-yellow-500 mb-2 text-right"> (127 تقييم) ★★★★★ </p>
          <p class="text-gray-500 dark:text-gray-300 mb-2 text-right">
            8 سنوات خبرة
          </p>
          <p class="text-blue-500 dark:text-blue-300 font-semibold mb-4 text-right">
            السعر يبدأ من 3000 جنيه
          </p>
          <button
            onClick={handleBooking}
            class="bg-blue-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            احجز الآن
          </button>
        </div>
        <div class="border rounded-lg p-6 shadow hover:shadow-lg transition">
          <img
            src={ph4}
            alt="ليلى السلام"
            class="rounded-md mb-4 w-full h-48 object-cover transform transition duration-300 hover:scale-105 "
          />
          <h3 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3 text-right">
            ليلى السلام
          </h3>
          <p class="text-gray-600 dark:text-gray-200 mb-2 text-right">
            تصوير حفلات الزفاف
          </p>
          <p class="text-gray-500 dark:text-gray-300 mb-2 text-right">
            القاهرة، مصر
          </p>
          <p class="text-yellow-500 mb-2 text-right"> (143 تقييم) ★★★★★ </p>
          <p class="text-gray-500 dark:text-gray-300 mb-2 text-right">
            12 سنوات خبرة
          </p>
          <p class="text-blue-500 dark:text-blue-300 font-semibold mb-4 text-right">
            السعر يبدأ من 4500 جنيه
          </p>
          <button
            onClick={handleBooking}
            class="bg-blue-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            احجز الآن
          </button>
        </div>
        <div class="border rounded-lg p-6 shadow hover:shadow-lg transition">
          <img
            src={ph5}
            alt="عمر الحربي"
            class="rounded-md mb-4 w-full h-48 object-cover transform transition duration-300 hover:scale-105 "
          />
          <h3 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3 text-right">
            عمر الحربي
          </h3>
          <p class="text-gray-600 dark:text-gray-200 mb-2 text-right">
            تصوير المنتجات والطعام
          </p>
          <p class="text-gray-500 dark:text-gray-300 mb-2 text-right">
            مكة، السعودية
          </p>
          <p class="text-yellow-500 mb-2 text-right"> (110 تقييم) ★★★★★ </p>
          <p class="text-gray-500 dark:text-gray-300 mb-2 text-right">
            6 سنوات خبرة
          </p>
          <p class="text-blue-500 dark:text-blue-300 font-semibold mb-4 text-right">
            السعر يبدأ من 3000 ريال
          </p>
          <button
            onClick={handleBooking}
            class="bg-blue-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            احجز الآن
          </button>
        </div>
        <div class="border rounded-lg p-6 shadow hover:shadow-lg transition">
          <img
            src={ph6}
            alt="نورة الكتبي"
            class="rounded-md mb-4 w-full h-48 object-cover transform transition duration-300 hover:scale-105 "
          />
          <h3 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3 text-right">
            نورة الكتبي
          </h3>
          <p class="text-gray-600 dark:text-gray-200 mb-2 text-right">
            تصوير الأطفال واللقطات العفوية
          </p>
          <p class="text-gray-500 dark:text-gray-300 mb-2 text-right">
            الرياض، السعودية
          </p>
          <p class="text-yellow-500 mb-2 text-right"> (88 تقييم) ★★★★★ </p>
          <p class="text-gray-500 dark:text-gray-300 mb-2 text-right">
            6 سنوات خبرة
          </p>
          <p class="text-blue-500 dark:text-blue-300 font-semibold mb-4 text-right">
            السعر يبدأ من 1500 ريال
          </p>
          <button
            onClick={handleBooking}
            class="bg-blue-600 cursor-pointer text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            احجز الآن
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
}

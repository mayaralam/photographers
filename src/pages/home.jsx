import Nav from "../components/nav";
import { useNavigate } from "react-router-dom";
import Footer from "../components/footer";
import src1 from "../assets/src1.jpg";
import src2 from "../assets/src2.jpg";
import src3 from "../assets/src3.jpg";
export default function home() {
  const navigate = useNavigate();
  return (
    <>
      <Nav />
      <div className="bg-gradient-to-b from-gray-100 to-white dark:from-gray-800 dark:to-gray-900 ">
        <div class="container mx-auto py-16 px-6 text-center">
          <h1 class="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4">
            اعثر على أفضل المصورين المحترفين
          </h1>
          <p class="text-lg text-gray-600 dark:text-gray-300 mb-8">
            اكتشف مصورين موهوبين في منطقتك واحجز جلسة تصوير احترافية لمناسباتك
            الخاصة
          </p>

          <div class="max-w-xl mx-auto flex items-center gap-2 mb-12">
            <button class="bg-black text-white px-6 py-3 rounded-lg cursor-pointer transition">
              بحث
            </button>
            <input
              type="text"
              placeholder="...ابحث عن مصور أو نوع التصوير"
              class="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
            />
          </div>
          <div class="flex justify-center gap-30 text-center text-gray-700 dark:text-gray-300">
            <div>
              <div class="text-xl font-bold">4.9/5</div>
              <div>تقييم العملاء</div>
            </div>

            <div>
              <div class="text-xl font-bold">2000+</div>
              <div>جلسة تصوير</div>
            </div>
            <div>
              <div class="text-xl font-bold">500+</div>
              <div>مصور محترف</div>
            </div>
          </div>
        </div>
        <div className="bg-white  dark:bg-gray-900">
          <section class="py-16 px-6 container mx-auto text-right">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center">
              خدماتنا الفوتوغرافية
            </h2>
            <p class="text-lg text-gray-600 dark:text-gray-300 mb-12 text-center">
              نقدم مجموعة متنوعة من خدمات التصوير الاحترافي
            </p>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div class="bg-gray-50 bg-gradient-to-b dark:from-gray-800 dark:to-gray-900  p-6 rounded-lg shadow hover:shadow-lg transition">
                <img
                  src={src1}
                  alt="تصوير الأعراس"
                  class="rounded-md mb-4 w-full h-55 object-cover transform transition duration-300 hover:scale-105"
                />
                <h3 class="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                  تصوير الأعراس
                </h3>
                <p class="text-gray-600 dark:text-gray-300">
                  نوثق أجمل أيام حياتكم بلمسة فنية راقية، لتبقى الذكريات خالدة
                  ومليئة بالمشاعر.
                </p>
              </div>

              <div class="bg-gray-50 bg-gradient-to-b dark:from-gray-800 dark:to-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition">
                <img
                  src={src2}
                  alt="تصوير المناظر الطبيعية"
                  class="rounded-md mb-4 w-full h-55 object-cover transform transition duration-300 hover:scale-105"
                />
                <h3 class="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                  تصوير المناظر الطبيعية
                </h3>
                <p class="text-gray-600 dark:text-gray-300">
                  نلتقط روعة الطبيعة وجمالها الساحر في صور تأسر الأنظار وتخلد
                  جمال الأماكن.
                </p>
              </div>

              <div class="bg-gray-50 bg-gradient-to-b dark:from-gray-800 dark:to-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition">
                <img
                  src={src3}
                  alt="تصوير البورتريه"
                  class="rounded-md mb-4 w-full h-55 object-cover transform transition duration-300 hover:scale-105"
                />
                <h3 class="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                  تصوير البورتريه
                </h3>
                <p class="text-gray-600 dark:text-gray-300">
                  جلسات تصوير شخصية احترافية تبرز جمالك الفردي وشخصيتك المميزة
                  في كل لقطة.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
      <div className="bg-gradient-to-b from-blue-700 to-blue-900">
        <section class="container mx-auto text-white py-16 px-6 text-center rounded-lg">
          <h2 class="text-2xl font-bold mb-4">هل أنت مصور محترف؟</h2>
          <p class="text-lg text-gray-300 mb-8">
            انضم إلى منصتنا وابدأ في الحصول على عملك اليوم
          </p>
          <div class="flex flex-col md:flex-row justify-center gap-4">
            <button
              onClick={() => navigate("/register")}
              class="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
            >
              سجل كمصور
            </button>
            <button
              onClick={() => navigate("/about")}
              class="cursor-pointer bg-white text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              معرفة المزيد
            </button>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}

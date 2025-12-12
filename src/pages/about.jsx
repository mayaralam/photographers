import Nav from "../components/nav";
import pic from "../assets/pic.png";
import us from "../assets/us.png";
import { useNavigate } from "react-router-dom";
import Footer from "../components/footer";
export default function about() {
  const navigate = useNavigate();
  return (
    <>
      <Nav />
      <section class="bg-black text-white mx-auto py-20 px-6 text-center">
        <h2 class="text-2xl font-bold mb-4">من نحن</h2>
        <p class="text-lg text-gray-300 max-w-2xl mx-auto">
          نربط بين المواهب الإبداعية والعملاء لخلق ذكريات لا تُنسى
        </p>
      </section>
      <section class="container mx-auto py-16 px-6">
        <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <img
              src={pic}
              alt="استوديو تصوير احترافي"
              class="rounded-lg shadow-lg w-full h-auto object-cover"
            />
          </div>
          <div class="text-right">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              رسالتنا
            </h2>
            <p class="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
              نحن منصة رائدة في مجال حجز المصورين المحترفين، نسعى لتسهيل عملية
              العثور على المصور المثالي لكل مناسبة. سواء كنت تبحث عن مصور لحفل
              زفافك، جلسة تصوير عائلية، أو تصوير منتجات تجارية، نحن هنا
              لمساعدتك.
            </p>
            <p class="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mt-4">
              نؤمن بأن كل لحظة تستحق أن يتم توثيقها بشكل احترافي، ولهذا نوفر
              شبكة واسعة من المصورين المحترفين ذوي الخبرة والإبداع العالي.
            </p>
          </div>
        </div>
      </section>
      <div className="bg-gray-100 dark:bg-gray-700">
        <section class="container mx-auto py-16 px-6 text-center">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-12">
            قيمنا
          </h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-right">
            <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition">
              <div class="flex justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-10 w-10 text-purple-600"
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
              <h3 class="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                الإبداع
              </h3>
              <p class="text-gray-600 dark:text-gray-300">
                ندعم الإبداع والابتكار في كل جلسة تصوير نقوم بها
              </p>
            </div>
            <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition">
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
                    d="M5.121 17.804A4 4 0 017 16h10a4 4 0 011.879.804M15 11a3 3 0 11-6 0 3 3 0 016 0zM19 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                التعاون
              </h3>
              <p class="text-gray-600 dark:text-gray-300">
                نبني علاقات قوية مع مصورينا وعملائنا لنحقق نتائج مميزة
              </p>
            </div>
            <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition">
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
                    d="M4 8c0-2.21 1.79-4 4-4 1.54 0 2.88.99 3.44 2.36C12.12 4.99 13.46 4 15 4c2.21 0 4 1.79 4 4 0 4.42-7 10-7 10s-7-5.58-7-10z"
                  />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                الشغف
              </h3>
              <p class="text-gray-600 dark:text-gray-300">
                نحب ما نقوم به ونسعى لتقديم تجربة استثنائية لكل عميل
              </p>
            </div>
            <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition">
              <div class="flex justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-10 w-10 text-yellow-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 12l2 2 4-4M7 21h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                الاحترافية
              </h3>
              <p class="text-gray-600 dark:text-gray-300">
                نختار مصورين محترفين ذوي خبرة عالية لضمان أفضل جودة
              </p>
            </div>
          </div>
        </section>
      </div>
      <div className="bg-white dark:bg-gray-800">
        <section class="container mx-auto py-16 px-6">
          <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div class="text-right">
              <h2 class="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                قصتنا
              </h2>
              <p class="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-4">
                بدأت رحلتنا في عام 2020 برؤية بسيطة: تسهيل عملية العثور على
                المصور المثالي. لاحظنا أن العديد من الأشخاص يواجهون صعوبة في
                إيجاد مصورين محترفين يتناسبون مع احتياجاتهم وميزانياتهم.
              </p>
              <p class="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-4">
                منذ ذلك الحين، نمت منصتنا لتضم أكثر من 500 مصور محترف في مختلف
                المجالات، وساعدنا آلاف العملاء في توثيق لحظاتهم المميزة.
              </p>
              <p class="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                اليوم، نحن فخورون بكوننا المنصة الأولى في المنطقة لحجز المصورين
                المحترفين، ونواصل التطور لتقديم أفضل تجربة ممكنة لعملائنا.
              </p>
            </div>

            <div>
              <img
                src={us}
                alt="فريق عمل يتناقش"
                class="rounded-lg shadow-lg w-full h-[95vh] object-cover"
              />
            </div>
          </div>
        </section>
      </div>
      <section class="container mx-auto mb-5 bg-gradient-to-r from-blue-600 to-purple-700 text-white py-14 px-6 text-center rounded-lg">
        <h2 class="text-2xl font-bold mb-4">هل أنت مستعد لحجز مصورك؟</h2>
        <p class="text-lg text-purple-100 max-w-2xl mx-auto mb-8">
          استكشف شبكتنا من المصورين المحترفين واعثر على المصور المثالي لمناسبتك
          القادمة
        </p>
        <button
          onClick={() => navigate("/photographers")}
          class="bg-white cursor-pointer text-blue-700 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition"
        >
          تصفح المصورين
        </button>
      </section>
      <Footer />
    </>
  );
}

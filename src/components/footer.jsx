export default function footer() {
  return (
    <div>
      <footer class="bg-gray-900 text-white py-12 px-6 text-right">
        <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h4 class="text-lg font-semibold mb-2">روابط سريعة</h4>
            <ul class="space-y-2 text-gray-300">
              <li>
                <a href="#" class="hover:text-white">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#" class="hover:text-white">
                  المصورين
                </a>
              </li>
              <li>
                <a href="#" class="hover:text-white">
                  من نحن
                </a>
              </li>
              <li>
                <a href="#" class="hover:text-white">
                  تواصل معنا
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 class="text-lg font-semibold mb-2">تواصل معنا</h4>
            <ul class="space-y-2 text-gray-300">
              <li>info@lensphoto.com</li>
              <li>+966 50 123 4567</li>
              <li>الرياض، المملكة العربية السعودية</li>
            </ul>
          </div>

          <div>
            <h4 class="text-lg font-semibold mb-2">خدماتنا</h4>
            <ul class="space-y-2 text-gray-300">
              <li>
                <a href="#" class="hover:text-white">
                  تصوير الأفراح
                </a>
              </li>
              <li>
                <a href="#" class="hover:text-white">
                  تصوير البورتريه
                </a>
              </li>
              <li>
                <a href="#" class="hover:text-white">
                  التصوير التجاري
                </a>
              </li>
              <li>
                <a href="#" class="hover:text-white">
                  تصوير المنتجات
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 class="text-xl font-bold mb-2">لينس فوتو</h3>
            <p class="text-gray-300">
              منصة الحجز الأولى للمصورين المحترفين في الوطن العربي
            </p>
          </div>
        </div>

        <div class="mt-10 text-center text-gray-500 text-sm">
          © 2025 لينس فوتو. جميع الحقوق محفوظة.
        </div>
      </footer>
    </div>
  );
}

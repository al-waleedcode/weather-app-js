// 💡 ملاحظة: يجب أن تحصل على مفتاح API خاص بك مجاناً من openweathermap.org
// لقد وضعت لك مفتاحاً هنا لغرض التجربة، لكن يفضل إنشاء حسابك الخاص مستقبلاً.
const apiKey = '8d2a13f7dfdbce7925c4e9f7cc9eb4e2'; // قم بتغييره لاحقاً بمفتاحك
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

// استخدام Async / Await لجلب البيانات بطريقة حديثة واحترافية
async function getWeather() {
    const cityInput = document.getElementById('cityInput').value.trim();
    const weatherResult = document.getElementById('weatherResult');
    const errorMessage = document.getElementById('errorMessage');

    // التأكد من إدخال اسم مدينة
    if (cityInput === "") {
        alert("يرجى إدخال اسم المدينة!");
        return;
    }

    try {
        // بناء رابط الـ API (نضيف units=metric للحصول على الحرارة بالمئوي، و lang=ar للغة العربية)
        const response = await fetch(`${apiUrl}?q=${cityInput}&appid=${apiKey}&units=metric&lang=ar`);
        
        // التحقق مما إذا كانت المدينة غير موجودة (خطأ 404)
        if (!response.ok) {
            throw new Error('City not found');
        }

        // تحويل الاستجابة إلى JSON
        const data = await response.json();

        // إخفاء رسالة الخطأ إن وجدت
        errorMessage.classList.add('hidden');

        // تحديث واجهة المستخدم بالبيانات
        document.getElementById('cityName').textContent = data.name;
        document.getElementById('temperature').textContent = `${Math.round(data.main.temp)}°C`;
        document.getElementById('description').textContent = data.weather[0].description;
        document.getElementById('humidity').textContent = `${data.main.humidity}%`;
        document.getElementById('windSpeed').textContent = `${data.wind.speed} m/s`;

        // جلب أيقونة الطقس الديناميكية
        const iconCode = data.weather[0].icon;
        document.getElementById('weatherIcon').src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

        // إظهار قسم النتائج
        weatherResult.classList.remove('hidden');

    } catch (error) {
        // في حال حدوث خطأ (مثل إدخال اسم مدينة خاطئ)
        weatherResult.classList.add('hidden');
        errorMessage.classList.remove('hidden');
    }
}
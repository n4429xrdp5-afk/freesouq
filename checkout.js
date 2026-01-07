export function renderCheckout(item = 'خدمة مميزة') {
    return `
        <div class="max-w-4xl mx-auto px-4 py-12">
            <h1 class="text-3xl font-bold text-slate-800 mb-8 text-center">إتمام الدفع الآمن</h1>
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <!-- Payment Form -->
                <div class="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
                    <h2 class="text-xl font-bold mb-6">معلومات الدفع</h2>
                    
                    <div class="space-y-6">
                        <div class="flex gap-4">
                            <button class="flex-1 border-2 border-primary bg-blue-50 rounded-xl py-3 flex flex-col items-center gap-1">
                                <span class="font-bold">البطاقة البنكية</span>
                                <span class="text-[10px] text-slate-500">Visa / MasterCard</span>
                            </button>
                            <button class="flex-1 border border-slate-200 rounded-xl py-3 flex flex-col items-center gap-1 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
                                <span class="font-bold">Apple Pay</span>
                                <span class="text-[10px] text-slate-500">دفع سريع</span>
                            </button>
                        </div>

                        <div class="space-y-4">
                            <div>
                                <label class="block text-sm font-bold text-slate-700 mb-1">رقم البطاقة</label>
                                <input type="text" placeholder="**** **** **** ****" class="w-full px-4 py-3 rounded-xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all">
                            </div>
                            <div class="flex gap-4">
                                <div class="flex-1">
                                    <label class="block text-sm font-bold text-slate-700 mb-1">تاريخ الانتهاء</label>
                                    <input type="text" placeholder="MM/YY" class="w-full px-4 py-3 rounded-xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all">
                                </div>
                                <div class="flex-1">
                                    <label class="block text-sm font-bold text-slate-700 mb-1">رمز الأمان (CVV)</label>
                                    <input type="text" placeholder="***" class="w-full px-4 py-3 rounded-xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all">
                                </div>
                            </div>
                            <div>
                                <label class="block text-sm font-bold text-slate-700 mb-1">اسم حامل البطاقة</label>
                                <input type="text" placeholder="الاسم كما هو على البطاقة" class="w-full px-4 py-3 rounded-xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all">
                            </div>
                        </div>

                        <button onclick="alert('شكراً لك! تم الدفع بنجاح (محاكاة)'); navigateTo('dashboard');" class="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-green-700 transition-all">
                            تأكيد الدفع والطلب
                        </button>
                        <p class="text-center text-xs text-slate-400 mt-4">✓ جميع معاملاتك مشفرة وآمنة تماماً بموجب سياسة الموقع</p>
                    </div>
                </div>

                <!-- Order Summary -->
                <div class="space-y-6">
                    <div class="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
                        <h2 class="text-xl font-bold mb-6">ملخص الطلب</h2>
                        <div class="flex items-start gap-4 mb-6 pb-6 border-b">
                            <div class="w-20 h-20 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                                <img src="service_coding.png" class="w-full h-full object-cover" alt="">
                            </div>
                            <div>
                                <h4 class="font-bold text-slate-800 leading-snug">${item}</h4>
                                <p class="text-sm text-slate-500 mt-1">تطوير وبرمجة • تسليم خلال 3 أيام</p>
                            </div>
                        </div>

                        <div class="space-y-3 mb-6">
                            <div class="flex justify-between text-slate-600">
                                <span>سعر الخدمة</span>
                                <span>$45.00</span>
                            </div>
                            <div class="flex justify-between text-slate-600">
                                <span>رسوم المنصة (5%)</span>
                                <span>$2.25</span>
                            </div>
                            <div class="flex justify-between text-slate-600">
                                <span>الضريبة (15%)</span>
                                <span>$6.75</span>
                            </div>
                        </div>

                        <div class="flex justify-between items-center pt-6 border-t border-dashed">
                            <span class="text-xl font-bold text-slate-800">الإجمالي النهائي</span>
                            <span class="text-2xl font-bold text-primary">$54.00</span>
                        </div>
                    </div>

                    <div class="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                        <h3 class="font-bold text-blue-800 mb-2 flex items-center gap-2">🛡️ ضمان فري سوق</h3>
                        <p class="text-blue-700 text-sm leading-relaxed">نحن نضمن حقوقك بالكامل. لا يتم تحويل المبلغ للمستقل إلا بعد استلامك للعمل بشكل كامل ومرضٍ.</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}
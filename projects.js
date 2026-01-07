export function renderProjects() {
    return `
        <div class="bg-slate-100 py-8">
            <div class="max-w-7xl mx-auto px-4">
                <h1 class="text-3xl font-bold text-slate-800 mb-2">معرض المشاريع</h1>
                <p class="text-slate-600">تصفح المشاريع المفتوحة وقدم عرضك الآن</p>
            </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 py-12">
            <div class="flex flex-col lg:flex-row gap-8">
                <!-- Project Filter Sidebar -->
                <aside class="w-full lg:w-72 space-y-6">
                    <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 class="font-bold mb-4">تصفية حسب</h3>
                        <div class="space-y-4">
                            <div>
                                <label class="block text-sm font-semibold mb-2">الميزانية</label>
                                <select class="w-full border rounded-lg p-2 text-sm">
                                    <option>الكل</option>
                                    <option>$25 - $50</option>
                                    <option>$50 - $100</option>
                                    <option>$100 - $500</option>
                                    <option>أكثر من $500</option>
                                </select>
                            </div>
                            <div>
                                <label class="block text-sm font-semibold mb-2">تاريخ النشر</label>
                                <select class="w-full border rounded-lg p-2 text-sm">
                                    <option>الأحدث</option>
                                    <option>اليوم</option>
                                    <option>هذا الأسبوع</option>
                                </select>
                            </div>
                            <button class="w-full bg-primary text-white py-2 rounded-lg font-bold text-sm">تطبيق الفلاتر</button>
                        </div>
                    </div>
                </aside>

                <!-- Project List -->
                <div class="flex-1 space-y-4">
                    ${renderProjectBigCard('برمجة متجر إلكتروني متعدد التجار (مثل امازون)', 'برمجة وتطوير', '1,500$ - 3,000$', '5 عروض', 'منذ يوم')}
                    ${renderProjectBigCard('تصميم شعار وتطبيقات الهوية البصرية لمطعم برجر', 'تصميم جرافيك', '150$ - 250$', '12 عرض', 'منذ ساعتين')}
                    ${renderProjectBigCard('إدارة حسابات تواصل اجتماعي لشركة طبية', 'تسويق رقمي', '200$ شهرياً', '8 عروض', 'منذ 5 ساعات')}
                    ${renderProjectBigCard('تعليق صوتي احترافي لكتاب مسموع (باللغة العربية)', 'صوتيات', '100$ - 200$', '3 عروض', 'منذ 15 دقيقة')}
                    ${renderProjectBigCard('تحسين أداء موقع ووردبريس وزيادة سرعته', 'برمجة وتطوير', '50$ - 150$', '20 عرض', 'منذ يومين')}
                </div>
            </div>
        </div>
    `;
}

function renderProjectBigCard(title, cat, budget, bids, time) {
    return `
        <div class="bg-white p-6 rounded-xl border border-slate-200 hover:border-primary transition-all shadow-sm">
            <div class="flex justify-between items-start mb-4">
                <div>
                    <h3 class="text-xl font-bold text-slate-800 hover:text-primary cursor-pointer mb-2">${title}</h3>
                    <div class="flex gap-4 text-sm text-slate-500">
                        <span class="flex items-center gap-1">📂 ${cat}</span>
                        <span class="flex items-center gap-1">⏰ ${time}</span>
                        <span class="flex items-center gap-1">📄 ${bids}</span>
                    </div>
                </div>
                <div class="text-left">
                    <p class="text-green-600 font-bold text-xl">${budget}</p>
                </div>
            </div>
            <p class="text-slate-600 mb-6 leading-relaxed line-clamp-2">نبحث عن خبير لديه خبرة سابقة في هذا المجال للقيام بالعمل المطلوب بدقة واحترافية عالية مع الالتزام بالوقت المحدد المتفق عليه...</p>
            <div class="flex justify-between items-center pt-4 border-t">
                <div class="flex items-center gap-2">
                    <div class="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">ص</div>
                    <span class="text-sm font-semibold">صاحب المشروع: خالد م.</span>
                </div>
                <button class="bg-primary/10 text-primary hover:bg-primary hover:text-white px-6 py-2 rounded-lg font-bold transition-all">أضف عرضك الآن</button>
            </div>
        </div>
    `;
}
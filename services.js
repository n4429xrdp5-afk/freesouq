export function renderServices(category = 'all') {
    const categories = [
        { id: 'all', name: 'الكل' },
        { id: 'design', name: 'تصميم جرافيك' },
        { id: 'coding', name: 'برمجة وتطوير' },
        { id: 'writing', name: 'كتابة وترجمة' },
        { id: 'marketing', name: 'تسويق رقمي' },
        { id: 'video', name: 'فيديو وأنيميشن' }
    ];

    return `
        <div class="bg-slate-100 py-8">
            <div class="max-w-7xl mx-auto px-4">
                <h1 class="text-3xl font-bold text-slate-800 mb-2">تصفح الخدمات</h1>
                <p class="text-slate-600">اعثر على الموهبة المثالية لمشروعك القادم</p>
            </div>
        </div>

        <div class="max-w-7xl mx-auto px-4 py-12">
            <div class="flex flex-col lg:flex-row gap-8">
                <!-- Sidebar Filters -->
                <aside class="w-full lg:w-64 space-y-8">
                    <div>
                        <h3 class="font-bold text-lg mb-4 border-b pb-2">التصنيفات</h3>
                        <div class="space-y-2">
                            ${categories.map(cat => `
                                <label class="flex items-center gap-3 cursor-pointer group">
                                    <input type="radio" name="cat" ${cat.id === category ? 'checked' : ''} class="w-4 h-4 text-primary">
                                    <span class="group-hover:text-primary transition-colors">${cat.name}</span>
                                </label>
                            `).join('')}
                        </div>
                    </div>

                    <div>
                        <h3 class="font-bold text-lg mb-4 border-b pb-2">نطاق السعر</h3>
                        <div class="space-y-4">
                            <input type="range" class="w-full accent-primary" min="5" max="1000" step="5">
                            <div class="flex justify-between text-sm text-slate-500">
                                <span>$5</span>
                                <span>$1000</span>
                            </div>
                        </div>
                    </div>
                </aside>

                <!-- Grid -->
                <div class="flex-1">
                    <div class="flex justify-between items-center mb-6">
                        <span class="text-slate-500">تم العثور على 423 خدمة</span>
                        <select class="bg-white border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-1 focus:ring-primary">
                            <option>الأكثر مبيعاً</option>
                            <option>الأحدث</option>
                            <option>السعر: من الأقل</option>
                            <option>السعر: من الأعلى</option>
                        </select>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        ${renderServiceItem('إنشاء متجر شوبيفاي احترافي', 'service_coding.png', '150', '4.9', 'علي حسن')}
                        ${renderServiceItem('تصميم بوستات سوشيال ميديا (10 بوستات)', 'service_design.png', '40', '5.0', 'أمل الرويلي')}
                        ${renderServiceItem('كتابة مقالات متوافقة مع SEO باللغة العربية', 'service_writing.png', '15', '4.8', 'محمد عماد')}
                        ${renderServiceItem('مونتاج فيديو ترويجي لشركتك', 'service_design.png', '80', '4.7', 'بدر القحطاني')}
                        ${renderServiceItem('تطوير لوحة تحكم ذكية بنظام PHP', 'service_coding.png', '300', '5.0', 'ياسر خالد')}
                        ${renderServiceItem('ترجمة نصوص تقنية متخصصة', 'service_writing.png', '25', '4.9', 'نورة العبدالله')}
                    </div>

                    <!-- Pagination -->
                    <div class="mt-12 flex justify-center gap-2">
                        <button class="w-10 h-10 flex items-center justify-center bg-white border rounded-lg text-slate-400">></button>
                        <button class="w-10 h-10 flex items-center justify-center bg-primary text-white rounded-lg">1</button>
                        <button class="w-10 h-10 flex items-center justify-center bg-white border rounded-lg">2</button>
                        <button class="w-10 h-10 flex items-center justify-center bg-white border rounded-lg">3</button>
                        <button class="w-10 h-10 flex items-center justify-center bg-white border rounded-lg text-slate-400"><</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderServiceItem(title, img, price, rating, author) {
    return `
        <div class="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
            <div class="h-40 bg-slate-100">
                <img src="${img}" class="w-full h-full object-cover" alt="">
            </div>
            <div class="p-4">
                <div class="flex items-center gap-2 mb-2">
                    <img src="user_avatar.png" class="w-5 h-5 rounded-full" alt="">
                    <span class="text-xs font-semibold text-slate-600">${author}</span>
                </div>
                <h4 class="font-bold text-slate-800 mb-3 line-clamp-2 h-10 hover:text-primary cursor-pointer">${title}</h4>
                <div class="flex items-center gap-1 text-yellow-500 text-sm mb-4">
                    <span>★</span> <span>${rating}</span>
                </div>
                <div class="flex justify-between items-center border-t pt-4">
                    <span class="text-primary font-bold">تبدأ من $${price}</span>
                    <button onclick="navigateTo('checkout', {item: '${title}'})" class="text-xs bg-slate-50 text-slate-700 font-bold px-3 py-2 rounded-md hover:bg-primary hover:text-white transition-all">اطلب الخدمة</button>
                </div>
            </div>
        </div>
    `;
}
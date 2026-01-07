export function renderHome() {
    return `
        <!-- Hero Section -->
        <section class="hero-section text-white py-20 px-4">
            <div class="max-w-7xl mx-auto flex flex-col items-center text-center">
                <h1 class="text-4xl md:text-6xl font-bold mb-6 leading-tight">منصة سوق العمل الحر العربي <br> <span class="text-blue-200">خدماتك في متناول يدك</span></h1>
                <p class="text-xl mb-10 max-w-2xl text-blue-50 opacity-90">انجز أعمالك من خلال التعاقد مع أفضل المستقلين العرب، أو ابدأ بجني المال كمستقل متميز في مجالك.</p>
                <div class="flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <button onclick="navigateTo('projects')" class="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-slate-100 transition-all text-lg shadow-lg">ابحث عن مشاريع</button>
                    <button onclick="navigateTo('services')" class="bg-blue-600 border border-blue-400 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-500 transition-all text-lg shadow-lg">تصفح الخدمات</button>
                </div>
                <div class="mt-12 flex items-center gap-8 text-blue-100 text-sm font-medium flex-wrap justify-center">
                    <span class="flex items-center gap-2">✓ ضمان حقوقك</span>
                    <span class="flex items-center gap-2">✓ دعم فني 24/7</span>
                    <span class="flex items-center gap-2">✓ طرق دفع آمنة</span>
                </div>
            </div>
        </section>

        <!-- Stats Section -->
        <section class="py-12 bg-white border-b">
            <div class="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                    <div class="text-3xl font-bold text-primary mb-1">50K+</div>
                    <div class="text-slate-500">مستقل مسجل</div>
                </div>
                <div>
                    <div class="text-3xl font-bold text-primary mb-1">12K+</div>
                    <div class="text-slate-500">مشروع مكتمل</div>
                </div>
                <div>
                    <div class="text-3xl font-bold text-primary mb-1">1M$</div>
                    <div class="text-slate-500">مدفوعات آمنة</div>
                </div>
                <div>
                    <div class="text-3xl font-bold text-primary mb-1">4.8/5</div>
                    <div class="text-slate-500">تقييم المستخدمين</div>
                </div>
            </div>
        </section>

        <!-- Top Services -->
        <section class="py-20 bg-slate-50">
            <div class="max-w-7xl mx-auto px-4">
                <div class="flex justify-between items-end mb-10">
                    <div>
                        <h2 class="text-3xl font-bold text-slate-800 mb-2">أهم الخدمات المميزة</h2>
                        <p class="text-slate-500">استعرض أفضل ما يقدمه خبراؤنا في مختلف المجالات</p>
                    </div>
                    <button onclick="navigateTo('services')" class="text-primary font-semibold hover:underline">عرض الكل</button>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    ${renderServiceCard('تصميم شعار احترافي وعصري لعلامتك التجارية', 'service_design.png', '50', 'أحمد كمال')}
                    ${renderServiceCard('تطوير متجر إلكتروني متكامل باستخدام سلة أو زد', 'service_coding.png', '120', 'سارة محمد')}
                    ${renderServiceCard('كتابة محتوى متوافق مع SEO لموقعك أو مدونتك', 'service_writing.png', '30', 'ياسين علي')}
                </div>
            </div>
        </section>

        <!-- New Projects -->
        <section class="py-20 bg-white">
            <div class="max-w-7xl mx-auto px-4">
                <div class="flex justify-between items-end mb-10">
                    <div>
                        <h2 class="text-3xl font-bold text-slate-800 mb-2">أحدث المشاريع المفتوحة</h2>
                        <p class="text-slate-500">كن أول من يقدم عرضاً على هذه المشاريع</p>
                    </div>
                    <button onclick="navigateTo('projects')" class="text-primary font-semibold hover:underline">استكشف المشاريع</button>
                </div>

                <div class="space-y-4">
                    ${renderProjectItem('تطبيق موبايل لنظام إدارة مطاعم', 'برمجة وتطوير', '500$ - 1000$', 'منذ 3 ساعات')}
                    ${renderProjectItem('تصميم الهوية البصرية لشركة عقارات ناشئة', 'تصميم جرافيك', '200$ - 400$', 'منذ ساعة')}
                    ${renderProjectItem('ترجمة كتاب من اللغة الإنجليزية إلى العربية (100 صفحة)', 'ترجمة وكتابة', '300$ - 600$', 'منذ 30 دقيقة')}
                </div>
            </div>
        </section>

        <!-- Testimonials -->
        <section class="py-20 bg-blue-600 text-white overflow-hidden relative">
            <div class="max-w-7xl mx-auto px-4 relative z-10 text-center">
                <h2 class="text-3xl font-bold mb-12">ماذا يقول عملاؤنا؟</h2>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div class="bg-blue-700/50 p-6 rounded-2xl backdrop-blur-sm">
                        <p class="text-lg italic mb-6">"تجربة رائعة جداً، وجدت مصمماً محترفاً في دقائق وتم تسليم العمل بجودة تفوق التوقعات."</p>
                        <div class="flex items-center gap-4 justify-center">
                            <img src="user_avatar.png" class="w-12 h-12 rounded-full border-2 border-white/20" alt="">
                            <div class="text-right">
                                <p class="font-bold">فهد السديري</p>
                                <p class="text-sm text-blue-200">صاحب عمل</p>
                            </div>
                        </div>
                    </div>
                    <div class="bg-blue-700/50 p-6 rounded-2xl backdrop-blur-sm">
                        <p class="text-lg italic mb-6">"بصفتي مبرمجاً، FreeSouq وفر لي منصة احترافية للوصول للعملاء في منطقة الخليج بكل سهولة."</p>
                        <div class="flex items-center gap-4 justify-center">
                            <img src="user_avatar.png" class="w-12 h-12 rounded-full border-2 border-white/20" alt="">
                            <div class="text-right">
                                <p class="font-bold">مريم القاسمي</p>
                                <p class="text-sm text-blue-200">مستقلة</p>
                            </div>
                        </div>
                    </div>
                    <div class="bg-blue-700/50 p-6 rounded-2xl backdrop-blur-sm">
                        <p class="text-lg italic mb-6">"أفضل ما في المنصة هو ضمان حقوق الطرفين وسرعة الدعم الفني."</p>
                        <div class="flex items-center gap-4 justify-center">
                            <img src="user_avatar.png" class="w-12 h-12 rounded-full border-2 border-white/20" alt="">
                            <div class="text-right">
                                <p class="font-bold">خالد بن علي</p>
                                <p class="text-sm text-blue-200">صاحب شركة</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;
}

function renderServiceCard(title, img, price, author) {
    return `
        <div class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-all group">
            <div class="h-48 overflow-hidden bg-slate-200">
                <img src="${img}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="${title}">
            </div>
            <div class="p-5">
                <div class="flex items-center gap-2 mb-3">
                    <img src="user_avatar.png" class="w-6 h-6 rounded-full" alt="">
                    <span class="text-xs text-slate-500">${author}</span>
                </div>
                <h3 class="font-bold text-slate-800 mb-4 line-clamp-2 h-12">${title}</h3>
                <div class="flex justify-between items-center border-t border-slate-50 pt-4">
                    <span class="text-primary font-bold">تبدأ من $${price}</span>
                    <button onclick="navigateTo('checkout', {item: '${title}'})" class="bg-slate-100 text-slate-700 px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-primary hover:text-white transition-colors">اشتري الآن</button>
                </div>
            </div>
        </div>
    `;
}

function renderProjectItem(title, category, budget, time) {
    return `
        <div class="flex flex-col md:flex-row items-start md:items-center justify-between p-6 bg-slate-50 rounded-xl border border-transparent hover:border-primary/20 hover:bg-white transition-all gap-4">
            <div>
                <h3 class="text-lg font-bold text-slate-800 mb-1">${title}</h3>
                <div class="flex gap-4 text-sm text-slate-500">
                    <span class="flex items-center gap-1">📁 ${category}</span>
                    <span class="flex items-center gap-1">⏱️ ${time}</span>
                </div>
            </div>
            <div class="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                <span class="text-lg font-bold text-green-600">${budget}</span>
                <button onclick="navigateTo('projects')" class="bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-sm">قدم عرض</button>
            </div>
        </div>
    `;
}
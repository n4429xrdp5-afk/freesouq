export function renderDashboard(user) {
    return `
        <div class="max-w-7xl mx-auto px-4 py-12">
            <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <!-- User Profile Sidebar -->
                <aside class="space-y-6">
                    <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                        <div class="relative inline-block mb-4">
                            <img src="user_avatar.png" class="w-24 h-24 rounded-full border-4 border-white shadow-md mx-auto" alt="">
                            <span class="absolute bottom-1 right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full"></span>
                        </div>
                        <h2 class="text-xl font-bold text-slate-800">${user.name}</h2>
                        <p class="text-slate-500 text-sm mb-4">${user.type === 'freelancer' ? 'مستقل متميز' : 'صاحب عمل'}</p>
                        <div class="flex justify-center gap-2 mb-6">
                            <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">موثق</span>
                            <span class="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">★ 4.9</span>
                        </div>
                        <button class="w-full bg-slate-100 text-slate-700 py-2 rounded-lg font-bold hover:bg-slate-200 transition-all mb-2">تعديل الملف</button>
                        <button onclick="window.location.reload()" class="w-full text-red-500 py-2 rounded-lg font-bold hover:bg-red-50 transition-all">تسجيل خروج</button>
                    </div>

                    <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        <h3 class="font-bold mb-4">الرصيد</h3>
                        <div class="text-3xl font-bold text-slate-800 mb-1">$${user.balance.toFixed(2)}</div>
                        <p class="text-sm text-slate-500 mb-4">الرصيد المتاح للسحب</p>
                        <button class="w-full bg-primary text-white py-2 rounded-lg font-bold shadow-md">سحب الأرباح</button>
                    </div>
                </aside>

                <!-- Dashboard Content -->
                <div class="lg:col-span-3 space-y-8">
                    <!-- Quick Stats -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div class="bg-white p-6 rounded-2xl border-r-4 border-blue-500 shadow-sm">
                            <p class="text-slate-500 text-sm mb-1">طلبات قيد التنفيذ</p>
                            <p class="text-2xl font-bold text-slate-800">4</p>
                        </div>
                        <div class="bg-white p-6 rounded-2xl border-r-4 border-green-500 shadow-sm">
                            <p class="text-slate-500 text-sm mb-1">طلبات مكتملة</p>
                            <p class="text-2xl font-bold text-slate-800">18</p>
                        </div>
                        <div class="bg-white p-6 rounded-2xl border-r-4 border-yellow-500 shadow-sm">
                            <p class="text-slate-500 text-sm mb-1">رسائل جديدة</p>
                            <p class="text-2xl font-bold text-slate-800">2</p>
                        </div>
                    </div>

                    <!-- Tabs -->
                    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div class="flex border-b">
                            <button class="px-6 py-4 border-b-2 border-primary text-primary font-bold">أحدث الطلبات</button>
                            <button class="px-6 py-4 text-slate-500 font-bold hover:text-slate-800">العروض المقدمة</button>
                            <button class="px-6 py-4 text-slate-500 font-bold hover:text-slate-800">الخدمات النشطة</button>
                        </div>
                        <div class="p-6">
                            <div class="overflow-x-auto">
                                <table class="w-full text-right">
                                    <thead>
                                        <tr class="text-slate-400 text-sm border-b">
                                            <th class="pb-4 font-semibold">المشروع/الخدمة</th>
                                            <th class="pb-4 font-semibold">العميل</th>
                                            <th class="pb-4 font-semibold">المبلغ</th>
                                            <th class="pb-4 font-semibold">الحالة</th>
                                            <th class="pb-4 font-semibold"></th>
                                        </tr>
                                    </thead>
                                    <tbody class="divide-y divide-slate-100">
                                        <tr>
                                            <td class="py-4">
                                                <div class="font-bold text-slate-800">تصميم واجهة متجر</div>
                                                <div class="text-xs text-slate-400">منذ يومين</div>
                                            </td>
                                            <td class="py-4 text-sm">عبدالله ف.</td>
                                            <td class="py-4 font-bold">$120</td>
                                            <td class="py-4">
                                                <span class="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs">قيد التنفيذ</span>
                                            </td>
                                            <td class="py-4">
                                                <button onclick="navigateTo('messages')" class="text-primary hover:underline text-sm font-bold">مراسلة</button>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td class="py-4">
                                                <div class="font-bold text-slate-800">برمجة تطبيق توصيل</div>
                                                <div class="text-xs text-slate-400">منذ أسبوع</div>
                                            </td>
                                            <td class="py-4 text-sm">مؤسسة النهضة</td>
                                            <td class="py-4 font-bold">$850</td>
                                            <td class="py-4">
                                                <span class="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">مكتمل</span>
                                            </td>
                                            <td class="py-4">
                                                <button class="text-primary hover:underline text-sm font-bold">التفاصيل</button>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}
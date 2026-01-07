export function renderAuth(type = 'login') {
    const isLogin = type === 'login';
    return `
        <div class="max-w-md mx-auto my-20 px-4">
            <div class="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
                <div class="text-center mb-8">
                    <h2 class="text-3xl font-bold text-slate-800 mb-2">${isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}</h2>
                    <p class="text-slate-500">${isLogin ? 'أهلاً بك مجدداً في FreeSouq' : 'انضم لأكبر تجمع للمستقلين العرب'}</p>
                </div>

                <form class="space-y-4">
                    ${!isLogin ? `
                        <div>
                            <label class="block text-sm font-bold text-slate-700 mb-1">الاسم الكامل</label>
                            <input type="text" placeholder="مثال: أحمد محمد" class="w-full px-4 py-3 rounded-xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all" required>
                        </div>
                        <div>
                            <label class="block text-sm font-bold text-slate-700 mb-1">نوع الحساب</label>
                            <select id="userType" class="w-full px-4 py-3 rounded-xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all">
                                <option value="freelancer">مستقل (أبحث عن عمل)</option>
                                <option value="client">صاحب مشاريع (أبحث عن مستقلين)</option>
                            </select>
                        </div>
                    ` : ''}
                    <div>
                        <label class="block text-sm font-bold text-slate-700 mb-1">البريد الإلكتروني</label>
                        <input type="email" placeholder="email@example.com" class="w-full px-4 py-3 rounded-xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all" required>
                    </div>
                    <div>
                        <label class="block text-sm font-bold text-slate-700 mb-1">كلمة المرور</label>
                        <input type="password" placeholder="••••••••" class="w-full px-4 py-3 rounded-xl bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-primary outline-none transition-all" required>
                    </div>
                    
                    ${isLogin ? `
                        <div class="flex justify-between items-center text-sm">
                            <label class="flex items-center gap-2 cursor-pointer text-slate-600">
                                <input type="checkbox" class="accent-primary"> تذكرني
                            </label>
                            <a href="#" class="text-primary hover:underline">نسيت كلمة المرور؟</a>
                        </div>
                    ` : ''}

                    <button type="submit" class="w-full bg-primary text-white py-3 rounded-xl font-bold text-lg shadow-lg hover:bg-blue-700 transition-all mt-4">
                        ${isLogin ? 'دخول' : 'إنشاء الحساب'}
                    </button>
                </form>

                <div class="mt-8 pt-6 border-t border-slate-100 text-center">
                    <p class="text-slate-600">
                        ${isLogin ? 'ليس لديك حساب؟' : 'لديك حساب بالفعل؟'}
                        <button onclick="navigateTo('${isLogin ? 'register' : 'login'}')" class="text-primary font-bold hover:underline">
                            ${isLogin ? 'سجل الآن' : 'سجل دخولك'}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    `;
}
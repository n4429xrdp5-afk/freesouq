export function renderMessages() {
    return `
        <div class="max-w-6xl mx-auto px-4 py-12">
            <div class="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col md:flex-row h-[700px]">
                <!-- Chat List -->
                <div class="w-full md:w-80 border-l border-slate-200 flex flex-col">
                    <div class="p-6 border-b">
                        <h2 class="text-xl font-bold text-slate-800">الرسائل</h2>
                    </div>
                    <div class="flex-1 overflow-y-auto">
                        ${renderChatItem('خالد محمد', 'شكراً لك، سأقوم بمراجعة الملف..', '2:30 م', true)}
                        ${renderChatItem('سارة عبدالله', 'هل يمكنك إضافة خاصية البحث؟', 'أمس', false)}
                        ${renderChatItem('أحمد ياسين', 'تم تحويل المبلغ بنجاح', 'الاثنين', false)}
                    </div>
                </div>

                <!-- Chat Window -->
                <div class="flex-1 flex flex-col bg-slate-50">
                    <div class="p-4 bg-white border-b flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <img src="user_avatar.png" class="w-10 h-10 rounded-full" alt="">
                            <div>
                                <h3 class="font-bold text-slate-800">خالد محمد</h3>
                                <span class="text-xs text-green-500 font-bold">متصل الآن</span>
                            </div>
                        </div>
                        <div class="flex gap-4">
                            <button class="text-slate-400 hover:text-primary">📞</button>
                            <button class="text-slate-400 hover:text-primary">📎</button>
                        </div>
                    </div>

                    <div class="flex-1 overflow-y-auto p-6 space-y-4">
                        <div class="flex flex-col items-end">
                            <div class="bg-primary text-white p-4 rounded-2xl rounded-tr-none max-w-[80%] shadow-sm">
                                السلام عليكم، لقد انتهيت من المرحلة الأولى من المشروع، يمكنك الاطلاع عليها من المرفقات.
                            </div>
                            <span class="text-[10px] text-slate-400 mt-1">1:45 م</span>
                        </div>
                        <div class="flex flex-col items-start">
                            <div class="bg-white text-slate-700 p-4 rounded-2xl rounded-tl-none max-w-[80%] shadow-sm">
                                وعليكم السلام، شكراً جزيلاً. العمل رائع جداً، سأقوم بالمراجعة والرد عليك خلال ساعة بإذن الله.
                            </div>
                            <span class="text-[10px] text-slate-400 mt-1">2:15 م</span>
                        </div>
                        <div class="flex flex-col items-start">
                            <div class="bg-white text-slate-700 p-4 rounded-2xl rounded-tl-none max-w-[80%] shadow-sm">
                                شكراً لك، سأقوم بمراجعة الملف..
                            </div>
                            <span class="text-[10px] text-slate-400 mt-1">2:30 م</span>
                        </div>
                    </div>

                    <div class="p-4 bg-white border-t">
                        <div class="flex gap-2">
                            <input type="text" placeholder="اكتب رسالتك هنا..." class="flex-1 bg-slate-100 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none">
                            <button class="bg-primary text-white px-6 py-3 rounded-xl font-bold shadow-md hover:bg-blue-700 transition-all">إرسال</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderChatItem(name, lastMsg, time, active) {
    return `
        <div class="p-4 flex items-center gap-4 cursor-pointer hover:bg-slate-50 transition-colors ${active ? 'bg-blue-50' : ''}">
            <img src="user_avatar.png" class="w-12 h-12 rounded-full" alt="">
            <div class="flex-1 min-w-0">
                <div class="flex justify-between items-center mb-1">
                    <h4 class="font-bold text-slate-800 text-sm truncate">${name}</h4>
                    <span class="text-[10px] text-slate-400">${time}</span>
                </div>
                <p class="text-xs text-slate-500 truncate">${lastMsg}</p>
            </div>
        </div>
    `;
}
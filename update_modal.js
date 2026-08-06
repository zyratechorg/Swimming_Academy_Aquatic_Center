const fs = require('fs');
const path = require('path');

const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));

const targetStr = `<button class="absolute top-6 right-6 text-white hover:text-secondary transition-colors close-enroll-modal">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <h3 class="mb-6 text-white">Enrollment Enquiry</h3>
            <p class="text-sm text-gray-300 mb-8">Secure your spot in our upcoming batches. Our admissions team will contact you shortly.</p>
            <form class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium mb-2 text-gray-300">Student Name</label>
                        <input type="text" class="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-secondary transition-colors" placeholder="Full Name">
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2 text-gray-300">Age</label>
                        <input type="number" class="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-secondary transition-colors" placeholder="e.g. 8">
                    </div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium mb-2 text-gray-300">Phone</label>
                        <input type="tel" class="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-secondary transition-colors" placeholder="+1 (555) 000-0000">
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2 text-gray-300">Program</label>
                        <div class="relative">
                            <select class="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-secondary transition-colors appearance-none pr-10">
                                <option class="text-slate-900">Toddler Water Safety</option>
                                <option class="text-slate-900">Youth Development</option>
                                <option class="text-slate-900">Adult Fitness</option>
                            </select>
                            <div class="pointer-events-none absolute inset-y-0 right-2 flex items-center px-3 text-white/70">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>
                    </div>
                </div>`;

const replaceStr = `<button class="absolute top-6 right-6 text-slate-900 dark:text-white hover:text-secondary dark:hover:text-secondary transition-colors close-enroll-modal">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <h3 class="mb-6 text-slate-900 dark:text-white">Enrollment Enquiry</h3>
            <p class="text-sm text-slate-600 dark:text-gray-300 mb-8">Secure your spot in our upcoming batches. Our admissions team will contact you shortly.</p>
            <form class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium mb-2 text-slate-700 dark:text-gray-300">Student Name</label>
                        <input type="text" class="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-white/10 border border-gray-300 dark:border-white/20 text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-secondary transition-colors" placeholder="Full Name">
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2 text-slate-700 dark:text-gray-300">Age</label>
                        <input type="number" class="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-white/10 border border-gray-300 dark:border-white/20 text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-secondary transition-colors" placeholder="e.g. 8">
                    </div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium mb-2 text-slate-700 dark:text-gray-300">Phone</label>
                        <input type="tel" class="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-white/10 border border-gray-300 dark:border-white/20 text-slate-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-secondary transition-colors" placeholder="+1 (555) 000-0000">
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2 text-slate-700 dark:text-gray-300">Program</label>
                        <div class="relative">
                            <select class="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-white/10 border border-gray-300 dark:border-white/20 text-slate-900 dark:text-white focus:outline-none focus:border-secondary transition-colors appearance-none pr-10">
                                <option class="text-slate-900">Toddler Water Safety</option>
                                <option class="text-slate-900">Youth Development</option>
                                <option class="text-slate-900">Adult Fitness</option>
                            </select>
                            <div class="pointer-events-none absolute inset-y-0 right-2 flex items-center px-3 text-gray-500 dark:text-white/70">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                            </div>
                        </div>
                    </div>
                </div>`;

files.forEach(file => {
    const filePath = path.join(__dirname, file);
    let content = fs.readFileSync(filePath, 'utf8');
    if (content.includes(targetStr)) {
        content = content.replace(targetStr, replaceStr);
        fs.writeFileSync(filePath, content, 'utf8');
        console.log('Updated ' + file);
    }
});

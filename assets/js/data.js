window.AyntechData = {
  PHASES: [
    {
      id: 'infra', title: 'البنية التحتية', color: '#1D9E75',
      tasks: [
        { id: 'docker-image', title: 'Docker Image جاهز للتوزيع', desc: 'بناء image موحد لـ BE + FE + EG يتثبت عند العميل بأمر واحد. أساس كل deployment.' },
        { id: 'installer', title: 'Installer / Deployment Package', desc: 'حزمة تثبيت كاملة — docker-compose أو Helm Chart — العميل يشغّلها وتقوم المنصة تلقائياً.' },
        { id: 'cicd', title: 'CI/CD Pipeline للـ 3 repos', desc: 'GitHub Actions يبني ويختبر BE-AYNTECH و FE-AYNTECH و EG-AYNTECH بشكل منسق تلقائياً.' },
        { id: 'testing', title: 'Automated Testing', desc: 'اختبارات تلقائية تشتغل قبل كل release تضمن إن المنصة شغالة 100% قبل التوزيع.' },
      ]
    },
    {
      id: 'database', title: 'قاعدة البيانات — DB per Client', color: '#7F77DD',
      tasks: [
        { id: 'db-schema', title: 'DB Schema per Client', desc: 'كل تثبيت عند عميل له DB منفصلة. تصميم يضمن العزل الكامل والأمان بين العملاء.' },
        { id: 'migrations', title: 'Auto Migrations', desc: 'عند تحديث المنصة عند العميل، قاعدة البيانات تتحدث تلقائياً بدون فقدان بيانات.' },
        { id: 'backup', title: 'Backup Strategy', desc: 'نسخ احتياطية تلقائية لكل عميل — مجدولة ومحمية — وإمكانية استعادة سريعة.' },
      ]
    },
    {
      id: 'release', title: 'إدارة الإصدارات', color: '#378ADD',
      tasks: [
        { id: 'versioning', title: 'Versioning System', desc: 'نظام إصدارات واضح — كل عميل يعرف إصداره الحالي وكيف يحدّث للإصدار الجديد.' },
        { id: 'autoupdate', title: 'Auto Update للعملاء', desc: 'العميل يضغط زر واحد أو يشتغل تلقائياً — تحديث المنصة بدون downtime.' },
      ]
    },
    {
      id: 'monitoring', title: 'مراقبة وجودة', color: '#EF9F27',
      tasks: [
        { id: 'logging', title: 'Centralized Logging', desc: 'ترى كل ما يصير عند كل عميل من مكان واحد — أخطاء، أداء، استخدام.' },
        { id: 'ai-monitor', title: 'AI Health Monitor Agent', desc: 'Agent ذكي يراقب الـ BE و FE و EG عند كل عميل — يكتشف المشاكل ويصلحها قبل ما العميل يحس.' },
      ]
    }
  ],
  STATUS_LABELS: { todo: 'لم يبدأ', inprogress: 'جاري', done: 'منجز', blocked: 'موقوف' },
  STATUS_CLASS: { todo: 's-todo', inprogress: 's-inprogress', done: 's-done', blocked: 's-blocked' }
};

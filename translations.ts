
export type Language = 'ar' | 'en';

export const translations = {
  ar: {
    // General & TopBar
    'platform_name': 'RadioEdu AI',
    'ask_ai': 'اسأل المرشد الذكي',
    'english_arabic': 'English / عربية',
    'level': 'مستوى',
    'followers': 'متابع',
    'xp': 'نقطة خبرة',
    'stack': 'التراكمي',
    'mri_viewer': 'عارض الرنين',
    'patient_tables': 'جداول المرضى',
    
    // Sidebar
    'nav_dashboard': 'لوحة التحكم',
    'nav_guide': 'دليل التموضع',
    'nav_pacs': 'عارض الصور',
    'nav_ai': 'المرشد الذكي',
    'nav_exam': 'مركز الامتحانات',
    'nav_vendor': 'محاكاة الأجهزة',
    'nav_portfolio': 'الملف الشخصي',

    // Dashboard
    'welcome_back': 'مرحباً بعودتك،',
    'dashboard_desc': 'إليك نظرة عامة على أدائك هذا الأسبوع.',
    'stat_cases': 'الحالات المنجزة',
    'stat_xp': 'إجمالي النقاط',
    'stat_accuracy': 'دقة التشخيص',
    'stat_hours': 'ساعات التدريب',
    'xp_analysis': 'تحليل نقاط الخبرة',
    'recent_cases': 'الحالات الأخيرة',
    'resume_training': 'استئناف التدريب',

    // Portfolio
    'edit_profile': 'تعديل الملف الشخصي',
    'total_xp': 'إجمالي النقاط',
    'cases_solved': 'حالات تم حلها',
    'accuracy': 'الدقة',
    'expertise_breakdown': 'توزيع الخبرات',
    'achievements': 'الإنجازات',

    // Positioning Guide
    'body_categories': 'أقسام الجسم',
    'cat_head_neck': 'الرأس والرقبة',
    'cat_upper': 'الأطراف العليا',
    'cat_lower': 'الأطراف السفلى',
    'cat_torso': 'الجذع',
    'patient_registration': 'تسجيل بيانات المريض',
    'p_name': 'اسم المريض',
    'p_age': 'العمر',
    'p_gender': 'الجنس',
    'p_male': 'ذكر',
    'p_female': 'أنثى',
    'enter_room': 'دخول غرفة الأشعة',
    'search_placeholder': 'ابحث عن وضعية...',

    // Simulator Metrics
    'flux_label': 'تدفق الفوتونات',
    'mean_energy': 'متوسط الطاقة',
    'hvl_label': 'طبقة القيمة النصفية',
    'hardening_alert': 'تصلب الحزمة مكتشف',
    'dose_metric': 'مقياس الجرعة',

    // General Labels
    'technical_params': 'المعايير التقنية',
    'clinical_alerts': 'تنبيهات إكلينيكية',
    'clinical_steps': 'الخطوات الإجرائية',
    'evaluation_points': 'نقاط التقييم الذكي',
    'anatomy_note_title': 'ملاحظة تشريحية إكلينيكية',
    'anatomy_note_desc': 'يتم عرض الهيكل العظمي كمرجع تشريحي أساسي للتموضع الدقيق.',
  },
  en: {
    // General & TopBar
    'platform_name': 'RadioEdu AI',
    'ask_ai': 'Ask AI Mentor',
    'english_arabic': 'العربية / English',
    'level': 'Level',
    'followers': 'Followers',
    'xp': 'XP',
    'stack': 'Stack',
    'mri_viewer': 'MRI Viewer',
    'patient_tables': 'Patient Tables',

    // Sidebar
    'nav_dashboard': 'Dashboard',
    'nav_guide': 'Positioning Guide',
    'nav_pacs': 'PACS Viewer',
    'nav_ai': 'AI Mentor',
    'nav_exam': 'Exam Center',
    'nav_vendor': 'Vendor Hub',
    'nav_portfolio': 'Portfolio',

    // Dashboard
    'welcome_back': 'Welcome back,',
    'dashboard_desc': 'Here is an overview of your performance this week.',
    'stat_cases': 'Cases Completed',
    'stat_xp': 'Total XP',
    'stat_accuracy': 'Diagnostic Accuracy',
    'stat_hours': 'Training Hours',
    'xp_analysis': 'XP Progress Analysis',
    'recent_cases': 'Recent Cases',
    'resume_training': 'Resume Training',

    // Portfolio
    'edit_profile': 'Edit Profile',
    'total_xp': 'Total XP',
    'cases_solved': 'Cases Solved',
    'accuracy': 'Accuracy',
    'expertise_breakdown': 'Expertise Breakdown',
    'achievements': 'Achievements',

    // Positioning Guide
    'body_categories': 'Body Regions',
    'cat_head_neck': 'Head & Neck',
    'cat_upper': 'Upper Extremities',
    'cat_lower': 'Lower Extremities',
    'cat_torso': 'Torso',
    'patient_registration': 'Patient Registration',
    'p_name': 'Patient Name',
    'p_age': 'Age',
    'p_gender': 'Gender',
    'p_male': 'Male',
    'p_female': 'Female',
    'enter_room': 'Enter Radiology Room',
    'search_placeholder': 'Search position...',

    // Simulator Metrics
    'flux_label': 'Photon Flux',
    'mean_energy': 'Mean Energy',
    'hvl_label': 'Half Value Layer',
    'hardening_alert': 'Beam Hardening Detected',
    'dose_metric': 'Dose Metric',

    // General Labels
    'technical_params': 'Technical Params',
    'clinical_alerts': 'Clinical Alerts',
    'clinical_steps': 'Clinical Steps',
    'evaluation_points': 'Evaluation Points',
    'anatomy_note_title': 'Clinical Anatomy Note',
    'anatomy_note_desc': 'The skeleton is displayed as a primary anatomical reference for precise positioning.',
  }
};

export type TranslationKey = keyof typeof translations.ar;

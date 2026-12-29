<?php
namespace Database\Seeders;
use App\Models\Faq;
use App\Models\Page;
use App\Models\Project;
use App\Models\Service;
use App\Models\Setting;
use App\Models\TeamMember;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
/**
 * Seeds the CMS with the real BYTE ON content (mirrors the frontend
 * fallback in frontend/src/content/fallback.ts). Safe to re-run:
 * updateOrCreate everywhere. Testimonials intentionally seeded EMPTY —
 * add real ones in the CMS; never invent them.
 */
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(['email' => 'info@byteon.sa'], [
            'name' => 'BYTE ON Admin', 'password' => Hash::make('password'), 'is_admin' => true,
        ]); // CHANGE this password immediately after first login.

        Setting::updateOrCreate(['key' => 'site'], ['value' => [
            'phone' => '+966 503150506', 'whatsapp' => 'https://wa.me/966503150506',
            'email' => 'info@byteon.sa', 'domain' => 'www.byteon.sa',
            'address' => ['en' => "Madinah Road, Al Issa'i Center, Jeddah, Saudi Arabia",
                          'ar' => 'طريق المدينة، مركز العيسائي، جدة، المملكة العربية السعودية'],
            'manager' => ['name' => 'Ahmed Elnakieb',
                'role' => ['en' => 'Technical Manager', 'ar' => 'المدير التقني'],
                'email' => 'elnakieb@byteon.sa'],
        ]]);

        // CMS colour theme — every site colour, editable in /admin > Theme.
        // Mirrors frontend DEFAULT_THEME (V2 monochrome palette).
        Setting::updateOrCreate(['key' => 'theme'], ['value' => [
            'bg' => '#060607', 'bgAlt' => '#101013', 'surface' => '#17171b',
            'surface2' => '#26262c', 'text' => '#f5f5f2', 'textMuted' => '#a9a9ae',
            'inverseBg' => '#ffffff', 'inverseText' => '#101013',
            'inverseMuted' => '#5c5c60', 'greySection' => '#e9e9e6',
            'accent' => '#ff3a17', 'silverLight' => '#f4f4f6', 'silver' => '#c9c9d1',
            'silverMid' => '#8e8e97', 'silverDark' => '#3c3c42',
            'border' => '#33333b', 'borderInverse' => '#d9d9d4',
            'buttonBg' => '#f5f5f2', 'buttonText' => '#060607',
            'buttonHoverBg' => '#c9c9d1', 'marqueeBg' => '#101013',
            'marqueeText' => '#f5f5f2', 'gradientFrom' => '#f4f4f6',
            'gradientMid' => '#b9b9c1', 'gradientTo' => '#8e8e97',
            'selectionBg' => '#f5f5f2', 'selectionText' => '#060607',
            'success' => '#34d399', 'warning' => '#fbbf24', 'error' => '#fca5a5',
        ]]);

        $services = [
            ['web-applications', 'Web Applications', 'تطبيقات الويب', 'Custom platforms, portals and internal tools built around your workflow.', 'منصات وبوابات وأدوات داخلية مصممة حول طريقة عملك.'],
            ['laravel-apis', 'Laravel Backends & APIs', 'أنظمة Laravel وواجهات API', 'Secure, documented PHP/Laravel backends that scale with your product.', 'أنظمة PHP/Laravel آمنة وموثقة تتوسع مع منتجك.'],
            ['ecommerce', 'E-Commerce', 'المتاجر الإلكترونية', 'Stores with payments, shipping and inventory that just work.', 'متاجر بالدفع والشحن والمخزون تعمل بسلاسة.'],
            ['dashboards', 'Dashboards & CMS', 'لوحات التحكم وإدارة المحتوى', 'Edit your whole site yourself — pages, portfolio, SEO — no code.', 'عدّل موقعك بالكامل بنفسك — الصفحات والأعمال والسيو — دون برمجة.'],
            ['frontends', 'Modern Frontends', 'واجهات حديثة', 'Fast Next.js frontends with 3D, motion and best-in-class SEO.', 'واجهات Next.js سريعة مع ثلاثي الأبعاد والحركة وأفضل سيو.'],
            ['support', 'Support & Maintenance', 'الدعم والصيانة', 'Updates, backups, monitoring and new features after launch.', 'تحديثات ونسخ احتياطي ومراقبة ومزايا جديدة بعد الإطلاق.'],
        ];
        foreach ($services as $i => [$slug, $en, $ar, $sen, $sar]) {
            Service::updateOrCreate(['slug' => $slug], [
                'title' => ['en' => $en, 'ar' => $ar], 'summary' => ['en' => $sen, 'ar' => $sar],
                'features' => [], 'sort_order' => $i, 'is_active' => true,
            ]);
        }

        $projects = [
            ['name' => 'Fit-i', 'domain' => 'fit-i.org', 'url' => 'https://fit-i.org'],
            ['name' => 'Lanuching', 'domain' => 'lanuching.com', 'url' => 'https://lanuching.com'],
            ['name' => 'Finnxa', 'domain' => 'finnxa.com', 'url' => 'https://finnxa.com'],
            ['name' => 'Qrinsa', 'domain' => 'qrinsa.com', 'url' => 'https://qrinsa.com'],
            ['name' => 'Alamana', 'domain' => 'alamana-eg.net', 'url' => 'https://alamana-eg.net'],
            ['name' => 'Rawasi Al Watan', 'domain' => 'rawasi-al-watan.com', 'url' => 'https://rawasi-al-watan.com'],
            ['name' => 'Abdulaziz Ministreet', 'domain' => 'abdulazizministreet.com', 'url' => 'https://abdulazizministreet.com'],
            ['name' => 'Azvyra', 'domain' => 'azvyra.byteon.cloud', 'url' => 'https://azvyra.byteon.cloud'],
            ['name' => 'Geometric Development', 'domain' => 'geometric-development.com', 'url' => 'https://geometric-development.com'],
            ['name' => 'LSC Egyptian Energy', 'domain' => 'lsc-egyptianenergy.com', 'url' => 'https://lsc-egyptianenergy.com'],
            ['name' => 'Ikomex', 'domain' => 'ikomex.net/en', 'url' => 'https://ikomex.net/en'],
            ['name' => 'WireOps', 'domain' => 'wireops.byteon.cloud', 'url' => 'https://wireops.byteon.cloud'],
        ];
        foreach ($projects as $i => $p) {
            Project::updateOrCreate(['domain' => $p['domain']], $p + [
                'category' => ['en' => 'Live website', 'ar' => 'موقع مباشر'],
                'sort_order' => $i, 'is_active' => true,
            ]);
        }

        TeamMember::updateOrCreate(['email' => 'elnakieb@byteon.sa'], [
            'name' => 'Ahmed Elnakieb', 'role' => ['en' => 'Technical Manager', 'ar' => 'المدير التقني'],
            'sort_order' => 0, 'is_active' => true,
        ]);

        $faqs = [
            ['Can I edit the website myself?', 'هل أستطيع تعديل الموقع بنفسي؟',
             'Yes. The custom CMS lets you edit pages, services, portfolio, FAQs and SEO in Arabic and English without touching code.',
             'نعم. نظام إدارة المحتوى يتيح تعديل الصفحات والخدمات والأعمال والأسئلة والسيو بالعربية والإنجليزية دون برمجة.'],
            ['Do you build Arabic and English websites?', 'هل تبنون مواقع بالعربية والإنجليزية؟',
             'Yes — full RTL Arabic and LTR English, with separate SEO metadata and URLs for each language.',
             'نعم — عربية كاملة باتجاه RTL وإنجليزية LTR، مع بيانات سيو وروابط مستقلة لكل لغة.'],
            ['Where is BYTE ON based?', 'أين مقر BYTE ON؟',
             "Jeddah, Saudi Arabia — Madinah Road, Al Issa'i Center.",
             'جدة، المملكة العربية السعودية — طريق المدينة، مركز العيسائي.'],
            ['How do we start a project?', 'كيف نبدأ مشروعًا؟',
             'Send the brief form or message us on WhatsApp at +966 503150506 and we will reply with next steps.',
             'أرسل نموذج المشروع أو راسلنا واتساب على +966 503150506 وسنرد بالخطوات التالية.'],
        ];
        foreach ($faqs as $i => [$qen, $qar, $aen, $aar]) {
            Faq::updateOrCreate(['question->en' => $qen], [
                'question' => ['en' => $qen, 'ar' => $qar], 'answer' => ['en' => $aen, 'ar' => $aar],
                'sort_order' => $i, 'is_active' => true,
            ]);
        }

        Page::updateOrCreate(['slug' => 'home'], [
            'title' => ['en' => 'Home', 'ar' => 'الرئيسية'],
            'seo_title' => ['en' => 'BYTE ON — Programming Company in Jeddah | Code. Innovate. Transform.',
                            'ar' => 'BYTE ON — شركة برمجة في جدة'],
            'seo_description' => ['en' => 'BYTE ON builds web applications, Laravel backends, e-commerce and bilingual websites in Jeddah, Saudi Arabia.',
                                  'ar' => 'BYTE ON تبني تطبيقات الويب وأنظمة Laravel والمتاجر والمواقع ثنائية اللغة في جدة.'],
            'is_active' => true,
        ]);
    }
}

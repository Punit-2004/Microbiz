const translations = {
  "en": {
    "brand": "VendorOps",
    "login_title": "Vendor Portal",
    "login_subtitle": "Login to manage your store",
    "email_label": "Email",
    "password_label": "Password",
    "login_btn": "Login",
    "no_account": "Don't have an account?",
    "register_link": "Register",

    "nav_dashboard": "Dashboard",
    "nav_products": "Products",
    "nav_sales": "Sales",
    "nav_customers": "Customers",
    "nav_discounts": "Discounts",
    "nav_profile": "Profile",
    "nav_logout": "Logout",

    "welcome": "Welcome Back 👋",
    "manage_shop": "Manage your shop and track sales",
    "tot_sales": "Total Sales",
    "total_profit": "Total Profit",
    "products": "Products",
    "orders_today": "Orders Today",
    "total_customers": "Total Customers",
    "repeated_customers": "Repeat Customers",
    "revenue": "Revenue",
    "monthly_sales": "Monthly Sales & Profit",
    "quick_actions": "Quick Actions",
    "low_stock_alert": "Low Stock Alert",
    "sales_overview": "Sales Overview",
    "popular_products": "Popular Products"
  },
  "hi": {
    "brand": "वेंडरऑप्स",
    "login_title": "विक्रेता पोर्टल",
    "login_subtitle": "अपने स्टोर को प्रबंधित करने के लिए लॉगिन करें",
    "email_label": "ईमेल",
    "password_label": "पासवर्ड",
    "login_btn": "लॉगिन करें",
    "no_account": "खाता नहीं है?",
    "register_link": "रजिस्टर करें",

    "nav_dashboard": "डैशबोर्ड",
    "nav_products": "उत्पाद",
    "nav_sales": "बिक्री",
    "nav_customers": "ग्राहक",
    "nav_discounts": "छूट",
    "nav_profile": "प्रोफ़ाइल",
    "nav_logout": "लॉगआउट",

    "welcome": "वापसी पर स्वागत है 👋",
    "manage_shop": "अपनी दुकान का प्रबंधन करें और बिक्री ट्रैक करें",
    "tot_sales": "कुल बिक्री",
    "total_profit": "कुल लाभ",
    "products": "उत्पाद",
    "orders_today": "आज के ऑर्डर",
    "total_customers": "कुल ग्राहक",
    "repeated_customers": "नियमित ग्राहक",
    "revenue": "राजस्व",
    "monthly_sales": "मासिक बिक्री और लाभ",
    "quick_actions": "त्वरित कार्य",
    "low_stock_alert": "कम स्टॉक चेतावनी",
    "sales_overview": "बिक्री अवलोकन",
    "popular_products": "लोकप्रिय उत्पाद"
  },
  "pa": {
    "brand": "ਵੈਂਡਰਆਪਸ",
    "login_title": "ਵਿਕਰੇਤਾ ਪੋਰਟਲ",
    "login_subtitle": "ਆਪਣੇ ਸਟੋਰ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰਨ ਲਈ ਲੌਗਇਨ ਕਰੋ",
    "email_label": "ਈਮੇਲ",
    "password_label": "ਪਾਸਵਰਡ",
    "login_btn": "ਲਾਗਇਨ ਕਰੋ",
    "no_account": "ਕੀ ਖਾਤਾ ਨਹੀਂ ਹੈ?",
    "register_link": "ਰਜਿਸਟਰ ਕਰੋ",

    "nav_dashboard": "ਡੈਸ਼ਬੋਰਡ",
    "nav_products": "ਉਤਪਾਦ",
    "nav_sales": "ਵਿਕਰੀ",
    "nav_customers": "ਗਾਹਕ",
    "nav_discounts": "ਛੋਟ",
    "nav_profile": "ਪ੍ਰੋਫਾਈਲ",
    "nav_logout": "ਲੌਗਆਉਟ",

    "welcome": "ਵਾਪਸੀ 'ਤੇ ਸੁਆਗਤ ਹੈ 👋",
    "manage_shop": "ਆਪਣੀ ਦੁਕਾਨ ਦਾ ਪ੍ਰਬੰਧ ਕਰੋ ਅਤੇ ਵਿਕਰੀ ਨੂੰ ਟਰੈਕ ਕਰੋ",
    "tot_sales": "ਕੁੱਲ ਵਿਕਰੀ",
    "total_profit": "ਕੁੱਲ ਲਾਭ",
    "products": "ਉਤਪਾਦ",
    "orders_today": "ਅੱਜ ਦੇ ਆਰਡਰ",
    "total_customers": "ਕੁੱਲ ਗਾਹਕ",
    "repeated_customers": "ਦੁਹਰਾਏ ਗਾਹਕ",
    "revenue": "ਆਮਦਨ",
    "monthly_sales": "ਮਹੀਨਾਵਾਰ ਵਿਕਰੀ ਅਤੇ ਲਾਭ",
    "quick_actions": "ਤੁਰੰਤ ਕਾਰਵਾਈਆਂ",
    "low_stock_alert": "ਘੱਟ ਸਟਾਕ ਚੇਤਾਵਨੀ",
    "sales_overview": "ਵਿਕਰੀ ਦੀ ਸੰਖੇਪ ਜਾਣਕਾਰੀ",
    "popular_products": "ਪ੍ਰਸਿੱਧ ਉਤਪਾਦ"
  }
};

function applyTranslations(lang) {
  const t = translations[lang] || translations['en'];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      if (el.tagName === 'INPUT' && el.type === 'button') {
        el.value = t[key];
      } else {
        el.innerHTML = t[key];
      }
    }
  });

  localStorage.setItem('site_lang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('site_lang') || 'en';
  const langSelectors = document.querySelectorAll('.lang-selector');

  langSelectors.forEach(select => {
    select.value = savedLang;
    select.addEventListener('change', (e) => {
      applyTranslations(e.target.value);
    });
  });

  applyTranslations(savedLang);
});

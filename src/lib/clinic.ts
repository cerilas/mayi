import { appConfig } from "@/lib/config";

export const CLINIC_MAP_URL = "https://share.google/UNp8yFP502cNh6NNA";
export const APPOINTMENT_PICKER_TOKEN = "[[RANDEVU_SECICI]]";
/** Clinic staff who receive an SMS for every new appointment request. */
export const APPOINTMENT_NOTIFY_PHONES = ["+905456150207", "+905304492922", "+905406172727"];

/** Europe/Istanbul is fixed at UTC+3 (no DST). Key: JS weekday, 0 = Sunday. */
export const CLINIC_HOURS: Record<number, { open: number; close: number } | null> = {
  0: null,
  1: { open: 9, close: 19 },
  2: { open: 9, close: 19 },
  3: { open: 9, close: 19 },
  4: { open: 9, close: 19 },
  5: { open: 9, close: 19 },
  6: { open: 9, close: 15 },
};

export const APPOINTMENT_RULES = {
  slotMinutes: 60,
  bookingDays: 14,
  slotCapacity: 1,
  minLeadMinutes: 60,
  maxActivePerUser: 3,
};

export function withDisclaimer(text: string): string {
  return appConfig.disclaimer.enabled ? `${text}\n\n---\n*${appConfig.disclaimer.text}*` : text;
}

const HOURS_TEXT = `**Çalışma saatlerimiz**

- **Pazartesi – Cuma:** 09:00 – 19:00
- **Cumartesi:** 09:00 – 15:00
- **Pazar:** Kapalı

Randevu ve bilgi için sohbetin başındaki **Randevu al** seçeneğini kullanabilir veya [0540 617 27 27 numaralı WhatsApp hattımızdan](https://wa.me/905406172727) doğrudan kliniğimize ulaşabilirsiniz.`;

const LOCATION_TEXT = `Kliniğimizin konumu Google Haritalar'da hazır. Aşağıdaki bağlantıya dokunarak yol tarifi alabilir, sorularınız ve randevu için [0540 617 27 27 WhatsApp hattımızdan](https://wa.me/905406172727) kliniğimizle iletişime geçebilirsiniz.

[Haritada Aç](${CLINIC_MAP_URL})`;

const ABOUT_TEXT = `## KALİTELİ EKİP KALİTELİ HİZMETİ GETİRİR
**Fizyoterapist Mahmut Yücel**

Orta öğrenimimi 30 Ağustos İlköğretim Okulu'nda tamamladıktan sonra lise eğitimimi Tekereloğlu Anadolu Lisesi'nde aldım. 2016 yılında Ankara Yıldırım Beyazıt Üniversitesi'nden fizyoterapist olarak mezun oldum ve meslek hayatıma başladım.

Daha sonra yurt dışında çalışma kararı aldım ve İngiltere, Almanya, Güney ve Kuzey Amerika'da mesleğimi icra etme fırsatı buldum. 2019 yılında Türkiye'ye tam dönüş yaparak, yıllar içinde edindiğim deneyimi paylaşmak amacıyla Nisan 2019'da Myfizyoterapi/Myfizyopilates'i kurdum. Myfizyopilates'e ek olarak 2021 yılında ikinci şubemiz Myfizyoterapi'yi açtık. Üçüncü şubemizin Adana'da kuruluşu devam etmektedir ve yılbaşına kadar açmayı planlıyoruz. Mahmut Yücel, bekar ve iki kedi babasıdır.

### Kliniğimiz
MyFizyoPilates, Gaziantep'te deneyimli fizyoterapist ekibiyle fizyoterapi ve pilates hizmetleri sunan bir kliniktir. Danışanlarımızla yakın iletişim kurmayı, randevu ve takip süreçlerini kolay ve şeffaf şekilde yürütmeyi önemsiyoruz.

### Ekibimiz
Ekibimiz, alanlarında eğitim almış ve tecrübeli fizyoterapistlerden oluşmaktadır. Her danışanımızla birebir ilgileniyor, sorularını yanıtlıyor ve klinik sürecini birlikte planlıyoruz.

Kişiye özel değerlendirme ve randevu için [0540 617 27 27 WhatsApp danışma hattımızdan](https://wa.me/905406172727) kliniğimize ulaşabilirsiniz.`;

const APP_INFO_TEXT = `## MyFizioFit (MY FizyoAI) Ne İşe Yarar?

**MyFizioFit**, MyFizyoterapi & MyFizyoPilates Kliniği (Fizyoterapist Mahmut Yücel ve ekibi) tarafından danışanlarımızın klinik süreçlerini kolaylaştırmak ve 7/24 dijital rehberlik sunmak için geliştirilmiş akıllı sağlık ve iletişim platformudur:

1. **7/24 Yapay Zeka Danışma Asistanı:** Fizyoterapi, duruş (postür), klinik pilates, egzersiz ve günlük yaşam ergonomisi hakkındaki sorularınıza anında anlaşılır ön bilgi sunar ve sizi doğru klinik sürece yönlendirir.
2. **Hızlı Randevu & Klinik İletişimi:** Kayıtlı danışanlarımız uygulama içinden tek dokunuşla randevu oluşturabilir; misafir kullanıcılarımız ise doğrudan [0540 617 27 27 WhatsApp hattımızdan](https://wa.me/905406172727) kliniğimize ulaşabilir.
3. **Kişiye Özel Egzersiz Videoları & Uzman Özeti:** Sorumlu fizyoterapistinizin size özel tanımladığı egzersiz videolarını izleyebilir, seans notlarınızın sadeleştirilmiş özetini takip edebilirsiniz.
4. **Yapay Zeka Destekli Postür Analizi:** Kamera destekli duruş ve biyomekanik analiz araçlarıyla postür takibinizi kliniğimiz eşliğinde yapabilirsiniz.

Detaylı bilgi, uzman değerlendirmesi ve danışan kaydı için [0540 617 27 27 numaralı WhatsApp hattımızdan](https://wa.me/905406172727) kliniğimize başvurabilirsiniz.`;

const APPOINTMENT_TEXT = `Randevu talebi oluşturmak için aşağıdan uygun bir gün ve saat seçin. Dilerseniz "Perşembe 14:00" gibi yazarak da isteyebilirsiniz. Talebiniz kliniğimize iletilir ve sizinle iletişime geçilerek kesinleştirilir. Hızlı destek için [0540 617 27 27 WhatsApp hattımızdan](https://wa.me/905406172727) da bize ulaşabilirsiniz.

${APPOINTMENT_PICKER_TOKEN}`;

export function usageLimitMessage(resetAt: Date): string {
  const resetLabel = new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "long", weekday: "long" }).format(resetAt);
  return `Bu haftaki ücretsiz soru hakkınız doldu. Hakkınız ${resetLabel} günü otomatik ve ücretsiz olarak yenilenir. Bu sürede geçmiş sohbetleriniz, randevu alma, konum ve çalışma saatleri kullanılmaya devam eder. Daha önce ihtiyacınız olursa [0540 617 27 27 WhatsApp hattımızdan](https://wa.me/905406172727) kliniğimizle iletişime geçebilirsiniz. Uygulamada hiçbir ücretli işlem yoktur.`;
}

export type StaticQuickActionKey = "appointment" | "location" | "hours" | "about" | "app_info";
/** Answers built per user on the server (see lib/quick-answers.ts). */
export type PersonalQuickActionKey = "therapist" | "videos" | "summary";
export type QuickActionKey = StaticQuickActionKey | PersonalQuickActionKey;

export const QUICK_ACTIONS: Record<StaticQuickActionKey, { question: string; answer: string }> = {
  appointment: { question: "Klinikten randevu almak istiyorum", answer: APPOINTMENT_TEXT },
  location: { question: "Kliniğin konumunu alabilir miyim?", answer: LOCATION_TEXT },
  hours: { question: "Kliniğin çalışma saatleri nedir?", answer: HOURS_TEXT },
  about: { question: "Mahmut Yücel kimdir?", answer: ABOUT_TEXT },
  app_info: { question: "Bu uygulama ne işe yarar?", answer: APP_INFO_TEXT },
};

export const QUICK_QUESTIONS: Record<QuickActionKey, string> = {
  appointment: QUICK_ACTIONS.appointment.question,
  location: QUICK_ACTIONS.location.question,
  hours: QUICK_ACTIONS.hours.question,
  about: QUICK_ACTIONS.about.question,
  app_info: QUICK_ACTIONS.app_info.question,
  therapist: "Sorumlu terapistim kim?",
  videos: "Bana önerilen videolar neler?",
  summary: "Fizyoterapistimin özetini görebilir miyim?",
};

export function isQuickActionKey(value: unknown): value is QuickActionKey {
  return typeof value === "string" && value in QUICK_QUESTIONS;
}

export function isStaticQuickActionKey(key: QuickActionKey): key is StaticQuickActionKey {
  return key in QUICK_ACTIONS;
}

/** Main clinic line (also the fallback when a therapist has no number on file). */
export const CLINIC_PHONE = "+905406172727";

export function toTelHref(phone: string): string | null {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("90")) digits = digits.slice(2);
  else if (digits.startsWith("0")) digits = digits.slice(1);
  return digits.length === 10 ? `tel:+90${digits}` : null;
}

/** "tel:+905406172727" → "0540 617 27 27" */
export function formatTelHref(href: string): string {
  const d = href.replace(/\D/g, "").replace(/^90/, "");
  return d.length === 10 ? `0${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8)}` : href.replace(/^tel:/, "");
}

/** Fixed-answer intents matched on short typed messages so these questions never depend on the model. */
type TypedIntentKey = Exclude<QuickActionKey, "appointment">;
const TYPED_INTENTS: Array<{ key: TypedIntentKey; pattern: RegExp }> = [
  { key: "about", pattern: /mahmut\s*y[üu]cel.*(kim|hakk[ıi]nda|tan[ıi]t)|(kim|nedir).*mahmut\s*y[üu]cel/i },
  { key: "app_info", pattern: /(bu\s*uygulama|myfiziofit|my\s*fizyo\s*ai).*(ne\s*i[şs]e\s*yarar|nedir|nas[ıi]l\s*kullan[ıi]l[ıi]r|ne\s*yap[ıi]l[ıi]r)|uygulama\s*ne\s*i[şs]e\s*yar(ar|[ıi]yor)/i },
  { key: "summary", pattern: /terapist\S*\s*[öo]zet|[öo]zetim/i },
  { key: "therapist", pattern: /terapist(im|imi|imin|imle|ime)|sorumlu\s*(fizyo)?terapist/i },
  { key: "videos", pattern: /video(lar)?(ım|im)|[öo]neri(len|lmi[sş])\s*video|bana\s.*video/i },
  { key: "hours", pattern: /(çal[ıi]şma|a[çc][ıi]l[ıi]ş|kapan[ıi]ş|mesai)\s*saat|ka[çc]a?\s*kadar\s*a[çc][ıi]k|saat\s*ka[çc]ta\s*(a[çc]|kapan)|hangi\s*g[üu]nler\s*a[çc][ıi]k/i },
  { key: "location", pattern: /(konum|adres|yol\s*tarif|harita|nerede(siniz)?|nas[ıi]l\s*gelir)/i },
];

export function matchTypedIntent(text: string): TypedIntentKey | null {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length > 120) return null;
  return TYPED_INTENTS.find((intent) => intent.pattern.test(trimmed))?.key ?? null;
}

export function sanitizeInstructionForClinicGuidance(raw: string): string {
  if (!raw) return "";
  return raw
    .replace(/Bilimsel literatür taraması yap\.?/gi, "")
    .replace(/LÜTFEN DİKKAT:[\s\S]*$/gi, "")
    .trim();
}

export function clinicFactsForAI(appointmentToolsEnabled: boolean): string {
  const booking = appointmentToolsEnabled
    ? `Kullanıcı gün ve saat verdiğinde önce check_appointment_slots ile uygunluğu kontrol et, ardından create_appointment ile talebi oluştur. Aracın sonucunu aynen bildir; araç success: true dönmedikçe randevunun alındığını asla söyleme. Saat doluysa aynı gün için uygun saatleri öner.`
    : `Bu sohbette randevuyu sen oluşturamazsın; kullanıcıyı aşağıdaki seçiciye yönlendir.`;
  return `Klinik bilgileri (bunlar kesindir, değiştirme):
- Çalışma saatleri: Pazartesi–Cuma 09:00–19:00, Cumartesi 09:00–15:00, Pazar kapalı. Randevular tam saatlerde, 1 saatliktir.
- Konum: [Haritada Aç](${CLINIC_MAP_URL})
- WhatsApp ve Telefon Danışma Hattı: 0540 617 27 27 ([WhatsApp'tan Ulaşın](https://wa.me/905406172727))
- Randevu: ${booking} Kullanıcı randevu isteyip gün veya saat belirtmediyse kısa bir cümle yaz ve yanıtının en sonuna ayrı bir satır olarak ${APPOINTMENT_PICKER_TOKEN} ekle; uygulama bunu gün/saat seçiciye çevirir. Bu işareti başka hiçbir durumda yazma.`;
}

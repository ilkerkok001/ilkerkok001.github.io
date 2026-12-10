// Yıl bilgisini otomatik güncelle
document.getElementById("year").textContent = new Date().getFullYear();

// Çeviri Sözlüğü (TR / EN / DE)
const translations = {
  tr: {
    pageTitle: "İlker Kök | Uçak & Bilgisayar Mühendisliği Portfolyosu",
    "nav.about": "Hakkımda",
    "nav.focus": "Odak Alanları",
    "nav.projects": "Projeler",
    "nav.achievements": "Başarılar",
    "nav.skills": "Yetkinlikler",
    "nav.contact": "İletişim",
    "hero.badge": "Havacılık & Yazılım Mühendisliği",
    "hero.title": 'Merhaba, ben <span class="gradient-text">İlker Kök</span>.',
    "hero.subtitle":
      "<strong>Sivas Bilim ve Teknoloji Üniversitesi</strong> bünyesinde <strong>Uçak Mühendisliği</strong> ve <strong>Bilgisayar Mühendisliği (ÇAP)</strong> eğitimi alıyorum. İtki sistemleri, mekanik tasarım, gömülü enstrümantasyon ve interaktif mühendislik simülatörleri geliştiriyorum.",
    "hero.btnProjects": "Projelerimi İncele",
    "hero.btnGithub": "GitHub Profili",
    "hero.stat1": "Mühendislik Lisansı (ÇAP)",
    "hero.stat2": "Ulusal Final Deneyimi",
    "hero.stat3": "Disiplinlerarası Üretim",
    "profile.status": "● Aktif Ar-Ge & Proje Geliştirme",
    "profile.role": "Uçak & Bilgisayar Mühendisliği • SBTÜ",
    "about.tag": "01 / HAKKIMDA",
    "about.title": "Disiplinlerarası Mühendislik Yaklaşımı",
    "about.p1":
      "Havacılık ve uzay sistemlerinin mekanik ve aerodinamik altyapısını, bilgisayar mühendisliğinin yazılım, simülasyon ve yapay zeka yetenekleriyle birleştiriyorum. Bir fikri yalnızca teorik tasarımda bırakmak yerine; SolidWorks üzerinde modelleyip, CFD analizleriyle doğrulayıp, 3D yazıcılarla prototipleyerek ve sensör/mikrodenetleyici sistemleriyle test ederek uçtan uca hayata geçirmeye odaklanıyorum.",
    "about.p2":
      "Deneysel itki test düzenekleri, otonom insansız kara araçları, havacılık ölçme ve enstrümantasyon simülatörleri ile akademik bildiri çalışmaları yürütüyorum.",
    "edu.deg1": "Uçak Mühendisliği (Lisans)",
    "edu.deg2": "Bilgisayar Mühendisliği (Çift Anadal)",
    "edu.school": "Sivas Bilim ve Teknoloji Üniversitesi",
    "edu.meta1": "İngilizce Hazırlık Tamamlandı • Devam Ediyor",
    "edu.meta2": "Programlama, Ayrık Matematik, Yapay Zeka & Bilgisayarlı Görü",
    "focus.tag": "02 / ODAK ALANLARI",
    "focus.title": "Neler Üzerinde Çalışıyorum?",
    "focus.c1Title": "İtki Sistemleri & Aerodinamik",
    "focus.c1Desc":
      "Tek kademeli eksenel jet türbini rotor tasarımı, deneysel test düzeneği geliştirme, Ansys Fluent ve OpenFOAM ile akış simülasyonları (CFD) ve OpenRocket ile uçuş analizleri.",
    "focus.c2Title": "Mekanik Tasarım & Prototipleme",
    "focus.c2Desc":
      "SolidWorks ile İHA X-frame, İKA şasi, bağımsız süspansiyon ve hidrolik disk fren montajları. Creality K1 Max üzerinde PLA ve LW-PLA filamentlerle fonksiyonel parça üretimi.",
    "focus.c3Title": "Gömülü Sistemler & Enstrümantasyon",
    "focus.c3Desc":
      "Arduino Uno / Pro Mini tabanlı veri toplama devreleri, 49E lineer Hall etkisi sensörleri ile devir (RPM) ölçümü, triyak faz kontrollü hız regülasyonu ve sensör kalibrasyonu.",
    "focus.c4Title": "Simülasyon Yazılımları & Yapay Zeka",
    "focus.c4Desc":
      "Havacılık ölçme sistemleri için etkileşimli web simülatörleri (HTML/CSS/JS) geliştirme; Makine Öğrenmesi, Derin Öğrenme ve Bilgisayarlı Görü (Computer Vision) uygulamaları.",
    "projects.tag": "03 / PROJELER",
    "projects.title": "Öne Çıkan Çalışmalarım",
    "projects.fAll": "Tümü",
    "projects.fAero": "Havacılık & İtki",
    "projects.fRobo": "Robotik & Mekanik",
    "projects.fSoft": "Yazılım & Simülasyon",
    "p1.type": "Ar-Ge / TÜBİTAK Hazırlık",
    "p1.title": "Tek Kademeli Eksenel Jet Türbini Test Düzeneği",
    "p1.desc":
      "1000W yüksek devirli motor tahrikli, triyak faz kontrollü ve 49E lineer Hall etkisi sensörü ile anlık RPM ölçümü yapan deneysel eksenel türbin test standı. SolidWorks rotor tasarımı, 3D baskı prototipleme ve TÜBİTAK 2209-A / 1002 proje hazırlığı.",
    "p2.type": "Web Simülatörü / AEE 203",
    "p2.title": "Pitot-Statik Sistem & Uçuş Aletleri Simülatörü",
    "p2.desc":
      "Ölçme ve Enstrümantasyon (AEE 203) kapsamında geliştirilen; hız göstergesi, altimetre ve varyometre prensiplerini pitot-statik arıza senaryolarıyla birlikte etkileşimli olarak gösteren web tabanlı eğitim simülatörü.",
    "p3.type": "Web Simülatörü / AEE 203",
    "p3.title": "Basınç Tarayıcı & Piezoelektrik Titreşim Analizörü",
    "p3.desc":
      "Çok kanallı statik/diferansiyel basınç tarayıcı ve piezoelektrik ivmeölçer tabanlı titreşim analizi için geliştirilmiş, sinyal ve ölçüm davranışlarını gerçek zamanlı görselleştiren interaktif laboratuvar arayüzleri.",
    "p4.type": "Otonom Robotik",
    "p4.title": "İnsansız Kara Aracı (İKA) Şasi & Süspansiyon Sistemi",
    "p4.desc":
      "Otonom robotik yarışmaları için sıfırdan tasarlanan modüler İKA şasisi, zorlu arazi koşullarına uygun bağımsız süspansiyon geometrisi ve kamera stabilizasyon bağlantı mekanizması.",
    "p5.title": "Otonom Ay Keşif Aracı (Lunar Rover) Sistem Tasarımı",
    "p5.desc":
      "Takım ASİ bünyesinde geliştirilen otonom ay yüzeyi keşif aracı mimarisi. Görev planlama, mekanik yapı ve otonomi kurgusuyla Sivas bölge 2.'liği ve Ankara Ulusal Final katılımı.",
    "p6.type": "SEAWISÉ Yarışması",
    "p6.title": "Akıllı Atık Su İzleme Sistemi",
    "p6.desc":
      '"Design the Smart Wastewater Monitoring of the Future!" yarışması kapsamında 3 kişilik ekip ile tasarlanan sensör tabanlı akıllı çevresel izleme ve veri analiz konsepti.',
    "ach.tag": "04 / BAŞARILAR & SERTİFİKALAR",
    "ach.title": "Yarışmalar, Yayınlar ve Eğitimler",
    "ach.a0Title": "Dijital Üniversite",
    "ach.a0Desc": "Dijital Üniversite Programı kapsamında 'Modern Yazılım Geliştirme' ve 'Yapay Zeka: Kolaylaştırıcı Araçlar' modüllerini almaktayım.",
    "ach.a1Title": "TUA Astro-Hackathon 2026 — Bölge 2.'liği & Ulusal Finalist",
    "ach.a1Desc": "Takım ASİ ile Cumhuriyet Teknokent Sivas etabında 2.'lik ödülü ve Ankara Ulusal Final katılımı.",
    "ach.a2Title": "Akademik Konferans Bildirisi Çalışması",
    "ach.a2Desc": "Disiplinlerarası mühendislik alanında akademik danışman eşliğinde ortak yazarlı konferans bildirisi çalışması.",
    "ach.a3Title": "T3 Vakfı SolidWorks Teknik Eğitimi",
    "ach.a3Desc": "İleri seviye 3B katı modelleme, montaj ve teknik resim uygulamaları; CSWA sertifikasyon süreci.",
    "ach.a4Title": "TEKNOFEST Mühendislik Yarışması Finalisti",
    "ach.a4Desc": "Ulusal teknoloji yarışmaları kapsamında finalist aşamasına ulaşan mühendislik projesi.",
    "ach.a5Title": "Otomotiv Kampı & BTK Akademi Sertifikaları",
    "ach.a5Desc": "Otomotiv Kampı Başarı Sertifikası ile BTK Akademi Microsoft Word ve Excel sertifikaları.",
    "skills.tag": "05 / TEKNİK YETKİNLİKLER",
    "skills.title": "Kullandığım Araçlar ve Teknolojiler",
    "skills.g1": "CAD & Simülasyon",
    "skills.g2": "Donanım & Üretim",
    "skills.g3": "Yazılım & Yapay Zeka",
    "skills.g4": "Dokümantasyon & Tasarım",
    "skills.g5": "Test & Laboratuvar",
    "skills.g5_1": "Çekme Testi",
    "skills.g5_2": "Numune Hazırlama & Parlatma",
    "skills.g5_3": "Masaüstü Rüzgar Tüneli",
    "skills.g5_4": "İHA Model Kit Tasarımı",
    "contact.tag": "06 / İLETİŞİM",
    "contact.title": "Birlikte Çalışalım",
    "contact.desc": "Staj fırsatları, Ar-Ge projeleri, yarışma takımları veya teknik iş birlikleri için benimle iletişime geçebilirsin.",
    "contact.email": "E-posta Gönder",
    "footer.rights": "Tüm hakları saklıdır.",
    "footer.sub": "Sivas Bilim ve Teknoloji Üniversitesi • Uçak & Bilgisayar Mühendisliği"
  },

  en: {
    pageTitle: "İlker Kök | Aircraft & Computer Engineering Portfolio",
    "nav.about": "About",
    "nav.focus": "Focus Areas",
    "nav.projects": "Projects",
    "nav.achievements": "Achievements",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "hero.badge": "Aerospace & Software Engineering",
    "hero.title": 'Hi, I\'m <span class="gradient-text">İlker Kök</span>.',
    "hero.subtitle":
      "I am pursuing a double major in <strong>Aircraft Engineering</strong> and <strong>Computer Engineering</strong> at <strong>Sivas University of Science and Technology</strong>. I build propulsion test rigs, mechanical designs, embedded instrumentation, and interactive engineering simulators.",
    "hero.btnProjects": "Explore Projects",
    "hero.btnGithub": "GitHub Profile",
    "hero.stat1": "Engineering Majors (Double)",
    "hero.stat2": "National Finals Experience",
    "hero.stat3": "Interdisciplinary R&D",
    "profile.status": "● Active R&D & Project Development",
    "profile.role": "Aircraft & Computer Engineering • SBTU",
    "about.tag": "01 / ABOUT ME",
    "about.title": "Interdisciplinary Engineering Approach",
    "about.p1":
      "I combine the mechanical and aerodynamic foundations of aerospace systems with the software, simulation, and AI capabilities of computer engineering. Rather than leaving ideas on paper, I model them in SolidWorks, validate them via CFD, prototype with 3D printing, and test them end-to-end with microcontroller-based sensor systems.",
    "about.p2":
      "I actively work on experimental propulsion test benches, autonomous unmanned ground vehicles, aviation measurement & instrumentation simulators, and academic conference publications.",
    "edu.deg1": "B.Sc. in Aircraft Engineering",
    "edu.deg2": "B.Sc. in Computer Engineering (Double Major)",
    "edu.school": "Sivas University of Science and Technology",
    "edu.meta1": "English Preparatory Completed • Ongoing",
    "edu.meta2": "Programming, Discrete Math, AI & Computer Vision",
    "focus.tag": "02 / FOCUS AREAS",
    "focus.title": "What I Work On",
    "focus.c1Title": "Propulsion Systems & Aerodynamics",
    "focus.c1Desc":
      "Single-stage axial jet turbine rotor design, experimental test bench development, CFD flow simulations with Ansys Fluent & OpenFOAM, and flight modeling with OpenRocket.",
    "focus.c2Title": "Mechanical Design & Prototyping",
    "focus.c2Desc":
      "UAV X-frames, UGV chassis, independent suspension geometry, and hydraulic disc brake assemblies in SolidWorks. Functional prototyping with PLA and LW-PLA on a Creality K1 Max.",
    "focus.c3Title": "Embedded Systems & Instrumentation",
    "focus.c3Desc":
      "Data acquisition circuits using Arduino Uno / Pro Mini, real-time RPM measurement via 49E linear Hall effect sensors, triac phase-controlled speed regulation, and sensor calibration.",
    "focus.c4Title": "Simulation Software & AI",
    "focus.c4Desc":
      "Interactive web-based educational simulators (HTML/CSS/JS) for aerospace instrumentation, alongside Machine Learning, Deep Learning, and Computer Vision applications.",
    "projects.tag": "03 / PROJECTS",
    "projects.title": "Featured Work",
    "projects.fAll": "All",
    "projects.fAero": "Aerospace & Propulsion",
    "projects.fRobo": "Robotics & Mechanical",
    "projects.fSoft": "Software & Simulation",
    "p1.type": "R&D / TÜBİTAK Proposal",
    "p1.title": "Single-Stage Axial Jet Turbine Test Bench",
    "p1.desc":
      "Experimental axial turbine test rig driven by a 1000W high-speed motor with triac phase control and real-time RPM measurement via a 49E linear Hall sensor. Includes SolidWorks rotor design, 3D-printed prototyping, and TÜBİTAK 2209-A / 1002 grant preparation.",
    "p2.type": "Web Simulator / AEE 203",
    "p2.title": "Pitot-Static System & Flight Instruments Simulator",
    "p2.desc":
      "Interactive web-based educational simulator developed for Measurement & Instrumentation (AEE 203), demonstrating airspeed indicator, altimeter, and VSI behavior including pitot-static blockage scenarios.",
    "p3.type": "Web Simulator / AEE 203",
    "p3.title": "Pressure Scanner & Piezoelectric Vibration Analyzer",
    "p3.desc":
      "Interactive laboratory interfaces visualizing real-time signal and measurement behavior for a multi-channel static/differential pressure scanner and a piezoelectric accelerometer vibration analyzer.",
    "p4.type": "Autonomous Robotics",
    "p4.title": "Unmanned Ground Vehicle (UGV) Chassis & Suspension",
    "p4.desc":
      "Custom modular UGV chassis designed from scratch for autonomous robotics competitions, featuring rough-terrain independent suspension geometry and a camera stabilization mount.",
    "p5.title": "Autonomous Lunar Rover System Design",
    "p5.desc":
      "Autonomous lunar exploration rover architecture developed with Team ASİ. Achieved 2nd place in the Sivas regional stage and competed in the Ankara National Finals.",
    "p6.type": "SEAWISÉ Competition",
    "p6.title": "Smart Wastewater Monitoring System",
    "p6.desc":
      'Sensor-based smart environmental monitoring and data analysis concept developed by a 3-member student team for the "Design the Smart Wastewater Monitoring of the Future!" competition.',
    "ach.tag": "04 / ACHIEVEMENTS & CERTIFICATES",
    "ach.title": "Competitions, Publications & Training",
    "ach.a0Title": "Digital University",
    "ach.a0Desc": 'Enrolled in "Modern Software Development" and "Artificial Intelligence: Enabler Tools" modules under the Digital University Program.',
    "ach.a1Title": "TUA Astro-Hackathon 2026 — 2nd Place Regional & National Finalist",
    "ach.a1Desc": "Secured 2nd place with Team ASİ at Cumhuriyet Teknokent Sivas and represented the team at the Ankara National Finals.",
    "ach.a2Title": "Academic Conference Paper Co-Author",
    "ach.a2Desc": "Co-authored an interdisciplinary engineering conference paper under academic supervision.",
    "ach.a3Title": "T3 Foundation SolidWorks Technical Training",
    "ach.a3Desc": "Advanced 3D solid modeling, assembly, and technical drafting training; CSWA certification track.",
    "ach.a4Title": "TEKNOFEST Engineering Competition Finalist",
    "ach.a4Desc": "Reached the finalist stage in Turkey's premier national aerospace and technology competition.",
    "ach.a5Title": "Automotive Camp & BTK Academy Certificates",
    "ach.a5Desc": "Automotive Camp Achievement Certificate and BTK Academy Microsoft Word & Excel certifications.",
    "skills.tag": "05 / TECHNICAL SKILLS",
    "skills.title": "Tools & Technologies",
    "skills.g1": "CAD & Simulation",
    "skills.g2": "Hardware & Manufacturing",
    "skills.g3": "Software & AI",
    "skills.g4": "Documentation & Design",
    "skills.g5": "Testing & Laboratory",
    "skills.g5_1": "Tensile Testing",
    "skills.g5_2": "Sample Preparation & Polishing",
    "skills.g5_3": "Desktop Wind Tunnel",
    "skills.g5_4": "UAV Model Kit Design",
    "contact.tag": "06 / CONTACT",
    "contact.title": "Let's Work Together",
    "contact.desc": "Feel free to reach out for internship opportunities, R&D projects, competition teams, or technical collaborations.",
    "contact.email": "Send Email",
    "footer.rights": "All rights reserved.",
    "footer.sub": "Sivas University of Science and Technology • Aircraft & Computer Engineering"
  },

  de: {
    pageTitle: "İlker Kök | Luftfahrt- & Informatik-Portfolio",
    "nav.about": "Über mich",
    "nav.focus": "Schwerpunkte",
    "nav.projects": "Projekte",
    "nav.achievements": "Erfolge",
    "nav.skills": "Kompetenzen",
    "nav.contact": "Kontakt",
    "hero.badge": "Luftfahrt- & Softwaretechnik",
    "hero.title": 'Hallo, ich bin <span class="gradient-text">İlker Kök</span>.',
    "hero.subtitle":
      "Ich studiere <strong>Flugzeugbau (Luftfahrttechnik)</strong> und <strong>Informatik (Doppelstudium)</strong> an der <strong>Sivas University of Science and Technology</strong>. Ich entwickle Antriebsprüfstände, mechanische Konstruktionen, eingebettete Messtechnik und interaktive Ingenieur-Simulatoren.",
    "hero.btnProjects": "Projekte ansehen",
    "hero.btnGithub": "GitHub-Profil",
    "hero.stat1": "Ingenieur-Studiengänge",
    "hero.stat2": "Nationale Finalerfahrung",
    "hero.stat3": "Interdisziplinäre F&E",
    "profile.status": "● Aktive F&E & Projektentwicklung",
    "profile.role": "Flugzeugbau & Informatik • SBTÜ",
    "about.tag": "01 / ÜBER MICH",
    "about.title": "Interdisziplinärer Ingenieuransatz",
    "about.p1":
      "Ich verbinde die mechanischen und aerodynamischen Grundlagen der Luft- und Raumfahrttechnik mit Software-, Simulations- und KI-Kompetenzen der Informatik. Statt Ideen nur theoretisch zu entwerfen, modelliere ich sie in SolidWorks, validiere sie per CFD, fertige Prototypen im 3D-Druck und teste sie mit Mikrocontroller-Sensorsystemen.",
    "about.p2":
      "Aktuell arbeite ich an experimentellen Antriebsprüfständen, autonomen unbemannten Bodenfahrzeugen (UGV), luftfahrttechnischen Mess-Simulatoren sowie einem akademischen Konferenzbeitrag.",
    "edu.deg1": "B.Sc. Flugzeugbau (Aircraft Engineering)",
    "edu.deg2": "B.Sc. Informatik (Doppelstudium)",
    "edu.school": "Sivas University of Science and Technology",
    "edu.meta1": "Englisches Vorbereitungsjahr abgeschlossen • Laufend",
    "edu.meta2": "Programmierung, Diskrete Mathematik, KI & Computer Vision",
    "focus.tag": "02 / SCHWERPUNKTE",
    "focus.title": "Woran ich arbeite",
    "focus.c1Title": "Antriebssysteme & Aerodynamik",
    "focus.c1Desc":
      "Konstruktion einstufiger Axial-Strahlturbinenrotoren, Aufbau experimenteller Prüfstände, CFD-Strömungssimulationen mit Ansys Fluent & OpenFOAM sowie Fluganalysen mit OpenRocket.",
    "focus.c2Title": "Mechanische Konstruktion & Prototyping",
    "focus.c2Desc":
      "UAV-X-Frames, UGV-Fahrgestelle, Einzelradaufhängungen und hydraulische Scheibenbremsen in SolidWorks. Funktionale Prototypenfertigung mit PLA und LW-PLA auf dem Creality K1 Max.",
    "focus.c3Title": "Eingebettete Systeme & Messtechnik",
    "focus.c3Desc":
      "Datenerfassungsschaltungen mit Arduino Uno / Pro Mini, Echtzeit-Drehzahlmessung (RPM) über lineare 49E-Hall-Sensoren, Triac-Phasenanschnittsteuerung und Sensorkalibrierung.",
    "focus.c4Title": "Simulationssoftware & Künstliche Intelligenz",
    "focus.c4Desc":
      "Entwicklung interaktiver Web-Simulatoren (HTML/CSS/JS) für die Luftfahrtmesstechnik sowie Anwendungen in Machine Learning, Deep Learning und Computer Vision.",
    "projects.tag": "03 / PROJEKTE",
    "projects.title": "Ausgewählte Arbeiten",
    "projects.fAll": "Alle",
    "projects.fAero": "Luftfahrt & Antrieb",
    "projects.fRobo": "Robotik & Mechanik",
    "projects.fSoft": "Software & Simulation",
    "p1.type": "F&E / TÜBİTAK-Projekt",
    "p1.title": "Einstufiger Axial-Strahlturbinen-Prüfstand",
    "p1.desc":
      "Experimenteller Axialturbinen-Prüfstand mit 1000W-Hochdrehzahlmotor, Triac-Phasensteuerung und Echtzeit-RPM-Messung über einen linearen 49E-Hall-Sensor. Inklusive SolidWorks-Rotordesign, 3D-Druck-Prototyping und TÜBİTAK-Förderantrag.",
    "p2.type": "Web-Simulator / AEE 203",
    "p2.title": "Pitot-Statik-System & Fluginstrumenten-Simulator",
    "p2.desc":
      "Interaktiver webbasierter Lern-Simulator für Messtechnik (AEE 203), der Fahrtmesser, Höhenmesser und Variometer inklusive Pitot-Statik-Fehlerszenarien anschaulich darstellt.",
    "p3.type": "Web-Simulator / AEE 203",
    "p3.title": "Druckscanner & Piezoelektrischer Vibrationsanalysator",
    "p3.desc":
      "Interaktive Laboroberflächen zur Echtzeit-Visualisierung von Signal- und Messverhalten für einen Mehrkanal-Druckscanner und einen piezoelektrischen Beschleunigungssensor.",
    "p4.type": "Autonome Robotik",
    "p4.title": "UGV-Fahrgestell & Einzelradaufhängung",
    "p4.desc":
      "Modular aufgebautes Fahrgestell für ein unbemanntes Bodenfahrzeug (UGV) für Robotik-Wettbewerbe, inklusive geländetauglicher Einzelradaufhängung und Kamerastabilisierung.",
    "p5.title": "Autonomer Mondrover — Systemdesign",
    "p5.desc":
      "Systemarchitektur eines autonomen Mondrovers im Team ASİ. 2. Platz im Regionalwettbewerb Sivas und Teilnahme am nationalen Finale in Ankara.",
    "p6.type": "SEAWISÉ-Wettbewerb",
    "p6.title": "Intelligentes Abwasser-Überwachungssystem",
    "p6.desc":
      'Sensorbasiertes Konzept zur intelligenten Umweltüberwachung und Datenanalyse, entwickelt im 3-köpfigen Team für den Wettbewerb "Design the Smart Wastewater Monitoring of the Future!".',
    "ach.tag": "04 / ERFOLGE & ZERTIFIKATE",
    "ach.title": "Wettbewerbe, Publikationen & Weiterbildungen",
    "ach.a0Title": "Digitale Universität",
    "ach.a0Desc": 'Teilnahme an den Modulen „Moderne Softwareentwicklung“ und „Künstliche Intelligenz: Hilfreiche Werkzeuge“ im Rahmen des Programms Digitale Universität.',
    "ach.a1Title": "TUA Astro-Hackathon 2026 — 2. Platz Regional & Finalist",
    "ach.a1Desc": "2. Platz mit Team ASİ am Cumhuriyet Teknokent Sivas und Teilnahme am nationalen Finale in Ankara.",
    "ach.a2Title": "Akademischer Konferenzbeitrag (Co-Autor)",
    "ach.a2Desc": "Gemeinsamer wissenschaftlicher Konferenzbeitrag im interdisziplinären Ingenieurbereich unter akademischer Betreuung.",
    "ach.a3Title": "T3-Stiftung SolidWorks-Fachtraining",
    "ach.a3Desc": "Fortgeschrittene 3D-CAD-Modellierung, Baugruppen und technische Zeichnungen; CSWA-Zertifizierungsvorbereitung.",
    "ach.a4Title": "TEKNOFEST Ingenieurwettbewerb — Finalist",
    "ach.a4Desc": "Erreichen der Finalrunde im nationalen Luftfahrt- und Technologiewettbewerb.",
    "ach.a5Title": "Automobil-Camp & BTK-Akademie Zertifikate",
    "ach.a5Desc": "Erfolgszertifikat des Automobil-Camps sowie BTK-Akademie-Zertifikate für Microsoft Word und Excel.",
    "skills.tag": "05 / TECHNISCHE KOMPETENZEN",
    "skills.title": "Werkzeuge & Technologien",
    "skills.g1": "CAD & Simulation",
    "skills.g2": "Hardware & Fertigung",
    "skills.g3": "Software & KI",
    "skills.g4": "Dokumentation & Design",
    "skills.g5": "Test & Labor",
    "skills.g5_1": "Zugversuch",
    "skills.g5_2": "Probenvorbereitung & Polieren",
    "skills.g5_3": "Tisch-Windkanal",
    "skills.g5_4": "UAV-Modellbausatz-Design",
    "contact.tag": "06 / KONTAKT",
    "contact.title": "Lass uns zusammenarbeiten",
    "contact.desc": "Kontaktiere mich gerne für Praktika, F&E-Projekte, Wettbewerbsteams oder technische Kooperationen.",
    "contact.email": "E-Mail senden",
    "footer.rights": "Alle Rechte vorbehalten.",
    "footer.sub": "Sivas University of Science and Technology • Flugzeugbau & Informatik"
  }
};

// Dil Değiştirme Fonksiyonu
const langButtons = document.querySelectorAll(".lang-btn");

function setLanguage(lang) {
  const dict = translations[lang] || translations.tr;
  document.documentElement.lang = lang;
  document.title = dict.pageTitle;
  localStorage.setItem("lang", lang);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });

  langButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

langButtons.forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

setLanguage(localStorage.getItem("lang") || "tr");

// Karanlık / Aydınlık Tema Geçişi
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme") || "dark";

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  const icon = themeToggle.querySelector("i");
  icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
}

applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});

// Mobil Menü
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Proje Kategori Filtreleme
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      if (filter === "all" || categories.includes(filter)) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Kaydırmada Görünme Animasyonu
const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));

// Aktif Menü Linki Vurgulama
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY + 120;
  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    }
  });
});

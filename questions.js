// Data soal dipisahkan agar guru mudah mengganti materi.
// correctIndex dimulai dari 0. Jadi 0 = A, 1 = B, 2 = C, 3 = D.
const QUESTIONS = [
  {
    question: "Apa arti kata bahasa Arab قِطٌّ?",
    options: ["Kucing", "Ayam", "Ikan", "Kuda"],
    correctIndex: 0,
    explanation: "قِطٌّ dibaca qiththun. Artinya kucing."
  },
  {
    question: "Bahasa Arab dari hewan 'sapi' adalah ....",
    options: ["أَسَدٌ", "بَقَرَةٌ", "طَيْرٌ", "كَلْبٌ"],
    correctIndex: 1,
    explanation: "Sapi dalam bahasa Arab disebut بَقَرَةٌ, dibaca baqaratun."
  },
  {
    question: "Apa arti kata أَسَدٌ?",
    options: ["Gajah", "Kambing", "Singa", "Bebek"],
    correctIndex: 2,
    explanation: "أَسَدٌ dibaca asadun. Artinya singa."
  },
  {
    question: "Bahasa Arab dari hewan 'ikan' adalah ....",
    options: ["دَجَاجَةٌ", "حِمَارٌ", "نَمِرٌ", "سَمَكَةٌ"],
    correctIndex: 3,
    explanation: "Ikan dalam bahasa Arab disebut سَمَكَةٌ, dibaca samakatun."
  },
  {
    question: "Apa arti kata فِيلٌ?",
    options: ["Gajah", "Burung", "Kelinci", "Unta"],
    correctIndex: 0,
    explanation: "فِيلٌ dibaca fiilun. Artinya gajah."
  },
  {
    question: "Bahasa Arab dari hewan 'ayam' adalah ....",
    options: ["ثَعْلَبٌ", "دَجَاجَةٌ", "فَأْرٌ", "حِصَانٌ"],
    correctIndex: 1,
    explanation: "Ayam dalam bahasa Arab disebut دَجَاجَةٌ, dibaca dajaajatun."
  },
  {
    question: "Apa arti kata كَلْبٌ?",
    options: ["Kuda", "Kucing", "Anjing", "Ikan"],
    correctIndex: 2,
    explanation: "كَلْبٌ dibaca kalbun. Artinya anjing."
  },
  {
    question: "Bahasa Arab dari hewan 'burung' adalah ....",
    options: ["قِطٌّ", "بَقَرَةٌ", "غَنَمٌ", "طَيْرٌ"],
    correctIndex: 3,
    explanation: "Burung dalam bahasa Arab disebut طَيْرٌ, dibaca thairun."
  },
  {
    question: "Apa arti kata حِصَانٌ?",
    options: ["Kuda", "Kelinci", "Harimau", "Ular"],
    correctIndex: 0,
    explanation: "حِصَانٌ dibaca hishaanun. Artinya kuda."
  },
  {
    question: "Bahasa Arab dari hewan 'kelinci' adalah ....",
    options: ["جَمَلٌ", "أَرْنَبٌ", "فِيلٌ", "دُبٌّ"],
    correctIndex: 1,
    explanation: "Kelinci dalam bahasa Arab disebut أَرْنَبٌ, dibaca arnabun."
  },
  {
    question: "Perhatikan kalimat: هَذَا قِطٌّ. Arti kalimat itu adalah ....",
    options: ["Ini sapi", "Ini burung", "Ini kucing", "Ini ikan"],
    correctIndex: 2,
    explanation: "هَذَا artinya ini. قِطٌّ artinya kucing. Jadi artinya: Ini kucing."
  },
  {
    question: "Perhatikan kalimat: هَذِهِ بَقَرَةٌ. Arti kalimat itu adalah ....",
    options: ["Ini kambing", "Ini ayam", "Ini kuda", "Ini sapi"],
    correctIndex: 3,
    explanation: "هَذِهِ artinya ini untuk kata benda muannats. بَقَرَةٌ artinya sapi."
  },
  {
    question: "Kata yang tepat untuk melengkapi kalimat هَذَا ....ٌ agar berarti 'Ini singa' adalah ....",
    options: ["أَسَد", "طَيْر", "سَمَكَة", "قِطّ"],
    correctIndex: 0,
    explanation: "'Ini singa' dalam bahasa Arab dapat ditulis هَذَا أَسَدٌ."
  },
  {
    question: "Teks sederhana: عِنْدِي سَمَكَةٌ. Arti kalimat tersebut adalah ....",
    options: ["Aku punya ayam", "Aku punya ikan", "Aku punya kucing", "Aku punya burung"],
    correctIndex: 1,
    explanation: "عِنْدِي artinya aku punya. سَمَكَةٌ artinya ikan."
  },
  {
    question: "Teks sederhana: الطَّيْرُ يَطِيرُ. Arti kalimat tersebut adalah ....",
    options: ["Kuda berlari", "Ikan berenang", "Burung terbang", "Sapi makan"],
    correctIndex: 2,
    explanation: "الطَّيْرُ artinya burung. يَطِيرُ artinya terbang."
  }
];

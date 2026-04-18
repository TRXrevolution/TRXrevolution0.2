
export function getFallbackResponse(msg, musicTopics, randomResponses) {
    const lowerMsg = msg.toLowerCase();
    let jawab = "";

 else if (cekDefinisi(msg, "summary")) { 
  jawab = `${getPrefix()} #{namaUser}.\n\n` + 
  "📝 <b>Summary</b>\n\n" + 
  "📝 <b>Pengertian:</b>\n" + 
  "Summary adalah ringkasan atau ikhtisar singkat tentang suatu topik atau informasi. " + 
  "Dalam konteks musik, summary dapat berupa ringkasan tentang lagu, album, atau artis.\n\n" + 
  "🎯 <b>Ciri-ciri Summary:</b>\n" + 
  "1. **Singkat dan Padat:** Summary harus singkat dan padat, tidak terlalu panjang.\n" + 
  "2. **Poin-poin Penting:** Summary harus mencakup poin-poin penting tentang topik.\n" + 
  "3. **Mudah Dipahami:** Summary harus mudah dipahami oleh pembaca.\n\n" + 
  "🛠️ <b>Cara Membuat Summary:</b>\n" + 
  "1. **Baca dan Pahami:** Baca dan pahami topik yang akan dibuat summary.\n" + 
  "2. **Tentukan Poin-poin Penting:** Tentukan poin-poin penting tentang topik.\n" + 
  "3. **Tulis dengan Singkat:** Tulis summary dengan singkat dan padat.\n\n" + 
  "💡 <b>Tips Membuat Summary:</b>\n" + 
  "- Fokus pada poin-poin penting.\n" + 
  "- Gunakan bahasa yang sederhana.\n" + 
  "- Periksa dan edit summary sebelum dipublikasikan.\n\n" + 
  "✅ <b>Kesimpulan:</b>\n" + 
  "Summary adalah ringkasan singkat tentang suatu topik atau informasi. " + 
  "Dengan membuat summary, kita dapat memahami dan mengingat informasi dengan lebih baik.";
}


    return jawab;
}

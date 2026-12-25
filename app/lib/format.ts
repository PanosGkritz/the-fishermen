// Τα κείμενα στο Sanity έχουν μερικές φορές emoji για τα social. Στο site δεν τα δείχνουμε.
export function stripEmoji(text: string) {
  return text.replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu, '')
}

export function cleanText(text?: string | null) {
  return stripEmoji(text || '')
    // «Role: CB⏎Potential: υψηλό»: οι γραμμές ενώνονται με κόμμα αντί να κολλάνε.
    .replace(/([^\s.,;:!?·])[^\S\n]*\n\s*(?=\p{Lu})/gu, '$1, ')
    .replace(/\s+/g, ' ')
    // Κρατάει τα σκορ («0-0») στην ίδια γραμμή.
    .replace(/(\d)-(?=\d)/g, '$1\u2060-\u2060')
    .trim()
}

// Κρατάει τα άρθρα («η μάχη») στην ίδια γραμμή με τη λέξη τους.
export function formatTitle(title?: string | null) {
  return cleanText(title)
    .replace(/(^|\s)(η|ο|οι|το|τα) /gi, '$1$2\u00A0')
    // Το «|» μένει στο τέλος της γραμμής, όχι στην αρχή της επόμενης.
    .replace(/ \|/g, '\u00A0|')
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('el-GR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Athens',
  })
}

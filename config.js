/*
  INVITATION DU عقد قران — Détails personnalisés.
  Les noms, la date, l'heure et le lieu sont centralisés ici.
*/

window.WEDDING_CONFIG = {
  // Couple — ordre d'affichage : la mariée, puis le marié.
  groomName: "Youssef",
  brideName: "Hafsa",
  groomNameArabic: "يوسف",
  brideNameArabic: "حفصة",

  // Date et heure — le Maroc est à UTC (GMT) le 13 décembre 2026.
  // Le suffixe Z fixe le même instant pour tous les visiteurs, quel que soit leur fuseau horaire.
  weddingDateISO: "2026-12-13T17:00:00Z",
  dateLabel: "13 Décembre 2026",
  time: "17:00",

  // Lieu — le lien Google Maps fourni ouvre l'emplacement exact.
  venueName: "Salle Cleopatra",
  venueNameArabic: "قاعة كليوبترا",
  venueDescription: "Consultez la carte ou ouvrez directement notre emplacement sur Google Maps.",
  mapsUrl: "https://maps.app.goo.gl/TVCNhohPtAMf8zqS7",
  // À renseigner uniquement si vous possédez une véritable URL Google Maps Embed.
  venueMapEmbedUrl: "",

  // Texte d'accueil.
  welcomeTitle: "Une journée bénie à partager",
  welcomeText: "À l'occasion de la cérémonie de notre union, votre présence serait pour nous le plus précieux des cadeaux et l'expression d'un bonheur partagé.",

  // Accès réservé aux adultes.
  adultsTitle: "المناسبة للكبار فقط",
  adultsMessageFrench: "Afin de permettre à chacun de profiter pleinement de cette belle célébration, nous avons choisi de réserver notre cérémonie aux adultes uniquement.",
  adultsMessageArabic: "حرصاً منا على أن يستمتع الجميع بأجواء هذه المناسبة المباركة، نرجو أن تكون مراسم عقد قراننا مخصصة للكبار فقط. نشكركم من القلب على حسن تفهمكم.",

  // Demande de ne pas prendre de photos.
  noPhotoFrench: "Pour profiter pleinement de cet instant précieux, nous vous prions de ne prendre ni photos ni vidéos pendant la cérémonie. Merci de vivre chaque moment avec nous.",
  noPhotoArabic: "حرصاً على الاستمتاع بكل لحظة من هذه المناسبة الجميلة، نرجو منكم عدم التقاط الصور أو تسجيل الفيديوهات أثناء مراسم عقد القران. شكراً لتفهمكم ومشاركتنا هذه اللحظات.",

  // RSVP.
  rsvpArabicTitle: "يرجى تأكيد حضوركم لعقد قراننا، وشكراً لكم",
  guestNameLabel: "Nom et prénom",
  attendanceLabel: "Votre réponse :",
  acceptLabel: "Oui, je viendrai avec plaisir.",
  declineLabel: "Avec regret, je ne pourrai pas.",
  messageLabel: "Un petit message (optionnel)",
  submitButton: "ENVOYER MA RÉPONSE",

  // Laisser vide tant qu'aucun service de réception des réponses n'est connecté.
  rsvpEndpoint: ""
};

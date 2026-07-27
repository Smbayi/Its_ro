/**
 * ═══════════════════════════════════════════
 *  CONFIGURATION FACILE À MODIFIER
 * ═══════════════════════════════════════════
 * Changez la date de départ du compteur ci-dessous.
 * Format : année, mois (0-11), jour, heure, minute
 * Exemple : new Date(2024, 5, 15, 20, 0) = 15 juin 2024 à 20h00
 *
 * Date actuelle / mise en ligne du lien : 27 juillet 2026
 */
export const config = {
  herName: 'Destiny',
  hisName: 'Soleil',

  /** Compteur : depuis la date où le lien devient accessible */
  startDate: new Date(2026, 6, 27, 0, 0, 0),

  /**
   * Chemins audio (placez vos fichiers dans /public/audio).
   * fallback = piste en ligne si le fichier local est absent.
   */
  music: {
    romantic: '/audio/romantic.mp3',
    joyful: '/audio/joyful.mp3',
    fallbackRomantic: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    fallbackJoyful: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },

  /** Seuil du mini-jeu des cœurs */
  heartGameTarget: 100,
  heartGamePointsPerClick: 10,
}

export default config

// public/js/ambient_sounds.js

document.addEventListener('DOMContentLoaded', () => {
    // Dapatkan semua slider volume dan elemen audio yang sesuai
    const soundControls = [
        { id: 'rain', audioId: 'ambient-rain' },
        { id: 'fireplace', audioId: 'ambient-fireplace' },
        { id: 'waves', audioId: 'ambient-waves' },
        { id: 'forest', audioId: 'ambient-forest' },
        { id: 'waterfall', audioId: 'ambient-waterfall' },
        { id: 'storm', audioId: 'ambient-storm' },
        { id: 'cafe', audioId: 'ambient-cafe'},
        { id: 'cricket', audioId: 'ambient-cricket'}
        // Tambahkan semua suara latar yang kamu miliki di sini
    ];

    soundControls.forEach(control => {
        const volumeSlider = document.getElementById(`${control.id}-volume`);
        const audioElement = document.getElementById(control.audioId);

        if (volumeSlider && audioElement) {
            // Ketika slider volume berubah
            volumeSlider.addEventListener('input', () => {
                const newVolume = parseFloat(volumeSlider.value);
                audioElement.volume = newVolume;

                // Jika volume di atas 0, mulai putar (jika belum)
                if (newVolume > 0 && audioElement.paused) {
                    audioElement.play().catch(e => console.error("Error playing ambient sound:", e));
                } 
                // Jika volume 0, jeda putaran
                else if (newVolume === 0 && !audioElement.paused) {
                    audioElement.pause();
                }
            });
        } else {
            console.warn(`Elemen kontrol atau audio untuk ${control.id} tidak ditemukan.`);
        }
    });

    // --- INTEGRASI DENGAN PEMUTAR MUSIK UTAMA (YouTube) ---
    // Ide: Ketika musik Lofi utama diputar/dijeda, suara latar juga ikut disinkronkan.
    // Ini membutuhkan YouTube IFrame Player API.

    // Contoh sederhana:
    // Asumsikan kamu memiliki fungsi di recommendation_lofi.js
    // atau di event listener YT.Player API yang memberitahu status player utama.
    // Contoh ini adalah pseudocode:
    
    window.addEventListener('lofiPlayerStateChange', (event) => {
        const state = event.detail.state; // Misalnya 'playing', 'paused', 'ended'

        soundControls.forEach(control => {
            const audioElement = document.getElementById(control.audioId);
            const volumeSlider = document.getElementById(`${control.id}-volume`);

            if (audioElement && volumeSlider) {
                if (state === 'playing') {
                    // Jika volume slider > 0, mulai putar
                    if (parseFloat(volumeSlider.value) > 0 && audioElement.paused) {
                        audioElement.play().catch(e => console.error("Error playing ambient sound on main play:", e));
                    }
                } else if (state === 'paused' || state === 'ended') {
                    // Jeda semua suara latar jika player utama dijeda/berakhir
                    audioElement.pause();
                }
            }
        });
    });
    
})
// public/js/recommendation_lofi.js atau public/js/lofi-notifications.js

function showLofiNotification(message, emoji = null, duration = 4000) {
    const notificationBox = $('#lofi-notification');
    const notificationMessage = $('#notification-message');
    const notificationIconDiv = $('.notification-icon'); // Ubah nama variabel agar lebih jelas

    notificationMessage.text(message);

    if (emoji) {
        notificationIconDiv.text(emoji); // Set teks emotikon langsung
    } else {
        notificationIconDiv.text('🎵'); // Emotikon default jika tidak ada yang diberikan
    }

    notificationBox.removeClass('hidden').show();

    // Auto-hide setelah durasi tertentu
    setTimeout(() => {
        notificationBox.addClass('hidden');
        setTimeout(() => {
            notificationBox.hide().removeClass('hidden'); // Sembunyikan dan hapus kelas hidden setelah animasi
        }, 500); // Sesuaikan dengan durasi animasi fadeOutLofi
    }, duration);
}

// Event listener untuk tombol close
$(document).ready(function() {
    $('.close-notification-btn').on('click', function() {
        $('#lofi-notification').addClass('hidden');
        setTimeout(() => {
            $('#lofi-notification').hide().removeClass('hidden');
        }, 500);
    });
});

// Contoh penggunaan (panggil fungsi ini dari event lain, sekarang dengan emotikon)

// Saat lagu berganti:
// showLofiNotification('Now Playing: "Chill Study Beats"', '🎧');

// Saat bot AI merespons:
// showLofiNotification('AI Bot: Your custom playlist is ready!', '🤖');

// Saat live stream dimulai:
// showLofiNotification('Live Stream: Lofi Chill Session now active!', '🎥');

// Saat playlist dimuat:
// showLofiNotification('Playlist: Relaxing Jazz Mix loaded!', '🎶');

// Saat ambience diaktifkan:
// showLofiNotification('Ambience: Rainy Cafe activated!', '☕');
function searchLoFiPlaylist() {
    let genre = $("#genre").val()?.trim() || "";

    console.log("Genre:", genre);

    if (!genre) {
        Swal.fire({
            icon: 'warning',
            title: 'Oops...!',
            text: 'genre di isi bre! 😃',
            confirmButtonText: 'Oke',
            customClass: {
                popup: 'swal2-popup',
                title: 'swal2-title',
                content: 'swal2-content',
                confirmButton: 'swal2-confirm',
                icon: 'swal2-icon swal2-warning' // Apply specific icon style
            }
        });
        return;
    }

    $("#song-list").html("<li>Loading... ⏳</li>");
    $("#player").html("");
    $("#status").text("🎧 Mencari playlist...");

    // NOTIFIKASI: Saat pencarian playlist dimulai
    showLofiNotification('Mencari playlist lofi...', '🔍');

    $.ajax({
        url: "/youtube-playlist-lofi", // Pastikan endpoint ini benar di backend Laravel Anda
        method: "GET",
        data: { genre: genre },
        success: function(response) {
            console.log("Response dari API:", response);

            $("#song-list").empty();
            $("#player").empty(); // Bersihkan player juga

            if (!Array.isArray(response.items) || response.items.length === 0) {
                $("#song-list").append("<li>Tidak ada playlist ditemukan 😢</li>");
                $("#status").text("🎵 Tidak ada playlist ditemukan");
                // NOTIFIKASI: Saat tidak ada playlist ditemukan
                showLofiNotification('Tidak ada playlist ditemukan 😢', '🤷‍♀️');
                return;
            }

            response.items.forEach(playlist => {
                let playlistId = playlist.id?.playlistId;
                let title = playlist.snippet?.title || "Unknown Title";
                let channel = playlist.snippet?.channelTitle || "Unknown Channel";
                let thumbnail = playlist.snippet?.thumbnails?.medium?.url || "";

                if (!playlistId) return;

                let playlistItem = $(`
                    <li class="playlist-item song-item" data-videoid="${playlistId}"> <img src="${thumbnail}" alt="${title}" class="song-thumbnail">
                        <div class="song-info">
                            <strong>${title}</strong><br>
                            <small>${channel}</small>
                        </div>
                    </li>
                `);

                $("#song-list").append(playlistItem);
            });

            // Auto-play playlist pertama
            if (response.items.length > 0 && response.items[0].id?.playlistId) {
                let firstTitle = response.items[0].snippet?.title || "Playlist";
                playPlaylist(response.items[0].id.playlistId, firstTitle);
                // Notifikasi untuk playlist pertama sudah ada di playPlaylist()
            }
        },
        error: function(xhr, status, error) {
            console.error("Error API:", error);
            console.log("Response dari API:", xhr.responseText);
            $("#song-list").html("<li>Terjadi kesalahan saat mengambil data 😞</li>");
            $("#status").text("❌ Terjadi kesalahan");
            // NOTIFIKASI: Saat terjadi kesalahan API
            showLofiNotification('Terjadi kesalahan saat mengambil data playlist 😞', '⚠️');
        }
    });
}

// --- Event Listeners ---

// Event listener untuk klik pada seluruh item playlist
// Menggunakan event delegation untuk elemen yang dibuat secara dinamis
$(document).on("click", ".playlist-item", function() {
    // Pastikan klik tidak berasal dari tombol "Play" jika ada (walaupun sudah dihapus)
    if (!$(event.target).hasClass('play-playlist-btn')) {
        let playlistId = $(this).data("videoid"); // Menggunakan data-videoid untuk konsistensi
        let title = $(this).find("strong").text();
        if (playlistId) {
            playPlaylist(playlistId, title);
        }
    }
});

// --- Event Listeners ---

// Event listener untuk klik pada seluruh item playlist
// Menggunakan event delegation untuk elemen yang dibuat secara dinamis
$(document).on("click", ".playlist-item", function(event) { // Tambahkan 'event' sebagai parameter
    // Pastikan klik tidak berasal dari tombol "Play" jika ada (walaupun sudah dihapus)
    if (!$(event.target).hasClass('play-playlist-btn')) {
        let playlistId = $(this).data("videoid"); // Menggunakan data-videoid untuk konsistensi
        let title = $(this).find("strong").text();
        if (playlistId) {
            playPlaylist(playlistId, title);
            // Notifikasi untuk playlist yang diklik sudah ada di playPlaylist()
        }
    }
});

// Event listener untuk tombol Play pada playlist (dibiarkan jika ada di HTML, tapi tidak disarankan)
// Jika Anda tidak memiliki tombol .play-playlist-btn di HTML, Anda bisa menghapus blok ini.
$(document).on("click", ".play-playlist-btn", function(event) {
    event.stopPropagation(); // Mencegah event klik menyebar ke .playlist-item parent
    let playlistId = $(this).data("playlistid");
    let title = $(this).siblings(".song-info").find("strong").text();
    if (playlistId) {
        playPlaylist(playlistId, title);
        // Notifikasi untuk playlist yang diklik sudah ada di playPlaylist()
    }
});

// --- Fungsi Pemutar ---

// Fungsi untuk memutar playlist
function playPlaylist(playlistId, title = "Playlist") {
    $("#status").text("🎵 Now Playing Playlist: " + title);

    // --- PERBAIKAN PENTING DI SINI: Perbaiki URL YouTube embed playlist ---
    // Pastikan URL YouTube embed untuk playlist benar.
    // Format yang benar adalah 'https://www.youtube.com/embed/videoseries?list='
    $("#player").html(`
        <iframe width="100%" height="100%"
            src="https://www.youtube.com/embed/videoseries?list=${playlistId}&autoplay=1&rel=0"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen>
        </iframe>
    `);

    // Hapus kelas 'playing' dari semua item lain terlebih dahulu
    $(".playlist-item").removeClass("playing");
    // Tambahkan kelas 'playing' ke item yang sedang diputar
    $(`.playlist-item[data-videoid="${playlistId}"]`).addClass("playing");

    // NOTIFIKASI: Saat playlist mulai diputar
    showLofiNotification(`Now Playing Playlist: "${title}"`, '🎶');
}

// Jalankan saat halaman siap
$(document).ready(function () {
    // Notifikasi sambutan awal saat aplikasi dimuat
    showLofiNotification('Selamat datang di Music playlist lofi! ', '👋');
});

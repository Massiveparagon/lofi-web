// public/js/chatbox.js

// Pastikan Anda sudah mengimport jQuery dan jQuery UI di halaman HTML Anda
// dan juga pastikan showLofiNotification() serta playMedia() (atau playVideo) tersedia secara global.

$(document).ready(function () {
    // Membuat chatbox bisa digeser (membutuhkan jQuery UI)
    $(".chatbox-container").draggable({
        handle: ".chatbox-header",
        containment: "window" // Batasi dalam jendela browser
    });

    // Toggle (sembunyikan/tampilkan) chatbox
    $(".chat-toggle").click(function () {
        $(".chatbox-container").toggle();
        // NOTIFIKASI: Bisa ditambahkan di sini jika chatbox dibuka/ditutup
        // if ($(".chatbox-container").is(":visible")) {
        //     showLofiNotification('Chatbot terbuka 💬', '💬');
        // } else {
        //     showLofiNotification('Chatbot ditutup 👋', '👋');
        // }
    });

    // Menutup chatbox (menggunakan tombol X di header)
    $(document).on("click", ".chatbox-close", function () {
        $(".chatbox-container").hide();
        // NOTIFIKASI: Chatbox ditutup
        // showLofiNotification('Chatbot ditutup 👋', '👋');
    });

    // Event untuk tombol kirim pesan
    $("#chat-send-btn").click(function () {
        sendMessage();
    });

    // Event untuk tombol Enter pada input pesan
    $("#chat-input").keypress(function (e) {
        if (e.which == 13) { // KeyCode 13 adalah Enter
            sendMessage();
        }
    });

    // Delegated event handling untuk item lagu yang diklik di daftar lagu utama (#song-list)
    $(document).on("click", "#song-list .song-item", function (event) {
        if (!$(event.target).hasClass('play-btn')) {
            const videoId = $(this).data("videoid");
            const title = $(this).find('.song-info strong').text();
            // Mendapatkan tipe dari data attribute, default ke 'video'
            const type = $(this).data("type") || 'video';

            // Panggil fungsi playMedia (lebih fleksibel) atau playVideo
            if (typeof playMedia === 'function') { // Prefer playMedia jika ada
                playMedia(videoId, type, title);
            } else if (typeof playVideo === 'function') { // Fallback ke playVideo jika playMedia tidak ada
                playVideo(videoId, title);
            } else {
                console.error("Fungsi pemutar video tidak ditemukan (playMedia/playVideo).");
                // Logika fallback jika pemutar tidak tersedia (misalnya, hanya menampilkan di console)
                $("#status").text("🎵 Now Playing: " + title);
                $("#player").html(`
                    <iframe width="100%" height="100%"
                        src="https://www.youtube.com/embed/{videoId}?autoplay=1&rel=0"
                        frameborder="0" allow="autoplay; encrypted-media" allowfullscreen>
                    </iframe>
                `);
                // NOTIFIKASI: Gagal memutar karena fungsi tidak ditemukan
                showLofiNotification('Gagal memutar: Fungsi pemutar tidak ditemukan. 😔', '⚠️');
            }
        }
    });
});

/**
 * Fungsi untuk mengirim pesan dari pengguna ke backend Laravel.
 * Semua logika API AI dan YouTube ditangani di backend.
 */
function sendMessage() {
    const input = $("#chat-input");
    const message = input.val().trim();

    if (!message) return; // Jangan kirim pesan kosong

    // Tambahkan pesan pengguna ke chat body
    $("#chat-body").append(`<div class="message user"><p>${message}</p></div>`);
    input.val(""); // Kosongkan input
    $("#chat-body").scrollTop($("#chat-body")[0].scrollHeight); // Gulir ke bawah

    // Tambahkan indikator loading AI
    const loadingMessageHtml = `<div class="message bot loading-message"><p>⏳ Sedang memproses...</p></div>`;
    $("#chat-body").append(loadingMessageHtml);
    $("#chat-body").scrollTop($("#chat-body")[0].scrollHeight); // Gulir lagi

    // NOTIFIKASI: Pesan dikirim, bot sedang memproses
    showLofiNotification('Pesan terkirim, Bot sedang berpikir... 🤔', '💬');

    // Panggil backend Laravel untuk mendapatkan balasan AI dan hasil pencarian YouTube
    $.ajax({
        url: "/chatbot-lofi",
        method: "GET",
        data: { message: message },
        success: function (response) {
            $(".loading-message").last().remove(); // Hapus indikator loading

            // Tampilkan pesan utama dari AI
            $("#chat-body").append(`<div class="message bot"><p>${response.message_from_ai}</p></div>`);
            $("#chat-body").scrollTop($("#chat-body")[0].scrollHeight);

            // NOTIFIKASI: Bot AI membalas
            showLofiNotification(`AI Bot: ${response.message_from_ai.substring(0, 50)}...`, '🤖'); // Potong pesan agar tidak terlalu panjang

            // Jika respons menunjukkan ini adalah pencarian musik dan ada lagu yang ditemukan
            if (response.is_music_search && response.songs && response.songs.length > 0) {
                // Notifikasi bahwa AI menemukan musik
                showLofiNotification('AI menemukan musik untukmu! 🎶', '✨');

                $("#song-list").empty(); // Kosongkan daftar lagu sebelumnya

                response.songs.forEach(song => {
                    const title = song.snippet.title;
                    const videoId = song.id.videoId;
                    const thumbnailUrl = song.snippet.thumbnails.medium ? song.snippet.thumbnails.medium.url :
                        (song.snippet.thumbnails.default ? song.snippet.thumbnails.default.url : '');
                    const channelTitle = song.snippet.channelTitle;

                    const songItem = `
                        <li class="song-item" data-videoid="${videoId}" data-type="video">
                            <img src="${thumbnailUrl}" alt="${title}" class="song-thumbnail">
                            <div class="song-info">
                                <strong>${title}</strong> <br>
                                <small>${channelTitle}</small>
                            </div>
                        </li>
                    `;
                    $("#song-list").append(songItem);
                });
                $("#chat-body").scrollTop($("#chat-body")[0].scrollHeight); // Gulir ke bawah lagi setelah lagu ditampilkan

                // Autoplay video pertama
                const firstSong = response.songs[0];
                const firstVideoId = firstSong.id.videoId;
                const firstTitle = firstSong.snippet.title;

                // Panggil fungsi playMedia atau playVideo
                if (typeof playMedia === 'function') { // Prefer playMedia
                    playMedia(firstVideoId, 'video', firstTitle);
                } else if (typeof playVideo === 'function') { // Fallback ke playVideo
                    playVideo(firstVideoId, firstTitle);
                } else {
                    console.error("Fungsi playVideo/playMedia tidak ditemukan untuk autoplay dari chatbox.");
                    $("#status").text("🎵 Now Playing: " + firstTitle);
                    $("#player").html(`
                        <iframe width="100%" height="100%"
                            src="https://www.youtube.com/embed/{firstVideoId}?autoplay=1&rel=0"
                            frameborder="0" allow="autoplay; encrypted-media" allowfullscreen>
                        </iframe>
                    `);
                    // NOTIFIKASI: Gagal autoplay
                    showLofiNotification('Gagal memutar: Fungsi pemutar tidak ditemukan. 😔', '⚠️');
                }
            } else if (response.is_music_search && (!response.songs || response.songs.length === 0)) {
                // KONDISI BARU: Jika AI memang bermaksud mencari musik tapi tidak menemukan hasil
                showLofiNotification('AI tidak menemukan musik yang cocok. Coba lagi! 🤔', '🤷‍♀️');
            } else {
                showLofiNotification('AI membalas pesanmu! ✨', '💬'); // Emotikon percakapan
            }
        },
        error: function (xhr, status, error) {
            $(".loading-message").last().remove(); // Hapus indikator loading
            let errorMessage = "❌ Gagal mendapatkan balasan dari server.";

            if (xhr.responseJSON && xhr.responseJSON.error) {
                errorMessage = `❌ Error: ${xhr.responseJSON.error}`;
            } else if (error) {
                errorMessage = `❌ Error: ${error}`;
            }
            $("#chat-body").append(`<div class="message bot"><p>${errorMessage}</p></div>`);
            $("#chat-body").scrollTop($("#chat-body")[0].scrollHeight);
            // $("#song-list").empty(); // Kosongkan daftar lagu jika ada error
            // $("#player").empty();
            // $("#status").empty();

            // NOTIFIKASI: Error dari server bot AI
            showLofiNotification(`AI Error: ${errorMessage.substring(0, 50)}...`, '❗');
        }
    });
}
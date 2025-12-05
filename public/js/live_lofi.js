/**
 * Fetches live Lo-Fi music streams from the backend API and displays them.
 * It updates the song list and automatically plays the first live stream found.
 */
let ytPlayer = null;

// =========================================================================
// !!! PENTING: PASTIKAN FUNGSI showLofiNotification() ADA DI SINI ATAU DIMUAT SEBELUMNYA !!!
// Contoh:
// function showLofiNotification(message, emoji = null, duration = 4000) {
//     const notificationBox = $('#lofi-notification');
//     const notificationMessage = $('#notification-message');
//     const notificationIconDiv = $('.notification-icon');
//
//     notificationMessage.text(message);
//
//     if (emoji) {
//         notificationIconDiv.text(emoji);
//     } else {
//         notificationIconDiv.text('🎵'); // Emotikon default
//     }
//
//     notificationBox.removeClass('hidden').show();
//
//     setTimeout(() => {
//         notificationBox.addClass('hidden');
//         setTimeout(() => {
//             notificationBox.hide().removeClass('hidden');
//         }, 500); // Sesuaikan dengan durasi animasi CSS fadeOutLofi
//     }, duration);
// }
// =========================================================================


// Load YouTube IFrame API
function loadYouTubeAPI() {
    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
}

// Wajib ada untuk API YouTube
function onYouTubeIframeAPIReady() {
    // Player akan diinisialisasi di playVideo()
    // Anda bisa tambahkan notifikasi sambutan awal di sini jika ini adalah entry point utama
    // showLofiNotification('Selamat datang di Live LoFi! 🎥', '👋');
}

// Fungsi memutar video YouTube dengan event handler
// CATATAN: Fungsi playVideo ini akan diganti/disesuaikan di bawah
// karena ada definisi playVideo lain yang tampaknya lebih baru
// dan digunakan oleh getLiveLofi() yang Anda berikan.
function playVideo_old(videoId, title = "Lagu") { // Rename to avoid conflict
    $("#status").text("🎵 Now Playing: " + title);
    $("#player").html(`
        <div id="youtube-player"></div>
        <button id="pipButton">Picture-in-Picture</button>
    `);

    $(".song-item").removeClass("playing");
    $(`.song-item[data-videoid="${videoId}"]`).addClass("playing");

    ytPlayer = new YT.Player('youtube-player', {
        height: '100%',
        width: '100%',
        videoId: videoId,
        playerVars: {
            autoplay: 1,
            rel: 0
        },
        events: {
            'onStateChange': onPlayerStateChange
        }
    });

    $("#pipButton").on("click", () => {
        alert('Gunakan tombol PiP di dalam YouTube Player (pojok kanan bawah).');
    });
}

// Event perubahan state player
function onPlayerStateChange(event) {
    let stateLabel;
    switch (event.data) {
        case YT.PlayerState.PLAYING:
            stateLabel = 'playing';
            // Notifikasi: Ditambahkan di sini. Hanya muncul jika sebelumnya PAUSED
            // Cek jika lastState ada dan itu adalah PAUSED, baru tampilkan notifikasi "Resumed"
            if (event.target.lastState && event.target.lastState === YT.PlayerState.PAUSED) {
                showLofiNotification('Live Resumed! ▶️', '▶️');
            }
            break;
        case YT.PlayerState.PAUSED:
            stateLabel = 'paused';
            showLofiNotification('Live Stream Paused ⏸️', '⏸️');
            break;
        case YT.PlayerState.ENDED:
            stateLabel = 'ended';
            showLofiNotification('Live Stream Ended 🎬', '⏹️'); // Emotikon untuk live stream berakhir
            break;
        default: return;
    }

    // PENTING: Simpan state terakhir dari pemutar untuk pengecekan berikutnya
    // Ini harus dilakukan setelah semua logika state saat ini selesai.
    event.target.lastState = event.data;

    const lofiEvent = new CustomEvent('lofiPlayerStateChange', {
        detail: { state: stateLabel }
    });

    window.dispatchEvent(lofiEvent);
}

function getLiveLofi() {
    // Show a loading message and clear the player area
    $("#song-list").html("<li>Loading live streams... ⏳</li>");
    $("#player").html("");
    $("#status").text("🎵 Loading Live Streams...");

    // NOTIFIKASI: Saat pencarian live stream dimulai
    showLofiNotification('Mencari live stream lofi...', '🎥');

    // Make an AJAX request to the backend endpoint for live Lo-Fi streams
    $.ajax({
        url: "/youtube-live-lofi", // The endpoint to fetch live YouTube Lo-Fi data
        method: "GET",
        success: function(response) {
            console.log("API Response:", response);
            $("#song-list").empty();

            // Check if the response is an array and not empty
            if (!Array.isArray(response) || response.length === 0) {
                $("#song-list").append("<li>Tidak ada live streaming ditemukan 😢</li>");
                $("#status").text("🎵 No Live Streams Found");
                // NOTIFIKASI: Saat tidak ada live stream ditemukan
                showLofiNotification('Tidak ada live streaming ditemukan 😢', '🤷‍♀️');
                return;
            }

            response.forEach(video => {
                // Extract video details, providing fallbacks for missing data
                let videoId = video.id?.videoId;
                let title = video.snippet?.title || "Unknown Title";
                let channel = video.snippet?.channelTitle || "Unknown Channel";
                let thumbnail = video.snippet?.thumbnails?.medium?.url || "https://placehold.co/120x90/333333/E0E0E0?text=No+Thumbnail";

                // Debug: Ensure videoId is correctly populated
                console.log(`Processing video: ${title}, Video ID: ${videoId}`);

                // Skip if videoId is not available
                if (!videoId) {
                    console.warn(`Skipping video due to missing ID: ${title}`);
                    return;
                }

                // Create a list item for each video using jQuery
                let videoItem = $(`
                    <li class="song-item" data-videoid="${videoId}">
                        <img src="${thumbnail}" alt="${title}" class="song-thumbnail">
                        <div class="song-info">
                            <strong>${title}</strong> <br>
                            <small>${channel}</small>
                        </div>
                    </li>
                `);
                $("#song-list").append(videoItem); // Add the item to the song list
            });

            // Autoplay the first video if any live streams are found
            if (response.length > 0) {
                playVideo(response[0].id.videoId, response[0].snippet.title || "Live Stream"); // Pass title
            }
        },
        error: function(xhr, status, error) {
            // Handle errors during the AJAX request
            $("#song-list").html("<li>Error saat mengambil live stream 😢</li>");
            $("#status").text("🎵 Error Loading Streams");
            console.error('Error fetching live stream:', status, error, xhr.responseText);
            // NOTIFIKASI: Saat terjadi kesalahan API
            showLofiNotification('Terjadi kesalahan saat mengambil live stream 😞', '⚠️');
        }
    });
}


/**
 * Event listener for clicking on a song list item.
 * Uses event delegation for dynamically added elements.
 */
$(document).on("click", ".song-item", function() {
    let videoId = $(this).data("videoid"); // Get video ID from data attribute
    let title = $(this).find("strong").text(); // Get title from the clicked item
    console.log(`Song item clicked for video: ${videoId}`); // Debug for selected item
    playVideo(videoId, title); // Play the selected video, pass title
});

/**
 * Embeds and plays a YouTube video in the player area.
 * This version uses the YouTube IFrame API to play videos.
 * @param {string} videoId - The YouTube video ID to play.
 * @param {string} title - The title of the video (for notifications/status).
 */
function playVideo(videoId, title = "Live Stream") { // Add title parameter
    $("#status").text("🎵 Now Playing: " + title); // Update status with actual title

    $("#player").html(`
        <div id="youtube-player"></div>
        <button id="pipButton">Picture-in-Picture</button>
    `);

    $(".song-item").removeClass("playing");
    $(`.song-item[data-videoid="${videoId}"]`).addClass("playing");

    // Jika ytPlayer sudah ada, hancurkan dulu untuk menghindari masalah
    if (ytPlayer && typeof ytPlayer.destroy === 'function') {
        ytPlayer.destroy();
    }

    ytPlayer = new YT.Player('youtube-player', {
        height: '100%',
        width: '100%',
        videoId: videoId,
        playerVars: {
            autoplay: 1,
            rel: 0 // Tidak menampilkan video terkait
        },
        events: {
            'onReady': function(event) {
                // NOTIFIKASI: Saat live stream berhasil dimuat dan siap diputar
                showLofiNotification(`Live Stream: "${title}" is Live!`, '🔴'); // Emotikon untuk live stream
            },
            'onStateChange': onPlayerStateChange
        }
    });

    $("#pipButton").off("click").on("click", () => { // Gunakan .off().on() untuk mencegah duplikasi event
        alert('Gunakan tombol PiP di dalam YouTube Player (pojok kanan bawah video).');
    });
}

// Jalankan saat halaman siap
$(document).ready(function () {
    loadYouTubeAPI();

    // Ini akan memuat live stream saat halaman dimuat.
    // Pastikan ini hanya dipanggil di halaman yang relevan (misal: /live.lofi)
    // Jika Anda ingin ini dipicu oleh tombol, hapus baris ini dan panggil getLiveLofi() di onclick tombol.
    showLofiNotification('Selamat datang di Live LoFi!', '👋'); // Opsional: notifikasi sambutan
});
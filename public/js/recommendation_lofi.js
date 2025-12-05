// public/js/recommendation_lofi.js

let ytPlayer = null;

// Load YouTube IFrame API
function loadYouTubeAPI() {
    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);
}

// Wajib ada untuk API YouTube
function onYouTubeIframeAPIReady() {
    // Player akan diinisialisasi di playVideo()
}

// Fungsi memutar video YouTube dengan event handler
function playVideo(videoId, title = "Lagu") {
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
            'onReady': function(event) {
                // Notifikasi saat video berhasil dimuat dan siap diputar
                showLofiNotification(`Now Playing: "${title}"`, '🎧');
            },
            'onStateChange': onPlayerStateChange
        }
    });

    // PiP tidak didukung penuh di iframe YouTube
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
            // NOTIFIKASI: Ditambahkan di sini. Hanya muncul jika sebelumnya PAUSED
            if (event.target.lastState === YT.PlayerState.PAUSED) {
                showLofiNotification('Music Resumed! ▶️', '▶️');
            }
            break;
        case YT.PlayerState.PAUSED:
            stateLabel = 'paused';
            showLofiNotification('Music Paused ⏸️', '⏸️');
            break;
        case YT.PlayerState.ENDED:
            stateLabel = 'ended';
            showLofiNotification('Track Ended 🎶', '⏹️');
            // Logika untuk memutar lagu berikutnya bisa ditambahkan di sini
            break;
        default: return;
    }

    // Simpan state terakhir untuk pengecekan selanjutnya
    event.target.lastState = event.data;

    const lofiEvent = new CustomEvent('lofiPlayerStateChange', {
        detail: { state: stateLabel }
    });

    window.dispatchEvent(lofiEvent);
}

// Ambil lagu dari API lokal berdasarkan filter
function getYouTubeLofi() {
    const mood = $("#mood").val()?.trim() || "";
    const genre = $("#genre").val()?.trim() || "";
    const weather = $("#weather").val()?.trim() || "";
    const time = $("#time").val()?.trim() || "";
    const duration = $("#duration").val()?.trim() || "";

    // Validation with Custom Styled SweetAlert2
    if (!mood && !genre && !weather && !time && !duration) {
        Swal.fire({
            icon: 'warning',
            title: 'Oops...',
            text: 'Minimal pilih genre lah bro 😅',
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

    if (!genre) {
        Swal.fire({
            icon: 'warning',
            title: 'Perhatian!',
            text: 'Wajib isi genre juga bre! 😃',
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
    $("#status").text("🎧 Mencari lagu...");

    // Notifikasi saat pencarian dimulai
    showLofiNotification('Mencari lagu lofi terbaik...', '🔍');

    $.ajax({
        url: "/youtube-lofi",
        method: "GET",
        data: { mood, genre, weather, time, duration },
        success: function(response) {
            $("#song-list").empty();
            $("#player").empty();

            if (!Array.isArray(response) || response.length === 0) {
                $("#song-list").append("<li>Tidak ada hasil ditemukan 😢</li>");
                showLofiNotification('Tidak ada hasil ditemukan 😢', '🤷‍♀️'); // Notifikasi tidak ada hasil
                return;
            }

            response.forEach(video => {
                const videoId = video.id?.videoId;
                const title = video.snippet?.title || "Unknown Title";
                const channel = video.snippet?.channelTitle || "Unknown Channel";
                const thumbnail = video.snippet?.thumbnails?.medium?.url || "";

                if (!videoId) return;

                const videoItem = $(`
                    <li class="song-item" data-videoid="${videoId}">
                        <img src="${thumbnail}" alt="${title}" class="song-thumbnail">
                        <div class="song-info">
                            <strong>${title}</strong><br>
                            <small>${channel}</small>
                        </div>
                    </li>
                `);

                $("#song-list").append(videoItem);
            });

            // Putar lagu pertama otomatis
            if (response[0]?.id?.videoId) {
                playVideo(response[0].id.videoId, response[0].snippet.title);
                // Notifikasi untuk lagu pertama sudah ada di playVideo().onReady
            }
        },
        error: function(xhr, status, error) {
            console.error("Error API:", error);
            $("#song-list").html("<li>Terjadi kesalahan saat mengambil data 😞</li>");
            showLofiNotification('Terjadi kesalahan saat mengambil data 😞', '⚠️'); // Notifikasi error API
        }
    });
}

// Event listener klik pada item lagu
$(document).on("click", ".song-item", function () {
    const videoId = $(this).data("videoid");
    const title = $(this).find("strong").text();
    if (videoId) {
        playVideo(videoId, title);
        // Notifikasi untuk lagu yang diklik sudah ada di playVideo().onReady
    }
});

// Jalankan saat halaman siap
$(document).ready(function () {
    loadYouTubeAPI();

    // Notifikasi sambutan awal saat aplikasi dimuat
    showLofiNotification('Selamat datang di Music LoFi!', '👋');

    // Jika ingin memulai pencarian otomatis, bisa aktifkan ini:
    // getYouTubeLofi();
});
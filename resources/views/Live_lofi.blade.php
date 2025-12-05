<!DOCTYPE html>
<html lang="id">
<head>
    <link rel="stylesheet" href="{{ asset('css/lofi.css') }}">
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Musik Lo-Fi</title>
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://code.jquery.com/ui/1.12.1/jquery-ui.min.js"></script>
    <link rel="stylesheet" href="https://code.jquery.com/ui/1.12.1/themes/base/jquery-ui.css">
</head>
<body>

    <!-- Partikel Latar Belakang -->
    <div id="particles-js"></div>

    <div class="main-page-wrapper"> <h1>🎶 Live LoFi 🎶</h1>

        <!-- Form untuk filter -->
        <div class="form-container">
            <div class="form-buttons">
                <button class="form-button" onclick="window.location.href='{{ route('recommendation.lofi') }}'">Back</button>
                <button class="form-button" onclick="getLiveLofi()"> Start Live Streaming 🎥</button>
            </div>
        </div>

        <!-- Kontainer utama (Video + Daftar Lagu) -->
        <div class="content-container"> <div class="video-container">
                    <div class="now-playing">
                        <h2 id="status">🎵 Not Playing - Choose a LoFi</h2>
                    </div>
                    <div id="player">
                        <p></p>
                    </div>
                </div>
                <div class="song-list-section"> <h2>🎶 Daftar Live 🎶</h2>
                    <ul class="song-list" id="song-list"></ul>
                </div>
        </div>

        <div id="lofi-notification" class="lofi-notification-popup" style="display: none;">
            <div class="notification-icon"></div>
            <div class="notification-content">
                <span id="notification-message"></span>
                <button class="close-notification-btn">&times;</button>
            </div>
        </div>
    </div>

    @include('ambient_bar')
    <!-- Library Particles.js -->
    <script src="https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js"></script>
    <!-- File JS konfigurasi partikel -->
    <script src="{{ asset('js/particles-init.js') }}"></script>
    <script src="{{ asset('js/live_lofi.js') }}"></script>
    <script src="{{ asset('js/lofi_notification.js') }}"></script>
    <script src="https://www.youtube.com/iframe_api"></script>
    <video autoplay muted loop id="background-video">
    <source src="{{ asset('videos/lofi_bg.mp4') }}" type="video/mp4">
    Browser kamu tidak mendukung video background.
    </video>
</body>
</html>

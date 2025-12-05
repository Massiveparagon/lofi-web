<!DOCTYPE html>
<html lang="id">
<head>
    <link rel="stylesheet" href="{{ asset('css/lofi.css') }}">
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Playlist Lo-Fi Berdasarkan Pencarian</title>
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
    <script src="https://www.youtube.com/iframe_api"></script>
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
</head>
<body>
    <!-- Partikel Latar Belakang -->
    <div id="particles-js"></div>

    <div class="main-page-wrapper"> <h1>🎶 Playlist LoFi 🎶</h1>

        <!-- Form untuk mencari playlist berdasarkan mood, genre, weather -->
        <div class="form-container">
                <div class="form-group">
                    <label class="form-label" for="genre">Genre:</label>
                    <select class="form-select" id="genre">
                        <option value="" disabled selected hidden class="placeholder-option">pilih 🎶</option>
                        <option value="Jazz">Jazz</option>
                        <option value="Hip-hop">Hip-hop</option>
                        <option value="Study">Study</option>
                        <option value="Minecraft">Minecraft</option>
                        <option value="Beats">Beats</option>
                        <option value="Chillwave">Chillwave</option>
                        <option value="Vintage">Vintage</option>
                        <option value="Eletronica">Electronica</option>
                        <option value="Soul">Soul</option>
                        <option value="Chillhop">Chillhop</option>
                        <option value="R&B">R&B</option>
                        <option value="Indie">Indie</option>
                    </select>
                </div>
                <div class="form-buttons">
                    <button class="form-button" onclick="window.location.href='{{ route('recommendation.lofi') }}'">⬅ Back</button>
                    <button class="form-button" onclick="searchLoFiPlaylist()">🔍 Search</button>
                </div>
        </div>


        <!-- Kontainer utama (Video + Daftar Lagu) -->
        <div class="content-container">
            <div class="video-container">
                <div class="now-playing">
                    <h2 id="status">🎵 Not Playing - Choose a LoFi</h2>
                </div>
                <div id="player"></div>
            </div>
            <div class="song-list-section">
                <h2>🎶 Playlist 🎶</h2>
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
    <script src="{{ asset('js/playlist_lofi.js') }}"></script>
    <script src="{{ asset('js/lofi_notification.js') }}"></script>
    <video autoplay muted loop id="background-video">
    <source src="{{ asset('videos/lofi_bg.mp4') }}" type="video/mp4">
    Browser kamu tidak mendukung video background.
    </video>
</body>
</html>

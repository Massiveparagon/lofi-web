<!DOCTYPE html>
<html lang="id">
<head>
    <link rel="stylesheet" href="{{ asset('css/lofi.css') }}">
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Musik Lo-Fi</title>
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://code.jquery.com/ui/1.12.1/jquery-ui.min.js"></script>
    <link rel="stylesheet" href="https://code.jquery.com/ui/1.12.1/themes/base/jquery-ui.css">
</head>
<body>
    <div id="particles-js"></div>

    <div class="main-page-wrapper">
        <h1>🎶 Music LoFi 🎶</h1>

        <div class="form-container">
            <div class="form-group">
                <label class="form-label" for="mood">Mood:</label>
                <select class="form-select" id="mood">
                    <option value="" disabled selected hidden class="placeholder-option">pilih 😌</option>
                    <option value="Relax">Relax</option>
                    <option value="Focus">Focus</option>
                    <option value="Chill">Chill</option>
                    <option value="Sleep">Sleep</option>
                    <option value="Happy">Happy</option>
                    <option value="Sad">Sad</option>
                    <option value="Motivational">Motivational</option>
                    <option value="Mellow">Mellow</option>
                    <option value="Romantic">Romantic</option>
                    <option value="Nostalgic">Nostalgic</option>
                    <option value="Energetic">Energetic</option>
                    <option value="Zen">Zen</option>
                </select>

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

                <label class="form-label" for="weather">Weather:</label>
                <select class="form-select" id="weather">
                    <option value="" disabled selected hidden class="placeholder-option">pilih 🌤️</option>
                    <option value="Day">Sun</option>
                    <option value="Rainy">Rainy</option>
                    <option value="Stormy">Stormy</option>
                    <option value="Snow">Snow</option>
                </select>

                <label class="form-label" for="time">Time:</label>
                <select class="form-select" id="time" required>
                    <option value="" disabled selected hidden style="placeholder-option">pilih 🕒</option>
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                    <option value="Night">Night</option>
                </select>

                <label class="form-label" for="duration">Duration:</label>
                <select class="form-select" id="duration">
                    <option value="" disabled selected hidden class="placeholder-option">pilih ⏱️</option>
                    <option value="1 Hour">1 Hour</option>
                    <option value="2 Hours">2 Hours</option>
                    <option value="3 Hours">3 Hours</option>
                </select>
            </div>

            <div class="form-buttons">
                <button class="form-button" onclick="getYouTubeLofi()">Search</button>
                <button class="form-button" onclick="window.location.href='{{ route('live.lofi') }}'">Live Streaming 🎥</button>
                <button class="form-button" onclick="window.location.href='{{ route('playlist.lofi') }}'">Search Playlist LoFi 🎶</button>
            </div>
        </div>

        <div class="content-container">
            <div class="video-container">
                <div class="now-playing">
                    <h2 id="status">🎵 Not Playing - Choose a LoFi</h2>
                </div>
                <div id="player">
                    <p></p>
                </div>
            </div>

            <div class="song-list-section">
                <h2>🎶 Daftar Lofi 🎶</h2>
                <ul class="song-list" id="song-list"></ul>
            </div>
        </div>
    </div>

    <div id="lofi-notification" class="lofi-notification-popup" style="display: none;">
        <div class="notification-icon"></div>
        <div class="notification-content">
            <span id="notification-message"></span>
            <button class="close-notification-btn">&times;</button>
        </div>
    </div>

    @include('ambient_bar')
    @include('chatbot')

    <script src="https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js"></script>
    <script src="{{ asset('js/particles-init.js') }}"></script>
    <script src="{{ asset('js/recommendation_lofi.js') }}"></script>
    <script src="{{ asset('js/lofi_notification.js') }}"></script>
    <script src="https://www.youtube.com/iframe_api"></script>
    <video autoplay muted loop id="background-video">
    <source src="{{ asset('videos/lofi_bg.mp4') }}" type="video/mp4">
    Browser kamu tidak mendukung video background.
    </video>
</body>
</html>
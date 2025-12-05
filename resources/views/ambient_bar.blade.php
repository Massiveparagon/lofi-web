<head>
    <link rel="stylesheet" href="{{ asset('css/ambient.css') }}">
</head>
<body>
    <div class="ambient-sounds-container">
        <h3>Lofi Ambiance</h3>
            <div class="sound-control-group">
                <label for="rain-volume">Rain 🌧️</label>
                <input type="range" id="rain-volume" min="0" max="1" step="0.05" value="0">
                <audio id="ambient-rain" src="{{ asset('audio/ambient/rain.mp3') }}" loop preload="auto" volume="0"></audio>
            </div>

            <div class="sound-control-group">
                <label for="fireplace-volume">Fireplace  🔥</label>
                <input type="range" id="fireplace-volume" min="0" max="1" step="0.05" value="0">
                <audio id="ambient-fireplace" src="{{ asset('audio/ambient/fireplace.mp3') }}" loop preload="auto" volume="0"></audio>
            </div>

            <div class="sound-control-group">
                <label for="waves-volume">Wave 🌊</label>
                <input type="range" id="waves-volume" min="0" max="1" step="0.05" value="0">
                <audio id="ambient-waves" src="{{ asset('audio/ambient/waves.mp3') }}" loop preload="auto" volume="0"></audio>
            </div>

            <div class="sound-control-group">
                <label for="forest-volume">Forest 🌳</label>
                <input type="range" id="forest-volume" min="0" max="1" step="0.05" value="0">
                <audio id="ambient-forest" src="{{ asset('audio/ambient/forest.mp3') }}" loop preload="auto" volume="0"></audio>
            </div>

             <div class="sound-control-group">
                <label for="storm-volume">storm ⛈️</label>
                <input type="range" id="storm-volume" min="0" max="1" step="0.05" value="0">
                <audio id="ambient-storm" src="{{ asset('audio/ambient/storm.mp3') }}" loop preload="auto" volume="0"></audio>
            </div>

            <div class="sound-control-group">
                <label for="waterfall-volume">Waterfall 🏞️</label>
                <input type="range" id="waterfall-volume" min="0" max="1" step="0.05" value="0">
                <audio id="ambient-waterfall" src="{{ asset('audio/ambient/waterfall.mp3') }}" loop preload="auto" volume="0"></audio>
            </div>

            <div class="sound-control-group">
                <label for="cafe-volume">Café ☕</label>
                <input type="range" id="cafe-volume" min="0" max="1" step="0.05" value="0">
                <audio id="ambient-cafe" src="{{ asset('audio/ambient/cafe.mp3') }}" loop preload="auto" volume="0"></audio>
            </div>

            <div class="sound-control-group">
                <label for="cricket-volume">cricket 🦗🎵</label>
                <input type="range" id="cricket-volume" min="0" max="1" step="0.05" value="0">
                <audio id="ambient-cricket" src="{{ asset('audio/ambient/cricket.mp3') }}" loop preload="auto" volume="0"></audio>
            </div>
    </div>

    <script src="{{ asset('js/ambient_sounds.js') }}"></script>
</body>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lofi Vibes: Temukan Musik Santai Anda</title>
    <link rel="stylesheet" href="{{ asset('css/Landing_page.css') }}">
</head>
<body>
    <div class="background-overlay"></div>

    <div class="container">
        <header class="main-header">
            <h1 class="app-title">Lofi Vibes</h1>
        </header>

        <main class="hero-section">
            <h2 class="tagline">Temukan Musik Lo-Fi yang Sesuai Mood Anda</h2>
            <p class="description">Dengarkan alunan melodi yang menenangkan untuk belajar, bekerja, bersantai, atau sekadar menikmati momen.</p>
            <p class="headset-suggestion">
                Disarankan menggunakan headset atau sejenisnya untuk mendapatkan pengalaman yang lebih baik 🎧</p>

            <button class="cta-button" onclick="window.location.href='{{ route('recommendation.lofi') }}'">
                Mulai Dengarkan Sekarang 🎵
            </button>
        </main>

        <footer class="main-footer">
            <p>&copy; 2025 Lofi Vibes</p>
        </footer>
    </div>
</body>
</html>
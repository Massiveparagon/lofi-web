<!DOCTYPE html>
<html lang="id">
    <head>
    <link rel="stylesheet" href="{{ asset('css/chatbot.css') }}">
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>chatbox Lo-Fi</title>
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://code.jquery.com/ui/1.12.1/jquery-ui.min.js"></script>
    <link rel="stylesheet" href="https://code.jquery.com/ui/1.12.1/themes/base/jquery-ui.css">
    </head>

    <body>
        <button class="chat-toggle">💬</button>

        <div class="chatbox-container">
            <div class="chatbox-header">
                Chatbot
                <button class="chatbox-close">&times;</button> {{-- Menggunakan &times; adalah cara standar untuk simbol 'X' --}}
            </div>
            <div class="chatbox-body" id="chat-body">
                <div class="message bot"><p>Halo! Ada yang bisa saya bantu?</p></div>
                </div>
            <div class="chatbox-input">
                <input type="text" id="chat-input" placeholder="Ketik pesan...">
                <button id="chat-send-btn">➤</button> </div>
        </div>
        <script src="{{ asset('js/chatbot.js') }}"></script>
        <script src="https://www.youtube.com/iframe_api"></script>
    </body>
</html>

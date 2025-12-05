<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\YouTubeController;

// Landing page
Route::get('/', function () {
    return view('landing_page');
})->name('landing.page');

// Halaman utama: Recommendation Lofi
Route::get('/recommendation_lofi', function () {
    return view('Recommendation_lofi');
})->name('recommendation.lofi');

// Route API pencarian lagu Lofi
Route::get('/youtube-lofi', [YouTubeController::class, 'searchLofi'])->name('youtube.lofi');

// Halaman Live Lofi
Route::get('/live-lofi', function () {
    return view('Live_lofi');
})->name('live.lofi');
// Route untuk halaman pencarian live lofi
Route::get('/youtube-live-lofi', [YouTubeController::class, 'LiveLofi']);

//halaman Playlist-lofi
Route::get('/playlist-lofi', function () {
    return view('playlist_lofi');
})->name('playlist.lofi');

// Route untuk pencarian playlist 
Route::get('/youtube-playlist-lofi', [YouTubeController::class, 'searchLoFiPlaylistByGenre']);


Route::get('/chat', function () {
    return view('chat');
})->name('chat');

Route::get('/chatbot-lofi', [YouTubeController::class, 'searchFromChatbot']);
Route::get('/chatbot-playlist-lofi', [YouTubeController::class, 'searchplaylistFromChatbot']);


<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\Client\PendingRequest;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Http\Client\RequestException;

class YouTubeController extends Controller
{
    // Fungsi untuk pencarian Lo-Fi
    public function searchLoFi(Request $request)
    {
        $apiKey = env('YOUTUBE_API_KEY3');
        $query = "lofi"; // Default query

        if ($request->has('mood')) {
            $query .= " " . $request->input('mood');
        }
        if ($request->has('genre')) {
            $query .= " " . $request->input('genre');
        }
        if ($request->has('weather')) {
            $query .= " " . $request->input('weather');
        }
        if ($request->has('time')) {
            $query .= " " . $request->input('time');
        }
        if ($request->has('duration')) {
            $query .= " " . $request->input('duration');
        }

        $response = Http::get("https://www.googleapis.com/youtube/v3/search", [
            'part' => 'snippet',
            'q' => $query,
            'type' => 'video',
            'maxResults' => 10,
            'key' => $apiKey
        ]);

        return response()->json($response->json()['items'] ?? []);
    }

    // Fungsi untuk mencari live stream Lo-Fi
    public function LiveLofi(Request $request)
    {
        $apiKey = env('YOUTUBE_API_KEY2');
        $query = "lofi live";

        $response = Http::get("https://www.googleapis.com/youtube/v3/search", [
            'part'       => 'snippet',
            'q'          => $query,
            'type'       => 'video',
            'eventType'  => 'live',
            'maxResults' => 10,
            'key'        => $apiKey
        ]);

        return response()->json($response->json()['items'] ?? []);
    }

    // Fungsi untuk mencari playlist Lo-Fi berdasarkan genre
    public function searchLoFiPlaylistByGenre(Request $request)
    {
        $apiKey = env('YOUTUBE_API_KEY4');

        $genre = $request->input('genre');

        $query = "lofi playlist";

        if ($genre) $query .= " " . $genre;


        $response = Http::get("https://www.googleapis.com/youtube/v3/playlists", [
            'part' => 'snippet',
            'q' => $query,
            'type' => 'playlist',
            'maxResults' => 10,
            'key' => $apiKey
        ]);

        if ($response->successful()) {
            return response()->json([
                'items' => $response->json()['items']
            ]);
        } else {
            return response()->json([
                'items' => [],
                'error' => 'Gagal mengambil data dari YouTube API.'
            ], 500);
        }
    }
    
   public function searchFromChatbot(Request $request)
    {
        $userMessage = $request->input('message');

        // Validasi input: pastikan pesan tidak kosong
        if (!$userMessage) {
            return response()->json(['error' => 'Pesan tidak boleh kosong.'], 400);
        }

        // --- Konfigurasi API AI (Ganti sesuai pilihan Anda: OpenRouter/DeepSeek atau Gemini) ---
        // Pilihan 1: OpenRouter (untuk DeepSeek, dll.)
        $aiKey = env('DEEPSEEK_API_KEY'); //menggunakan deepseek api V3
        $aiEndpoint = "https://openrouter.ai/api/v1/chat/completions";
        $aiModel = "deepseek/deepseek-chat-v3.1:free"; 
        $aiHeaders = [
            'Authorization' => "Bearer {$aiKey}",
            'Content-Type' => 'application/json',
            'HTTP-Referer' => config('app.url'), // URL aplikasi Anda dari config/app.php
            'X-Title'      => config('app.name', 'Lofi Chatbot App'), // Nama aplikasi Anda
        ];
        $aiPayload = [
            'model' => $aiModel,
            'messages' => [
                [
                    'role' => 'system',
                    'content' => 'Kamu adalah lofiman, teman ngobrol yang ramah dan suka membantu. Kamu tahu banyak tentang musik lo-fi. dan ingat hanya mencari seputar tentang musik lofi, selain itu bales itu diluar kemampuan saya **Selalu balas dalam bahasa Indonesia.** Jika pengguna ingin mendengarkan musik lo-fi berdasarkan mood atau situasi mereka, berikan respons percakapan yang ramah terlebih dahulu (misalnya, "Tentu! Ini beberapa rekomendasi:"), kemudian **di baris berikutnya**, berikan query pencarian YouTube yang optimal untuk musik lo-fi tersebut. Query pencarian harus dimulai dengan tag khusus: **[LOFI_QUERY]**. Contoh respons untuk pencarian musik: "Tentu! Saya bisa bantu kamu menemukan suasana yang pas.\n[LOFI_QUERY] lofi beats for studying concentration" atau "Pasti! Aku tahu beberapa lagu yang cocok untuk mood seperti itu.\n[LOFI_QUERY] sad lofi for lonely nights". Jika pengguna tidak berniat mencari lagu, cukup balas sebagai teman ngobrol biasa tanpa tag [LOFI_QUERY] atau query pencarian.'
                ],
                ['role' => 'user', 'content' => $userMessage],
            ],
            'temperature' => 0.7,
            'max_tokens' => 150,
        ];

        // Cek jika API Key AI tidak ada
        if (!$aiKey) {
            Log::error('AI API Key is missing in .env. Please check OPENROUTER_API_KEY or GEMINI_API_KEY.');
            return response()->json(['error' => 'Kesalahan konfigurasi server: Kunci API AI tidak ditemukan.'], 500);
        }

        $aiResponse = null;
        try {
            // Panggil API AI dengan retry
            $aiResponse = Http::withHeaders($aiHeaders)
                ->retry(3, 2000, function (RequestException $exception, $request) {
                    // Log percobaan retry
                    Log::warning("AI API retry attempt. Status: " . $exception->response->status() . ", Message: " . $exception->response->body());
                    // Coba lagi hanya jika statusnya 429 (Too Many Requests) atau 5xx (Server Error)
                    return $exception->response->status() === 429 || $exception->response->status() >= 500;
                })
                ->post($aiEndpoint, $aiPayload);

        } catch (RequestException $e) {
            // Tangkap exception jika semua retry gagal
            $statusCode = $e->response ? $e->response->status() : 0;
            $errorBody = $e->response ? $e->response->json() : null;

            Log::error('AI API call failed after retries:', [
                'status' => $statusCode,
                'response_body' => $errorBody,
                'exception_message' => $e->getMessage()
            ]);

            $errorMessage = 'Gagal terhubung dengan AI. Silakan coba lagi nanti.';
            if ($errorBody && isset($errorBody['error']['message'])) {
                $errorMessage = 'Maaf, ada masalah dengan AI: ' . $errorBody['error']['message'];
            } elseif ($statusCode == 401) {
                $errorMessage = 'Maaf, kunci API AI tidak valid atau belum diatur. Silakan hubungi admin.';
            } elseif ($statusCode == 429) {
                $errorMessage = 'Maaf, terlalu banyak permintaan ke AI. Silakan coba lagi setelah beberapa saat.';
            }

            return response()->json(['error' => $errorMessage], $statusCode ?: 500);
        }

        // Cek jika ada error non-exception dari AI API (misalnya HTTP 400, 403, yang tidak di-retry)
        if ($aiResponse->failed()) {
            $errorBody = $aiResponse->json();
            $statusCode = $aiResponse->status();
            Log::error('AI API call failed with non-retryable status:', ['response' => $errorBody, 'status' => $statusCode]);
            return response()->json(['error' => 'AI tidak bisa memproses permintaan Anda. Error: ' . ($errorBody['error']['message'] ?? 'Tidak diketahui.')], $statusCode ?: 500);
        }


        $aiData = $aiResponse->json();
        $fullReply = '';

        // Ambil respons AI, sesuaikan dengan struktur respons AI yang Anda gunakan
        // Untuk OpenRouter/DeepSeek:
        if (isset($aiData['choices'][0]['message']['content'])) {
            $fullReply = trim($aiData['choices'][0]['message']['content']);
        }
        if (empty($fullReply)) {
             $fullReply = 'Maaf, saya tidak mengerti. Bisakah Anda mengulangi atau memberikan konteks lebih?';
        }


        // --- Proses Respons dari AI (Pemisahan Pesan Chat dan Query) ---
        $chatMessage = $fullReply; // Default: seluruh balasan adalah pesan obrolan
        $searchQuery = null;
        $isMusicSearch = false;
        $songs = [];

        // Cek apakah ada tag [LOFI_QUERY] di dalam balasan
        if (str_contains($fullReply, '[LOFI_QUERY]')) {
            $parts = explode('[LOFI_QUERY]', $fullReply, 2);
            $chatMessage = trim($parts[0]); // Bagian sebelum tag adalah pesan percakapan
            $rawQuery = trim($parts[1] ?? ''); // Bagian setelah tag adalah query mentah

            // Bersihkan query dari karakter yang tidak diinginkan dan pastikan tidak kosong
            $searchQuery = preg_replace('/[^a-zA-Z0-9\s-]/', '', $rawQuery);
            $searchQuery = trim($searchQuery);

            if (!empty($searchQuery)) {
                $isMusicSearch = true;
            } else {
                // Jika tag ada tapi query kosong, fallback ke query default dan informasikan pengguna
                $searchQuery = 'lofi chill beats';
                $isMusicSearch = true; // Tetap anggap ini pencarian musik
                $chatMessage .= "\n(Saya akan mencoba mencari 'lofi chill beats' karena permintaan Anda kurang spesifik.)";
            }
        }

        // --- Lakukan Pencarian YouTube jika ada niat mencari musik ---
        if ($isMusicSearch) {
            $youtubeKey = env('YOUTUBE_API_KEY'); // Ambil YouTube API Key dari .env
            if (!$youtubeKey) {
                Log::error('YouTube API Key is missing in .env');
                $chatMessage .= "\nMaaf, saya tidak bisa mencari musik di YouTube saat ini karena kunci API YouTube tidak ditemukan.";
                $songs = []; // Pastikan songs kosong jika API key tidak ada
            } else {
                try {
                    $youtubeResponse = Http::get("https://www.googleapis.com/youtube/v3/search", [
                        'part'       => 'snippet',
                        'q'          => $searchQuery . ' lofi', // Tambahkan 'lofi' eksplisit untuk relevansi genre
                        'type'       => 'video',
                        'maxResults' => 10, // Jumlah hasil video yang diinginkan
                        'key'        => $youtubeKey,
                    ]);

                    if ($youtubeResponse->failed()) {
                        $youtubeErrorBody = $youtubeResponse->json();
                        Log::error('YouTube API call failed:', ['response' => $youtubeErrorBody, 'status' => $youtubeResponse->status()]);
                        $chatMessage .= "\nMaaf, saya sedang kesulitan mencari musik di YouTube. Silakan coba lagi nanti.";
                        $songs = [];
                    } else {
                        $youtubeResults = $youtubeResponse->json();
                        $songs = $youtubeResults['items'] ?? [];

                        if (empty($songs)) {
                            $chatMessage .= "\nMaaf, saya tidak menemukan musik lo-fi yang sesuai dengan pencarian Anda: '{$searchQuery}'.";
                        } else {
                            // Pesan "Berikut rekomendasi..." sudah di handle di AI prompt.
                        }
                    }
                } catch (RequestException $e) {
                    $youtubeStatusCode = $e->response ? $e->response->status() : 0;
                    $youtubeErrorBody = $e->response ? $e->response->json() : null;
                    Log::error('YouTube API call failed after retries (exception caught):', [
                        'status' => $youtubeStatusCode,
                        'response_body' => $youtubeErrorBody,
                        'exception_message' => $e->getMessage()
                    ]);
                    $chatMessage .= "\nAda masalah saat mencari musik di YouTube. Coba lagi nanti.";
                    $songs = [];
                }
            }
        }

        // --- Kirim Respons ke Frontend ---
        return response()->json([
            'message_from_ai' => $chatMessage,    // Pesan percakapan dari AI
            'is_music_search' => $isMusicSearch,  // Flag apakah ini hasil pencarian musik
            'search_query'    => $searchQuery,    // Query yang digunakan (untuk debugging/informasi)
            'songs'           => $songs,          // Array berisi detail lagu
        ]);
    }
}


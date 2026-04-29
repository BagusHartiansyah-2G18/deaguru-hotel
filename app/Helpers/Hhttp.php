<?php

namespace App\Helpers; 
use Illuminate\Support\Facades\Http;

class Hhttp {
    public static function call(
        string $endpoint='',
        array $data = [], 
        string $method = 'GET', 
        array $headers = ['Content-Type: application/x-www-form-urlencoded']
    ): ?array {
        $url = env("BASE_URL_WHAPI").$endpoint; 
        $data = [...$data, ...["apiKey"=>"c1251373afd922c68a0a69987c9e17b8"]];   
        try {
            $request = Http::timeout(20)->retry(3, 100);

            if (!empty($headers)) {
                $request->withHeaders($headers);
            }

            $response = match (strtoupper($method)) {
                'GET' => $request->get($url, $data), // Data untuk GET biasanya query parameters
                'POST' => $request->post($url, $data),
                'PUT' => $request->put($url, $data),
                'DELETE' => $request->delete($url, $data),
                default => throw new Exception("Metode HTTP '$method' tidak didukung."),
            };

            if ($response->successful()) {
                return $response->json();
            } else { 
                \Log::error("API Call to $url failed.", [
                    'status' => $response->status(),
                    'body' => $response->body(),
                    'method' => $method,
                    'data_sent' => $data,
                    'headers_sent' => $headers
                ]);
                return null;  
            }
        } catch (Exception $e) {
            \Log::error("Exception during API Call to $url: " . $e->getMessage(), [
                'method' => $method,
                'data_sent' => $data,
                'headers_sent' => $headers,
                'exception' => $e
            ]);
            return null; 
        }
    } 
}
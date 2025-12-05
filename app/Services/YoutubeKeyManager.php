<?php

namespace App\Services;

class YoutubeKeyManager
{
    protected $keys;
    protected $currentIndex;

    public function __construct()
    {
        $this->keys = config('youtube.keys');
        $this->currentIndex = 0;
    }

    public function getKey()
    {
        return $this->keys[$this->currentIndex];
    }

    public function rotateKey()
    {
        $this->currentIndex = ($this->currentIndex + 1) % count($this->keys);
    }
}

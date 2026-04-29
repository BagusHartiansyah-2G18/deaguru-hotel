<?php

namespace App\Helpers; 
use League\Csv\Reader;

class Hfile {

    public static function readCsv(string $path,$header=false): array {
        $remoteStream = fopen($path, 'r');
        $tempStream = fopen('php://temp', 'rw');
        stream_copy_to_stream($remoteStream, $tempStream);
        rewind($tempStream);

        $csv = Reader::createFromStream($tempStream);
        if($header){
            $csv->setHeaderOffset(0); // Baris pertama sebagai header
            return iterator_to_array($csv->getRecords());
        }
        return array_slice(iterator_to_array($csv->getRecords()), 1);
    }
}
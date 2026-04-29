<?php

namespace App\Helpers\ProsesData; 

class HPDproperty {
    public static function filter($array,$status, $ind=0): array {
        // $data = array_filter($array, function($val) use ($status,$ind)  {
        //     return strtolower(str_replace(' ', '', $val[$ind]))==strtolower(str_replace(' ', '',$status));
        // });
        $data = array_values(array_filter($array, function($val) use ($status, $ind) {
            return strtolower(str_replace(' ', '', $val[$ind])) == strtolower(str_replace(' ', '', $status));
        }));
        try {
            $randomKey = array_rand($data);
        } catch (\Throwable $th) {
            $randomKey = 0;
        }
        return [
            "iklan"=>$data,
            "dt"=>(count($array) == 0 ? $array[0] : $array[$randomKey])
        ];
    }
    public static function filterDetail($array,$key){
        $data = array_filter($array, function($val) use ($key)  {
            return strtolower(str_replace(' ', '', $val[0]))==strtolower(str_replace(' ', '',$key));
        });
        return self::__byKeterangan($data);
    }
    static function __byKeterangan($array): array {
        $dimg = [];
        $ddeskripsi = [];

        foreach ($array  as $key => $val) {
            $normalized = strtolower(str_replace(' ', '', $val[1]));
            $deskripsi = "deskripsi";
            
            if ($normalized === $deskripsi) {
                $ddeskripsi[] = $val;
            } else {
                $dimg[] = $val;
            }
        }

        return [
            "image"=>$dimg,
            "deskripsi"=>$ddeskripsi,
        ];
    }
}
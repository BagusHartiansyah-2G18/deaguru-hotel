<?php

namespace App\Helpers; 

use App\Models\LogActivity as LogActivityModel;
use App\Models\PathTransaction;
use Illuminate\Support\Carbon;

class HresponPublic {
    public static function forbidden($msg){
        return response()->json([
            'status' => false,
            'title' => 'Forbidden',
            'message' => 'Anda tidak memiliki akses untuk melakukan aksi ini '.$msg
        ], 403);
    }
    
}
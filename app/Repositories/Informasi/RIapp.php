<?php
namespace App\Repositories\Informasi;
use App\Repositories\Informasi\RIappInterface;
use App\Helpers\{
    Hlog,
    Hfile
}; 

use Illuminate\Support\Facades\Cache;
// Cache::put('key', 'value', now()->addMinutes(10));
// Cache::forget('key');
// cache('key');
// Cache::get('nama');
// Cache::forever('key', 'value');
// php artisan cache:clear
// Cache::forget('nama');

class RIapp implements RIappInterface
{
    public function __dtApp(){
        // $dt = Hfile::readCsv("https://docs.google.com/spreadsheets/d/e/2PACX-1vRBy8Ldhvz-ORC7groYxQtvVZWJB0wZLIiV9L-hmu0pw4a6lMbC9F_FbO28Tf-5bqAguYNvbnJYrL09/pub?gid=0&single=true&output=csv",true);
        $dt =Cache::get('dtApp');
        // Cache::forever("dtApp", $dt);
        return $dt;
        
    }
    public function __dtRegion(){
        // $dt = Hfile::readCsv("https://docs.google.com/spreadsheets/d/e/2PACX-1vRBy8Ldhvz-ORC7groYxQtvVZWJB0wZLIiV9L-hmu0pw4a6lMbC9F_FbO28Tf-5bqAguYNvbnJYrL09/pub?gid=2101362836&single=true&output=csv",true);
        // Cache::forever("dtRegion", $dt);
        $dt =Cache::get('dtRegion');
        return $dt;   
    }
    public function __dtIklanProperti(){
        // $dt = Hfile::readCsv("https://docs.google.com/spreadsheets/d/e/2PACX-1vRBy8Ldhvz-ORC7groYxQtvVZWJB0wZLIiV9L-hmu0pw4a6lMbC9F_FbO28Tf-5bqAguYNvbnJYrL09/pub?gid=1246046671&single=true&output=csv");
        // Cache::forever("dtIklan", $dt);
        
        $dt =Cache::get('dtIklan');
        
        // Cache::forget('dtIklan');
        // Cache::forever("dtIklan", $dt);
        return $dt;   
    }

    public function __detailProperty(){
        // $dt = Hfile::readCsv("https://docs.google.com/spreadsheets/d/e/2PACX-1vRBy8Ldhvz-ORC7groYxQtvVZWJB0wZLIiV9L-hmu0pw4a6lMbC9F_FbO28Tf-5bqAguYNvbnJYrL09/pub?gid=6818596&single=true&output=csv");
        // Cache::forever("dtDetail", $dt);
        $dt =Cache::get('dtDetail');
        return $dt;   
    }
}
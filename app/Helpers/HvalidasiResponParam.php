<?php

namespace App\Helpers; 
use App\Helpers\Hlog;
use Illuminate\Support\Facades\Validator;


class HvalidasiResponParam {
    public static function __($data): array { 
        $resp =[];
        foreach ($data as $key => $value) {   
            if(gettype($value)=="string"){
                $value = explode("|",$value);
            }else{
                $value =$value;
            } 
            foreach ($value as $v => $val) {
                array_push($resp,self::setRespon($key,$val));
            }
        }
        return [$data,$resp];
    }

    public static function setRespon($key,$val): array {
        $cekVal = explode(":",$val);
        $standar = "";
        if(count($cekVal)>1){
            $val=$cekVal[0];
            $standar=$cekVal[1];
        }
        switch ($val) {
            case 'string': return ["$key.$val" =>$key." harus berupa teks."];
            case 'max': return ["$key.$val" =>$key." maksimal ".$standar." karakter."];
            case 'email': return ["$key.$val" =>"Format email tidak valid."];
            case 'unique': return ["$key.$val" =>$key." sudah digunakan. Pilih ".$key." lain."];
            case 'min': return ["$key.$val" =>$key." minimal ".$standar." karakter."];
            case 'regex': return ["$key.$val" =>$key.' harus mengandung setidaknya satu huruf kapital dan satu karakter khusus seperti '.$standar];
            case 'same': return ["$key.$val" =>"Konfirmasi ".$key." harus sama"];
            case 'not_regex': return ["$key.$val" =>$key.' tidak boleh diawali atau diakhiri dengan garis bawah (_) atau titik (.)'];
            default: 
            // required 
            return ["$key.$val" =>$key." wajib diisi."];
        }
    }
    public static function validation($request,$standarValidasi)
    {  
        $validator = Validator::make($request,...self::__($standarValidasi));
        if ($validator->fails()) {
            $results = [];
            foreach ($validator->errors()->messages() as $field => $messages) {
                foreach ($messages as $message) {
                    $results[] = [
                        'name' => $field,
                        'message' => $message,
                    ];
                }
            } 
            return [false, $results];
        }  
        return [true];
    }


    public static function __request($data,$request): array{
        $defaultData = array_fill_keys($data, "");
        $requestedData = $request->only($data);
        return array_merge($defaultData, $requestedData);
    }
}
